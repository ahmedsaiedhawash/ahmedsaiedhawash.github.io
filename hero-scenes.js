/* Interactive, procedural 3D scenes for the portfolio hero. */
(function () {
    'use strict';

    const hero = document.querySelector('[data-company-hero]');
    const canvas = document.getElementById('companySceneCanvas');
    if (!hero || !canvas) return;

    const stage = hero.querySelector('.hero-scene-stage');
    const buttons = Array.from(hero.querySelectorAll('[data-scene-select]'));
    const spotlight = hero.querySelector('.hero-scene-spotlight');

    const sceneInfo = { ezzsteel: true, abuqir: true, iicp: true };

    // Flat front-view MIDREX shaft furnace illustration for the Ezzsteel hero.
    const shaftGraphic = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    shaftGraphic.setAttribute('class', 'shaft-furnace-2d');
    shaftGraphic.setAttribute('viewBox', '0 0 500 1000');
    shaftGraphic.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    shaftGraphic.setAttribute('role', 'img');
    shaftGraphic.setAttribute('aria-label', 'Educational MIDREX shaft furnace simulation showing distributed descending iron oxide burden, ten-port bustle-gas injection, an upper top-gas collection header and outlet, cooling-gas circulation, and DRI discharge');
    shaftGraphic.innerHTML = `
        <defs>
            <linearGradient id="shaftHeat" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#10233a" stop-opacity=".72"/>
                <stop offset="42%" stop-color="#713b2c" stop-opacity=".64"/>
                <stop offset="76%" stop-color="#a64b24" stop-opacity=".76"/>
                <stop offset="100%" stop-color="#14263d" stop-opacity=".84"/>
            </linearGradient>
            <linearGradient id="shaftGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#e47737" stop-opacity="0"/>
                <stop offset="50%" stop-color="#f18a42" stop-opacity=".38"/>
                <stop offset="100%" stop-color="#e47737" stop-opacity="0"/>
            </linearGradient>
            <clipPath id="shaftInterior">
                <path d="M166 62 H334 V520 Q334 550 354 596 L270 938 H230 L146 596 Q166 550 166 520 Z"/>
                <path d="M190 10 H310 V34 L276 62 H224 L190 34 Z"/>
                <path d="M230 938 H270 V1000 H230 Z"/>
            </clipPath>
            <filter id="shaftBlur"><feGaussianBlur stdDeviation="12"/></filter>
        </defs>
        <path class="shaft-halo" d="M166 62 H334 V520 Q334 550 354 596 L270 938 H230 L146 596 Q166 550 166 520 Z" fill="#c8a45d" opacity=".12" filter="url(#shaftBlur)"/>
        <path d="M166 62 H334 V520 Q334 550 354 596 L270 938 H230 L146 596 Q166 550 166 520 Z" fill="url(#shaftHeat)" stroke="none"/>\n        <path d="M166 62 V520 Q166 550 146 596 L230 938 M270 938 L354 596 Q334 550 334 520 V62" fill="none" stroke="#7f9db4" stroke-opacity=".82" stroke-width="2.4"/>
        <g clip-path="url(#shaftInterior)">
            <rect x="135" y="60" width="230" height="880" fill="url(#shaftGlow)"/>
            <g class="shaft-zone-bands">
                <rect class="shaft-zone-reduction" x="135" y="236" width="230" height="282"/>
                <rect class="shaft-zone-transition" x="135" y="518" width="230" height="108"/>
                <rect class="shaft-zone-cooling" x="135" y="626" width="230" height="312"/>
                <path d="M145 518 H355 M145 626 H355" class="shaft-zone-divider"/>
            </g>
            <g class="shaft-material-flow" clip-path="url(#shaftInterior)" aria-label="Sixteen iron oxide pellets descend through the feed throat as a denser burden stream">
                <g class="shaft-material-pellet material-p1"><circle class="pellet-body" cx="226" cy="16" r="6.8"/><circle class="pellet-highlight" cx="224.2" cy="14.2" r="1.65"/><circle class="pellet-grain" cx="228.3" cy="18.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p2"><circle class="pellet-body" cx="242" cy="16" r="6.8"/><circle class="pellet-highlight" cx="240.2" cy="14.2" r="1.65"/><circle class="pellet-grain" cx="244.3" cy="18.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p3"><circle class="pellet-body" cx="258" cy="16" r="6.8"/><circle class="pellet-highlight" cx="256.2" cy="14.2" r="1.65"/><circle class="pellet-grain" cx="260.3" cy="18.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p4"><circle class="pellet-body" cx="274" cy="16" r="6.8"/><circle class="pellet-highlight" cx="272.2" cy="14.2" r="1.65"/><circle class="pellet-grain" cx="276.3" cy="18.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p5"><circle class="pellet-body" cx="225" cy="26" r="6.8"/><circle class="pellet-highlight" cx="223.2" cy="24.2" r="1.65"/><circle class="pellet-grain" cx="227.3" cy="28.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p6"><circle class="pellet-body" cx="241" cy="26" r="6.8"/><circle class="pellet-highlight" cx="239.2" cy="24.2" r="1.65"/><circle class="pellet-grain" cx="243.3" cy="28.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p7"><circle class="pellet-body" cx="259" cy="26" r="6.8"/><circle class="pellet-highlight" cx="257.2" cy="24.2" r="1.65"/><circle class="pellet-grain" cx="261.3" cy="28.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p8"><circle class="pellet-body" cx="275" cy="26" r="6.8"/><circle class="pellet-highlight" cx="273.2" cy="24.2" r="1.65"/><circle class="pellet-grain" cx="277.3" cy="28.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p9"><circle class="pellet-body" cx="224" cy="36" r="6.8"/><circle class="pellet-highlight" cx="222.2" cy="34.2" r="1.65"/><circle class="pellet-grain" cx="226.3" cy="38.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p10"><circle class="pellet-body" cx="240" cy="36" r="6.8"/><circle class="pellet-highlight" cx="238.2" cy="34.2" r="1.65"/><circle class="pellet-grain" cx="242.3" cy="38.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p11"><circle class="pellet-body" cx="260" cy="36" r="6.8"/><circle class="pellet-highlight" cx="258.2" cy="34.2" r="1.65"/><circle class="pellet-grain" cx="262.3" cy="38.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p12"><circle class="pellet-body" cx="276" cy="36" r="6.8"/><circle class="pellet-highlight" cx="274.2" cy="34.2" r="1.65"/><circle class="pellet-grain" cx="278.3" cy="38.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p13"><circle class="pellet-body" cx="225" cy="46" r="6.8"/><circle class="pellet-highlight" cx="223.2" cy="44.2" r="1.65"/><circle class="pellet-grain" cx="227.3" cy="48.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p14"><circle class="pellet-body" cx="242" cy="46" r="6.8"/><circle class="pellet-highlight" cx="240.2" cy="44.2" r="1.65"/><circle class="pellet-grain" cx="244.3" cy="48.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p15"><circle class="pellet-body" cx="258" cy="46" r="6.8"/><circle class="pellet-highlight" cx="256.2" cy="44.2" r="1.65"/><circle class="pellet-grain" cx="260.3" cy="48.3" r="1.15"/></g>
                <g class="shaft-material-pellet material-p16"><circle class="pellet-body" cx="275" cy="46" r="6.8"/><circle class="pellet-highlight" cx="273.2" cy="44.2" r="1.65"/><circle class="pellet-grain" cx="277.3" cy="48.3" r="1.15"/></g>
            </g>
            <g class="shaft-gas-distributor" aria-label="Bustle gas enters a circumferential distributor and rises through ten evenly spaced injection nozzles across the reduction zone">
                <path class="distributor-main" d="M166 370 H334"/>
                <path class="distributor-nozzle" d="M182 370 V352 M197 370 V356 M212 370 V352 M227 370 V356 M242 370 V352 M257 370 V356 M272 370 V352 M287 370 V356 M302 370 V352 M318 370 V356"/>
                <path class="distributor-cap" d="M176 370 H188 M191 370 H203 M206 370 H218 M221 370 H233 M236 370 H248 M251 370 H263 M266 370 H278 M281 370 H293 M296 370 H308 M312 370 H324"/>
                <g class="shaft-gas-jets">
                    <circle class="shaft-reducing-gas-jet" cx="166" cy="370" r="3.4"><animateMotion dur="4.1s" begin="0s" repeatCount="indefinite" path="M0 0 H16 V-16 L11 -120 L12 -196"/></circle>
                    <circle class="shaft-reducing-gas-jet" cx="166" cy="370" r="3.1"><animateMotion dur="4.3s" begin="-0.53s" repeatCount="indefinite" path="M0 0 H31 V-12 L31 -128 L31 -204"/></circle>
                    <circle class="shaft-reducing-gas-jet" cx="166" cy="370" r="3.1"><animateMotion dur="4.5s" begin="-1.06s" repeatCount="indefinite" path="M0 0 H46 V-12 L51 -136 L50 -212"/></circle>
                    <circle class="shaft-reducing-gas-jet" cx="166" cy="370" r="3.4"><animateMotion dur="4.7s" begin="-1.59s" repeatCount="indefinite" path="M0 0 H61 V-16 L56 -120 L69 -220"/></circle>
                    <circle class="shaft-reducing-gas-jet" cx="166" cy="370" r="3.1"><animateMotion dur="4.1s" begin="-2.12s" repeatCount="indefinite" path="M0 0 H76 V-12 L76 -128 L72 -196"/></circle>
                    <circle class="shaft-reducing-gas-jet" cx="166" cy="370" r="3.1"><animateMotion dur="4.3s" begin="-2.65s" repeatCount="indefinite" path="M0 0 H91 V-12 L96 -136 L91 -204"/></circle>
                    <circle class="shaft-reducing-gas-jet" cx="166" cy="370" r="3.4"><animateMotion dur="4.5s" begin="-3.18s" repeatCount="indefinite" path="M0 0 H106 V-16 L101 -120 L110 -212"/></circle>
                    <circle class="shaft-reducing-gas-jet" cx="166" cy="370" r="3.1"><animateMotion dur="4.7s" begin="-3.71s" repeatCount="indefinite" path="M0 0 H121 V-12 L121 -128 L129 -220"/></circle>
                    <circle class="shaft-reducing-gas-jet" cx="166" cy="370" r="3.1"><animateMotion dur="4.1s" begin="-4.24s" repeatCount="indefinite" path="M0 0 H136 V-12 L141 -136 L132 -196"/></circle>
                    <circle class="shaft-reducing-gas-jet" cx="166" cy="370" r="3.4"><animateMotion dur="4.3s" begin="-4.77s" repeatCount="indefinite" path="M0 0 H152 V-16 L147 -120 L152 -204"/></circle>
                </g>
            </g>
            <g class="shaft-cooling-gas-system" aria-label="Cooling gas enters a ten-nozzle lower distributor, rises through the cooling zone, and is drawn into a matching ten-port upper collector">
                <g class="shaft-cooling-gas-collector" data-shaft-cooling-collector="167,680">
                    <path class="cooling-collector-main" d="M166 680 H334"/>
                    <path class="cooling-collector-ports" d="M182 680 V704 M197 680 V704 M212 680 V704 M227 680 V704 M242 680 V704 M257 680 V704 M272 680 V704 M287 680 V704 M302 680 V704 M318 680 V704"/>
                    <path class="cooling-collector-mouths" d="M176 704 H188 M191 704 H203 M206 704 H218 M221 704 H233 M236 704 H248 M251 704 H263 M266 704 H278 M281 704 H293 M296 704 H308 M312 704 H324"/>
                    <text class="cooling-collector-label" x="250" y="662" text-anchor="middle">COOLING GAS COLLECTOR</text>
                </g>
                <g class="shaft-cooling-gas-distributor" data-shaft-cooling-distributor="294,840">
                    <path class="cooling-distributor-main" d="M166 840 H334"/>
                    <path class="cooling-distributor-nozzles" d="M182 840 V822 M197 840 V826 M212 840 V822 M227 840 V826 M242 840 V822 M257 840 V826 M272 840 V822 M287 840 V826 M302 840 V822 M318 840 V826"/>
                    <path class="cooling-distributor-caps" d="M176 840 H188 M191 840 H203 M206 840 H218 M221 840 H233 M236 840 H248 M251 840 H263 M266 840 H278 M281 840 H293 M296 840 H308 M312 840 H324"/>
                </g>
                <g class="shaft-cooling-gas-particles" aria-label="Ten evenly spaced cooling-gas particles rise continuously through matching segmented injection paths">
                    <circle class="shaft-cooling-gas-particle" cx="294" cy="840" r="3.4"><animateMotion dur="4.1s" begin="0s" repeatCount="indefinite" path="M0 0 H-112 V-16 L-108 -120 L-112 -160"/></circle>
                    <circle class="shaft-cooling-gas-particle" cx="294" cy="840" r="3.1"><animateMotion dur="4.3s" begin="-0.53s" repeatCount="indefinite" path="M0 0 H-97 V-12 L-97 -128 L-97 -160"/></circle>
                    <circle class="shaft-cooling-gas-particle" cx="294" cy="840" r="3.1"><animateMotion dur="4.5s" begin="-1.06s" repeatCount="indefinite" path="M0 0 H-82 V-12 L-78 -136 L-82 -160"/></circle>
                    <circle class="shaft-cooling-gas-particle" cx="294" cy="840" r="3.4"><animateMotion dur="4.7s" begin="-1.59s" repeatCount="indefinite" path="M0 0 H-67 V-16 L-71 -120 L-67 -160"/></circle>
                    <circle class="shaft-cooling-gas-particle" cx="294" cy="840" r="3.1"><animateMotion dur="4.1s" begin="-2.12s" repeatCount="indefinite" path="M0 0 H-52 V-12 L-52 -128 L-52 -160"/></circle>
                    <circle class="shaft-cooling-gas-particle" cx="294" cy="840" r="3.1"><animateMotion dur="4.3s" begin="-2.65s" repeatCount="indefinite" path="M0 0 H-37 V-12 L-33 -136 L-37 -160"/></circle>
                    <circle class="shaft-cooling-gas-particle" cx="294" cy="840" r="3.4"><animateMotion dur="4.5s" begin="-3.18s" repeatCount="indefinite" path="M0 0 H-22 V-16 L-26 -120 L-22 -160"/></circle>
                    <circle class="shaft-cooling-gas-particle" cx="294" cy="840" r="3.1"><animateMotion dur="4.7s" begin="-3.71s" repeatCount="indefinite" path="M0 0 H-7 V-12 L-7 -128 L-7 -160"/></circle>
                    <circle class="shaft-cooling-gas-particle" cx="294" cy="840" r="3.1"><animateMotion dur="4.1s" begin="-4.24s" repeatCount="indefinite" path="M0 0 H8 V-12 L12 -136 L8 -160"/></circle>
                    <circle class="shaft-cooling-gas-particle" cx="294" cy="840" r="3.4"><animateMotion dur="4.3s" begin="-4.77s" repeatCount="indefinite" path="M0 0 H24 V-16 L20 -120 L24 -160"/></circle>
                </g>
            </g>
            <g class="shaft-top-gas-collector" aria-label="Top gas rises from the upper burden into a raised distributed collection header connected to the top gas outlet">
                <path class="collector-main" d="M174 156 H334"/>
                <path class="collector-ports" d="M188 188 V156 M220 188 V156 M250 188 V156 M280 188 V156 M312 188 V156"/>
                <path class="collector-mouths" d="M181 188 H195 M213 188 H227 M243 188 H257 M273 188 H287 M305 188 H319"/>
                <text class="collector-label" x="250" y="138" text-anchor="middle">TOP GAS COLLECTOR</text>
            </g>
            <g class="shaft-zone-labels">
                <g class="shaft-zone-tag">
                    <rect x="178" y="244" width="144" height="29" rx="7"/>
                    <text x="250" y="263" text-anchor="middle">REDUCTION ZONE</text>
                </g>
                <g class="shaft-zone-tag shaft-transition-tag">
                    <rect x="178" y="551" width="144" height="29" rx="7"/>
                    <text x="250" y="570" text-anchor="middle">TRANSITION ZONE</text>
                </g>
                <g class="shaft-zone-tag shaft-cooling-tag">
                    <rect x="178" y="708" width="144" height="29" rx="7"/>
                    <text x="250" y="727" text-anchor="middle">COOLING ZONE</text>
                </g>
            </g>
        </g>
        <path d="M166 62 H334 V520 Q334 550 354 596 L270 938 H230 L146 596 Q166 550 166 520 Z" fill="none" stroke="#9bb5c8" stroke-opacity=".8" stroke-width="2.2"/>
        <g class="shaft-feed-equipment" data-shaft-feed-bin-open-top="true">
            <path d="M190 10 H310 V34 L276 62 H224 L190 34 Z" fill="#142b43" fill-opacity=".96" stroke="none"/>\n            <path d="M190 10 V34 L224 62 H276 L310 34 V10" fill="none" stroke="#c8a45d" stroke-width="2.6"/>
            <path class="shaft-feed-open-rim" d="M184 10 H210 M290 10 H316" fill="none" stroke="#c8a45d" stroke-width="2.6"/>
            <path d="M198 13 V31 M302 13 V31" fill="none" stroke="#8fa9bd" stroke-opacity=".46" stroke-width="1.2"/>
            <path d="M221 49 L234 62 H266 L279 49" fill="#c8a45d" fill-opacity=".14" stroke="#c8a45d" stroke-opacity=".62" stroke-width="1.2"/>
            <text class="shaft-bin-label" x="250" y="45" text-anchor="middle">FEED BIN</text>
            <g class="shaft-process-pipe shaft-pipe-ore" data-shaft-feed-connection="190,33" aria-hidden="true">
                <path class="shaft-pipe-shell" d="M120 33 H190"/>
                <path class="shaft-pipe-shadow" d="M120 33 H190"/>
                <path class="shaft-pipe-fluid" d="M120 33 H190"/>
            </g>

        </g>
        <g class="shaft-process-flows">
            <g class="shaft-flow-label">
                <rect x="8" y="314" width="126" height="44" rx="6"/>
                <text x="18" y="333">REDUCING GAS</text>
                <text x="18" y="349" class="shaft-label-secondary">H₂ + CO / BUSTLE</text>
            </g>
            <g class="shaft-process-pipe shaft-pipe-hot" data-shaft-wall-connection="reducing-gas|166,370" aria-hidden="true">
                <path class="shaft-pipe-shell" d="M134 370 H166"/>
                <path class="shaft-pipe-shadow" d="M134 370 H166"/>
                <path class="shaft-pipe-fluid" d="M134 370 H166"/>
            <circle class="shaft-flow-particle shaft-hot-particle" r="4">
                <animateMotion dur="2.4s" repeatCount="indefinite" path="M134 370 H166"/>
            </circle>
            </g>

            <g class="shaft-flow-label">
                <rect x="378" y="82" width="114" height="44" rx="6"/>
                <text x="388" y="101">TOP GAS</text>
                <text x="388" y="117" class="shaft-label-secondary">TO SCRUBBER</text>
            </g>
            <g class="shaft-process-pipe shaft-pipe-top" data-shaft-wall-connection="top-gas|334,156" aria-hidden="true">
                <path class="shaft-pipe-shell" d="M334 156 H492"/>
                <path class="shaft-pipe-shadow" d="M334 156 H492"/>
                <path class="shaft-pipe-fluid" d="M334 156 H492"/>
            <circle class="shaft-flow-particle shaft-top-particle" r="4">
                <animateMotion dur="3.2s" repeatCount="indefinite" path="M334 156 H492"/>
            </circle>
            <circle class="shaft-flow-particle shaft-top-particle" r="3.6">
                <animateMotion dur="3.2s" begin="-1.6s" repeatCount="indefinite" path="M334 156 H492"/>
            </circle>
            </g>

            <g class="shaft-flow-label">
                <rect x="8" y="590" width="126" height="44" rx="6"/>
                <text x="18" y="609">COOLING GAS</text>
                <text x="18" y="625" class="shaft-label-secondary">OUTLET</text>
            </g>
            <g class="shaft-process-pipe shaft-pipe-cool shaft-cooling-gas-outlet-pipe" data-shaft-wall-connection="cooling-gas-outlet|167,680" aria-hidden="true">
                <path class="shaft-pipe-shell" d="M167 680 H126"/>
                <path class="shaft-pipe-shadow" d="M167 680 H126"/>
                <path class="shaft-pipe-fluid" d="M167 680 H126"/>
            <circle class="shaft-flow-particle shaft-cool-particle" r="3.8">
                <animateMotion dur="2.8s" repeatCount="indefinite" path="M167 680 H126"/>
            </circle>
            </g>

            <g class="shaft-flow-label">
                <rect x="376" y="770" width="116" height="44" rx="6"/>
                <text x="386" y="789">COOLING GAS</text>
                <text x="386" y="805" class="shaft-label-secondary">INLET</text>
            </g>
            <g class="shaft-process-pipe shaft-pipe-cool shaft-cooling-gas-inlet-pipe" data-shaft-wall-connection="cooling-gas-inlet|294,840" aria-hidden="true">
                <path class="shaft-pipe-shell" d="M492 840 H294"/>
                <path class="shaft-pipe-shadow" d="M492 840 H294"/>
                <path class="shaft-pipe-fluid" d="M492 840 H294"/>
            <circle class="shaft-flow-particle shaft-cool-particle" r="3.8">
                <animateMotion dur="2.9s" repeatCount="indefinite" path="M492 840 H294"/>
            </circle>
            </g>

            <g class="shaft-flow-label shaft-dri-label">
                <rect x="292" y="937" width="200" height="46" rx="6"/>
                <text x="310" y="956">DRI</text>
                <text x="310" y="973" class="shaft-label-secondary">DISCHARGE</text>
            </g>
            <g class="shaft-process-pipe shaft-pipe-ore shaft-dri-discharge-pipe" data-shaft-wall-connection="dri-discharge|250,938" aria-hidden="true">
                <path class="shaft-pipe-shell" d="M250 938 V991"/>
                <path class="shaft-pipe-shadow" d="M250 938 V991"/>
                <path class="shaft-pipe-fluid" d="M250 938 V991"/>
            </g>
            <circle class="shaft-flow-particle shaft-dri-particle" r="3.8">
                <animateMotion dur="2.2s" repeatCount="indefinite" path="M250 938 V991"/>
            </circle>

        </g>
        <path d="M166 62 V520 Q166 550 146 596 M334 62 V520 Q334 550 354 596" fill="none" stroke="#c8a45d" stroke-opacity=".55" stroke-width="1"/>
        <g class="shaft-reaction-key">
            <rect x="371" y="260" width="122" height="151" rx="9"/>
            <text class="shaft-reaction-title" x="382" y="281">REDUCTION PATH</text>
            <circle cx="384" cy="302" r="4.5" class="shaft-stage-oxide"/>
            <text x="395" y="306">Fe₂O₃ → Fe₃O₄</text>
            <circle cx="384" cy="326" r="4.5" class="shaft-stage-magnetite"/>
            <text x="395" y="330">Fe₃O₄ → FeO</text>
            <circle cx="384" cy="350" r="4.5" class="shaft-stage-wustite"/>
            <text x="395" y="354">FeO → Fe</text>
            <circle cx="384" cy="374" r="4.5" class="shaft-stage-metallic"/>
            <text x="395" y="378">METALLIC DRI</text>
            <text class="shaft-reaction-note" x="382" y="398">O removed by H₂ / CO</text>
        </g>

        <path d="M230 938 V1000 M270 938 V1000" fill="none" stroke="#7f9db4" stroke-opacity=".5" stroke-width="2"/>
        <g class="shaft-top-gas-particles" fill="#b8eef2" opacity=".9" aria-label="Spent reducing gas rises at six distributed positions, enters the upper collector and flows to the top gas outlet">
            <circle class="shaft-top-gas-particle" cx="184" cy="220" r="3.1"><animateMotion dur="4.2s" begin="0s" repeatCount="indefinite" path="M0 0 V-32 V-32 H150"/></circle>
            <circle class="shaft-top-gas-particle" cx="212" cy="214" r="3.1"><animateMotion dur="4.5s" begin="-0.8s" repeatCount="indefinite" path="M0 0 V-26 V-32 H122"/></circle>
            <circle class="shaft-top-gas-particle" cx="240" cy="224" r="3.1"><animateMotion dur="4.8s" begin="-1.6s" repeatCount="indefinite" path="M0 0 V-36 V-32 H94"/></circle>
            <circle class="shaft-top-gas-particle" cx="268" cy="216" r="3.1"><animateMotion dur="4.3s" begin="-2.4s" repeatCount="indefinite" path="M0 0 V-28 V-32 H66"/></circle>
            <circle class="shaft-top-gas-particle" cx="296" cy="220" r="3.1"><animateMotion dur="4.6s" begin="-3.2s" repeatCount="indefinite" path="M0 0 V-32 V-32 H38"/></circle>
            <circle class="shaft-top-gas-particle" cx="320" cy="216" r="3.1"><animateMotion dur="4.9s" begin="-4s" repeatCount="indefinite" path="M0 0 V-28 V-32 H14"/></circle>
        </g>
    `;
    stage.insertBefore(shaftGraphic, canvas);

    // IICP and Abu Qir use the same flat SVG process-illustration system as MIDREX.
    function makeProcessGraphic(key, label, markup) {
        const graphic = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        graphic.setAttribute('class', 'hero-process-graphic process-scene-2d process-scene-' + key);
        graphic.setAttribute('viewBox', '0 0 500 1000');
        graphic.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        graphic.setAttribute('role', 'img');
        graphic.setAttribute('aria-label', label);
        graphic.innerHTML = markup;
        stage.insertBefore(graphic, canvas);
        return graphic;
    }

    const iicpGraphic = makeProcessGraphic('iicp',
        'IICP chlorination process illustration: heavy liquid paraffin feed, chlorine gas sparger, liquid reactor, CPs product outlet and collection vessel',
        `<defs><linearGradient id="iicp-vessel" x2="1"><stop stop-color="#10233a"/><stop offset=".5" stop-color="#28445d"/><stop offset="1" stop-color="#10233a"/></linearGradient><clipPath id="iicp-liquid"><rect x="157" y="260" width="186" height="500" rx="8"/></clipPath></defs>
        <g class="process-equipment"><rect x="150" y="190" width="200" height="600" rx="35" fill="url(#iicp-vessel)" stroke="#9bb5c8" stroke-width="4"/><ellipse cx="250" cy="195" rx="100" ry="22" fill="#1b354d" stroke="#c8a45d" stroke-width="3"/><ellipse cx="250" cy="785" rx="100" ry="22" fill="#142b43" stroke="#9bb5c8" stroke-width="3"/><rect x="158" y="405" width="184" height="355" fill="#bd8c45" opacity=".28" clip-path="url(#iicp-liquid)"/><path d="M158 405 Q205 392 250 405 T342 405" fill="none" stroke="#e6bc72" stroke-width="3"/><path d="M250 150 V190 M250 790 V840" class="process-pipe"/><path d="M185 625 H315" stroke="#c8a45d" stroke-width="8" stroke-linecap="round"/><path d="M185 625 V650 M215 625 V650 M250 625 V650 M285 625 V650 M315 625 V650" stroke="#e4c17c" stroke-width="5"/></g>
        <g class="process-label"><rect x="176" y="285" width="148" height="38" rx="7"/><text x="250" y="309" text-anchor="middle">HLP LIQUID</text></g>
        <g class="process-pipe-group"><path class="process-pipe" d="M35 320 H150"/><path class="process-flow flow-gold" d="M35 320 H150"/><text x="36" y="298">HLP FEED</text><path class="process-pipe" d="M250 70 V190"/><path class="process-flow flow-cyan" d="M250 70 V190"/><text x="270" y="105">CHLORINE GAS</text><path class="process-pipe" d="M350 710 H430 V810"/><path class="process-flow flow-gold" d="M350 710 H430 V810"/><text x="354" y="686">CPs PRODUCT</text><rect x="390" y="810" width="75" height="100" rx="14" fill="#142b43" stroke="#c8a45d" stroke-width="3"/><ellipse cx="427" cy="810" rx="37" ry="10" fill="#203c55" stroke="#c8a45d" stroke-width="2"/><text x="427" y="866" text-anchor="middle">CPs</text></g>
        <g class="process-bubbles"><circle cx="190" cy="600" r="6"/><circle cx="220" cy="560" r="4"/><circle cx="255" cy="590" r="7"/><circle cx="285" cy="535" r="5"/><circle cx="310" cy="610" r="4"/><circle cx="235" cy="500" r="5"/><circle cx="275" cy="470" r="4"/></g>
        <g class="process-label"><rect x="12" y="870" width="140" height="45" rx="7"/><text x="82" y="898" text-anchor="middle">CHLORINATION</text></g>`);
    const abuqirGraphic = makeProcessGraphic('abuqir',
        'Abu Qir offshore production illustration: master platform, two unmanned platforms, four subsea wells, gathering header, riser and export pipeline',
        `<path d="M0 420 H500" stroke="#55b8cf" stroke-width="4"/><path d="M0 425 Q65 412 125 425 T250 425 T375 425 T500 425 V1000 H0Z" fill="#17445d" opacity=".42"/><path d="M0 800 H500" stroke="#8299a8" stroke-width="3" stroke-dasharray="10 8"/><g class="process-equipment"><path d="M130 420 L150 230 H350 L370 420" fill="none" stroke="#a9bdca" stroke-width="8"/><rect x="115" y="170" width="270" height="60" rx="8" fill="#17334c" stroke="#c8a45d" stroke-width="3"/><rect x="160" y="105" width="180" height="65" rx="8" fill="#1b3a55" stroke="#9bb5c8" stroke-width="3"/><path d="M190 105 V70 H310 V105 M250 70 V30" fill="none" stroke="#c8a45d" stroke-width="5"/><path d="M145 230 V420 M355 230 V420" stroke="#c8a45d" stroke-width="5"/><text x="250" y="143" text-anchor="middle" fill="#f3e5c4" font-size="16">MASTER PLATFORM</text><rect x="18" y="330" width="72" height="50" rx="5" fill="#17334c" stroke="#c8a45d" stroke-width="3"/><rect x="410" y="330" width="72" height="50" rx="5" fill="#17334c" stroke="#c8a45d" stroke-width="3"/><text x="54" y="360" text-anchor="middle" fill="#f3e5c4" font-size="11">UNMANNED</text><text x="446" y="360" text-anchor="middle" fill="#f3e5c4" font-size="11">UNMANNED</text></g>
        <g class="process-wells"><g transform="translate(75 0)"><path d="M0 800 V870 M-18 870 H18 M-12 850 H12 M-10 830 H10" stroke="#c8a45d" stroke-width="5" fill="none"/><rect x="-13" y="858" width="26" height="24" fill="#19364f" stroke="#9bb5c8" stroke-width="2"/></g><g transform="translate(185 0)"><path d="M0 800 V870 M-18 870 H18 M-12 850 H12 M-10 830 H10" stroke="#c8a45d" stroke-width="5" fill="none"/><rect x="-13" y="858" width="26" height="24" fill="#19364f" stroke="#9bb5c8" stroke-width="2"/></g><g transform="translate(315 0)"><path d="M0 800 V870 M-18 870 H18 M-12 850 H12 M-10 830 H10" stroke="#c8a45d" stroke-width="5" fill="none"/><rect x="-13" y="858" width="26" height="24" fill="#19364f" stroke="#9bb5c8" stroke-width="2"/></g><g transform="translate(425 0)"><path d="M0 800 V870 M-18 870 H18 M-12 850 H12 M-10 830 H10" stroke="#c8a45d" stroke-width="5" fill="none"/><rect x="-13" y="858" width="26" height="24" fill="#19364f" stroke="#9bb5c8" stroke-width="2"/></g></g>
        <g class="process-pipe-group"><path class="process-pipe" d="M75 800 V750 H250 V420"/><path class="process-flow flow-cyan" d="M75 800 V750 H250 V420"/><path class="process-pipe" d="M185 800 V770 H250 M315 800 V770 H250 M425 800 V750 H250"/><path class="process-flow flow-cyan" d="M185 800 V770 H250 M315 800 V770 H250 M425 800 V750 H250"/><path class="process-pipe" d="M385 200 H470 V260"/><path class="process-flow flow-gold" d="M385 200 H470 V260"/><text x="385" y="285" fill="#e5d5ad">EXPORT</text><text x="250" y="930" text-anchor="middle" fill="#d7e6ef" font-size="16">4 SUBSEA WELLS · COMMON GATHERING HEADER</text></g>
        <g class="process-label"><rect x="165" y="455" width="170" height="42" rx="7"/><text x="250" y="482" text-anchor="middle">PRODUCTION RISER</text></g>
        <g class="process-bubbles"><circle cx="75" cy="810" r="5"/><circle cx="185" cy="815" r="5"/><circle cx="315" cy="810" r="5"/><circle cx="425" cy="815" r="5"/><circle cx="250" cy="700" r="5"/></g>`);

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
        buttons.forEach(function (button) {
            const selected = button.getAttribute('data-scene-select') === key;
            button.classList.toggle('is-active', selected);
            button.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
        hero.setAttribute('data-active-scene', key);
    }

    function applySceneScale(model, multiplier) {
        const factor = multiplier || 1;
        const base = model.userData.baseScale || 1;
        const portrait = window.innerWidth <= 700 ? model.userData.mobilePortraitScale : null;

        if (portrait) {
            model.scale.set(
                base * portrait.x * factor,
                base * portrait.y * factor,
                base * factor
            );
        } else {
            model.scale.setScalar(base * factor);
        }
    }

    let THREE = window.THREE || null;
    let threeScriptLoading = false;
    let pendingSceneKey = null;
    let initialized = false;
    let resizeObserver = null;

    function stopLoop() {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
    }

    function createSceneModel(key) {
        if (key === 'abuqir') return buildAbuQir();
        if (key === 'iicp') return buildIICP();
        return null;
    }

    function ensureThreeAndSelect(key) { selectScene(key, false); }

    function selectScene(key, immediate) {
        if (!sceneInfo[key]) return;
        activeKey = key;
        updateSceneLabels(key);
        hero.classList.toggle('is-ezzsteel-2d', key === 'ezzsteel');
        hero.classList.toggle('is-abuqir-2d', key === 'abuqir');
        hero.classList.toggle('is-iicp-2d', key === 'iicp');
        // All three career scenes are native SVG illustrations; no WebGL dependency.
        pendingSceneKey = null;
        stopLoop();
        Object.keys(models).forEach(function (name) { models[name].visible = false; });
        activeModel = null;
        transitionStarted = 0;
        if (renderer && scene && camera) renderer.render(scene, camera);
    }

    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
            ensureThreeAndSelect(button.getAttribute('data-scene-select'));
        });
    });
    updateSceneLabels(activeKey);
    hero.classList.add('is-ezzsteel-2d');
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
        // Cutaway shaft furnace: the open front reveals the moving burden and counter-current gas.
        const shaftGeometry = new THREE.CylinderGeometry(0.68, 1.06, 3.35, 48, 1, true, 0.95, 4.38);
        const shaftShell = new THREE.Mesh(shaftGeometry, material(0x526d86, {
            metalness: 0.82, roughness: 0.32, side: THREE.DoubleSide, transparent: true, opacity: 0.34
        }));
        shaftShell.position.set(0.95, 0.02, 0);
        shaftShell.renderOrder = 2;
        root.add(shaftShell);
        const furnaceGlow = cylinder(root, 0.62, 0.91, 3.02, 0.95, 0.02, 0, material(0xef8a42, {
            transparent: true, opacity: 0.12, emissive: 0x8d310b, emissiveIntensity: 0.5,
            side: THREE.DoubleSide, depthWrite: false
        }), 40);
        furnaceGlow.renderOrder = 1;
        ring(root, 0.83, 0.085, 0.95, -1.12, 0, darkSteel);
        ring(root, 0.75, 0.055, 0.95, 1.62, 0, gold);
        ring(root, 0.72, 0.04, 0.95, 0.8, 0, darkSteel);
        ring(root, 0.88, 0.035, 0.95, -0.12, 0, gold);
        ring(root, 0.77, 0.025, 0.95, 1.12, 0, cyan);
        ring(root, 0.91, 0.025, 0.95, -0.58, 0, cyan);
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
        // Pellets descend through visible reduction stages: oxide, wustite, then metallic DRI.
        const pellets = [];
        const pelletPalette = [0x9b6a58, 0x786d66, 0x515b62, 0xc8a45d];
        for (let i = 0; i < 36; i++) {
            const angle = i * 2.399;
            const radius = 0.18 + (i % 3) * 0.105;
            const pelletMat = material(pelletPalette[0], { metalness: 0.42, roughness: 0.66 });
            const pellet = new THREE.Mesh(new THREE.IcosahedronGeometry(0.068 + (i % 3) * 0.008, 1), pelletMat);
            pellet.position.set(0.95 + Math.cos(angle) * radius, -1.4 + (i * 0.41) % 2.85, Math.sin(angle) * radius);
            pellet.rotation.set(i * 0.31, i * 0.53, i * 0.19);
            pellet.userData.noBlueprint = true;
            root.add(pellet);
            pellets.push({ mesh: pellet, material: pelletMat, phase: i / 36, angle: angle, radius: radius });
        }

        // Reducing gas rises against the descending solid burden.
        const gasParticles = [];
        const gasMaterial = new THREE.MeshBasicMaterial({ color: 0x54d7e8 });
        for (let i = 0; i < 24; i++) {
            const particle = new THREE.Mesh(new THREE.SphereGeometry(0.035 + (i % 3) * 0.009, 8, 8), gasMaterial);
            particle.userData.noBlueprint = true;
            root.add(particle);
            gasParticles.push({ mesh: particle, phase: i / 24, angle: i * 2.17, radius: 0.2 + (i % 4) * 0.075 });
        }

        // Fine steam particles leave the furnace through the top gas outlet.
        const steamParticles = [];
        const steamMaterial = new THREE.MeshBasicMaterial({ color: 0x9de8ed, transparent: true, opacity: 0.48 });
        for (let i = 0; i < 10; i++) {
            const particle = new THREE.Mesh(new THREE.SphereGeometry(0.045 + (i % 2) * 0.018, 8, 8), steamMaterial.clone());
            particle.userData.noBlueprint = true;
            root.add(particle);
            steamParticles.push({ mesh: particle, phase: i / 10, angle: i * 2.4 });
        }

        root.userData.update = function (time) {
            flows.forEach(function (update) { update(time); });
            pellets.forEach(function (item) {
                const progress = (time * 0.115 + item.phase) % 1;
                const y = 1.42 - progress * 2.82;
                item.mesh.position.y = y;
                item.mesh.position.x = 0.95 + Math.cos(item.angle + progress * 0.65) * item.radius;
                item.mesh.position.z = Math.sin(item.angle + progress * 0.65) * item.radius;
                const stageIndex = y > 0.48 ? 0 : (y > -0.48 ? 1 : (y > -1.02 ? 2 : 3));
                item.material.color.setHex(pelletPalette[stageIndex]);
                item.mesh.rotation.x += 0.012;
                item.mesh.rotation.z += 0.009;
            });
            gasParticles.forEach(function (item) {
                const progress = (item.phase + time * 0.16) % 1;
                item.mesh.position.set(
                    0.95 + Math.cos(item.angle + time * 0.22) * item.radius,
                    -1.42 + progress * 2.78,
                    Math.sin(item.angle + time * 0.22) * item.radius
                );
            });
            steamParticles.forEach(function (item) {
                const progress = (item.phase + time * 0.12) % 1;
                item.mesh.position.set(
                    0.95 + Math.cos(item.angle) * (0.18 + progress * 0.16),
                    2.38 + progress * 0.72,
                    Math.sin(item.angle) * (0.18 + progress * 0.16)
                );
                item.mesh.material.opacity = 0.5 * (1 - progress);
                const scale = 0.65 + progress * 1.4;
                item.mesh.scale.setScalar(scale);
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
        const sea = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 5.8), new THREE.MeshStandardMaterial({
            color: 0x0b4867, transparent: true, opacity: 0.34, metalness: 0.2, roughness: 0.26, side: THREE.DoubleSide
        }));
        sea.rotation.x = -Math.PI / 2;
        sea.position.y = -0.35;
        root.add(sea);

        // Seabed cutaway: the four subsea Christmas-tree wellheads sit on the seabed.
        const seabed = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.22, 3.7), material(0x344b58, { roughness: 0.94, metalness: 0.04 }));
        seabed.position.set(0, -1.68, -0.05);
        root.add(seabed);
        box(root, 0, -1.53, -0.05, 8.15, 0.045, 3.65, material(0x6c6555, { roughness: 1, metalness: 0 }));

        // Main offshore production platform, clearly above the waterline.
        box(root, -0.55, 0.94, 0, 2.55, 0.2, 1.85, gold);
        box(root, -0.55, 1.27, 0, 2.36, 0.48, 1.68, dark);
        for (const x of [-1.48, 0.38]) {
            for (const z of [-0.68, 0.68]) {
                cylinder(root, 0.075, 0.105, 2.55, x, -0.31, z, steel, 16);
                cylinder(root, 0.13, 0.13, 0.13, x, 0.92, z, gold, 16);
            }
        }
        // Production modules, separator and flare.
        box(root, -0.98, 1.78, -0.28, 0.84, 0.7, 0.72, steel);
        box(root, -0.05, 1.7, 0.28, 0.76, 0.56, 0.68, dark);
        horizontalTank(root, 0.18, 1.47, -0.18, 1.92, 0.48, steel);
        ring(root, 0.25, 0.03, -0.18, 1.92, -0.18, gold);
        cylinder(root, 0.12, 0.15, 1.15, 0.72, 2.04, -0.48, steel, 18);
        pipe(root, [[0.72, 2.62, -0.48], [1.08, 2.82, -0.48], [1.22, 3.12, -0.48]], 0.032, gold);
        box(root, -1.35, 2.0, -0.72, 0.07, 1.25, 0.07, gold);
        box(root, -0.98, 2.58, -0.72, 0.82, 0.05, 0.05, gold);

        // Four separate subsea Christmas trees and flowlines below the seabed.
        const wellXs = [-2.7, -1.55, -0.4, 0.75];
        const wellZ = -0.82;
        const manifold = [];
        const flows = [];
        wellXs.forEach(function (x, index) {
            // Tree base, vertical valve body, bonnet and cross-shaped valve handles.
            box(root, x, -1.43, wellZ, 0.42, 0.12, 0.42, dark);
            cylinder(root, 0.105, 0.12, 0.42, x, -1.16, wellZ, gold, 16);
            cylinder(root, 0.075, 0.09, 0.3, x, -0.91, wellZ, steel, 14);
            box(root, x, -1.02, wellZ, 0.34, 0.075, 0.11, gold);
            cylinder(root, 0.045, 0.055, 0.18, x, -0.76, wellZ, gold, 12);
            pipe(root, [[x, -1.2, wellZ], [x, -1.2, -0.15], [x, -1.18, 0.35]], 0.038, cyan);
            manifold.push([x, -1.18, 0.35]);
            // Individual flowline joins the common subsea production header.
            flows.push(addFlow(root, [[x, -1.18, wellZ], [x, -1.18, -0.15], [x, -1.18, 0.35]], 0x48d1e2, 3, 0.032, 0.12));
        });

        // Common subsea header gathers all four wells and feeds one production riser.
        pipe(root, [[-2.7, -1.18, 0.35], [-1.55, -1.18, 0.35], [-0.4, -1.18, 0.35], [0.75, -1.18, 0.35]], 0.075, cyan);
        pipe(root, [[-0.98, -1.18, 0.35], [-0.98, -0.85, 0.35], [-0.98, -0.25, 0.35], [-0.98, 0.42, 0.35], [-0.98, 0.96, 0.35]], 0.085, gold);
        flows.push(addFlow(root, [[-0.98, -1.18, 0.35], [-0.98, -0.85, 0.35], [-0.98, -0.25, 0.35], [-0.98, 0.42, 0.35], [-0.98, 0.96, 0.35], [-0.72, 1.1, 0.2]], 0x48d1e2, 13, 0.045, 0.105));

        // Platform production export line runs toward a clearly separate onshore plant.
        const shore = material(0x687b83, { roughness: 0.92, metalness: 0.08 });
        box(root, 3.05, -1.42, 0.12, 2.25, 0.32, 2.6, shore);
        box(root, 3.05, -1.2, 0.12, 1.85, 0.12, 2.18, gold);
        box(root, 3.0, -0.62, 0.05, 1.0, 1.05, 0.82, steel);
        box(root, 3.55, -0.72, -0.42, 0.55, 0.85, 0.52, dark);
        cylinder(root, 0.13, 0.16, 1.05, 2.72, -0.55, 0.45, steel, 18);
        cylinder(root, 0.1, 0.12, 0.82, 3.36, -0.64, 0.42, gold, 16);
        // Export pipeline is elevated above the water and visibly terminates at the shore facility.
        pipe(root, [[0.72, 1.02, 0.55], [1.35, 0.58, 0.55], [2.05, 0.18, 0.55], [2.55, -0.55, 0.55], [2.78, -0.62, 0.55]], 0.065, gold);
        flows.push(addFlow(root, [[0.72, 1.02, 0.55], [1.35, 0.58, 0.55], [2.05, 0.18, 0.55], [2.55, -0.55, 0.55], [2.78, -0.62, 0.55]], 0xc8a45d, 10, 0.043, 0.1));

        // Small labels are 3D plaques, kept close to their corresponding equipment.
        box(root, -0.55, 2.22, 0.9, 1.35, 0.18, 0.06, dark);
        box(root, 3.02, 0.08, 1.18, 1.52, 0.18, 0.06, dark);
        root.userData.update = function (time) {
            flows.forEach(function (update) { update(time); });
            sea.position.y = -0.35 + (reducedMotion ? 0 : Math.sin(time * 0.8) * 0.012);
        };
        return root;
    }

    function buildIICP() {
        const root = new THREE.Group();
        const steel = material(0x69849b, { metalness: 0.78, roughness: 0.38 });
        const dark = material(0x1b3853, { metalness: 0.74, roughness: 0.42 });
        const gold = material(0xc8a45d, { metalness: 0.75, roughness: 0.29 });
        const cyan = material(0x46c8c0, { metalness: 0.35, roughness: 0.28, emissive: 0x0c5c59, emissiveIntensity: 0.32 });
        const hlp = material(0x9a7860, { metalness: 0.38, roughness: 0.58 });
        const product = material(0x45b9a6, { transparent: true, opacity: 0.34, side: THREE.DoubleSide, metalness: 0.08, roughness: 0.3 });
        createFoundation(root, 3.7);
        box(root, 0, -1.36, 0, 5.8, 0.22, 2.45, dark);

        // HLP chlorination reactor: visible vessel, internal liquid level and gas sparger.
        cylinder(root, 0.58, 0.66, 2.55, -0.72, -0.08, 0.1, steel, 32);
        cylinder(root, 0.49, 0.56, 1.62, -0.72, -0.2, 0.1, product, 30);
        ring(root, 0.63, 0.055, -0.72, -1.2, 0.1, gold);
        ring(root, 0.6, 0.045, -0.72, 1.195, 0.1, gold);
        // HLP feed enters the reactor; chlorine feed is a separate gas line into the sparger.
        pipe(root, [[-2.9, -0.82, 0.1], [-2.05, -0.82, 0.1], [-1.42, -0.82, 0.1], [-1.25, -0.72, 0.1]], 0.06, gold);
        const hlpFlow = addFlow(root, [[-2.9, -0.82, 0.1], [-2.05, -0.82, 0.1], [-1.42, -0.82, 0.1], [-1.25, -0.72, 0.1]], 0xc8a45d, 9, 0.043, 0.1);
        pipe(root, [[-0.72, 1.85, 0.1], [-0.72, 1.48, 0.1], [-0.72, 0.82, 0.1], [-0.72, 0.12, 0.1]], 0.052, cyan);
        const chlorineFlow = addFlow(root, [[-0.72, 1.85, 0.1], [-0.72, 1.48, 0.1], [-0.72, 0.82, 0.1], [-0.72, 0.12, 0.1]], 0x66dce8, 10, 0.038, 0.14);
        // Distributor ring and rising chlorine bubbles make gas injection into the liquid visible.
        pipe(root, [[-1.02, -0.68, 0.1], [-0.42, -0.68, 0.1]], 0.035, cyan);
        const bubbles = [];
        const bubbleMat = new THREE.MeshBasicMaterial({ color: 0x8be9ef, transparent: true, opacity: 0.8 });
        for (let i = 0; i < 13; i++) {
            const bubble = new THREE.Mesh(new THREE.SphereGeometry(0.035 + (i % 3) * 0.009, 8, 8), bubbleMat.clone());
            bubble.userData.noBlueprint = true;
            root.add(bubble);
            bubbles.push({ mesh: bubble, phase: i / 13, angle: i * 2.4 });
        }
        // HLP chlorination product is routed from the reactor to the CPs product line.
        pipe(root, [[-0.15, -0.55, 0.1], [0.35, -0.55, 0.1], [0.85, -0.62, 0.1], [1.52, -0.62, 0.1]], 0.07, gold);
        const cpFlow = addFlow(root, [[-0.15, -0.55, 0.1], [0.35, -0.55, 0.1], [0.85, -0.62, 0.1], [1.52, -0.62, 0.1]], 0x45b9a6, 12, 0.047, 0.11);

        // Downstream process equipment and product collection vessels.
        cylinder(root, 0.38, 0.44, 2.55, 1.55, 0.12, -0.25, dark, 28);
        cylinder(root, 0.31, 0.34, 1.5, 1.55, 0.0, -0.25, product, 24);
        ring(root, 0.43, 0.05, 1.55, -1.16, -0.25, gold);
        ring(root, 0.4, 0.04, 1.55, 1.4, -0.25, gold);
        cylinder(root, 0.28, 0.32, 2.25, 2.52, -0.16, -0.48, steel, 26);
        ring(root, 0.33, 0.04, 2.52, -1.28, -0.48, gold);
        ring(root, 0.31, 0.04, 2.52, 0.96, -0.48, gold);
        cylinder(root, 0.5, 0.5, 1.0, 2.5, -0.76, 0.72, steel, 28);
        ring(root, 0.52, 0.04, 2.5, -0.24, 0.72, gold);
        // Product transfer pipe links reactor outlet to downstream separator/storage.
        pipe(root, [[1.52, -0.62, 0.1], [1.8, -0.62, 0.1], [2.05, -0.42, -0.12], [2.05, -0.18, -0.3]], 0.065, cyan);
        const productFlow = addFlow(root, [[1.52, -0.62, 0.1], [1.8, -0.62, 0.1], [2.05, -0.42, -0.12], [2.05, -0.18, -0.3]], 0x45b9a6, 9, 0.043, 0.1);

        // Pipe rack, supports and simplified process connections.
        for (const x of [-1.9, -0.7, 0.6, 1.8]) box(root, x, 0.85, 1.2, 0.065, 1.7, 0.065, gold);
        box(root, 0, 1.66, 1.2, 4.25, 0.08, 0.08, dark);
        box(root, -0.72, 2.12, 0.86, 1.48, 0.18, 0.06, dark);
        box(root, -2.35, -0.35, 0.82, 1.2, 0.18, 0.06, dark);
        box(root, 1.9, -0.9, 0.95, 1.35, 0.18, 0.06, dark);

        root.userData.update = function (time) {
            hlpFlow(time);
            chlorineFlow(time);
            cpFlow(time);
            productFlow(time);
            bubbles.forEach(function (item) {
                const progress = (item.phase + time * 0.18) % 1;
                item.mesh.position.set(
                    -0.72 + Math.cos(item.angle + time * 0.35) * (0.08 + progress * 0.18),
                    -0.88 + progress * 1.45,
                    0.1 + Math.sin(item.angle + time * 0.35) * 0.12
                );
                item.mesh.material.opacity = 0.78 * (1 - progress * 0.45);
            });
        };
        return root;
    }

    function initialize() {
        if (initialized) return Boolean(renderer);
        if (!THREE || !stage || !canvas) return false;
        try {
            renderer = new THREE.WebGLRenderer({
                canvas: canvas,
                alpha: true,
                antialias: true,
                powerPreference: 'low-power'
            });
            renderer.setClearColor(0x000000, 0);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 700 ? 1.25 : 1.55));
            if (THREE.ACESFilmicToneMapping) {
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 1.16;
            }
            if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;

            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
            camera.position.set(0.15, 1.72, 9.4);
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

            initialized = true;
            hero.classList.add('hero-scene-ready');
            resize();

            if ('ResizeObserver' in window) {
                resizeObserver = new ResizeObserver(resize);
                resizeObserver.observe(stage);
            } else {
                window.addEventListener('resize', resize, { passive: true });
            }

            const visibilityObserver = new IntersectionObserver(function (entries) {
                inView = !!(entries[0] && entries[0].isIntersecting);
                if (inView && !reducedMotion && activeModel) startLoop();
                else if (!inView) stopLoop();
            }, { rootMargin: '120px' });
            visibilityObserver.observe(hero);

            canvas.addEventListener('webglcontextlost', function (event) {
                event.preventDefault();
                stopLoop();
                activeModel = null;
                hero.classList.add('hero-scene-fallback');
                activeKey = 'ezzsteel';
                updateSceneLabels('ezzsteel');
                hero.classList.add('is-ezzsteel-2d');
            }, false);
            return true;
        } catch (error) {
            stopLoop();
            if (renderer) renderer.dispose();
            renderer = null;
            initialized = false;
            hero.classList.add('hero-scene-fallback');
            if (window.console && console.warn) console.warn('[Hero scenes] WebGL initialization failed:', error);
            return false;
        }
    }

    function resize() {
        if (!renderer || !camera || !stage) return;
        const width = Math.max(1, stage.clientWidth);
        const height = Math.max(1, stage.clientHeight);
        const isMobile = window.innerWidth <= 700;
        camera.aspect = width / height;
        camera.fov = isMobile ? 46 : 38;
        camera.position.z = isMobile ? 9.4 : (window.innerWidth <= 1024 ? 12.4 : 11.8);
        camera.lookAt(isMobile ? 0 : 0.25, 0.15, 0);
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);

        Object.keys(models).forEach(function (key) {
            const model = models[key];
            model.userData.baseScale = isMobile ? 1 : (window.innerWidth <= 1024 ? 0.88 : 1);
            if (model === activeModel && !transitionStarted) applySceneScale(model);
            model.position.x = isMobile ? 0 : (window.innerWidth <= 1024 ? 0.95 : 1.55);
        });
        if (activeModel && renderer && scene && camera) renderer.render(scene, camera);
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
        if (rafId || reducedMotion || !renderer || !activeModel) return;
        const renderFrame = function (now) {
            rafId = 0;
            if (document.hidden || !inView || !activeModel) return;
            const elapsed = (now - clock.start) / 1000;
            const delta = clock.last ? Math.min(0.05, (now - clock.last) / 1000) : 0.016;
            clock.last = now;

            if (activeModel) {
                if (transitionStarted) {
                    const p = Math.min(1, (now - transitionStarted) / 560);
                    const eased = 1 - Math.pow(1 - p, 3);
                    applySceneScale(activeModel, 0.92 + 0.08 * eased);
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
            const targetZ = hovered ? 10.75 : (window.innerWidth <= 700 ? 9.4 : (window.innerWidth <= 1024 ? 12.4 : 11.8));
            camera.position.z += (targetZ - camera.position.z) * Math.min(1, delta * 3.5);
            camera.lookAt((window.innerWidth <= 700 ? 0 : 0.25) + (hovered ? pointerX * 0.12 : 0), 0.15 + (hovered ? pointerY * 0.08 : 0), 0);
            renderer.render(scene, camera);
            rafId = requestAnimationFrame(renderFrame);
        };
        rafId = requestAnimationFrame(renderFrame);
    }

    document.addEventListener('visibilitychange', function () {
        if (!document.hidden && inView && !reducedMotion && activeModel) startLoop();
    });

})();