 // Active nav state follows scroll position
        const sections = document.querySelectorAll('.story-section');
        const navLinks = document.querySelectorAll('.topnav a');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
                    });
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });

        sections.forEach(section => observer.observe(section));

        // Shrink top bar after scrolling past hero
        const topbar = document.querySelector('.topbar');
        const hero = document.querySelector('.hero');
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                topbar.classList.toggle('scrolled', !entry.isIntersecting);
            });
        }, { threshold: 0.05 });
        heroObserver.observe(hero);

        // Hide nav on scroll down, reveal it on scroll up
        let lastScrollY = window.scrollY;
        let ticking = false;

        function handleScrollDirection() {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY && currentScrollY > 80) {
                // scrolling down, and past the very top — hide
                topbar.classList.add('hide-nav');
            } else {
                // scrolling up, or near the very top — reveal
                topbar.classList.remove('hide-nav');
            }

            lastScrollY = currentScrollY;
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(handleScrollDirection);
                ticking = true;
            }
        });