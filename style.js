/* ==========================================================================
   MUHAMMAD ROSYID PORTFOLIO - SHARED JAVASCRIPT
   Vanilla JS • Lightweight • GitHub Pages Compatible • Reduced Motion Aware
   ========================================================================== */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       1. PRELOADER (MR LOGO)
       ---------------------------------------------------------------------- */
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        if (preloader) {
            setTimeout(() => preloader.classList.add('hidden'), 260);
        }
    });

    /* ----------------------------------------------------------------------
       2. HEADER SCROLL & MOBILE HAMBURGER MENU
       ---------------------------------------------------------------------- */
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');

    if (header) {
        const onScroll = () => {
            header.classList.toggle('scrolled', window.scrollY > 24);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navbar.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.className = isOpen ? 'bx bx-x' : 'bx bx-menu';
            }
        });

        navbar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                const icon = menuToggle.querySelector('i');
                if (icon) icon.className = 'bx bx-menu';
            });
        });
    }

    /* ----------------------------------------------------------------------
       3. ACTIVE NAVBAR LINK BASED ON CURRENT PAGE
       ---------------------------------------------------------------------- */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    /* ----------------------------------------------------------------------
       4. SMOOTH PAGE TRANSITION FOR INTERNAL HTML LINKS
       ---------------------------------------------------------------------- */
    const transitionEl = document.querySelector('.page-transition');
    if (transitionEl && !prefersReducedMotion) {
        document.querySelectorAll('a[href$=".html"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (
                    e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
                    link.target === '_blank' ||
                    !href || href.startsWith('http')
                ) return;

                if (href === currentPage) return;

                e.preventDefault();
                transitionEl.classList.add('active');
                setTimeout(() => {
                    window.location.href = href;
                }, 260);
            });
        });
    }

    /* ----------------------------------------------------------------------
       5. PARTICLE BACKGROUND CANVAS
       ---------------------------------------------------------------------- */
    const canvas = document.getElementById('particles-canvas');
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let width = 0;
        let height = 0;
        const count = window.innerWidth < 768 ? 32 : 60;

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        function createParticles() {
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                r: Math.random() * 1.8 + 0.8,
                color: Math.random() > 0.45 ? '0, 240, 255' : '139, 92, 246'
            }));
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color}, 0.65)`;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dx = p.x - q.x;
                    const dy = p.y - q.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(0, 240, 255, ${(1 - dist / 120) * 0.12})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(draw);
        }

        resize();
        createParticles();
        draw();
        window.addEventListener('resize', () => {
            resize();
            createParticles();
        });
    }

    /* ----------------------------------------------------------------------
       6. CUSTOM CURSOR (DESKTOP ONLY)
       ---------------------------------------------------------------------- */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (cursorDot && cursorRing && isDesktopPointer && !prefersReducedMotion) {
        let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.opacity = '1';
            cursorRing.style.opacity = '1';
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }, { passive: true });

        function animateCursor() {
            ringX += (mouseX - ringX) * 0.16;
            ringY += (mouseY - ringY) * 0.16;
            cursorRing.style.left = `${ringX}px`;
            cursorRing.style.top = `${ringY}px`;
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        document.querySelectorAll('a, button, .cert-card, .filter-btn').forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
        });

        document.addEventListener('mouseleave', () => {
            cursorDot.style.opacity = '0';
            cursorRing.style.opacity = '0';
        });
    }

    /* ----------------------------------------------------------------------
       7. TYPING ANIMATION (HOME PAGE)
       ---------------------------------------------------------------------- */
    const typingEl = document.querySelector('.typing-text');
    if (typingEl) {
        const roles = [
            'Software Developer',
            'Flutter Developer',
            'Web Developer',
            'UI/UX Designer'
        ];

        if (prefersReducedMotion) {
            typingEl.textContent = roles[0];
        } else {
            let roleIndex = 0;
            let charIndex = 0;
            let deleting = false;

            function typeLoop() {
                const current = roles[roleIndex];
                if (!deleting) {
                    charIndex++;
                    typingEl.textContent = current.slice(0, charIndex);
                    if (charIndex === current.length) {
                        deleting = true;
                        setTimeout(typeLoop, 1700);
                        return;
                    }
                    setTimeout(typeLoop, 85);
                } else {
                    charIndex--;
                    typingEl.textContent = current.slice(0, charIndex);
                    if (charIndex === 0) {
                        deleting = false;
                        roleIndex = (roleIndex + 1) % roles.length;
                        setTimeout(typeLoop, 320);
                        return;
                    }
                    setTimeout(typeLoop, 45);
                }
            }
            typeLoop();
        }
    }

    /* ----------------------------------------------------------------------
       8. SCROLL REVEAL ANIMATION
       ---------------------------------------------------------------------- */
    const revealItems = document.querySelectorAll('.reveal');
    if (revealItems.length) {
        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealItems.forEach(el => el.classList.add('visible'));
        } else {
            const revealObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });

            revealItems.forEach(el => revealObserver.observe(el));
        }
    }

    /* ----------------------------------------------------------------------
       9. SKILL BARS & CIRCULAR RINGS ANIMATION
       ---------------------------------------------------------------------- */
    const skillFills = document.querySelectorAll('.skill-fill[data-progress]');
    if (skillFills.length) {
        const fillObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    bar.style.width = bar.getAttribute('data-progress') + '%';
                    obs.unobserve(bar);
                }
            });
        }, { threshold: 0.25 });

        skillFills.forEach(bar => fillObserver.observe(bar));
    }

    const ringItems = document.querySelectorAll('.circle-skill[data-percent]');
    if (ringItems.length) {
        const circumference = 2 * Math.PI * 45;
        const ringObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const percent = parseFloat(entry.target.getAttribute('data-percent')) || 0;
                    const circle = entry.target.querySelector('.ring-progress');
                    if (circle) {
                        circle.style.strokeDasharray = circumference;
                        circle.style.strokeDashoffset = circumference - (percent / 100) * circumference;
                    }
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.25 });

        ringItems.forEach(item => ringObserver.observe(item));
    }

    /* ----------------------------------------------------------------------
       10. SUBTLE 3D TILT ON SERVICE CARDS (DESKTOP)
       ---------------------------------------------------------------------- */
    if (isDesktopPointer && !prefersReducedMotion) {
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${y * -6}deg) rotateY(${x * 6}deg) translateY(-6px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    /* ----------------------------------------------------------------------
       11. PROJECTS FILTER, EMPTY STATE & DETAIL MODAL
       ---------------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card[data-category]');
    const emptyState = document.getElementById('projectsEmptyState');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            let visibleCount = 0;

            projectCards.forEach(card => {
                const cats = (card.getAttribute('data-category') || '').split(',').map(c => c.trim());
                const show = filter === 'all' || cats.includes(filter);
                card.classList.toggle('hidden-item', !show);
                if (show) visibleCount++;
            });

            if (emptyState) {
                emptyState.classList.toggle('show', visibleCount === 0);
            }
        });
    });

    const projectModal = document.getElementById('projectModal');
    if (projectModal) {
        const modalImg = projectModal.querySelector('.modal-img');
        const modalTitle = projectModal.querySelector('.modal-title');
        const modalDesc = projectModal.querySelector('.modal-desc');
        const modalTags = projectModal.querySelector('.tech-tags');
        const modalFeatures = projectModal.querySelector('.project-modal-features');
        const modalClose = projectModal.querySelector('.modal-close');

        document.querySelectorAll('[data-open-project]').forEach(trigger => {
            trigger.addEventListener('click', () => {
                const card = trigger.closest('.project-card') || trigger.closest('.featured-showcase');
                if (!card) return;
                modalImg.src = card.getAttribute('data-img') || '';
                modalImg.alt = card.getAttribute('data-title') || 'Project Preview';
                modalTitle.textContent = card.getAttribute('data-title') || '';
                modalDesc.textContent = card.getAttribute('data-desc') || '';
                if (modalTags) {
                    const tags = (card.getAttribute('data-tech') || '').split(',').map(t => t.trim()).filter(Boolean);
                    modalTags.innerHTML = tags.map(t => `<span>${t}</span>`).join('');
                }
                if (modalFeatures) {
                    const feats = (card.getAttribute('data-features') || '').split('|').map(f => f.trim()).filter(Boolean);
                    modalFeatures.innerHTML = feats.map(f => `<li><i class="bx bx-check-circle"></i><span>${f}</span></li>`).join('');
                }
                projectModal.classList.add('open');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeProjectModal = () => {
            projectModal.classList.remove('open');
            document.body.style.overflow = '';
        };

        if (modalClose) modalClose.addEventListener('click', closeProjectModal);
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) closeProjectModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && projectModal.classList.contains('open')) closeProjectModal();
        });
    }

    /* ----------------------------------------------------------------------
       12. CERTIFICATE FILTER & LIGHTBOX MODAL
       ---------------------------------------------------------------------- */
    const certFilterBtns = document.querySelectorAll('.cert-filter-btn');
    const certCardsAll = document.querySelectorAll('.cert-card[data-group]');
    certFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            certFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-cert-filter');
            certCardsAll.forEach(card => {
                const group = card.getAttribute('data-group');
                card.classList.toggle('hidden-item', filter !== 'all' && group !== filter);
            });
        });
    });

    const certModal = document.getElementById('certModal');
    if (certModal) {
        const modalImg = certModal.querySelector('.modal-img');
        const modalTitle = certModal.querySelector('.modal-title');
        const modalDesc = certModal.querySelector('.modal-desc');
        const modalClose = certModal.querySelector('.modal-close');

        document.querySelectorAll('.cert-card').forEach(card => {
            card.addEventListener('click', () => {
                const img = card.querySelector('img');
                modalImg.src = img ? img.src : '';
                modalImg.alt = card.getAttribute('data-title') || 'Sertifikat';
                modalTitle.textContent = card.getAttribute('data-title') || '';
                modalDesc.textContent = card.getAttribute('data-issuer') || '';
                certModal.classList.add('open');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeCertModal = () => {
            certModal.classList.remove('open');
            document.body.style.overflow = '';
        };

        if (modalClose) modalClose.addEventListener('click', closeCertModal);
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) closeCertModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && certModal.classList.contains('open')) closeCertModal();
        });
    }

    /* ----------------------------------------------------------------------
       13. CONTACT FORM VALIDATION & HONEST MAILTO HANDOFF
       ---------------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const statusEl = document.getElementById('formStatus');
        const showStatus = (msg, type) => {
            if (!statusEl) return;
            statusEl.textContent = msg;
            statusEl.className = `form-status show ${type}`;
        };

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.querySelector('#name').value.trim();
            const email = contactForm.querySelector('#email').value.trim();
            const subject = contactForm.querySelector('#subject').value.trim();
            const message = contactForm.querySelector('#message').value.trim();

            if (!name || !email || !subject || !message) {
                showStatus('Mohon lengkapi semua kolom sebelum mengirim pesan.', 'error');
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showStatus('Format alamat email tidak valid.', 'error');
                return;
            }

            const mailtoBody = `Halo Muhammad Rosyid,\n\nNama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;
            const mailtoUrl = `mailto:rosyiddoang448@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

            showStatus('Form valid. Aplikasi email Anda sedang dibuka — silakan tekan Kirim di aplikasi email untuk benar-benar mengirim pesan.', 'info');
            window.location.href = mailtoUrl;
        });
    }

    /* ----------------------------------------------------------------------
       14. SCROLL TO TOP BUTTON
       ---------------------------------------------------------------------- */
    document.querySelectorAll('.scroll-top-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    });

    /* ----------------------------------------------------------------------
       15. PORTFOLIO STATISTICS COUNTER ANIMATION
       ---------------------------------------------------------------------- */
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    if (statNumbers.length) {
        const animateCounter = (el) => {
            const target = parseInt(el.getAttribute('data-target'), 10) || 0;
            if (prefersReducedMotion) {
                el.textContent = String(target);
                return;
            }
            const duration = 1200;
            const start = performance.now();
            function tick(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = String(Math.round(eased * target));
                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    el.textContent = String(target);
                }
            }
            requestAnimationFrame(tick);
        };

        if ('IntersectionObserver' in window) {
            const counterObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            statNumbers.forEach(el => counterObserver.observe(el));
        } else {
            statNumbers.forEach(animateCounter);
        }
    }

    /* ----------------------------------------------------------------------
       16. INTERACTIVE DEVELOPER TERMINAL (AUTO-TYPING)
       ---------------------------------------------------------------------- */
    const terminalBody = document.getElementById('devTerminalBody');
    if (terminalBody) {
        const entries = [
            { cmd: 'whoami', out: 'Muhammad Rosyid' },
            { cmd: 'education', out: 'Grade XI - RPL' },
            { cmd: 'career_goal', out: 'Software Developer' },
            { cmd: 'skills', out: 'Flutter, Dart, Web Development' }
        ];

        const renderStatic = () => {
            terminalBody.innerHTML = entries.map(item =>
                `<div class="terminal-line"><span class="terminal-prompt">&gt;</span><span class="terminal-cmd">${item.cmd}</span><span class="terminal-output">${item.out}</span></div>`
            ).join('') + `<div class="terminal-line"><span class="terminal-prompt">&gt;</span><span class="terminal-cursor" aria-hidden="true"></span></div>`;
        };

        if (prefersReducedMotion) {
            renderStatic();
        } else {
            let started = false;
            const startTerminal = () => {
                if (started) return;
                started = true;
                terminalBody.innerHTML = '';
                let entryIdx = 0;

                const typeEntry = () => {
                    if (entryIdx >= entries.length) {
                        const idleLine = document.createElement('div');
                        idleLine.className = 'terminal-line';
                        idleLine.innerHTML = `<span class="terminal-prompt">&gt;</span><span class="terminal-cursor" aria-hidden="true"></span>`;
                        terminalBody.appendChild(idleLine);
                        return;
                    }

                    const { cmd, out } = entries[entryIdx];
                    const line = document.createElement('div');
                    line.className = 'terminal-line';
                    const prompt = document.createElement('span');
                    prompt.className = 'terminal-prompt';
                    prompt.textContent = '>';
                    const cmdSpan = document.createElement('span');
                    cmdSpan.className = 'terminal-cmd';
                    const cursor = document.createElement('span');
                    cursor.className = 'terminal-cursor';
                    cursor.setAttribute('aria-hidden', 'true');

                    line.append(prompt, cmdSpan, cursor);
                    terminalBody.appendChild(line);

                    let charIdx = 0;
                    const typeCmd = () => {
                        if (charIdx < cmd.length) {
                            cmdSpan.textContent += cmd[charIdx++];
                            setTimeout(typeCmd, 65);
                        } else {
                            setTimeout(() => {
                                cursor.remove();
                                const outSpan = document.createElement('span');
                                outSpan.className = 'terminal-output';
                                outSpan.textContent = out;
                                line.appendChild(outSpan);
                                entryIdx++;
                                setTimeout(typeEntry, 380);
                            }, 260);
                        }
                    };
                    typeCmd();
                };
                typeEntry();
            };

            if ('IntersectionObserver' in window) {
                const termObs = new IntersectionObserver((obsEntries, obs) => {
                    obsEntries.forEach(en => {
                        if (en.isIntersecting) {
                            startTerminal();
                            obs.unobserve(en.target);
                        }
                    });
                }, { threshold: 0.25 });
                termObs.observe(terminalBody);
            } else {
                startTerminal();
            }
        }
    }

    /* ----------------------------------------------------------------------
       17. AUTO-OPEN PROJECT MODAL FROM URL QUERY (?project=web|uiux|mobile)
       ---------------------------------------------------------------------- */
    const urlParams = new URLSearchParams(window.location.search);
    const targetProject = urlParams.get('project');
    if (targetProject && projectModal) {
        const card = document.querySelector(`.project-card[data-category="${targetProject}"]`);
        if (card) {
            const trigger = card.querySelector('[data-open-project]');
            if (trigger) {
                setTimeout(() => trigger.click(), 300);
            }
        }
    }

    /* ----------------------------------------------------------------------
       18. SERVICE DETAIL MODAL & FAQ ACCORDION (SERVICES PAGE)
       ---------------------------------------------------------------------- */
    const serviceModal = document.getElementById('serviceModal');
    if (serviceModal) {
        const modalTitle = serviceModal.querySelector('.modal-title');
        const modalDesc = serviceModal.querySelector('.modal-desc');
        const modalList = serviceModal.querySelector('.service-modal-list');
        const modalClose = serviceModal.querySelector('.modal-close');

        document.querySelectorAll('[data-open-service]').forEach(btn => {
            btn.addEventListener('click', () => {
                const card = btn.closest('.service-card');
                if (!card) return;
                modalTitle.textContent = card.getAttribute('data-title') || '';
                modalDesc.textContent = card.getAttribute('data-desc') || '';
                if (modalList) {
                    const items = (card.getAttribute('data-details') || '').split('|').map(i => i.trim()).filter(Boolean);
                    modalList.innerHTML = items.map(i => `<li><i class="bx bx-check-circle"></i><span>${i}</span></li>`).join('');
                }
                serviceModal.classList.add('open');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeServiceModal = () => {
            serviceModal.classList.remove('open');
            document.body.style.overflow = '';
        };

        if (modalClose) modalClose.addEventListener('click', closeServiceModal);
        serviceModal.addEventListener('click', (e) => {
            if (e.target === serviceModal) closeServiceModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && serviceModal.classList.contains('open')) closeServiceModal();
        });
    }

    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            if (!item) return;
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
            if (!isOpen) item.classList.add('open');
        });
    });

    /* ----------------------------------------------------------------------
       20. INTERACTIVE MOUSE-FOLLOW GLOW (DESKTOP ONLY)
       ---------------------------------------------------------------------- */
    if (isDesktopPointer && !prefersReducedMotion) {
        const mouseGlow = document.createElement('div');
        mouseGlow.className = 'mouse-glow';
        mouseGlow.setAttribute('aria-hidden', 'true');
        document.body.appendChild(mouseGlow);

        window.addEventListener('mousemove', (e) => {
            mouseGlow.style.opacity = '1';
            mouseGlow.style.left = `${e.clientX}px`;
            mouseGlow.style.top = `${e.clientY}px`;
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            mouseGlow.style.opacity = '0';
        });
    }

    /* ----------------------------------------------------------------------
       21. MAGNETIC BUTTON EFFECT (DESKTOP ONLY)
       ---------------------------------------------------------------------- */
    if (isDesktopPointer && !prefersReducedMotion) {
        document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
                const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
                btn.style.transform = `translate(${x}px, ${y}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    /* ----------------------------------------------------------------------
       22. SUBTLE 3D TILT ON HERO PHOTO & PROJECT CARDS (DESKTOP ONLY)
       ---------------------------------------------------------------------- */
    if (isDesktopPointer && !prefersReducedMotion) {
        document.querySelectorAll('.fullbody-frame, .project-card').forEach(card => {
            card.classList.add('tilt-card');
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(1000px) rotateX(${y * -5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }
})();
