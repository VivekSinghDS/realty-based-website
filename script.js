        // Spotlight Section
        const section = document.getElementById('spotlightSection');
        const mask = section.querySelector('.spotlight-mask');
        const cursor = document.getElementById('cursor');

        section.addEventListener('mousemove', (e) => {
            const rect = section.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;
            
            mask.style.setProperty('--x', `${xPercent}%`);
            mask.style.setProperty('--y', `${yPercent}%`);
            
            cursor.style.left = `${x}px`;
            cursor.style.top = `${y}px`;
        });

        section.addEventListener('mouseleave', () => {
            mask.style.setProperty('--x', '50%');
            mask.style.setProperty('--y', '50%');
        });

        // Typed.js
        var typed = new Typed('.typing', {
            strings: ["Lease", "Rentals", "Audits"],
            loop: true,
            typeSpeed: 100,
            backSpeed: 60,
        });

        // Scroll Animation
        const animationContainer = document.querySelector('.animation-container');
        const documentIcon = document.querySelector('.document-icon');
        const aiIcon = document.querySelector('.ai-icon');
        const travelPath = document.querySelector('.travel-path');
        const lightBeam = document.querySelector('.light-beam');
        const bgGlow = document.querySelector('.bg-glow');
        const particles = document.querySelectorAll('.particle');
        const insightBalloons = document.querySelectorAll('.insight-balloon');

        function handleScroll() {
            const containerRect = animationContainer.getBoundingClientRect();
            const containerHeight = animationContainer.offsetHeight;
            const viewportHeight = window.innerHeight;
            
            const scrollStart = containerRect.top;
            const scrollRange = containerHeight - viewportHeight;
            const scrollProgress = Math.max(0, Math.min(1, -scrollStart / scrollRange));

            if (scrollProgress <= 0.25) {
                const phase1Progress = scrollProgress / 0.25;
                const scale = 1 - (phase1Progress * 0.5);
                documentIcon.style.transform = `scale(${scale}) translateY(0)`;
                documentIcon.style.opacity = '1';
                aiIcon.style.opacity = '0';
                aiIcon.style.transform = 'translate(-50%, calc(-50% + 150px))';
                travelPath.style.height = '0';
                lightBeam.style.height = '0';
                bgGlow.style.opacity = '0';
                
                particles.forEach(p => p.style.opacity = '0');
                insightBalloons.forEach(b => {
                    b.style.opacity = '0';
                    b.classList.remove('animate-in');
                });
            }
            else if (scrollProgress <= 0.5) {
                const phase2Progress = (scrollProgress - 0.25) / 0.25;
                const moveDistance = 150 * phase2Progress;
                
                documentIcon.style.transform = `scale(0.5) translateY(${moveDistance}px)`;
                documentIcon.style.opacity = `${1 - phase2Progress}`;
                
                travelPath.style.height = `${150}px`;
                
                aiIcon.style.opacity = `${phase2Progress}`;
                const scale = 0.8 + (phase2Progress * 0.2);
                const translateY = 150 - (moveDistance * 0.3);
                aiIcon.style.transform = `translate(-50%, calc(-50% + ${translateY}px)) scale(${scale})`;
                
                bgGlow.style.opacity = `${phase2Progress * 0.8}`;
                
                particles.forEach((p, i) => {
                    p.style.opacity = `${phase2Progress}`;
                    const angle = (i * Math.PI) / 2;
                    const distance = 30 * phase2Progress;
                    p.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
                });

                insightBalloons.forEach(b => {
                    b.style.opacity = '0';
                    b.classList.remove('animate-in');
                });
            }
            else {
                const phase3Progress = (scrollProgress - 0.5) / 0.5;
                documentIcon.style.opacity = '0';
                aiIcon.style.opacity = '1';
                aiIcon.style.transform = 'translate(-50%, -50%) scale(1)';
                
                travelPath.style.height = '0';
                
                // Limit beam height to prevent extending into gradient-cta section
                const maxBeamHeight = viewportHeight * 0.4; // Max 40% of viewport height
                const beamHeight = Math.min(maxBeamHeight * phase3Progress, maxBeamHeight);
                lightBeam.style.height = `${beamHeight}px`;
                
                bgGlow.style.opacity = '0.8';
                
                particles.forEach((p, i) => {
                    p.style.opacity = `${1 - (phase3Progress * 0.5)}`;
                    const angle = (i * Math.PI) / 2;
                    const distance = 30 + (phase3Progress * 20);
                    p.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
                });

                // Animate insight balloons alternately (left, right, left, right...)
                // Collect left and right balloons separately
                const leftBalloons = Array.from(insightBalloons).filter(b => b.classList.contains('balloon-left'));
                const rightBalloons = Array.from(insightBalloons).filter(b => b.classList.contains('balloon-right'));
                
                insightBalloons.forEach((balloon, index) => {
                    const isLeft = balloon.classList.contains('balloon-left');
                    const isRight = balloon.classList.contains('balloon-right');
                    
                    // Calculate delay: alternate between left and right
                    // Left balloons: 0ms, 400ms, 800ms...
                    // Right balloons: 200ms, 600ms...
                    let delay = 0;
                    if (isLeft) {
                        const leftIndex = leftBalloons.indexOf(balloon);
                        delay = leftIndex * 400;
                    } else if (isRight) {
                        const rightIndex = rightBalloons.indexOf(balloon);
                        delay = 200 + (rightIndex * 400);
                    }
                    
                    const balloonThreshold = 0.3 + (index * 0.1);
                    
                    if (phase3Progress >= balloonThreshold) {
                        setTimeout(() => {
                            balloon.classList.add('animate-in');
                        }, delay);
                    } else {
                        balloon.classList.remove('animate-in');
                    }
                });
            }
        }

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        const scrollTextSection = document.getElementById('scrollTextSection');
        const scrollWordYour = document.querySelectorAll('.scroll-word-your');
        const scrollTextLines = document.querySelectorAll('.scroll-text-line');

        function handleScrollText() {
            if (!scrollTextSection) return;

            const sectionRect = scrollTextSection.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            
            // Calculate scroll progress through the section
            // Progress is 0 when section top enters viewport (sectionRect.top = viewportHeight)
            // Progress is 1 when section bottom leaves viewport (sectionRect.bottom = 0)
            const sectionTop = sectionRect.top;
            const sectionHeight = sectionRect.height;
            
            // When section is fully above viewport, progress = 0
            // When section is fully below viewport, progress = 1
            // We want animation to happen as section scrolls through viewport
            const scrollStart = viewportHeight; // Section top at viewport top
            const scrollEnd = -sectionHeight; // Section bottom at viewport top
            const scrollRange = scrollStart - scrollEnd;
            const currentPosition = sectionTop;
            
            // Calculate progress: 0 to 1 as section scrolls through viewport
            const scrollProgress = Math.max(0, Math.min(1, (scrollStart - currentPosition) / scrollRange));

            // Remove active class from all "Your" words and lines
            scrollWordYour.forEach(word => word.classList.remove('active'));
            scrollTextLines.forEach(line => line.classList.remove('has-active'));

            // Three phases with smoother transitions
            if (scrollProgress < 0.35) {
                // Show "Your" next to "documents" (top)
                const documentsYour = document.querySelector('.scroll-word-your[data-position="documents"]');
                const documentsLine = documentsYour?.closest('.scroll-text-line');
                if (documentsYour) {
                    documentsYour.classList.add('active');
                    documentsLine?.classList.add('has-active');
                }
            } else if (scrollProgress < 0.65) {
                // Show "Your" next to "agents" (middle)
                const agentsYour = document.querySelector('.scroll-word-your[data-position="agents"]');
                const agentsLine = agentsYour?.closest('.scroll-text-line');
                if (agentsYour) {
                    agentsYour.classList.add('active');
                    agentsLine?.classList.add('has-active');
                }
            } else {
                // Show "Your" next to "way" (bottom)
                const wayYour = document.querySelector('.scroll-word-your[data-position="way"]');
                const wayLine = wayYour?.closest('.scroll-text-line');
                if (wayYour) {
                    wayYour.classList.add('active');
                    wayLine?.classList.add('has-active');
                }
            }
        }

        window.addEventListener('scroll', handleScrollText);
        handleScrollText();