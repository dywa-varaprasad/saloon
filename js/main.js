/* 
=========================================================
Luxe Salon - Main JavaScript & GSAP Animations
=========================================================
*/

document.addEventListener('DOMContentLoaded', () => {

    /* 
    ========================================
    1. Theme Toggle (Dark / Light Mode)
    ========================================
    */
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage for preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.classList.remove('light-mode', 'dark-mode');
        body.classList.add(currentTheme);
        updateThemeIcon(currentTheme);
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('theme', 'dark-mode');
            updateThemeIcon('dark-mode');
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('theme', 'light-mode');
            updateThemeIcon('light-mode');
        }
    });

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark-mode') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }


    /* 
    ========================================
    2. Mobile Menu Handling
    ========================================
    */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            hamburger.classList.toggle('active'); // Setup animation for lines if desired
        });
    }


    /* 
    ========================================
    3. Sticky Header
    ========================================
    */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    /* 
    ========================================
    4. Offer Countdown Timer
    ========================================
    */
    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
        // Set date 3 days from now
        const countDownDate = new Date().getTime() + (3 * 24 * 60 * 60 * 1000);

        const x = setInterval(function() {
            const now = new Date().getTime();
            const distance = countDownDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').innerText = days.toString().padStart(2, '0');
            document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
            document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');

            if (distance < 0) {
                clearInterval(x);
                countdownEl.innerHTML = "<span style='color:var(--accent); font-size:1.5rem;'>Offer Expired</span>";
            }
        }, 1000);
    }


    /* 
    ========================================
    5. Testimonial Slider (Basic Auto-scroll)
    ========================================
    */
    const testimonialTrack = document.getElementById('testimonial-track');
    if(testimonialTrack && window.innerWidth < 768) {
        // Simple interval for mobile auto scroll
        let scrollPos = 0;
        setInterval(() => {
            if(testimonialTrack.scrollLeft + testimonialTrack.clientWidth >= testimonialTrack.scrollWidth) {
                testimonialTrack.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                testimonialTrack.scrollBy({ left: testimonialTrack.clientWidth, behavior: 'smooth' });
            }
        }, 4000);
    }


    /* 
    ========================================
    6. GSAP Animations (ScrollTrigger)
    ========================================
    */
    // Check if GSAP is loaded
    if (typeof gsap !== 'undefined') {
        
        // Register ScrollTrigger
        gsap.registerPlugin(ScrollTrigger);

        // --- Hero Section Entrance ---
        const heroTl = gsap.timeline();
        
        // Background scale down slowly
        gsap.to('.hero-bg img', {
            scale: 1,
            duration: 2,
            ease: "power2.out"
        });

        // Content fade in and up
        heroTl.to('.hero-title', {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: 0.2
        })
        .to('.hero-subtitle', {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        }, "-=0.7")
        .to('.hero-cta', {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.6");


        // --- Service Cards Stagger ---
        gsap.utils.toArray('.service-card').forEach((card, i) => {
            gsap.to(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%", // Animation starts when top of card is 85% down viewport
                    toggleActions: "play none none reverse"
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out",
                delay: i * 0.15 // Stagger effect based on index
            });
        });

        // --- Section Headers ---
        gsap.utils.toArray('.section-header').forEach(header => {
            gsap.from(header, {
                scrollTrigger: {
                    trigger: header,
                    start: "top 85%",
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            });
            
            // Divider width animation
            gsap.from(header.querySelector('.divider'), {
                scrollTrigger: {
                    trigger: header,
                    start: "top 85%",
                },
                width: 0,
                duration: 1,
                ease: "power2.out",
                delay: 0.3
            });
        });

        // --- Offer Banner Parallax ---
        if(document.querySelector('.offer-banner')) {
            gsap.to('.offer-image img', {
                scrollTrigger: {
                    trigger: '.offer-banner',
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1 // Smooth scrubbing effect attached to scroll
                },
                yPercent: 20, // Moves image down slightly as user scrolls up
                ease: "none"
            });
        }
    }
});
