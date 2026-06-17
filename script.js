document.addEventListener('DOMContentLoaded', () => {

    /* ─── Scroll Reveal ─── */
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    /* ─── Hero Parallax ─── */
    const heroVideo = document.querySelector('.hero__video');
    const heroBg    = document.querySelector('.hero__bg');
    
    window.addEventListener('scroll', () => {
        const sy = window.scrollY;
        if (sy < window.innerHeight) {
            requestAnimationFrame(() => {
                if (heroBg)    heroBg.style.transform = `translate3d(0, ${sy * 0.45}px, 0)`;
                if (heroVideo) heroVideo.style.opacity = Math.max(0, 0.4 - (sy / window.innerHeight));
            });
        }
    }, { passive: true });

    /* ─── Ambient Orbs + Card Spark ─── */
    const orbs = document.querySelectorAll('.orb');
    const cards = document.querySelectorAll('.glow-border');
    let mx = 0, my = 0;
    let cx = 0, cy = 0;

    document.addEventListener('mousemove', (e) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 40;
        my = (e.clientY / window.innerHeight - 0.5) * 40;

        // Interaction for cards
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    }, { passive: true });

    function renderLoop() {
        cx += (mx - cx) * 0.05;
        cy += (my - cy) * 0.05;

        orbs.forEach((orb, i) => {
            const factor = (i + 1) * 0.5;
            orb.style.transform = `translate3d(${cx * factor}px, ${cy * factor}px, 0)`;
        });
        requestAnimationFrame(renderLoop);
    }
    renderLoop();

    /* ─── Refined Magnetic Buttons (Very Subtle) ─── */
    const magnets = document.querySelectorAll('.btn-glow, .btn-ghost, .nav__cta');
    magnets.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const b = btn.getBoundingClientRect();
            const x = (e.clientX - b.left - b.width / 2) * 0.15; // Reduced factor for stability
            const y = (e.clientY - b.top - b.height / 2) * 0.15;
            btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate3d(0,0,0)';
        });
    });

    /* ─── Immersive Metrics Animation ─── */
    const countObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numEl = entry.target.querySelector('.mblock__num');
                if (!numEl || numEl.dataset.done) return;
                numEl.dataset.done = 'true';

                const text = numEl.innerText.trim();
                const isNumeric = /[0-9]/.test(text) && !text.includes('/');
                
                if (isNumeric) {
                    const target = parseInt(text.replace(/\D/g, '')) || 0;
                    const prefix = text.startsWith('+') ? '+' : '';
                    const suffix = numEl.querySelector('span')?.innerText || '';
                    
                    let start = null;
                    const duration = 2000;

                    const step = (now) => {
                        if (!start) start = now;
                        const progress = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(2, -10 * progress);
                        const val = Math.floor(eased * target);
                        
                        numEl.innerHTML = `${prefix}${val}<span>${suffix}</span>`;
                        if (progress < 1) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                } else {
                    // Sutil fade-in + slide for non-numeric (like 24/7 or text)
                    numEl.style.opacity = '0';
                    numEl.style.transform = 'translateY(15px)';
                    requestAnimationFrame(() => {
                        numEl.style.transition = 'all 1s cubic-bezier(0.2, 1, 0.3, 1)';
                        numEl.style.opacity = '1';
                        numEl.style.transform = 'translateY(0)';
                    });
                }
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.mblock').forEach(m => countObs.observe(m));
    /* ─── LEAD FORM HANDLER (WhatsApp Integration) ─── */
    const leadForm = document.getElementById('lead-form');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = leadForm.querySelector('button');
            const data = new FormData(leadForm);
            
            // Extracting values
            const name      = data.get('name');
            const company   = data.get('company');
            const role      = data.get('role');
            const revenue   = leadForm.querySelector('#revenue option:checked').text;
            const employees = leadForm.querySelector('#employees option:checked').text;
            const urgency   = leadForm.querySelector('#urgency option:checked').text;

            // Formatting WhatsApp message
            const message = `🚀 *NOVA SOLICITAÇÃO DE ANÁLISE TÉCNICA* 🚀\n\n` + 
                            `*Nome:* ${name}\n` +
                            `*Empresa:* ${company}\n` +
                            `*Cargo:* ${role}\n` +
                            `*Faturamento:* ${revenue}\n` +
                            `*Time:* ${employees}\n` +
                            `*Urgência:* ${urgency}\n\n` +
                            `Quero escalar minha empresa com o método Automazy!`;

            const waLink = `https://wa.me/553598269439?text=${encodeURIComponent(message)}`;

            // UI Feedback
            btn.innerText = 'Redirecionando...';
            btn.style.opacity = '0.5';
            btn.disabled = true;

            setTimeout(() => {
                // Open WhatsApp
                window.open(waLink, '_blank');

                // Update Form UI to Success State
                leadForm.innerHTML = `
                    <div class="success-message" style="text-align: center; padding: 4rem 0;">
                        <span class="iconify" data-icon="solar:check-read-linear" style="font-size: 8rem; color: var(--cyan); margin-bottom: 2rem;"></span>
                        <h3 style="font-size: 3.2rem; margin-bottom: 1.5rem;">Pronto, ${name}!</h3>
                        <p style="font-size: 1.8rem; color: var(--text-dim); max-width: 400px; margin: 0 auto;">Abriremos o seu WhatsApp para darmos início à conversa técnica estratégica.</p>
                        <a href="${waLink}" target="_blank" class="btn-ghost" style="margin-top: 3rem; display: inline-flex;">Abrir Manualmente</a>
                    </div>
                `;
            }, 1000);
        });
    }
});
