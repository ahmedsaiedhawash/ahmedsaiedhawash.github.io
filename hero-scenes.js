/* Interactive, procedural 3D scenes for the portfolio hero. */
(function () {
    'use strict';

    const hero = document.querySelector('[data-company-hero]');
    const canvas = document.getElementById('companySceneCanvas');
    if (!hero || !canvas) return;

    const stage = hero.querySelector('.hero-scene-stage');
    const titleEl = hero.querySelector('[data-scene-title]');
    const detailEl = hero.querySelector('[data-scene-detail]');
    const buttons = Array.from(hero.querySelectorAll('[data-scene-select]'));
    const spotlight = hero.querySelector('.hero-scene-spotlight');
    const lang = (document.documentElement.lang || 'en').toLowerCase().startsWith('ar') ? 'ar' : 'en';

    const sceneInfo = {
        ezzsteel: {
            title: { en: 'Ezzsteel · DRI Operations', ar: 'حديد عز · عمليات الاختزال المباشر' },
            detail: { en: 'MIDREX Technology · ABB System 800xA DCS', ar: 'تقنية MIDREX · نظام ABB System 800xA DCS' }
        },
        abuqir: {
            title: { en: 'Abu Qir Petroleum · Offshore Production', ar: 'أبو قير للبترول · تشغيل الإنتاج البحري' },
            detail: { en: 'Master Platform · DeltaV DCS/ICSS · Subsea Control', ar: 'المنصة الرئيسية · DeltaV DCS/ICSS · التحكم تحت سطح البحر' }
        },
        iicp: {
            title: { en: 'IICP · Chemical Processing', ar: 'IICP · تشغيل المعالجة الكيميائية' },
            detail: { en: 'HLP Chlorination · Absorption · Off-gas Treatment', ar: 'كلورة HLP · الامتصاص · معالجة الغازات' }
        }
    };

    let activeKey = 'ezzsteel';
    let renderer = null;
    let scene = null;
    let camera = null;
    let goldLight = null;
    let models = {};
    let activeModel = null;
    let rafId = 0;
    let inView = true;
    let hovered = false;
    let pointerX = 0;
    let pointerY = 0;
    let transitionStarted = 0;
    let reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = { start: performance.now(), last: 0 };

    function updateSceneLabels(key) {
        const data = sceneInfo[key] || sceneInfo.ezzsteel;
        if (titleEl) titleEl.textContent = data.title[lang];
        if (detailEl) detailEl.textContent = data.detail[lang];
        buttons.forEach(function (button) {
            const selected = button.getAttribute('data-scene-select') === key;
            button.classList.toggle('is-active', selected);
            button.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
        hero.setAttribute('data-active-scene', key);
    }

    function selectScene(key, immediate) {
        if (!sceneInfo[key]) return;
        activeKey = key;
        updateSceneLabels(key);
        if (!models[key]) return;

        Object.keys(models).forEach(function (name) {
            models[name].visible = name === key;
        });
        activeModel = models[key];
        const baseScale = activeModel.userData.baseScale || 1;
        activeModel.scale.setScalar(immediate ? baseScale : baseScale * 0.92);
        transitionStarted = immediate ? 0 : performance.now();
        if (renderer && scene && camera) renderer.render(scene, camera);
    }

    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            selectScene(button.getAttribute('data-scene-select'), false);
        });
    });
    updateSceneLabels(activeKey);

    if (!window.THREE || !stage) {
        hero.classList.add('hero-scene-fallback');
        return;
    }

    const THREE = window.THREE;

    function material(color, options) {
        return new THREE.MeshStandardMaterial(Object.assign({
            color: color,
            metalness: 0.58,
            roughness: 0.42
        }, options || {}));
    }

    function box(parent, x, y, z, sx, sy, sz, mat, rx, ry, rz) {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
        mesh.position.set(x, y, z);
        mesh.rotation.set(rx || 0, ry || 0, rz || 0);
        parent.add(mesh);
        return mesh;
    }

    function cylinder(parent, top, bottom, height, x, y, z, mat, segments) {
        const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, height, segments || 28), mat);
        mesh.position.set(x, y, z);
        parent.add(mesh);
        return mesh;
    }

    function horizontalTank(parent, radius, length, x, y, z, mat) {
        const mesh = cylinder(parent, radius, radius, length, x, y, z, mat, 28);
        mesh.rotation.z = Math.PI / 2;
        return mesh;
    }

    function ring(parent, radius, tube, x, y, z, mat) {
        const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 40), mat);
        mesh.rotation.x = Math.PI / 2;
        mesh.position.set(x, y, z);
        parent.add(mesh);
        return mesh;
    }

    function pipe(parent, points, radius, mat) {
        const curve = new THREE.CatmullRomCurve3(points.map(function (p) {
            return new THREE.Vector3(p[0], p[1], p[2]);
        }));
        const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, radius || 0.035, 8, false), mat);
        parent.add(mesh);
        return curve;
    }

    function addFlow(parent, points, color, count, size, speed) {
        const curve = pipe(parent, points, 0.025, material(color, {
            color: color,
            emissive: color,
            emissiveIntensity: 0.28,
            metalness: 0.2,
            roughness: 0.32
        }));
        const particleMaterial = new THREE.MeshBasicMaterial({ color: color });
        const particles = [];
        for (let i = 0; i < count; i++) {
            const particle = new THREE.Mesh(new THREE.SphereGeometry(size || 0.055, 10, 10), particleMaterial);
            particle.userData.noBlueprint = true;
            parent.add(particle);
            particles.push({ mesh: particle, phase: i / count });
        }
        return function (time) {
            particles.forEach(function (item) {
                const progress = (item.phase + time * speed) % 1;
                item.mesh.position.copy(curve.getPointAt(progress));
            });
        };
    }

    function addBlueprintEdges(root) {
        const edgeMaterials = [];
        root.traverse(function (object) {
            if (!object.isMesh || !object.geometry || object.userData.noBlueprint) return;
            const type = object.geometry.type || '';
            if (type === 'SphereGeometry' || type === 'PlaneGeometry') return;
            const edgeMaterial = new THREE.LineBasicMaterial({
                color: 0x8bd7ee,
                transparent: true,
                opacity: 0,
                depthTest: false
            });
            const edges = new THREE.LineSegments(new THREE.EdgesGeometry(object.geometry, 18), edgeMaterial);
            edges.renderOrder = 5;
            object.add(edges);
            edgeMaterials.push(edgeMaterial);
        });
        root.userData.blueprintMaterials = edgeMaterials;
    }

    function createFoundation(root, width) {
        const foundation = material(0x142b43, { metalness: 0.78, roughness: 0.52 });
        const trim = material(0xc8a45d, { metalness: 0.76, roughness: 0.3, emissive: 0x3a2408, emissiveIntensity: 0.12 });
        cylinder(root, width, width, 0.13, 0, -1.72, 0, foundation, 48);
        ring(root, width * 0.94, 0.025, 0, -1.64, 0, trim);
        for (let i = 0; i < 4; i++) {
            const x = -width * 0.58 + i * width * 0.38;
            box(root, x, -1.62, -width * 0.62, 0.07, 0.08, 0.07, trim);
            box(root, x, -1.62, width * 0.62, 0.07, 0.08, 0.07, trim);
        }
    }

    function buildEzzsteel() {
        const root = new THREE.Group();
        const steel = material(0x607b94, { metalness: 0.82, roughness: 0.34 });
        const darkSteel = material(0x213e59, { metalness: 0.78, roughness: 0.4 });
        const gold = material(0xc8a45d, { metalness: 0.74, roughness: 0.28, emissive: 0x392606, emissiveIntensity: 0.16 });
        const cyan = material(0x46c2d8, { metalness: 0.46, roughness: 0.28, emissive: 0x0d5363, emissiveIntensity: 0.3 });
        const hot = material(0xef8a42, { color: 0xef8a42, transparent: true, opacity: 0.32, emissive: 0x8d310b, emissiveIntensity: 0.85, side: THREE.DoubleSide });
        createFoundation(root, 3.55);
        box(root, -1.85, -1.38, 0, 1.7, 0.25, 2.25, darkSteel);
        box(root, -1.85, -0.25, 0, 1.35, 2.0, 1.65, steel);
        box(root, -1.85, 0.82, 0, 1.48, 0.12, 1.78, gold);
        for (let i = 0; i < 3; i++) {
            cylinder(root, 0.19, 0.22, 2.25 + i * 0.15, -2.3 + i * 0.43, 1.2 + i * 0.08, -0.48, darkSteel, 18);
            ring(root, 0.2, 0.025, -2.3 + i * 0.43, 2.34 + i * 0.08, -0.48, gold);
        }
        // Shaft furnace shell and its structural rings.
        const shaft = cylinder(root, 0.68, 1.06, 3.35, 0.95, 0.02, 0, steel, 36);
        shaft.material = material(0x526d86, { metalness: 0.82, roughness: 0.32, side: THREE.DoubleSide, transparent: true, opacity: 0.84 });
        cylinder(root, 0.54, 0.79, 3.08, 0.95, 0.02, 0, hot, 32);
        ring(root, 0.83, 0.085, 0.95, -1.12, 0, darkSteel);
        ring(root, 0.75, 0.055, 0.95, 1.62, 0, gold);
        ring(root, 0.72, 0.04, 0.95, 0.8, 0, darkSteel);
        ring(root, 0.88, 0.035, 0.95, -0.12, 0, gold);
        cylinder(root, 0.47, 0.62, 0.52, 0.95, 1.98, 0, darkSteel, 28);
        cylinder(root, 0.62, 0.62, 0.14, 0.95, 2.31, 0, gold, 28);
        cylinder(root, 0.42, 0.52, 0.45, 0.95, -1.87, 0, darkSteel, 24);
        for (let i = 0; i < 12; i++) {
            const angle = (Math.PI * 2 * i) / 12;
            const x = 0.95 + Math.cos(angle) * 1.01;
            const z = Math.sin(angle) * 1.01;
            box(root, x, 0.02, z, 0.065, 3.3, 0.075, darkSteel, 0, -angle, 0);
        }
        // Reformer, burner chamber, stacks and process-gas connections.
        box(root, -2.0, -0.24, 0.95, 1.45, 2.1, 1.05, darkSteel);
        box(root, -2.0, 0.05, 1.5, 1.18, 1.18, 0.055, steel);
        for (let i = 0; i < 5; i++) {
            const x = -2.48 + i * 0.24;
            cylinder(root, 0.075, 0.075, 1.7, x, 0.33, 1.56, gold, 12);
            cylinder(root, 0.11, 0.11, 0.18, x, 1.27, 1.56, darkSteel, 12);
        }
        cylinder(root, 0.16, 0.2, 1.45, -2.32, 1.62, 0.75, steel, 18);
        cylinder(root, 0.16, 0.2, 1.75, -1.72, 1.77, 0.75, steel, 18);
        ring(root, 0.18, 0.025, -2.32, 2.18, 0.75, gold);
        pipe(root, [[-1.55, 0.7, 0.1], [-0.95, 1.15, 0.1], [-0.05, 1.3, 0.1], [0.4, 1.63, 0.08]], 0.07, gold);
        pipe(root, [[-1.4, -0.62, 0.9], [-0.45, -0.8, 0.7], [0.2, -0.8, 0.2], [0.45, -0.55, 0]], 0.065, cyan);
        pipe(root, [[-2.3, -0.9, -0.3], [-2.2, -0.9, -0.8], [-1.1, -0.9, -0.8], [-0.55, -0.42, -0.6]], 0.045, steel);
        const flows = [];
        flows.push(addFlow(root, [[-1.8, 1.15, 1.55], [-1.3, 1.15, 1.2], [-0.2, 1.35, 0.6], [0.72, 1.45, 0.25]], 0x59d7e7, 11, 0.052, 0.12));
        flows.push(addFlow(root, [[0.45, -0.65, 0.2], [-0.2, -0.9, 0.25], [-1.0, -0.75, 0.6], [-1.6, -0.45, 1.2]], 0xc8a45d, 8, 0.045, 0.1));
        const pellets = [];
        const pelletMaterial = material(0xa8b6c3, { metalness: 0.32, roughness: 0.72 });
        for (let i = 0; i < 13; i++) {
            const angle = i * 2.399;
            const pellet = new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 1), pelletMaterial);
            pellet.position.set(0.95 + Math.cos(angle) * 0.37, -1.05 + (i * 0.27) % 2.35, Math.sin(angle) * 0.37);
            pellet.userData.noBlueprint = true;
            root.add(pellet);
            pellets.push({ mesh: pellet, phase: i / pellets.length });
        }
        root.userData.update = function (time) {
            flows.forEach(function (update) { update(time); });
            pellets.forEach(function (item) {
                item.mesh.position.y = 1.25 - ((time * 0.52 + item.phase) % 1) * 2.35;
            });
        };
        return root;
    }

    function buildAbuQir() {
        const root = new THREE.Group();
        const steel = material(0x6887a0, { metalness: 0.78, roughness: 0.38 });
        const dark = material(0x1a3853, { metalness: 0.72, roughness: 0.42 });
        const gold = material(0xc8a45d, { metalness: 0.72, roughness: 0.3 });
        const cyan = material(0x39b9d2, { metalness: 0.38, roughness: 0.26, emissive: 0x0d5267, emissiveIntensity: 0.28 });
        const water = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 5.4), new THREE.MeshStandardMaterial({
            color: 0x0b4867, transparent: true, opacity: 0.58, metalness: 0.24, roughness: 0.24, side: THREE.DoubleSide
        }));
        water.rotation.x = -Math.PI / 2;
        water.position.y = -1.34;
        root.add(water);
        createFoundation(root, 3.8);
        box(root, -0.1, 0.96, 0, 2.7, 0.22, 1.9, gold);
        box(root, -0.1, 1.31, 0, 2.48, 0.48, 1.72, dark);
        for (let x of [-1.05, 0.85]) {
            for (let z of [-0.7, 0.7]) {
                cylinder(root, 0.09, 0.12, 2.48, x, -0.25, z, steel, 16);
                cylinder(root, 0.15, 0.15, 0.12, x, 0.92, z, gold, 16);
                pipe(root, [[x, -1.18, z], [x, -0.4, z], [x, 0.45, z]], 0.035, dark);
            }
        }
        // Main processing modules and separators.
        box(root, -0.55, 1.78, -0.28, 0.95, 0.72, 0.82, steel);
        box(root, 0.55, 1.67, 0.28, 0.82, 0.55, 0.72, dark);
        horizontalTank(root, 0.28, 1.35, -0.15, 2.12, 0.58, steel);
        ring(root, 0.29, 0.035, -0.15, 2.12, -0.1, gold);
        cylinder(root, 0.14, 0.18, 1.28, 0.93, 2.07, -0.5, steel, 18);
        cylinder(root, 0.14, 0.18, 1.55, 1.04, 2.0, 0.45, dark, 18);
        // Flare stack and crane silhouette.
        cylinder(root, 0.045, 0.075, 2.1, 1.12, 2.05, 0.84, steel, 14);
        pipe(root, [[1.12, 3.08, 0.84], [1.52, 3.26, 0.84], [1.66, 3.55, 0.84]], 0.035, gold);
        box(root, -1.08, 2.05, -0.72, 0.08, 1.45, 0.08, gold, 0, 0, 0.3);
        box(root, -0.7, 2.65, -0.72, 0.9, 0.055, 0.055, gold);
        // Two remote unmanned platforms.
        [-2.7, 2.62].forEach(function (x, index) {
            box(root, x, 0.48, 0.15, 1.05, 0.14, 0.85, gold);
            box(root, x, 0.76, 0.15, 0.68, 0.42, 0.55, index ? steel : dark);
            for (let z of [-0.16, 0.46]) {
                cylinder(root, 0.055, 0.075, 1.68, x - 0.36, -0.45, z, steel, 12);
                cylinder(root, 0.055, 0.075, 1.68, x + 0.36, -0.45, z, steel, 12);
            }
            cylinder(root, 0.09, 0.11, 0.7, x + 0.13, 1.28, 0.15, gold, 12);
        });
        // Four subsea wellheads and their flowlines.
        const wellXs = [-1.75, -0.65, 0.55, 1.65];
        wellXs.forEach(function (x, index) {
            cylinder(root, 0.18, 0.24, 0.42, x, -1.17, -1.25, dark, 14);
            box(root, x, -0.88, -1.25, 0.34, 0.18, 0.34, gold);
            cylinder(root, 0.055, 0.055, 0.38, x, -0.59, -1.25, steel, 12);
            ring(root, 0.15, 0.025, x, -0.74, -1.25, cyan);
            pipe(root, [[x, -1.15, -1.25], [x, -1.2, -0.65], [x * 0.65, -1.18, -0.1], [-0.1, -0.8, 0.3]], 0.045, cyan);
        });
        pipe(root, [[-2.7, -0.95, -0.1], [-1.9, -1.05, 0.35], [-0.5, -0.93, 0.3], [0.25, -0.55, 0.1], [0.25, 0.9, 0.1]], 0.065, gold);
        pipe(root, [[2.62, -0.95, -0.1], [1.8, -1.05, 0.6], [0.85, -0.82, 0.6], [0.8, 0.9, 0.2]], 0.055, cyan);
        const flows = [];
        flows.push(addFlow(root, [[-1.75, -0.88, -1.25], [-1.55, -1.18, -0.65], [-0.6, -1.05, 0.1], [0.1, -0.48, 0.2], [0.1, 0.95, 0.2]], 0x48d1e2, 12, 0.05, 0.09));
        flows.push(addFlow(root, [[1.65, -0.88, -1.25], [1.45, -1.15, -0.5], [0.85, -0.82, 0.15], [0.85, 0.96, 0.15]], 0xc8a45d, 8, 0.045, 0.1));
        root.userData.update = function (time) {
            flows.forEach(function (update) { update(time); });
            water.position.y = -1.34 + (reducedMotion ? 0 : Math.sin(time * 0.8) * 0.018);
        };
        return root;
    }

    function buildIICP() {
        const root = new THREE.Group();
        const steel = material(0x69849b, { metalness: 0.78, roughness: 0.38 });
        const dark = material(0x1b3853, { metalness: 0.74, roughness: 0.42 });
        const gold = material(0xc8a45d, { metalness: 0.75, roughness: 0.29 });
        const cyan = material(0x46c8c0, { metalness: 0.35, roughness: 0.28, emissive: 0x0c5c59, emissiveIntensity: 0.32 });
        const fluid = material(0x31aeb4, { transparent: true, opacity: 0.28, side: THREE.DoubleSide, metalness: 0.1, roughness: 0.28 });
        createFoundation(root, 3.7);
        box(root, 0, -1.36, 0, 5.8, 0.22, 2.45, dark);
        // Chlorination reactor and connected absorption columns.
        cylinder(root, 0.52, 0.64, 2.45, -0.65, -0.12, 0.1, steel, 30);
        cylinder(root, 0.43, 0.52, 1.55, -0.65, -0.15, 0.1, fluid, 28);
        ring(root, 0.57, 0.055, -0.65, -1.02, 0.1, gold);
        ring(root, 0.51, 0.045, -0.65, 0.95, 0.1, gold);
        cylinder(root, 0.38, 0.45, 2.85, 1.35, 0.08, -0.25, dark, 28);
        cylinder(root, 0.31, 0.34, 1.5, 1.35, -0.05, -0.25, fluid, 24);
        ring(root, 0.42, 0.05, 1.35, -1.24, -0.25, gold);
        ring(root, 0.4, 0.04, 1.35, 1.48, -0.25, gold);
        cylinder(root, 0.28, 0.32, 2.35, -2.05, -0.12, -0.42, steel, 26);
        ring(root, 0.33, 0.04, -2.05, -1.18, -0.42, gold);
        ring(root, 0.31, 0.04, -2.05, 0.94, -0.42, gold);
        // Storage tanks, pumps and transfer skids.
        cylinder(root, 0.56, 0.56, 1.12, 2.45, -0.72, 0.68, steel, 28);
        cylinder(root, 0.56, 0.56, 0.12, 2.45, -0.1, 0.68, gold, 28);
        cylinder(root, 0.43, 0.43, 0.92, 2.4, -0.78, -0.85, dark, 28);
        cylinder(root, 0.43, 0.43, 0.1, 2.4, -0.27, -0.85, gold, 28);
        box(root, -0.15, -1.12, 1.12, 1.4, 0.42, 0.55, dark);
        for (let i = 0; i < 3; i++) {
            cylinder(root, 0.2, 0.2, 0.24, -0.55 + i * 0.42, -0.79, 1.15, gold, 18);
            cylinder(root, 0.07, 0.07, 0.38, -0.55 + i * 0.42, -0.49, 1.15, steel, 14);
        }
        // Pipe rack and process connections.
        for (let x of [-1.9, -0.7, 0.6, 1.8]) {
            box(root, x, 0.85, 1.2, 0.065, 1.7, 0.065, gold);
        }
        box(root, 0, 1.66, 1.2, 4.25, 0.08, 0.08, dark);
        pipe(root, [[-0.65, 1.1, 0.1], [-0.65, 1.38, 0.1], [0.4, 1.38, 0.1], [1.05, 1.35, -0.2]], 0.065, gold);
        pipe(root, [[1.35, 1.5, -0.25], [1.95, 1.5, -0.25], [2.15, 0.25, 0.35], [2.45, -0.15, 0.65]], 0.055, cyan);
        pipe(root, [[-2.05, 1.05, -0.42], [-2.05, 1.45, -0.42], [-1.35, 1.45, -0.1], [-0.7, 1.15, 0.1]], 0.05, steel);
        pipe(root, [[-0.55, -1.0, 0.2], [0.2, -1.0, 0.35], [1.25, -0.85, 0.45], [2.4, -0.65, 0.68]], 0.055, gold);
        const flows = [];
        flows.push(addFlow(root, [[-2.05, 1.05, -0.42], [-1.85, 1.4, -0.3], [-1.1, 1.35, 0.05], [-0.6, 1.1, 0.1]], 0x55d9e5, 9, 0.047, 0.1));
        flows.push(addFlow(root, [[-0.65, -0.9, 0.15], [0.15, -0.96, 0.3], [1.2, -0.82, 0.45], [2.35, -0.65, 0.68]], 0xc8a45d, 10, 0.045, 0.095));
        root.userData.update = function (time) {
            flows.forEach(function (update) { update(time); });
        };
        return root;
    }

    function initialize() {
        try {
            renderer = new THREE.WebGLRenderer({
                canvas: canvas,
                alpha: true,
                antialias: true,
                powerPreference: 'low-power'
            });
            renderer.setClearColor(0x000000, 0);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 700 ? 1.15 : 1.55));
            if (THREE.ACESFilmicToneMapping) {
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 1.16;
            }
            if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;

            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
            camera.position.set(0.25, 2.05, 11.8);
            camera.lookAt(0, 0.15, 0);

            scene.add(new THREE.HemisphereLight(0xb9d8eb, 0x081a2d, 1.9));
            const keyLight = new THREE.DirectionalLight(0xe5f1ff, 2.2);
            keyLight.position.set(-4.5, 6.5, 6);
            scene.add(keyLight);
            const rimLight = new THREE.DirectionalLight(0x4b9db5, 1.3);
            rimLight.position.set(5, 3, -5);
            scene.add(rimLight);
            goldLight = new THREE.PointLight(0xc8a45d, 0.3, 13);
            goldLight.position.set(2.6, 2.4, 3.2);
            scene.add(goldLight);

            const grid = new THREE.GridHelper(13, 26, 0x7893aa, 0x405b75);
            grid.position.y = -1.79;
            grid.material.transparent = true;
            grid.material.opacity = 0.13;
            scene.add(grid);

            models.ezzsteel = buildEzzsteel();
            models.abuqir = buildAbuQir();
            models.iicp = buildIICP();

            Object.keys(models).forEach(function (key) {
                const model = models[key];
                model.position.set(window.innerWidth <= 700 ? 0.05 : 1.55, 0.02, 0);
                model.userData.baseScale = window.innerWidth <= 700 ? 0.7 : (window.innerWidth <= 1024 ? 0.88 : 1);
                model.scale.setScalar(model.userData.baseScale);
                addBlueprintEdges(model);
                model.visible = false;
                scene.add(model);
            });

            hero.classList.add('hero-scene-ready');
            selectScene(activeKey, true);
            resize();
            if (!reducedMotion) startLoop();
            else renderer.render(scene, camera);

            if ('ResizeObserver' in window) {
                const observer = new ResizeObserver(resize);
                observer.observe(stage);
            } else {
                window.addEventListener('resize', resize, { passive: true });
            }

            const visibilityObserver = new IntersectionObserver(function (entries) {
                inView = !!(entries[0] && entries[0].isIntersecting);
                if (inView && !reducedMotion) startLoop();
            }, { rootMargin: '120px' });
            visibilityObserver.observe(hero);

            canvas.addEventListener('webglcontextlost', function (event) {
                event.preventDefault();
                hero.classList.add('hero-scene-fallback');
            }, false);
        } catch (error) {
            hero.classList.add('hero-scene-fallback');
            if (window.console && console.warn) console.warn('[Hero scenes] WebGL initialization failed:', error);
        }
    }

    function resize() {
        if (!renderer || !camera || !stage) return;
        const width = Math.max(1, stage.clientWidth);
        const height = Math.max(1, stage.clientHeight);
        camera.aspect = width / height;
        camera.fov = window.innerWidth <= 700 ? 45 : 38;
        camera.position.z = window.innerWidth <= 700 ? 13.2 : (window.innerWidth <= 1024 ? 12.4 : 11.8);
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);

        Object.keys(models).forEach(function (key) {
            const model = models[key];
            const scale = window.innerWidth <= 700 ? 0.7 : (window.innerWidth <= 1024 ? 0.88 : 1);
            model.userData.baseScale = scale;
            if (model === activeModel && !transitionStarted) model.scale.setScalar(scale);
            model.position.x = window.innerWidth <= 700 ? 0.05 : (window.innerWidth <= 1024 ? 0.95 : 1.55);
        });
        if (renderer && scene && camera) renderer.render(scene, camera);
    }

    function setHover(value, x, y) {
        hovered = value && !reducedMotion;
        if (!spotlight) return;
        hero.classList.toggle('is-scene-hovered', hovered);
        if (hovered) {
            spotlight.style.setProperty('--spot-x', x + 'px');
            spotlight.style.setProperty('--spot-y', y + 'px');
        }
    }

    hero.addEventListener('pointermove', function (event) {
        if (event.pointerType === 'touch' || event.target.closest('.hero-scene-control')) {
            setHover(false, 0, 0);
            return;
        }
        const rect = hero.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        if (x < rect.width * 0.48) {
            setHover(false, 0, 0);
            return;
        }
        pointerX = (x / rect.width - 0.72) * 2;
        pointerY = (y / rect.height - 0.5) * 2;
        setHover(true, x, y);
    }, { passive: true });

    hero.addEventListener('pointerleave', function () {
        setHover(false, 0, 0);
    }, { passive: true });

    function startLoop() {
        if (rafId || reducedMotion || !renderer) return;
        const renderFrame = function (now) {
            rafId = 0;
            if (document.hidden || !inView) return;
            const elapsed = (now - clock.start) / 1000;
            const delta = clock.last ? Math.min(0.05, (now - clock.last) / 1000) : 0.016;
            clock.last = now;

            if (activeModel) {
                const base = activeModel.userData.baseScale || 1;
                if (transitionStarted) {
                    const p = Math.min(1, (now - transitionStarted) / 560);
                    const eased = 1 - Math.pow(1 - p, 3);
                    activeModel.scale.setScalar(base * (0.92 + 0.08 * eased));
                    if (p >= 1) transitionStarted = 0;
                }
                activeModel.rotation.y = Math.sin(elapsed * 0.22) * 0.055 + (hovered ? pointerX * 0.11 : 0);
                activeModel.rotation.x = (hovered ? -pointerY * 0.045 : 0) + Math.sin(elapsed * 0.3) * 0.012;
                activeModel.position.y = 0.02 + Math.sin(elapsed * 0.7) * 0.025;
                if (activeModel.userData.update) activeModel.userData.update(elapsed);
                const edgeTarget = hovered ? 0.7 : 0;
                (activeModel.userData.blueprintMaterials || []).forEach(function (mat) {
                    mat.opacity += (edgeTarget - mat.opacity) * Math.min(1, delta * 5);
                });
            }

            if (goldLight) goldLight.intensity += ((hovered ? 1.6 : 0.3) - goldLight.intensity) * Math.min(1, delta * 4);
            const targetZ = hovered ? 10.75 : (window.innerWidth <= 700 ? 13.2 : (window.innerWidth <= 1024 ? 12.4 : 11.8));
            camera.position.z += (targetZ - camera.position.z) * Math.min(1, delta * 3.5);
            camera.lookAt(0.25 + (hovered ? pointerX * 0.12 : 0), 0.15 + (hovered ? pointerY * 0.08 : 0), 0);
            renderer.render(scene, camera);
            rafId = requestAnimationFrame(renderFrame);
        };
        rafId = requestAnimationFrame(renderFrame);
    }

    document.addEventListener('visibilitychange', function () {
        if (!document.hidden && inView && !reducedMotion) startLoop();
    });

    initialize();
})();
