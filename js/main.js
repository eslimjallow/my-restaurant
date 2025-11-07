/**
 * Main JavaScript - Core site functionality
 * Handles navigation, scroll, common forms
 */

(function() {
    'use strict';

    // Initialization when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        initNavigation();
        initScrollEffects();
        initNewsletterForm();
        setMinDateForReservations();
    });

    /**
     * Initializes mobile navigation and scroll effects
     */
    function initNavigation() {
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');
        const navbar = document.getElementById('navbar');

        // Toggle mobile menu
        if (menuToggle) {
            menuToggle.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                menuToggle.classList.toggle('active');
            });
        }

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    navMenu.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            });
        });

        // Scroll effect on navbar
        if (navbar) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
        }
    }

    /**
     * Smooth scroll effects and animations
     */
    function initScrollEffects() {
        // Animate elements on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements with animation class
        const animatedElements = document.querySelectorAll('.dish-card, .testimonial-card, .philosophy-card');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    /**
     * Handles newsletter form
     */
    function initNewsletterForm() {
        const newsletterForm = document.getElementById('newsletterForm');
        
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const email = this.querySelector('input[type="email"]').value;
                
                // Here you can integrate with your newsletter service
                // For now, just show a message
                alert('Thank you for subscribing! We will keep you informed about our news and updates.');
                this.reset();
            });
        }
    }

    /**
     * Sets minimum date for reservations (today)
     */
    function setMinDateForReservations() {
        const dateInput = document.getElementById('date');
        
        if (dateInput) {
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const day = String(today.getDate()).padStart(2, '0');
            const minDate = `${year}-${month}-${day}`;
            
            dateInput.setAttribute('min', minDate);
        }
    }

})();

