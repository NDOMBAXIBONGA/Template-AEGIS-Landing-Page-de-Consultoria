document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initMobileMenu();
    initScrollReveal();
    initFaqAccordion();
    initContactForm();
});

/**
 * Navbar Scroll Effect
 * Toggles a class when user scrolls down to add styling/blur.
 */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Trigger scroll check on page load as well
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }
}

/**
 * Mobile Navigation Menu
 * Handles slide/fade-in menu toggle on tablet/mobile screens.
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const navbar = document.getElementById('navbar');
    
    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener('click', () => {
        const isActive = navbar.classList.toggle('menu-active');
        menuToggle.setAttribute('aria-expanded', isActive);
        
        // Disable page scroll when menu is active on mobile
        if (isActive) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close menu when clicking a nav link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('menu-active');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
}

/**
 * Intersection Observer scroll reveals
 * Reveals sections and elements as they enter the viewport.
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve after animating once to prevent repeated transitions on scroll
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * Interactive FAQ Accordion (CSS-Grid Animado)
 * Handles class toggling. The layout engine does the heavy lifting via CSS transitions.
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        
        if (!header) return;

        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            
            // Close all open items first for a single-open accordion feel
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherHeader = otherItem.querySelector('.faq-header');
                    if (otherHeader) {
                        otherHeader.setAttribute('aria-expanded', 'false');
                    }
                }
            });

            // Toggle current item
            if (isOpen) {
                item.classList.remove('active');
                header.setAttribute('aria-expanded', 'false');
            } else {
                item.classList.add('active');
                header.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

/**
 * Qualifying Lead Form Behavior
 * Handles form validations, submission simulations with animations, and overlays.
 */
function initContactForm() {
    const form = document.getElementById('consult-form');
    const successOverlay = document.getElementById('form-success');
    
    if (!form || !successOverlay) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Basic fields validation check
        const fields = form.querySelectorAll('.form-control[required]');
        let isValid = true;
        
        fields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = 'var(--gold-dark)';
            } else {
                field.style.borderColor = '';
            }
        });
        
        if (!isValid) return;

        // Animate button to showcase loading state
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Registrando Diagnóstico com Segurança...';
        submitBtn.style.opacity = '0.7';

        // Simulate high-security database write API delay (1.5 seconds)
        setTimeout(() => {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            submitBtn.style.opacity = '';
            
            // Display visual feedback of premium success state
            successOverlay.classList.add('active');
            
            // Reset form inputs after successfully storing
            form.reset();
        }, 1500);
    });
}

/**
 * Reset form from success state
 * Made global to link directly to button onclick in HTML.
 */
window.resetFormState = function() {
    const successOverlay = document.getElementById('form-success');
    if (successOverlay) {
        successOverlay.classList.remove('active');
    }
};
