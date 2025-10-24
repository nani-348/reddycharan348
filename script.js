document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- Vanta.js Background ---
    if (window.VANTA) {
        VANTA.NEURONS({
            el: "#hero",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x00f5c4,
            backgroundColor: 0x121212,
            points: 12.00,
            maxDistance: 20.00,
            spacing: 15.00
        });
    }

    // --- Hero Parallax Effect ---
    const heroSection = document.getElementById('hero');
    const heroText = document.querySelector('.hero-text');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroSection && heroText && heroImage) {
        heroSection.addEventListener('mousemove', (e) => {
            if (window.innerWidth < 768) return; // Disable on mobile

            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            const xPos = (clientX / innerWidth - 0.5);
            const yPos = (clientY / innerHeight - 0.5);

            const textX = xPos * -30;
            const textY = yPos * -30;
            const textRotateX = yPos * -10;
            const textRotateY = xPos * 10;
            
            const imageX = xPos * 20;
            const imageY = yPos * 20;
            const imageRotateX = yPos * -15;
            const imageRotateY = xPos * 15;

            heroText.style.transform = `translate3d(${textX}px, ${textY}px, 0) rotateX(${textRotateX}deg) rotateY(${textRotateY}deg)`;
            heroImage.style.transform = `translate3d(${imageX}px, ${imageY}px, 0) rotateX(${imageRotateX}deg) rotateY(${imageRotateY}deg)`;
        });

        heroSection.addEventListener('mouseleave', () => {
             heroText.style.transform = `translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)`;
             heroImage.style.transform = `translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)`;
        });
    }

    // --- Header Style on Scroll ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Reveal Elements on Scroll ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Active Navigation Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLi = document.querySelectorAll('.nav-links a');

    const observerOptions = {
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLi.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // --- Contact Form Submission ---
    (function() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const publicKey = '_KIpKmWfbZ2H4Yp00';
        const serviceID = 'service_d56n9km';
        const templateID = 'template_mpencfi';

        emailjs.init({ publicKey: publicKey });

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnHTML = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';
            
            emailjs.sendForm(serviceID, templateID, this)
                .then(() => {
                    alert('Thank you! Your message has been sent.');
                    form.reset();
                }, (err) => {
                    console.error('FAILED...', err);
                    alert('Oops! Something went wrong and your message could not be sent. Please try again later.');
                }).finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                });
        });
    })();

});