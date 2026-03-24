document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Initial check
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }

    // Handle mobile menu interaction
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const navLinksMenus = document.querySelectorAll('.nav-links');
            navLinksMenus.forEach(nav => {
                if(nav.style.display === 'flex' && nav.classList.contains('mobile-active')) {
                    nav.style.display = '';
                    nav.classList.remove('mobile-active');
                } else {
                    nav.style.display = 'flex';
                    nav.style.flexDirection = 'column';
                    nav.style.position = 'absolute';
                    nav.style.top = '70px';
                    nav.style.left = '0';
                    nav.style.width = '100%';
                    nav.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
                    nav.style.backdropFilter = 'blur(10px)';
                    nav.style.padding = '20px';
                    nav.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
                    nav.style.alignItems = 'flex-start';
                    nav.classList.add('mobile-active');
                }
            });
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if(window.innerWidth <= 768) {
                const navLinksMenus = document.querySelectorAll('.nav-links.mobile-active');
                navLinksMenus.forEach(nav => {
                    nav.style.display = '';
                    nav.classList.remove('mobile-active');
                });
            }
        });
    });

    // Interactive card hover functionality
    const cards = document.querySelectorAll('.menu-card, .feature-card, .review-card');
    cards.forEach(card => {
        if(!card.classList.contains('review-card')){
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px)';
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        }
    });

    // Animate trust items on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.trust-item, .feature-card, .menu-card').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) ${index % 4 * 0.1}s`;
        observer.observe(el);
    });
});
