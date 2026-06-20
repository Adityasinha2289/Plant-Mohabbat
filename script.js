document.addEventListener('DOMContentLoaded', () => {
    // ============================================
    // 1. Sticky Navbar with scroll effect
    // ============================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    // Force solid background on secondary pages so white text is visible against off-white background
    const pageName = window.location.pathname.split('/').pop();
    const isSecondaryPage = pageName !== '' && pageName !== 'index.html';

    if (isSecondaryPage) {
        navbar.classList.add('scrolled');
    }

    window.addEventListener('scroll', () => {
        if (isSecondaryPage) return; // Lock the solid background on secondary pages

        const currentScroll = window.scrollY;
        if (currentScroll > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // ============================================
    // 2. Mobile Hamburger Menu
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ============================================
    // 3. Active Nav Link (Multipage)
    // ============================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const allNavLinks = document.querySelectorAll('.nav-links a, .mobile-link');

    allNavLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Handle empty path as index.html
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // ============================================
    // 4. Scroll Reveal Animations (GSAP & ScrollTrigger)
    // ============================================
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero content reveal — ONLY on the homepage where .hero exists
        if (document.querySelector('.hero')) {
            gsap.from('.hero-content h1', {
                opacity: 0,
                y: 50,
                duration: 1,
                ease: 'power3.out'
            });
            gsap.from('.hero-content p', {
                opacity: 0,
                y: 30,
                duration: 1,
                delay: 0.2,
                ease: 'power3.out'
            });
            // gsap.from('.hero-content .btn-primary', {
            //     opacity: 0,
            //     y: 20,
            //     duration: 1,
            //     delay: 0.4,
            //     ease: 'power3.out'
            // });
            gsap.from('.hero-images .img-1', {
                opacity: 0,
                x: -50,
                duration: 1.2,
                delay: 0.3,
                ease: 'power3.out'
            });
            gsap.from('.hero-images .img-2', {
                opacity: 0,
                x: 50,
                duration: 1.2,
                delay: 0.5,
                ease: 'power3.out'
            });
        }

        // Helper: check if an element is already visible in the viewport
        const isInViewport = (el) => {
            const rect = el.getBoundingClientRect();
            return rect.top < window.innerHeight && rect.bottom > 0;
        };

        // Staggered reveals — skip elements already in viewport on load
        // For off-screen elements: GSAP sets initial opacity:0 via immediateRender,
        // then animates to the natural state. clearProps cleans up inline styles after.
        gsap.utils.toArray('.reveal').forEach((el) => {
            if (isInViewport(el)) {
                el.style.opacity = ''; // Ensure visible
                return;
            }
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 95%',
                    toggleActions: 'play none none none'
                },
                immediateRender: true,
                opacity: 0,
                y: 50,
                duration: 0.8,
                ease: 'power2.out',
                clearProps: 'opacity,transform'
            });
        });

        gsap.utils.toArray('.reveal-left').forEach((el) => {
            if (isInViewport(el)) {
                el.style.opacity = '';
                el.style.transform = '';
                return;
            }
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 95%',
                    toggleActions: 'play none none none'
                },
                immediateRender: true,
                opacity: 0,
                x: -60,
                duration: 0.8,
                ease: 'power2.out',
                clearProps: 'opacity,transform'
            });
        });

        gsap.utils.toArray('.reveal-right').forEach((el) => {
            if (isInViewport(el)) {
                el.style.opacity = '';
                el.style.transform = '';
                return;
            }
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 95%',
                    toggleActions: 'play none none none'
                },
                immediateRender: true,
                opacity: 0,
                x: 60,
                duration: 0.8,
                ease: 'power2.out',
                clearProps: 'opacity,transform'
            });
        });

        // Staggered cards
        if (document.querySelector('.mission-cards')) {
            const missionCards = document.querySelectorAll('.mission-card');
            const firstCard = missionCards[0];
            if (!firstCard || !isInViewport(firstCard)) {
                gsap.from('.mission-card', {
                    scrollTrigger: {
                        trigger: '.mission-cards',
                        start: 'top 90%'
                    },
                    immediateRender: true,
                    opacity: 0,
                    y: 40,
                    stagger: 0.2,
                    duration: 0.8,
                    ease: 'power2.out',
                    clearProps: 'opacity,transform'
                });
            }
        }
    } else {
        // Fallback: Standard Scroll Reveal logic (no GSAP)
        // Manually set opacity:0 first (since CSS no longer sets it by default)
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        revealElements.forEach(el => {
            if (!isInViewportFallback(el)) {
                el.style.opacity = '0';
            }
        });

        function isInViewportFallback(el) {
            const rect = el.getBoundingClientRect();
            return rect.top < window.innerHeight && rect.bottom > 0;
        }

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    entry.target.style.opacity = '';
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });
        revealElements.forEach(el => revealObserver.observe(el));
    }

    // ============================================
    // 5. Counter Animation for Stats
    // ============================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsRow = document.querySelector('.stats-row');
    if (statsRow) {
        counterObserver.observe(statsRow);
    }

    function animateCounters() {
        statNumbers.forEach(num => {
            const target = parseInt(num.getAttribute('data-target'));
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);

                num.textContent = current + '+';

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    num.textContent = target + '+';
                    num.classList.add('sparkle');
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    // ============================================
    // 6. Product Category Filter + Wishlist Parameter
    // ============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    const urlParams = new URLSearchParams(window.location.search);
    const isWishlistQuery = urlParams.get('wishlist') === 'true';

    function getSavedPlants() {
        return JSON.parse(localStorage.getItem('wishlist_plants') || '[]');
    }

    function applyFilters(category, wishlistOnly = false) {
        let countVisible = 0;
        const productsGrid = document.getElementById('products-grid');
        let emptyMsg = document.getElementById('wishlist-empty-msg');

        productCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const cardId = card.getAttribute('data-id');
            const isSaved = getSavedPlants().includes(cardId);

            let visible = false;
            if (wishlistOnly) {
                visible = isSaved;
            } else {
                visible = (category === 'all' || cardCategory === category);
            }

            if (visible) {
                card.style.display = '';
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                countVisible++;
                setTimeout(() => {
                    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });

        if (wishlistOnly && countVisible === 0) {
            if (!emptyMsg && productsGrid) {
                emptyMsg = document.createElement('div');
                emptyMsg.id = 'wishlist-empty-msg';
                emptyMsg.style.gridColumn = '1 / -1';
                emptyMsg.style.textAlign = 'center';
                emptyMsg.style.padding = '3rem 1rem';
                emptyMsg.style.color = 'var(--text-dark-muted)';
                emptyMsg.innerHTML = '<p style="font-size: 1.2rem; margin-bottom: 1rem;">Your wishlist is empty! 💚</p><a href="collection.html" class="btn-primary" style="display: inline-block;">Explore Plants</a>';
                productsGrid.appendChild(emptyMsg);
            }
        } else if (emptyMsg) {
            emptyMsg.remove();
        }
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            applyFilters(category, false);
        });
    });

    if (isWishlistQuery) {
        filterBtns.forEach(b => b.classList.remove('active'));
        applyFilters('all', true);
    }

    // ============================================
    // 7. Testimonials Carousel
    // ============================================
    const track = document.getElementById('testimonials-track');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');

    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;
        const cards = track.querySelectorAll('.testimonial-card');
        const totalCards = cards.length;
        let autoScrollInterval;

        function getCardWidth() {
            if (cards.length === 0) return 0;
            const cardStyle = window.getComputedStyle(cards[0]);
            const gap = parseFloat(window.getComputedStyle(track).gap) || 32;
            return cards[0].offsetWidth + gap;
        }

        function getVisibleCards() {
            const wrapperWidth = track.parentElement.offsetWidth;
            const cardWidth = getCardWidth();
            return Math.max(1, Math.floor(wrapperWidth / cardWidth));
        }

        function slideToIndex(index) {
            const maxIndex = Math.max(0, totalCards - getVisibleCards());
            currentIndex = Math.max(0, Math.min(index, maxIndex));
            const offset = currentIndex * getCardWidth();
            track.style.transform = `translateX(-${offset}px)`;

            // Update dots active state
            const dots = document.querySelectorAll('.testimonial-dot');
            dots.forEach((dot, idx) => {
                if (idx === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        function nextSlide() {
            const maxIndex = Math.max(0, totalCards - getVisibleCards());
            if (currentIndex >= maxIndex) {
                slideToIndex(0);
            } else {
                slideToIndex(currentIndex + 1);
            }
        }

        function prevSlide() {
            if (currentIndex <= 0) {
                const maxIndex = Math.max(0, totalCards - getVisibleCards());
                slideToIndex(maxIndex);
            } else {
                slideToIndex(currentIndex - 1);
            }
        }

        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoScroll();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoScroll();
        });

        // Generate dots navigation
        const dotsContainer = document.getElementById('testimonials-dots');
        if (dotsContainer) {
            for (let i = 0; i <= totalCards - getVisibleCards(); i++) {
                const dot = document.createElement('button');
                dot.classList.add('testimonial-dot');
                if (i === 0) dot.classList.add('active');
                dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
                dot.addEventListener('click', () => {
                    slideToIndex(i);
                    resetAutoScroll();
                });
                dotsContainer.appendChild(dot);
            }
        }

        // Auto-scroll
        function startAutoScroll() {
            autoScrollInterval = setInterval(nextSlide, 4000);
        }

        function resetAutoScroll() {
            clearInterval(autoScrollInterval);
            startAutoScroll();
        }

        // Pause on hover
        track.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
        track.addEventListener('mouseleave', () => startAutoScroll());

        startAutoScroll();

        // Recalculate on resize
        window.addEventListener('resize', () => {
            slideToIndex(currentIndex);
        });
    }

    // ============================================
    // 8. 3D Tilt Effect on Hero Image Cards (Desktop Only)
    // ============================================
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    const heroCards = document.querySelectorAll('.hero-images .img-box');

    if (!isTouchDevice) {
        heroCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -5;
                const rotateY = ((x - centerX) / centerX) * 5;

                const yOffset = card.classList.contains('img-1') ? '-60px' : '60px';
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${yOffset})`;
                card.style.transition = 'transform 0.1s ease';
            });

            card.addEventListener('mouseleave', () => {
                const yOffset = card.classList.contains('img-1') ? '-60px' : '60px';
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(${yOffset})`;
                card.style.transition = 'transform 0.5s ease';
            });
        });
    }

    // ============================================
    // 9. Contact Form Validation and Submission (Front-end only — MVP)
    // ============================================
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');

    function validateField(input, validationFn) {
        if (!input) return true;
        if (validationFn(input.value)) {
            input.classList.remove('invalid');
            return true;
        } else {
            input.classList.add('invalid');
            return false;
        }
    }

    const validators = {
        name: val => val.trim().length >= 3,
        email: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        phone: val => val.trim() === '' || /^\d{10}$/.test(val.replace(/[\s-]/g, '')),
        message: val => val.trim().length >= 10
    };

    if (nameInput) nameInput.addEventListener('input', () => validateField(nameInput, validators.name));
    if (emailInput) emailInput.addEventListener('input', () => validateField(emailInput, validators.email));
    if (phoneInput) phoneInput.addEventListener('input', () => validateField(phoneInput, validators.phone));
    if (messageInput) messageInput.addEventListener('input', () => validateField(messageInput, validators.message));

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const isNameValid = validateField(nameInput, validators.name);
            const isEmailValid = validateField(emailInput, validators.email);
            const isPhoneValid = validateField(phoneInput, validators.phone);
            const isMsgValid = validateField(messageInput, validators.message);

            if (!isNameValid || !isEmailValid || !isPhoneValid || !isMsgValid) {
                return;
            }

            // Visual feedback
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending... 🌱';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            // Simulate sending (no backend yet)
            setTimeout(() => {
                submitBtn.textContent = 'Message Sent! ✅';
                submitBtn.style.background = '#3D6B58';

                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.background = '';
                }, 2500);
            }, 1500);
        });
    }

    // ============================================
    // 10. (Removed) Active Nav Link on Scroll
    // ============================================
    // Function removed because we are now using a multipage architecture.

    // ============================================
    // 11. Touch/Swipe support for testimonials carousel
    // ============================================
    if (track) {
        let touchStartX = 0;
        let touchEndX = 0;

        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        track.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const swipeDistance = touchStartX - touchEndX;

            if (Math.abs(swipeDistance) > 50) {
                if (swipeDistance > 0) {
                    // Swipe left → next
                    document.getElementById('testimonial-next').click();
                } else {
                    // Swipe right → prev
                    document.getElementById('testimonial-prev').click();
                }
            }
        }, { passive: true });
    }

    // ============================================
    // 12. Scroll Progress Bar
    // ============================================
    const progressBar = document.getElementById('scroll-progress-bar');
    window.addEventListener('scroll', () => {
        if (!progressBar) return;
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (windowHeight > 0) {
            const scrolled = (window.scrollY / windowHeight) * 100;
            progressBar.style.width = scrolled + '%';
        }
    });

    // ============================================
    // 13. Sticky "Back to Top" Button
    // ============================================
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================
    // 14. Custom Cursor Style
    // ============================================
    const customCursor = document.getElementById('custom-cursor');
    const hasTouch = window.matchMedia("(pointer: coarse)").matches;

    if (customCursor && !hasTouch) {
        customCursor.style.display = 'block';
        document.addEventListener('mousemove', (e) => {
            customCursor.style.left = e.clientX + 'px';
            customCursor.style.top = e.clientY + 'px';
        });

        const hoverElements = document.querySelectorAll('a, button, .gallery-item, .quiz-option, .wishlist-btn, .filter-btn');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    // ============================================
    // 15. Hero Background Particles (Three.js WebGL)
    // ============================================
    const canvas = document.getElementById('hero-canvas');
    if (canvas && typeof THREE !== 'undefined') {
        let scene, camera, renderer, particles;
        const particleCount = 120;
        
        function initThree() {
            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(75, canvas.parentElement.offsetWidth / canvas.parentElement.offsetHeight, 0.1, 1000);
            camera.position.z = 10;
            
            renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
            renderer.setSize(canvas.parentElement.offsetWidth, canvas.parentElement.offsetHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

            // Create particles
            const geometry = new THREE.BufferGeometry();
            const positions = new Float32Array(particleCount * 3);
            const scales = new Float32Array(particleCount);
            const speeds = [];
            const rotations = [];
            
            for (let i = 0; i < particleCount; i++) {
                positions[i * 3] = (Math.random() - 0.5) * 25; // x
                positions[i * 3 + 1] = (Math.random() - 0.5) * 25; // y
                positions[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
                
                scales[i] = Math.random() * 0.3 + 0.15;
                speeds.push({
                    x: (Math.random() - 0.5) * 0.01,
                    y: Math.random() * 0.02 + 0.01,
                    rot: (Math.random() - 0.5) * 0.02
                });
                rotations.push(Math.random() * Math.PI);
            }
            
            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            
            // Texture - Draw a simple leaf texture programmatically on canvas
            const particleCanvas = document.createElement('canvas');
            particleCanvas.width = 64;
            particleCanvas.height = 64;
            const pCtx = particleCanvas.getContext('2d');
            pCtx.fillStyle = '#3D6B58';
            pCtx.beginPath();
            pCtx.moveTo(32, 0);
            pCtx.quadraticCurveTo(55, 32, 32, 64);
            pCtx.quadraticCurveTo(9, 32, 32, 0);
            pCtx.fill();
            
            const texture = new THREE.CanvasTexture(particleCanvas);
            const material = new THREE.PointsMaterial({
                size: 0.8,
                map: texture,
                transparent: true,
                alphaTest: 0.05,
                opacity: 0.6,
                depthWrite: false,
                blending: THREE.NormalBlending
            });
            
            particles = new THREE.Points(geometry, material);
            scene.add(particles);

            const light = new THREE.AmbientLight(0xffffff, 0.8);
            scene.add(light);
        }

        let mouseX = 0, mouseY = 0;
        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth) - 0.5;
            mouseY = (e.clientY / window.innerHeight) - 0.5;
        });

        function animateThree() {
            requestAnimationFrame(animateThree);
            
            if (particles) {
                const positions = particles.geometry.attributes.position.array;
                for (let i = 0; i < particleCount; i++) {
                    positions[i * 3 + 1] -= (Math.random() * 0.005 + 0.008); // speed y
                    positions[i * 3] += Math.sin(Date.now() * 0.001 + i) * 0.003;
                    
                    if (positions[i * 3 + 1] < -12) {
                        positions[i * 3 + 1] = 12;
                        positions[i * 3] = (Math.random() - 0.5) * 25;
                    }
                }
                particles.geometry.attributes.position.needsUpdate = true;
                
                camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
                camera.position.y += (-mouseY * 5 - camera.position.y) * 0.05;
                camera.lookAt(scene.position);
            }
            
            renderer.render(scene, camera);
        }

        initThree();
        animateThree();

        window.addEventListener('resize', () => {
            if (camera && renderer) {
                camera.aspect = canvas.parentElement.offsetWidth / canvas.parentElement.offsetHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(canvas.parentElement.offsetWidth, canvas.parentElement.offsetHeight);
            }
        });
    } else if (canvas) {
        const ctx = canvas.getContext('2d');
        let leaves = [];
        const leafColors = ['#2A4F41', '#3D6B58', '#608F78', '#D4E4D0'];

        function resizeCanvas() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Leaf {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height - canvas.height;
                this.size = Math.random() * 8 + 4;
                this.speedX = Math.random() * 0.8 - 0.4;
                this.speedY = Math.random() * 1.2 + 0.6;
                this.color = leafColors[Math.floor(Math.random() * leafColors.length)];
                this.opacity = Math.random() * 0.4 + 0.2;
                this.angle = Math.random() * Math.PI * 2;
                this.spin = Math.random() * 0.02 - 0.01;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.angle += this.spin;
                if (this.y > canvas.height) {
                    this.y = -20;
                    this.x = Math.random() * canvas.width;
                }
            }
            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.angle);
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = this.color;

                ctx.beginPath();
                ctx.moveTo(0, -this.size);
                ctx.quadraticCurveTo(this.size * 0.6, 0, 0, this.size);
                ctx.quadraticCurveTo(-this.size * 0.6, 0, 0, -this.size);
                ctx.fill();
                ctx.restore();
            }
        }

        for (let i = 0; i < 30; i++) {
            leaves.push(new Leaf());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            leaves.forEach(leaf => {
                leaf.update();
                leaf.draw();
            });
            requestAnimationFrame(animate);
        }
        animate();
    }

    // ============================================
    // 16. Wishlist / Favorites Logic
    // ============================================
    const wishlistBadge = document.getElementById('wishlist-count');
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');

    function updateWishlistBadge() {
        if (!wishlistBadge) return;
        const count = getSavedPlants().length;
        wishlistBadge.textContent = count;

        // Add a micro-pulse animation to the badge when updated
        wishlistBadge.style.transform = 'scale(1.3)';
        wishlistBadge.style.transition = 'transform 0.2s ease';
        setTimeout(() => {
            wishlistBadge.style.transform = 'scale(1)';
        }, 200);
    }

    function toggleWishlist(plantId) {
        let saved = getSavedPlants();
        const index = saved.indexOf(plantId);
        if (index === -1) {
            saved.push(plantId);
        } else {
            saved.splice(index, 1);
        }
        localStorage.setItem('wishlist_plants', JSON.stringify(saved));
        updateWishlistBadge();
    }

    // Sync button states with localStorage
    wishlistBtns.forEach(btn => {
        const plantId = btn.getAttribute('data-id');
        if (getSavedPlants().includes(plantId)) {
            btn.classList.add('active');
        }
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            btn.classList.toggle('active');
            toggleWishlist(plantId);

            // If wishlist is filtered on collection page, dynamically refresh view
            if (isWishlistQuery) {
                applyFilters('all', true);
            }
        });
    });

    updateWishlistBadge();

    // ============================================
    // 17. Plant Care Quiz / Finder Logic
    // ============================================
    const quizPrevBtn = document.getElementById('quiz-prev-btn');
    const quizNextBtn = document.getElementById('quiz-next-btn');
    const quizRestartBtn = document.getElementById('quiz-restart-btn');
    const quizSteps = document.querySelectorAll('.quiz-step');
    const quizProgressBar = document.getElementById('quiz-progress-bar');
    const quizOptions = document.querySelectorAll('.quiz-option');
    const quizResultContainer = document.getElementById('quiz-result-container');

    let currentStep = 1;
    let quizAnswers = { sunlight: '', water: '', location: '' };

    function updateQuizUI() {
        quizSteps.forEach(step => {
            const stepNum = parseInt(step.getAttribute('data-step'));
            if (stepNum === currentStep || (step.getAttribute('data-step') === 'result' && currentStep === 4)) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });

        // Progress bar
        if (quizProgressBar) {
            const progressPct = ((currentStep - 1) / 3) * 100;
            quizProgressBar.style.width = progressPct + '%';
        }

        // Buttons
        if (currentStep === 4) {
            const controls = document.getElementById('quiz-controls');
            if (controls) controls.style.display = 'none';
        } else {
            const controls = document.getElementById('quiz-controls');
            if (controls) controls.style.display = 'flex';
            if (quizPrevBtn) quizPrevBtn.disabled = currentStep === 1;

            // Check if current step has an answer selected
            const activeStepEl = document.querySelector(`.quiz-step[data-step="${currentStep}"]`);
            const selectedOpt = activeStepEl ? activeStepEl.querySelector('.quiz-option.selected') : null;
            if (quizNextBtn) quizNextBtn.disabled = !selectedOpt;
        }
    }

    quizOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            // Unselect others in the same step
            const stepOptions = opt.parentElement.querySelectorAll('.quiz-option');
            stepOptions.forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');

            // Store answer
            const stepVal = opt.getAttribute('data-value');
            if (currentStep === 1) quizAnswers.sunlight = stepVal;
            else if (currentStep === 2) quizAnswers.water = stepVal;
            else if (currentStep === 3) quizAnswers.location = stepVal;

            if (quizNextBtn) quizNextBtn.disabled = false;
        });
    });

    if (quizNextBtn) {
        quizNextBtn.addEventListener('click', () => {
            if (currentStep < 3) {
                currentStep++;
                updateQuizUI();
            } else if (currentStep === 3) {
                currentStep++;
                showQuizResult();
                updateQuizUI();
            }
        });
    }

    if (quizPrevBtn) {
        quizPrevBtn.addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                updateQuizUI();
            }
        });
    }

    if (quizRestartBtn) {
        quizRestartBtn.addEventListener('click', () => {
            currentStep = 1;
            quizAnswers = { sunlight: '', water: '', location: '' };
            quizOptions.forEach(o => o.classList.remove('selected'));
            const controls = document.getElementById('quiz-controls');
            if (controls) controls.style.display = 'flex';
            updateQuizUI();
        });
    }

    function showQuizResult() {
        if (!quizResultContainer) return;

        // Recommendation matrix
        let plantId = 'p1'; // Default: Money Plant
        const { sunlight, water, location } = quizAnswers;

        if (location === 'outdoor') {
            if (sunlight === 'direct' && water !== 'forgetful') plantId = 'p5'; // Lavender
            else if (sunlight === 'direct' && water === 'forgetful') plantId = 'p7'; // Aloe Vera
            else if (water === 'attentive') plantId = 'p8'; // Mint Plant
            else plantId = 'p6'; // Basil Plant
        } else { // indoor
            if (sunlight === 'low' || water === 'forgetful') plantId = 'p2'; // Snake Plant
            else if (sunlight === 'direct' && water === 'forgetful') plantId = 'p3'; // Succulents
            else if (water === 'attentive') plantId = 'p4'; // Peace Lily
            else plantId = 'p1'; // Money Plant
        }

        // Product database details (matches collection.html attributes)
        const plantDB = {
            p1: { name: 'Money Plant (Pothos)', desc: 'Low-maintenance and air-purifying. Perfect for beginners and brings positive energy to any room.', img: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=600&q=80' },
            p2: { name: 'Snake Plant', desc: 'The ultimate survivor. Thrives in low light, purifies air 24/7, and adds a modern architectural touch.', img: 'https://images.unsplash.com/photo-1572688484438-313a56e6a160?auto=format&fit=crop&w=600&q=80' },
            p3: { name: 'Succulent Collection', desc: 'A curated set of vibrant succulents. Compact, colorful, and nearly indestructible.', img: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80' },
            p4: { name: 'Peace Lily', desc: 'Elegant white blooms that brighten shady corners. One of NASA\'s top air-purifying plants.', img: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80' },
            p5: { name: 'Lavender', desc: 'Fragrant purple blooms that attract pollinators. Great for gardens, balconies, and relaxation.', img: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80' },
            p6: { name: 'Basil Plant', desc: 'Fresh, aromatic, and kitchen-ready. Grow your own herbs and add garden-fresh flavor.', img: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=600&q=80' },
            p7: { name: 'Aloe Vera', desc: 'Nature\'s medicine cabinet. Soothes skin, purifies air, and thrives with minimal care.', img: 'https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=600&q=80' },
            p8: { name: 'Mint Plant', desc: 'Refreshing and fast-growing. Perfect for mojitos, teas, and kitchen gardens.', img: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=600&q=80' }
        };

        const result = plantDB[plantId] || plantDB.p1;
        quizResultContainer.innerHTML = `
            <div class="quiz-result-card">
                <img src="${result.img}" alt="${result.name}" class="quiz-result-img" loading="lazy">
                <div class="quiz-result-info">
                    <h4>${result.name}</h4>
                    <p>${result.desc}</p>
                    <a href="collection.html?qv=${plantId}" class="btn-primary">View Details in Collection</a>
                </div>
            </div>
        `;
    }

    // ============================================
    // 18. Product Quick-View Modal Logic (with customizer & cart integration)
    // ============================================
    const qvModal = document.getElementById('quick-view-modal');
    const qvClose = document.getElementById('quick-view-close');
    const qvBackdrop = document.getElementById('quick-view-backdrop');
    const qvDetailLinks = document.querySelectorAll('.view-details-link');

    let selectedPotStyle = 'terracotta';
    let basePrice = 299;

    const potPrices = {
        terracotta: 0,
        ceramic: 100,
        black: 150
    };

    function updateQVPrice() {
        const total = basePrice + potPrices[selectedPotStyle];
        const priceLabel = document.getElementById('qv-price-val');
        if (priceLabel) {
            priceLabel.textContent = '₹' + total;
        }
    }

    function openQuickView(card) {
        if (!qvModal) return;
        const id = card.getAttribute('data-id');
        const name = card.getAttribute('data-name');
        const desc = card.getAttribute('data-description');
        const category = card.getAttribute('data-category');
        const image = card.getAttribute('data-full-image');
        const care = card.getAttribute('data-care-difficulty');
        const water = card.getAttribute('data-watering');
        const sunlight = card.getAttribute('data-sunlight');
        basePrice = parseInt(card.getAttribute('data-price') || '299');

        selectedPotStyle = 'terracotta'; // reset

        const nameEl = document.getElementById('qv-name');
        const descEl = document.getElementById('qv-description');
        const catEl = document.getElementById('qv-category');
        const imgEl = document.getElementById('qv-image');
        const careEl = document.getElementById('qv-care');
        const waterEl = document.getElementById('qv-water');
        const sunEl = document.getElementById('qv-sunlight');

        if (nameEl) nameEl.textContent = name;
        if (descEl) descEl.textContent = desc;
        if (catEl) catEl.textContent = category;
        if (imgEl) {
            imgEl.src = image;
            imgEl.alt = name;
            imgEl.className = ''; // Reset filters
        }
        if (careEl) careEl.textContent = care;
        if (waterEl) waterEl.textContent = water;
        if (sunEl) sunEl.textContent = sunlight;

        // Customizer injection if not present
        const specsContainer = qvModal.querySelector('.quick-view-specs');
        let customizerEl = qvModal.querySelector('.qv-customizer');
        if (!customizerEl && specsContainer) {
            customizerEl = document.createElement('div');
            customizerEl.className = 'qv-customizer';
            customizerEl.innerHTML = `
                <h4>Select Pot Customization</h4>
                <div class="pot-options">
                    <button class="pot-option-btn selected" data-pot="terracotta">
                        <span>Terracotta</span>
                        <span class="pot-price-add">(+₹0)</span>
                    </button>
                    <button class="pot-option-btn" data-pot="ceramic">
                        <span>Ceramic White</span>
                        <span class="pot-price-add">(+₹100)</span>
                    </button>
                    <button class="pot-option-btn" data-pot="black">
                        <span>Matte Black</span>
                        <span class="pot-price-add">(+₹150)</span>
                    </button>
                </div>
                <div style="margin-top: 1.2rem; display: flex; align-items: center; justify-content: space-between;">
                    <span style="font-weight: 600; color: var(--primary-dark); font-size: 0.95rem;">Price:</span>
                    <strong id="qv-price-val" style="font-size: 1.3rem; color: var(--primary-dark); font-weight: 700;">₹${basePrice}</strong>
                </div>
            `;
            specsContainer.insertAdjacentElement('afterend', customizerEl);
            
            const potBtns = customizerEl.querySelectorAll('.pot-option-btn');
            potBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    potBtns.forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    selectedPotStyle = btn.getAttribute('data-pot');
                    
                    if (imgEl) {
                        imgEl.className = ''; // clear
                        imgEl.classList.add('pot-tint-' + selectedPotStyle);
                    }
                    updateQVPrice();
                });
            });
        } else if (customizerEl) {
            const potBtns = customizerEl.querySelectorAll('.pot-option-btn');
            potBtns.forEach(b => b.classList.remove('selected'));
            customizerEl.querySelector('[data-pot="terracotta"]').classList.add('selected');
            updateQVPrice();
        }

        // WhatsApp action handler
        const qvOrderBtn = document.getElementById('qv-order-btn');
        if (qvOrderBtn) {
            qvOrderBtn.onclick = () => {
                const message = `Hi Plant Mohabbat! I would like to order the ${name} (${category} plant) with a ${selectedPotStyle} pot. Total price: ₹${basePrice + potPrices[selectedPotStyle]}. Please guide me with ordering.`;
                const url = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
                window.open(url, '_blank');
            };
        }

        // Add to Cart action handler in Quick View
        let qvCartBtn = document.getElementById('qv-add-cart-btn');
        if (!qvCartBtn && qvOrderBtn) {
            qvCartBtn = document.createElement('button');
            qvCartBtn.id = 'qv-add-cart-btn';
            qvCartBtn.className = 'btn-add-to-cart';
            qvCartBtn.style.padding = '0.7rem 1.4rem';
            qvCartBtn.style.fontSize = '0.9rem';
            qvCartBtn.style.width = '100%';
            qvCartBtn.style.justifyContent = 'center';
            qvCartBtn.style.borderRadius = '30px';
            qvCartBtn.style.marginTop = '0.8rem';
            qvCartBtn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                Add to Cart
            `;
            qvOrderBtn.insertAdjacentElement('afterend', qvCartBtn);
        }
        
        if (qvCartBtn) {
            qvCartBtn.onclick = () => {
                addToCart({
                    id: id,
                    name: name,
                    image: image,
                    price: basePrice + potPrices[selectedPotStyle],
                    potStyle: selectedPotStyle,
                    quantity: 1
                });
                closeQuickView();
            };
        }

        qvModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeQuickView() {
        if (qvModal) {
            qvModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    qvDetailLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const card = link.closest('.product-card');
            openQuickView(card);
        });
    });

    if (qvClose) qvClose.addEventListener('click', closeQuickView);
    if (qvBackdrop) qvBackdrop.addEventListener('click', closeQuickView);

    // Deep link quick-view checking
    const qvDeepLinkVal = urlParams.get('qv');
    if (qvDeepLinkVal) {
        const matchingCard = document.querySelector(`.product-card[data-id="${qvDeepLinkVal}"]`);
        if (matchingCard) {
            setTimeout(() => openQuickView(matchingCard), 500);
        }
    }

    // ============================================
    // 19. Gallery Fullscreen Lightbox Logic
    // ============================================
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxBackdrop = document.getElementById('lightbox-backdrop');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const galleryItems = document.querySelectorAll('.gallery-grid-masonry .gallery-item');

    let activeImageIndex = 0;
    let imagesList = [];

    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        const overlayText = item.querySelector('.gallery-item-overlay p');
        imagesList.push({
            src: img.getAttribute('src').replace('&fit=crop&w=600', '').replace('&fit=crop&w=800', ''), // fetch larger sizes for fullscreen
            caption: overlayText ? overlayText.textContent : 'Plant Mohabbat Gallery Image'
        });

        item.addEventListener('click', () => {
            activeImageIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        if (!lightboxModal) return;
        updateLightboxImage();
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (lightboxModal) {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    function updateLightboxImage() {
        if (!lightboxImage || imagesList.length === 0) return;
        lightboxImage.src = imagesList[activeImageIndex].src;
        lightboxImage.alt = imagesList[activeImageIndex].caption;
        if (lightboxCaption) {
            lightboxCaption.textContent = imagesList[activeImageIndex].caption;
        }
    }

    function nextLightboxImage() {
        activeImageIndex = (activeImageIndex + 1) % imagesList.length;
        updateLightboxImage();
    }

    function prevLightboxImage() {
        activeImageIndex = (activeImageIndex - 1 + imagesList.length) % imagesList.length;
        updateLightboxImage();
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
    if (lightboxNext) lightboxNext.addEventListener('click', nextLightboxImage);
    if (lightboxPrev) lightboxPrev.addEventListener('click', prevLightboxImage);

    // Keyboard controls for Lightbox
    window.addEventListener('keydown', (e) => {
        if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowRight') nextLightboxImage();
        else if (e.key === 'ArrowLeft') prevLightboxImage();
    });

    // Touch support for lightbox
    if (lightboxModal) {
        let lbTouchStart = 0;
        let lbTouchEnd = 0;
        lightboxModal.addEventListener('touchstart', (e) => {
            lbTouchStart = e.changedTouches[0].screenX;
        }, { passive: true });
        lightboxModal.addEventListener('touchend', (e) => {
            lbTouchEnd = e.changedTouches[0].screenX;
            const swipeDistance = lbTouchStart - lbTouchEnd;
            if (Math.abs(swipeDistance) > 60) {
                if (swipeDistance > 0) nextLightboxImage();
                else prevLightboxImage();
            }
        }, { passive: true });
    }

    // ============================================
    // 20. Footer Newsletter Submission Handler
    // ============================================
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[type="email"]');
            const msg = form.parentElement.querySelector('.newsletter-msg');

            if (msg) msg.style.display = 'block';
            if (input) input.value = '';
            setTimeout(() => {
                if (msg) msg.style.display = 'none';
            }, 3000);
        });
    });

    // ============================================
    // Dynamic Cart Drawer Injection & Setup
    // ============================================
    const cartHtml = `
        <div class="cart-backdrop" id="cart-backdrop"></div>
        <div class="cart-sidebar" id="cart-sidebar">
            <div class="cart-header">
                <h3>Shopping Cart</h3>
                <button class="cart-close-btn" id="cart-close-btn">&times;</button>
            </div>
            <div class="cart-items-list" id="cart-items-container">
                <!-- Dynamically populated -->
            </div>
            <div class="cart-footer">
                <div class="cart-summary-line">
                    <span>Subtotal:</span>
                    <span id="cart-subtotal">₹0</span>
                </div>
                <button class="cart-checkout-btn" id="cart-checkout-action-btn">Proceed to Checkout</button>
            </div>
        </div>
        
        <!-- PWA Install Banner -->
        <div class="pwa-install-banner" id="pwa-install-banner">
            <div class="pwa-install-details">
                <h5>Add to Home Screen</h5>
                <p>Install Plant Mohabbat for instant offline access! 🌱</p>
            </div>
            <button class="pwa-install-btn" id="pwa-install-btn">Install</button>
            <button class="pwa-install-close" id="pwa-install-close">&times;</button>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', cartHtml);

    // ============================================
    // Curtain Transition on Load
    // ============================================
    const curtain = document.getElementById('page-transition-curtain');
    if (curtain) {
        curtain.classList.add('slide-out');
        setTimeout(() => {
            curtain.classList.remove('slide-out');
        }, 400);
    }
    
    // Intercept local links for custom page transitions
    const localLinks = document.querySelectorAll('a');
    localLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('tel:') && !href.startsWith('mailto:') && !href.startsWith('javascript') && !link.getAttribute('target') && !link.classList.contains('view-details-link') && !link.classList.contains('wishlist-btn')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                if (curtain) {
                    curtain.classList.add('slide-in');
                    setTimeout(() => {
                        window.location.href = href;
                    }, 400);
                } else {
                    window.location.href = href;
                }
            });
        }
    });

    // ============================================
    // Theme Toggler Switch & Sync
    // ============================================
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const isDark = document.documentElement.classList.toggle('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }

    // ============================================
    // Shopping Cart Operations & Calculations
    // ============================================
    let cart = JSON.parse(localStorage.getItem('plant_cart') || '[]');
    
    function saveCart() {
        localStorage.setItem('plant_cart', JSON.stringify(cart));
        updateCartBadge();
    }
    
    function updateCartBadge() {
        const badgeCount = document.getElementById('cart-count');
        if (badgeCount) {
            const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
            badgeCount.textContent = totalQty;
            badgeCount.style.transform = 'scale(1.3)';
            setTimeout(() => badgeCount.style.transform = 'scale(1)', 200);
        }
    }
    
    function addToCart(newItem) {
        const existing = cart.find(item => item.id === newItem.id && item.potStyle === newItem.potStyle);
        if (existing) {
            existing.quantity += newItem.quantity;
        } else {
            cart.push(newItem);
        }
        saveCart();
        renderCart();
        openCart();
    }
    
    function openCart() {
        const sidebar = document.getElementById('cart-sidebar');
        const backdrop = document.getElementById('cart-backdrop');
        if (sidebar && backdrop) {
            sidebar.classList.add('active');
            backdrop.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeCart() {
        const sidebar = document.getElementById('cart-sidebar');
        const backdrop = document.getElementById('cart-backdrop');
        if (sidebar && backdrop) {
            sidebar.classList.remove('active');
            backdrop.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    function renderCart() {
        const container = document.getElementById('cart-items-container');
        const subtotalEl = document.getElementById('cart-subtotal');
        const checkoutBtn = document.getElementById('cart-checkout-action-btn');
        if (!container) return;
        
        if (cart.length === 0) {
            container.innerHTML = `
                <div class="cart-empty-state">
                    <p>Your cart is empty 🌿</p>
                    <a href="collection.html" class="btn-primary" style="display:inline-block; font-size:0.8rem; padding:0.6rem 1.2rem;">Shop Now</a>
                </div>
            `;
            if (subtotalEl) subtotalEl.textContent = '₹0';
            if (checkoutBtn) checkoutBtn.disabled = true;
            return;
        }
        
        if (checkoutBtn) checkoutBtn.disabled = false;
        
        let subtotal = 0;
        container.innerHTML = '';
        
        cart.forEach((item, index) => {
            const rowTotal = item.price * item.quantity;
            subtotal += rowTotal;
            
            const itemRow = document.createElement('div');
            itemRow.className = 'cart-item-row';
            itemRow.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <span class="cart-item-pot-style">Pot: ${item.potStyle.toUpperCase()}</span>
                    <div class="cart-item-price">₹${item.price}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="cart-qty-btn decrease-qty" data-index="${index}">-</button>
                    <span class="cart-qty-val">${item.quantity}</span>
                    <button class="cart-qty-btn increase-qty" data-index="${index}">+</button>
                </div>
                <button class="cart-item-remove" data-index="${index}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            `;
            container.appendChild(itemRow);
        });
        
        if (subtotalEl) subtotalEl.textContent = '₹' + subtotal;
        
        container.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'));
                if (cart[idx].quantity > 1) {
                    cart[idx].quantity--;
                } else {
                    cart.splice(idx, 1);
                }
                saveCart();
                renderCart();
            });
        });
        
        container.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'));
                cart[idx].quantity++;
                saveCart();
                renderCart();
            });
        });
        
        container.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'));
                cart.splice(idx, 1);
                saveCart();
                renderCart();
            });
        });
    }
    
    // Bind global drawer buttons
    const cartNavBtn = document.getElementById('cart-nav-btn');
    if (cartNavBtn) cartNavBtn.addEventListener('click', openCart);
    
    const cartCloseBtn = document.getElementById('cart-close-btn');
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    
    const cartBackdrop = document.getElementById('cart-backdrop');
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
    
    const cartCheckoutAction = document.getElementById('cart-checkout-action-btn');
    if (cartCheckoutAction) {
        cartCheckoutAction.addEventListener('click', () => {
            closeCart();
            if (curtain) {
                curtain.classList.add('slide-in');
                setTimeout(() => {
                    window.location.href = 'checkout.html';
                }, 600);
            } else {
                window.location.href = 'checkout.html';
            }
        });
    }
    
    // Cards add button on collection page
    const cardsAddBtns = document.querySelectorAll('.btn-add-to-cart[data-id]');
    cardsAddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            const card = btn.closest('.product-card');
            if (card) {
                addToCart({
                    id: card.getAttribute('data-id'),
                    name: card.getAttribute('data-name'),
                    image: card.getAttribute('data-full-image'),
                    price: parseInt(card.getAttribute('data-price') || '299'),
                    potStyle: 'terracotta',
                    quantity: 1
                });
            }
        });
    });
    
    updateCartBadge();
    renderCart();

    // ============================================
    // Checkout Page Dynamic Calculations & Form
    // ============================================
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        const summaryContainer = document.getElementById('checkout-items-container');
        const subtotalEl = document.getElementById('checkout-subtotal');
        const shippingEl = document.getElementById('checkout-shipping');
        const taxEl = document.getElementById('checkout-tax');
        const totalEl = document.getElementById('checkout-total');
        
        function renderCheckoutSummary() {
            if (!summaryContainer) return;
            if (cart.length === 0) {
                summaryContainer.innerHTML = '<p>Your cart is empty! 🌿</p>';
                return;
            }
            
            summaryContainer.innerHTML = '';
            let subtotal = 0;
            cart.forEach(item => {
                subtotal += item.price * item.quantity;
                const itemRow = document.createElement('div');
                itemRow.className = 'checkout-summary-row';
                itemRow.innerHTML = `
                    <div class="checkout-summary-row-details">
                        <h5>${item.name} (x${item.quantity})</h5>
                        <span>Pot: ${item.potStyle.toUpperCase()}</span>
                    </div>
                    <strong>₹${item.price * item.quantity}</strong>
                `;
                summaryContainer.appendChild(itemRow);
            });
            
            const shipping = subtotal > 500 || subtotal === 0 ? 0 : 50;
            const tax = Math.round(subtotal * 0.18);
            const total = subtotal + shipping + tax;
            
            if (subtotalEl) subtotalEl.textContent = '₹' + subtotal;
            if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : '₹' + shipping;
            if (taxEl) taxEl.textContent = '₹' + tax;
            if (totalEl) totalEl.textContent = '₹' + total;
            
            const submitBtn = document.getElementById('checkout-submit-btn');
            if (submitBtn) submitBtn.textContent = `Place Order • ₹${total} 🌿`;
        }
        
        renderCheckoutSummary();
        
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            cart = [];
            saveCart();
            renderCart();
            
            const successModal = document.getElementById('success-modal');
            if (successModal) {
                successModal.classList.add('active');
                triggerConfetti();
            }
        });
    }
    
    // HTML5 Confetti Canvas engine
    function triggerConfetti() {
        const cCanvas = document.getElementById('success-confetti-canvas');
        if (!cCanvas) return;
        const cCtx = cCanvas.getContext('2d');
        
        cCanvas.width = window.innerWidth;
        cCanvas.height = window.innerHeight;
        
        const colors = ['#2A4F41', '#3D6B58', '#608F78', '#F4BA44', '#FFFFFF'];
        const particles = [];
        
        for (let i = 0; i < 150; i++) {
            particles.push({
                x: Math.random() * cCanvas.width,
                y: Math.random() * cCanvas.height - cCanvas.height,
                size: Math.random() * 8 + 4,
                speedX: Math.random() * 4 - 2,
                speedY: Math.random() * 5 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 4 - 2
            });
        }
        
        function drawConfetti() {
            cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
            let active = false;
            particles.forEach(p => {
                p.x += p.speedX;
                p.y += p.speedY;
                p.rotation += p.rotationSpeed;
                
                if (p.y < cCanvas.height) {
                    active = true;
                    cCtx.save();
                    cCtx.translate(p.x, p.y);
                    cCtx.rotate(p.rotation * Math.PI / 180);
                    cCtx.fillStyle = p.color;
                    cCtx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
                    cCtx.restore();
                }
            });
            
            if (active) requestAnimationFrame(drawConfetti);
        }
        drawConfetti();
    }

    // ============================================
    // PWA Service Worker & Install Banner Prompts
    // ============================================
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('service-worker.js')
                .then(reg => console.log('ServiceWorker registered!', reg))
                .catch(err => console.log('ServiceWorker registration failed:', err));
        });
    }
    
    let deferredPrompt;
    const installBanner = document.getElementById('pwa-install-banner');
    const installBtn = document.getElementById('pwa-install-btn');
    const installClose = document.getElementById('pwa-install-close');
    
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (installBanner) {
            setTimeout(() => installBanner.classList.add('active'), 4000);
        }
    });
    
    if (installBtn) {
        installBtn.addEventListener('click', () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('User installed PWA');
                    }
                    deferredPrompt = null;
                    if (installBanner) installBanner.classList.remove('active');
                });
            }
        });
    }
    
    if (installClose) {
        installClose.addEventListener('click', () => {
            if (installBanner) installBanner.classList.remove('active');
        });
    }

});