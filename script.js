// Core portfolio interactions.

(function () {
    'use strict';

    // Remove the no-JavaScript state once enhancements are active.
    document.documentElement.classList.remove("no-js");

    // Persist the active locale.
    (function saveLangPreference() {
        try {
            const currentLang = (document.documentElement.lang || 'en').split('-')[0];
            localStorage.setItem('preferred-lang', currentLang);
        } catch (e) { }
    })();

    // Scroll-aware glass navigation.
    const siteHeader = document.querySelector('.header');
    const updateHeaderState = () => {
        if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });

    // Responsive navigation menu.
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', navLinks.classList.contains('active') ? 'true' : 'false');
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.focus();
            }
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', (e) => {
            if (
                navLinks.classList.contains('active') &&
                !navLinks.contains(e.target) &&
                !menuToggle.contains(e.target)
            ) {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Footer year.
    const currentYear = document.getElementById('currentYear');
    if (currentYear) currentYear.textContent = new Date().getFullYear();

    // Scroll progress indicator.
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollTop = window.scrollY;
                    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
                    progressBar.style.width = progress + '%';
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    // Scroll-aware navigation state.
    const sections = document.querySelectorAll('section[id]');
    const navigationLinks = document.querySelectorAll('.nav-links a');

    if (sections.length && navigationLinks.length) {
        let navTicking = false;
        window.addEventListener('scroll', () => {
            if (!navTicking) {
                window.requestAnimationFrame(() => {
                    let currentSection = '';
                    sections.forEach(section => {
                        const sectionTop = section.offsetTop - 120;
                        const sectionHeight = section.offsetHeight;
                        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                            currentSection = section.getAttribute('id');
                        }
                    });
                    navigationLinks.forEach(link => {
                        const isActive = link.getAttribute('href') === `#${currentSection}`;
                        link.classList.toggle('active', isActive);
                        if (isActive) link.setAttribute('aria-current', 'page');
                        else link.removeAttribute('aria-current');
                    });
                    navTicking = false;
                });
                navTicking = true;
            }
        }, { passive: true });
    }

    // Back-to-top control.
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        let bttTicking = false;
        window.addEventListener('scroll', () => {
            if (!bttTicking) {
                window.requestAnimationFrame(() => {
                    backToTop.classList.toggle('visible', window.scrollY > 600);
                    bttTicking = false;
                });
                bttTicking = true;
            }
        }, { passive: true });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Intersection-based reveal animations.
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    // Certificate preview lightbox.
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxCounter = document.getElementById('lightboxCounter');

    let previews = [];
    let currentIndex = 0;
    let lastLightboxTrigger = null;

    function refreshPreviews() {
        previews = Array.from(document.querySelectorAll('.cert-preview'));
    }

    function getImageFromPreview(preview) {
        return preview ? preview.querySelector('img') : null;
    }

    function updateLightbox(index) {
        if (!previews.length || !lightboxImage) return;
        currentIndex = (index + previews.length) % previews.length;
        const img = getImageFromPreview(previews[currentIndex]);
        if (!img) return;

        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt || 'Certificate preview';

        if (lightboxCounter) {
            lightboxCounter.textContent = `${currentIndex + 1} / ${previews.length}`;
        }

        const many = previews.length > 1;
        if (lightboxPrev) lightboxPrev.style.display = many ? 'grid' : 'none';
        if (lightboxNext) lightboxNext.style.display = many ? 'grid' : 'none';
    }

    function openLightbox(index, trigger) {
        if (!lightbox || !lightboxImage) return;
        lastLightboxTrigger = trigger || document.activeElement;
        updateLightbox(index);
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (lightboxClose) lightboxClose.focus();
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') lastLightboxTrigger.focus();
        lastLightboxTrigger = null;
    }

    function showNext() { updateLightbox(currentIndex + 1); }
    function showPrev() { updateLightbox(currentIndex - 1); }

    function bindPreviewEvents() {
        previews.forEach((preview, index) => {
            const img = getImageFromPreview(preview);
            if (!img) return;

            if (preview.dataset.bound === 'true') return;
            preview.dataset.bound = 'true';
            preview.setAttribute('role', 'button');
            preview.setAttribute('tabindex', '0');
            if (!preview.hasAttribute('aria-label')) preview.setAttribute('aria-label', img.alt || 'Open certificate preview');

            preview.addEventListener('click', () => openLightbox(index, preview));
            preview.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(index, preview);
                }
            });
        });
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxNext) lightboxNext.addEventListener('click', showNext);
    if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); showNext(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); showPrev(); }
        if (e.key === 'Tab') {
            const focusable = Array.from(lightbox.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])'))
                .filter(el => !el.disabled && el.getClientRects().length);
            if (!focusable.length) { e.preventDefault(); lightbox.focus(); return; }
            const first = focusable[0], last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    window.reinitCertificateLightbox = function () {
        refreshPreviews();
        bindPreviewEvents();
        applyCertificateOrientation();
    };

    function applyCertificateOrientation() {
        document.querySelectorAll('.cert-preview img').forEach(img => {
            if (img.dataset.orientationBound === 'true') return;
            img.dataset.orientationBound = 'true';

            const applyOrientation = () => {
                const preview = img.closest('.cert-preview');
                if (!preview || !img.naturalWidth || !img.naturalHeight) return;

                const ratio = img.naturalWidth / img.naturalHeight;
                preview.classList.remove('preview-portrait', 'preview-landscape', 'preview-square');

                if (ratio < 0.9) preview.classList.add('preview-portrait');
                else if (ratio > 1.1) preview.classList.add('preview-landscape');
                else preview.classList.add('preview-square');
            };

            if (img.complete && img.naturalWidth) {
                applyOrientation();
            } else {
                img.addEventListener('load', applyOrientation);
                img.addEventListener('error', () => {
                    const preview = img.closest('.cert-preview');
                    if (preview) preview.classList.add('preview-error');
                });
            }
        });
    }

    refreshPreviews();
    bindPreviewEvents();
    applyCertificateOrientation();

    // Floating WhatsApp control.
    const floatingWhatsapp = document.querySelector('.floating-whatsapp');
    if (floatingWhatsapp) {
        floatingWhatsapp.style.opacity = '0';
        floatingWhatsapp.style.transform = 'scale(0.5)';
        floatingWhatsapp.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';

        setTimeout(() => {
            floatingWhatsapp.style.opacity = '1';
            floatingWhatsapp.style.transform = 'scale(1)';
        }, 1200);
    }

    // Contact form submission.
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const formStatus = document.getElementById('formStatus');
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.textContent : 'Send';

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Validate required fields before submission.
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            // Reject submissions flagged by the honeypot field.
            const honeypot = contactForm.querySelector('input[name="botcheck"]');
            if (honeypot && honeypot.checked) return;

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = LANG_TEXT().sending;
            }
            contactForm.setAttribute('aria-busy', 'true');
            if (formStatus) {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }

            try {
                const formData = new FormData(contactForm);
                const res = await fetch(contactForm.action || 'https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                if (!res.ok) throw new Error(`Contact service returned HTTP ${res.status}`);
                const result = await res.json();

                if (result.success) {
                    if (formStatus) {
                        formStatus.textContent = LANG_TEXT().success;
                        formStatus.classList.add('success');
                    }
                    contactForm.reset();
                } else {
                    throw new Error(result.message || 'Submission failed');
                }
            } catch (err) {
                console.error('[Contact Form]', err);
                if (formStatus) {
                    formStatus.textContent = LANG_TEXT().error;
                    formStatus.classList.add('error');
                }
            } finally {
                contactForm.removeAttribute('aria-busy');
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            }
        });
    }

    function LANG_TEXT() {
        const lang = (document.documentElement.lang || 'en').split('-')[0];
        if (lang === 'ar') {
            return {
                sending: 'جارٍ الإرسال...',
                success: 'تم إرسال رسالتك بنجاح! سأرد عليك قريباً.',
                error: 'حدث خطأ أثناء الإرسال. يرجى المحاولة لاحقاً أو التواصل عبر واتساب.'
            };
        }
        return {
            sending: 'Sending...',
            success: 'Your message was sent successfully! I\'ll reply soon.',
            error: 'Something went wrong. Please try again or contact me via WhatsApp.'
        };
    }

    // Client-side error telemetry.
    window.addEventListener('error', (e) => {
        if (typeof gtag === 'function') {
            gtag('event', 'exception', {
                description: e.message + ' @ ' + e.filename + ':' + e.lineno,
                fatal: false
            });
        }
    });

    // Smooth scrolling for in-page navigation.
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href.length < 2) return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const header = document.querySelector('.header');
            const offset = header ? header.offsetHeight + 10 : 80;
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        });
    });


})();