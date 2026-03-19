
        // Initialize AOS
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });

        // Initialize Swiper
        const swiper = new Swiper('.missionSwiper', {
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
        });

        // Create floating particles
        function createParticles() {
            const container = document.getElementById('particles');
            for (let i = 0; i < 50; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.width = Math.random() * 10 + 5 + 'px';
                particle.style.height = particle.style.width;
                particle.style.left = Math.random() * 100 + 'vw';
                particle.style.top = Math.random() * 100 + 'vh';
                particle.style.background = i % 3 === 0 ? 'var(--primary)' : i % 3 === 1 ? 'var(--accent)' : 'var(--success)';
                particle.style.opacity = Math.random() * 0.2 + 0.05;
                particle.style.animationDuration = Math.random() * 30 + 20 + 's';
                particle.style.animationDelay = Math.random() * 5 + 's';
                container.appendChild(particle);
            }
        }

        // Create interactive map points
        function createMapPoints() {
            const map = document.getElementById('impactMap');
            const points = [
                {x: 20, y: 30, title: 'Kampala', count: '8,000+ students'},
                {x: 60, y: 40, title: 'Mbale', count: '3,000+ students'},
                {x: 40, y: 60, title: 'Mbarara', count: '2,500+ students'},
                {x: 80, y: 70, title: 'Gulu', count: '1,800+ students'},
                {x: 30, y: 80, title: 'Jinja', count: '2,200+ students'},
            ];
            
            points.forEach(point => {
                const pointEl = document.createElement('div');
                pointEl.className = 'map-point';
                pointEl.style.left = point.x + '%';
                pointEl.style.top = point.y + '%';
                pointEl.setAttribute('data-title', point.title);
                pointEl.setAttribute('data-count', point.count);
                
                pointEl.addEventListener('mouseenter', function() {
                    const tooltip = document.createElement('div');
                    tooltip.className = 'map-tooltip';
                    tooltip.innerHTML = `<strong>${point.title}</strong><br>${point.count}`;
                    tooltip.style.position = 'absolute';
                    tooltip.style.background = 'rgba(0,0,0,0.8)';
                    tooltip.style.color = 'white';
                    tooltip.style.padding = '8px 12px';
                    tooltip.style.borderRadius = '4px';
                    tooltip.style.top = '-60px';
                    tooltip.style.left = '50%';
                    tooltip.style.transform = 'translateX(-50%)';
                    tooltip.style.whiteSpace = 'nowrap';
                    tooltip.style.zIndex = '1000';
                    this.appendChild(tooltip);
                });
                
                pointEl.addEventListener('mouseleave', function() {
                    const tooltip = this.querySelector('.map-tooltip');
                    if (tooltip) tooltip.remove();
                });
                
                map.appendChild(pointEl);
            });
        }

        // Animated counters
        function animateCounters() {
            const counters = document.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                const suffix = counter.textContent.includes('%') ? '%' : '';
                let current = 0;
                const increment = target / 100;
                
                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        counter.textContent = Math.floor(current) + suffix;
                        setTimeout(updateCounter, 20);
                    } else {
                        counter.textContent = target + suffix;
                    }
                };
                
                updateCounter();
            });
        }

        // AI testimonials generator
        function generateAITestimonials() {
            const container = document.getElementById('aiTestimonials');
            const testimonials = [
                "95% of students report improved grades within 3 months of using our platform.",
                "Average study time increased by 40% with our gamified learning system.",
                "Teachers report 60% reduction in syllabus completion time using our tools.",
                "Student engagement rates are 3x higher than traditional learning methods."
            ];
            
            testimonials.forEach((testimonial, index) => {
                setTimeout(() => {
                    const bubble = document.createElement('div');
                    bubble.className = 'ai-bubble';
                    bubble.textContent = testimonial;
                    container.appendChild(bubble);
                }, index * 1000);
            });
        }

        // Back to top button
        const backToTopBtn = document.getElementById('backToTop');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.style.display = 'flex';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Initialize everything when page loads
        document.addEventListener('DOMContentLoaded', () => {
            createParticles();
            createMapPoints();
            setTimeout(animateCounters, 500);
            setTimeout(generateAITestimonials, 1000);
            
            // Update copyright year
            document.querySelectorAll('footer p').forEach(p => {
                p.innerHTML = p.innerHTML.replace('2025', new Date().getFullYear());
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
