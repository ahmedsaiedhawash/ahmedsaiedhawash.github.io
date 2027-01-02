// Localized portfolio content renderer.

(function () {
    'use strict';

    // Resolve the active locale and content source.
    const LANG = (document.documentElement.lang || 'en').split('-')[0];

    // Map supported locales to their content files.
    const DATA_FILES = {
        en: 'data-en.json',
        ar: 'data-ar.json'
    };

    const DATA_FILE = DATA_FILES[LANG] || DATA_FILES.en;

    // SVG icon registry.
    const CONTACT_ICONS = {
        facebook: '<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
        github: '<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
        email: '<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
        phone: '<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>'
    };

    // Utility functions.
    function getNestedValue(obj, path) {
        return path.split('.').reduce((acc, key) => {
            return (acc && acc[key] !== undefined) ? acc[key] : undefined;
        }, obj);
    }

    function escapeHtml(str) {
        if (str === undefined || str === null) return '';
        return String(str).replace(/[&<>"']/g, function (m) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
        });
    }

    // Rendering lifecycle.
    async function render() {
        let dict;

        try {
            const res = await fetch(`${DATA_FILE}?v=20270102-full-audit-01`, { cache: "no-store" });
            if (!res.ok) throw new Error(`Failed to load ${DATA_FILE}`);
            dict = await res.json();
        } catch (err) {
            console.error(`[Renderer] Error loading ${DATA_FILE}:`, err);
            return; // نحتفظ بالمحتوى الأصلي في HTML
        }

        if (!dict) return;

        try {
            applyMeta(dict);
            populateStatic(dict);
            populateHero(dict);
            populateAbout(dict);
            populateCareer(dict);
            populateCertifications(dict);
            populateEducation(dict);
            populateSkills(dict);
            populateProjects(dict);
            populateContact(dict);
            populateFooter(dict);

            // Reinitialize interactive components.
            reinitLightbox();
            reinitReveal();

            // The static HTML fallback remains active until the locale data renders successfully.
            document.documentElement.classList.remove('no-js');

            // Update the footer year.
            const yearEl = document.getElementById('currentYear');
            if (yearEl) yearEl.textContent = new Date().getFullYear();

            // Dispatch the content-rendered event.
            document.dispatchEvent(new CustomEvent('dataRendered', { detail: { lang: LANG, file: DATA_FILE } }));
        } catch (err) {
            console.error('[Renderer] Error rendering data:', err);
        }
    }

    // Meta
    function applyMeta(dict) {
        if (!dict.meta) return;
        if (dict.meta.lang) document.documentElement.lang = dict.meta.lang;
        if (dict.meta.dir) document.documentElement.dir = dict.meta.dir;
        if (dict.meta.title) document.title = dict.meta.title;

        const desc = document.querySelector('meta[name="description"]');
        if (desc && dict.meta.description) desc.setAttribute('content', dict.meta.description);

        const themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor && dict.meta.theme_color) themeColor.setAttribute('content', dict.meta.theme_color);

        const keywords = document.querySelector('meta[name="keywords"]');
        if (keywords && dict.meta.keywords) keywords.setAttribute('content', dict.meta.keywords);
    }

    // Static text and attribute bindings.
    function populateStatic(dict) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const value = getNestedValue(dict, key);
            if (value !== undefined) el.textContent = value;
        });

        document.querySelectorAll('[data-i18n-attr]').forEach(el => {
            const attrs = el.getAttribute('data-i18n-attr').split('|');
            attrs.forEach(pair => {
                const parts = pair.split(':');
                if (parts.length !== 2) return;
                const attr = parts[0].trim();
                const key = parts[1].trim();
                const value = getNestedValue(dict, key);
                if (value !== undefined) el.setAttribute(attr, value);
            });
        });
    }

    // Hero section.
    function populateHero(dict) {
        const h = dict.hero;
        if (!h) return;

        const nameEl = document.querySelector('[data-hero-name]');
        if (nameEl && h.name_line1 && h.name_line2) {
            nameEl.innerHTML = `${escapeHtml(h.name_line1)} <span>${escapeHtml(h.name_line2)}</span>`;
        }
    }

    // Professional profile section.
    function populateAbout(dict) {
        const a = dict.about;
        if (!a) return;

        const parasContainer = document.querySelector('[data-about-paragraphs]');
        if (parasContainer && Array.isArray(a.paragraphs)) {
            parasContainer.innerHTML = a.paragraphs
                .map(p => `<p>${escapeHtml(p)}</p>`)
                .join('');
        }

    }

    // Experience timeline.
    function populateCareer(dict) {
        const c = dict.career;
        if (!c) return;

        const container = document.querySelector('[data-career-items]');
        if (!container || !Array.isArray(c.items)) return;

        const readMoreLabel = LANG === 'ar' ? 'عرض التفاصيل' : 'View details';
        const closeLabel = LANG === 'ar' ? 'إغلاق' : 'Close';

        container.innerHTML = c.items.map((item, index) => {
            const listHtml = (Array.isArray(item.list) && item.list.length)
                ? `<ul class="experience-list">${item.list.map(li => `<li>${escapeHtml(li)}</li>`).join('')}</ul>`
                : '';

            const tagsHtml = (Array.isArray(item.tags) && item.tags.length)
                ? `<div class="tags">${item.tags.map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>`
                : '';

            const hasDetails = Boolean(listHtml || tagsHtml);
            const dialogId = `experience-dialog-${index}`;
            const titleId = `experience-dialog-title-${index}`;
            const backgroundImage = escapeHtml(item.bg || '');
            const description = escapeHtml(item.description);

            return `
                <article class="timeline-item reveal experience-bg"
                    style="--bg-img: url('images/${backgroundImage}');">
                    <div class="timeline-dot" aria-hidden="true"></div>
                    <div class="timeline-content">
                        <div class="timeline-header">
                            <div>
                                <div class="timeline-date">${escapeHtml(item.date)}</div>
                                <h3>${escapeHtml(item.job_title)}</h3>
                                <h4>${escapeHtml(item.company)}</h4>
                            </div>
                            <img src="images/${escapeHtml(item.logo)}" alt="${escapeHtml(item.logo_alt)}" class="company-logo" loading="lazy" width="160" height="80">
                        </div>
                        <p class="experience-summary">${description}</p>
                        ${hasDetails ? `<button class="experience-details-trigger" type="button" aria-haspopup="dialog" aria-controls="${dialogId}">
                            <span>${readMoreLabel}</span><span class="experience-details-arrow" aria-hidden="true">↗</span>
                        </button>` : ''}
                    </div>
                    ${hasDetails ? `<dialog class="experience-dialog" id="${dialogId}" aria-labelledby="${titleId}">
                        <div class="experience-dialog-content">
                            <button class="experience-dialog-close" type="button" aria-label="${closeLabel}">×</button>
                            <div class="experience-dialog-header">
                                <div class="timeline-date">${escapeHtml(item.date)}</div>
                                <h3 id="${titleId}">${escapeHtml(item.job_title)}</h3>
                                <h4>${escapeHtml(item.company)}</h4>
                            </div>
                            <p class="experience-dialog-description">${description}</p>
                            ${listHtml}${tagsHtml}
                        </div>
                    </dialog>` : ''}
                </article>
            `;
        }).join('');

        reinitExperienceDialogs(container);
    }

    // Accessible full-detail dialogs keep every collapsed experience card the same size.
    function reinitExperienceDialogs(container) {
        container.querySelectorAll('.experience-details-trigger').forEach(trigger => {
            const dialogId = trigger.getAttribute('aria-controls');
            const dialog = document.getElementById(dialogId);
            if (!dialog) return;

            const closeButton = dialog.querySelector('.experience-dialog-close');
            const closeDialog = () => {
                if (typeof dialog.close === 'function') {
                    dialog.close();
                } else {
                    dialog.removeAttribute('open');
                }
            };

            trigger.addEventListener('click', () => {
                if (typeof dialog.showModal === 'function') {
                    dialog.showModal();
                } else {
                    dialog.setAttribute('open', '');
                }
            });

            if (closeButton) closeButton.addEventListener('click', closeDialog);

            dialog.addEventListener('click', event => {
                if (event.target === dialog) closeDialog();
            });
        });
    }

    // Certification cards.
    function populateCertifications(dict) {
        const c = dict.certifications;
        if (!c) return;

        const container = document.querySelector('[data-cert-items]');
        if (!container || !Array.isArray(c.items)) return;

        container.innerHTML = c.items.map(item => `
            <article class="cert-card reveal">
                <div class="cert-head">
                    <div class="cert-icon">
                        <img src="images/${escapeHtml(item.logo)}" alt="${escapeHtml(item.logo_alt)}" loading="lazy">
                    </div>
                    <div>
                        <h3>${escapeHtml(item.title)}</h3>
                        <p>${escapeHtml(item.issuer)}</p>
                        <small>${escapeHtml(item.date)}</small>
                    </div>
                </div>
                <div class="cert-preview" role="button" tabindex="0" aria-label="${escapeHtml(item.image_alt)}">
                    <img src="images/${escapeHtml(item.image)}" alt="${escapeHtml(item.image_alt)}" loading="lazy">
                    <span class="cert-zoom">🔍</span>
                </div>
            </article>
        `).join('');
    }

    // Education section.
    function populateEducation(dict) {
        const e = dict.education;
        if (!e) return;

        const container = document.querySelector('[data-education]');
        if (!container) return;

        container.innerHTML = `
            <div class="education-year">${escapeHtml(e.year)}</div>
            <div>
                <h3>${escapeHtml(e.degree)}</h3>
                <h4>${escapeHtml(e.field)}</h4>
                <p>${escapeHtml(e.school)}</p>
                <div class="education-stats">
                    ${(e.stats || []).map(s => `<span>${escapeHtml(s)}</span>`).join('')}
                </div>
            </div>
        `;
    }

    // Technical skills.
    function populateSkills(dict) {
        const s = dict.skills;
        if (!s) return;

        const container = document.querySelector('[data-skills-grid]');
        if (!container || !Array.isArray(s.groups)) return;

        container.innerHTML = s.groups.map(g => `
            <div class="skill-group reveal">
                <h3>${escapeHtml(g.title)}</h3>
                <div class="skill-list">
                    ${(g.items || []).map(item => `<span>${escapeHtml(item)}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    // Selected projects.
    function populateProjects(dict) {
        const p = dict.projects;
        if (!p || !Array.isArray(p.items)) return;
        const container = document.querySelector('[data-project-items]');
        if (!container) return;
        container.innerHTML = p.items.map(item => `
            <article class="project-card reveal">
                <p class="project-context">${escapeHtml(item.context)}</p>
                <h3>${escapeHtml(item.title)}</h3>
                <p class="project-description">${escapeHtml(item.description)}</p>
                <ul class="project-highlights">${(item.highlights || []).map(point => `<li>${escapeHtml(point)}</li>`).join('')}</ul>
                ${item.note ? `<p class="project-note">${escapeHtml(item.note)}</p>` : ''}
            </article>
        `).join('');
    }

    // Contact links.
    function populateContact(dict) {
        const c = dict.contact;
        if (!c) return;

        const container = document.querySelector('[data-contact-items]');
        if (container && Array.isArray(c.items)) {
            // Enforce a consistent contact order and exclude deprecated channels.
            
            const contactOrder = ["linkedin", "github", "email", "phone", "facebook"];
            const orderedItems = contactOrder
                .map(platform => c.items.find(item => item.platform === platform))
                .filter(Boolean);

            container.innerHTML = orderedItems.map(item => {
                const rawHref = String(item.href || '').trim();
                const isAllowed = /^(https?:\/\/|mailto:|tel:)/i.test(rawHref);
                if (!isAllowed) return '';
                const isExternal = /^https?:\/\//i.test(rawHref);
                const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';

                return `
                    <a href="${escapeHtml(rawHref)}"${targetAttrs}
                       class="contact-card contact-${escapeHtml(item.platform)} reveal"
                       aria-label="${escapeHtml(item.title)}: ${escapeHtml(item.value)}">
                        <span class="contact-icon" aria-hidden="true">${CONTACT_ICONS[item.platform] || ''}</span>
                        <div>
                            <h3>${escapeHtml(item.title)}</h3>
                            <p>${escapeHtml(item.value)}</p>
                        </div>
                    </a>
                `;
            }).join('');
        }

        if (c.whatsapp) {
            const t = document.querySelector('[data-whatsapp-title]');
            const d = document.querySelector('[data-whatsapp-desc]');
            const b = document.querySelector('[data-whatsapp-btn]');
            const link = document.querySelector('[data-whatsapp-link]');
            const tooltip = document.querySelector('[data-whatsapp-tooltip]');
            const floatLink = document.querySelector('.floating-whatsapp');

            if (t) t.textContent = c.whatsapp.title;
            if (d) d.textContent = c.whatsapp.description;
            if (b) b.textContent = c.whatsapp.button;
            if (link) link.setAttribute('href', c.whatsapp.href);
            if (floatLink) floatLink.setAttribute('href', c.whatsapp.href);
            if (tooltip) tooltip.textContent = c.whatsapp.tooltip;
        }
    }

    // Footer content.
    function populateFooter(dict) {
        const f = dict.footer;
        if (!f) return;

        const copyright = document.querySelector('[data-footer-copyright]');
        const tagline = document.querySelector('[data-footer-tagline]');
        if (copyright) copyright.textContent = f.copyright;
        if (tagline) tagline.textContent = f.tagline;
    }

    // Certificate lightbox integration.
    function reinitLightbox() {
        if (typeof window.reinitCertificateLightbox === 'function') {
            window.reinitCertificateLightbox();
        }
    }

    // Scroll-reveal observer integration.
    function reinitReveal() {
        const els = document.querySelectorAll('.reveal');
        if (!els.length) return;

        if (!('IntersectionObserver' in window)) {
            els.forEach(el => el.classList.add('revealed'));
            return;
        }

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        els.forEach(el => {
            if (!el.classList.contains('revealed')) observer.observe(el);
        });
    }

    // Initialize the renderer.
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render);
    } else {
        render();
    }

    // Expose renderer diagnostics for development tools.
    window.__renderer = { render, getNestedValue, DATA_FILE, LANG };
})();