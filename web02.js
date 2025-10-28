// Initialize AOS
        AOS.init({
            duration: 1000,
            once: true
        });

        // Counter Animation
        const counters = document.querySelectorAll('.stat-number');
        const speed = 200;

        const countUp = () => {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-count');
                const count = +counter.innerText;
                const increment = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(countUp, 10);
                } else {
                    counter.innerText = target;
                }
            });
        };

        // Trigger counter when in view
        const observerOptions = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    countUp();
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const statsSection = document.querySelector('.stats-container');
        if (statsSection) {
            observer.observe(statsSection);
        }

        // Smooth scroll
        function scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Show registration modal
        function showRegistrationModal() {
            const modal = new bootstrap.Modal(document.getElementById('registrationModal'));
            modal.show();
        }

        // Submit form
        function submitForm() {
            const regModal = bootstrap.Modal.getInstance(document.getElementById('registrationModal'));
            regModal.hide();
            
            setTimeout(() => {
                const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                successModal.show();
            }, 500);
        }

        // Download brochure
        function downloadBrochure() {
            alert('Brosur akan segera diunduh');
        }

        // Gallery modal
        function openGalleryModal(id) {
            // Implement gallery modal functionality
            console.log('Opening gallery item', id);
        }

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            } else {
                navbar.style.background = 'var(--glass)';
            }
        });

        // Add hover effect to bento items
        document.querySelectorAll('.bento-item').forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Parallax effect for floating shapes
        window.addEventListener('mousemove', (e) => {
            const shapes = document.querySelectorAll('.floating-shape');
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 20;
                shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });