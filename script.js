/**
 * ============================================
 * SCRIPT.JS
 * Agency Website 2.0
 * ============================================
 *
 * Contents:
 * 1. Configuration
 * 2. Event Listeners (DOM Ready)
 * 3. WhatsApp Link Initialization
 * 4. Mobile Navigation Toggle (Upgraded)
 * 5. Smooth Scrolling Helper
 * 6. Dynamic Year
 * 7. Scroll Animations (IntersectionObserver)
 * 8. Analytics Stub
 *
 */

// --------------------------------------------
// 1. Configuration
// --------------------------------------------
// Update these variables to change contact info
const WHATSAPP_CONFIG = {
    PHONE_NUMBER: '918953379628', // Use country code, no '+' or '00'
    DEFAULT_MESSAGE: "Hi Vinayak, I'm interested in your agency services. Let's grow my business.",
    BASE_URL: 'https://wa.me/'
};


// --------------------------------------------
// 2. Event Listeners (DOM Ready)
// --------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    initWhatsAppLinks();
    initMobileNav();
    initSmoothScroll();
    initDynamicYear();
    initScrollAnimations();
});


// --------------------------------------------
// 3. WhatsApp Link Initialization
// --------------------------------------------
function initWhatsAppLinks() {
    const { PHONE_NUMBER, DEFAULT_MESSAGE, BASE_URL } = WHATSAPP_CONFIG;
    
    // Build the encoded URL
    const message = encodeURIComponent(DEFAULT_MESSAGE);
    const waURL = `${BASE_URL}${PHONE_NUMBER}?text=${message}`;

    // Find all CTA elements
    const ctaElements = document.querySelectorAll('[data-cta-whatsapp]');

    if (ctaElements.length === 0) {
        console.warn('No WhatsApp CTA elements found. (Missing [data-cta-whatsapp] attribute)');
        return;
    }

    // Apply the URL to all CTA elements
    ctaElements.forEach(el => {
        if (el.tagName === 'A') {
            el.href = waURL;
            el.target = '_blank'; // Open in a new tab
            el.rel = 'noopener noreferrer';
        } else {
            console.warn('CTA element is not an <a> tag:', el);
        }

        // Add analytics event listener
        el.addEventListener('click', (e) => {
            // Check if it's a primary CTA
            if (e.currentTarget.classList.contains('button--primary') || e.currentTarget.classList.contains('fab')) {
                sendConversionEvent('click_whatsapp_primary');
            } else {
                sendConversionEvent('click_whatsapp_secondary');
            }
        });
    });
}


// --------------------------------------------
// 4. Mobile Navigation Toggle (Upgraded)
// --------------------------------------------
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('#primary-navigation');
    const navLinks = document.querySelectorAll('.nav__link');

    if (!navToggle || !nav) {
        console.warn('Mobile navigation elements not found.');
        return;
    }

    const openNav = () => {
        navToggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('nav-open');
    };

    const closeNav = () => {
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
    };

    // Toggle nav open/close on button click
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation(); // Stop click from bubbling to document
        const isExpanded = document.body.classList.contains('nav-open');
        if (isExpanded) {
            closeNav();
        } else {
            openNav();
        }
    });

    // Close nav when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeNav();
        });
    });

    // --- FIX 3: Click outside to close ---
    document.addEventListener('click', (e) => {
        if (!document.body.classList.contains('nav-open')) {
            return; // Nav is already closed, do nothing
        }

        // Close if click is NOT on the nav toggle or inside the nav menu
        if (!navToggle.contains(e.target) && !nav.contains(e.target)) {
            closeNav();
        }
    });
    
    // Stop clicks *inside* the nav from bubbling to the document
    nav.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}


// --------------------------------------------
// 5. Smooth Scrolling Helper
// --------------------------------------------
function initSmoothScroll() {
    // This function is now simpler, as 'scroll-behavior: smooth'
    // and 'scroll-padding-top' in the CSS handle most of the work
    // for anchor links (e.g., <a href="#services">).
    
    // We add this listener to ensure JS-driven scrolls are also smooth
    // (e.g., if a button not in the nav needs to scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Ignore links that don't point to an ID
            if (href === '#' || href === '') {
                e.preventDefault();
                // Scroll to top
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            const targetElement = document.querySelector(href);
            
            // If target exists, let the browser's smooth scroll handle it
            if (targetElement) {
                // We don't even need e.preventDefault() if CSS is set up
            }
        });
    });
}


// --------------------------------------------
// 6. Dynamic Year
// --------------------------------------------
function initDynamicYear() {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    } else {
        console.warn('Element with ID "current-year" not found.');
    }
}


// --------------------------------------------
// 7. Scroll Animations (IntersectionObserver)
// --------------------------------------------
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-in');

    if (!animatedElements.length) {
        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = el.style.getPropertyValue('--animation-delay') || '0ms';
                
                // Add delay if specified
                setTimeout(() => {
                    el.classList.add('is-visible');
                }, parseInt(delay, 10));

                // Stop observing once animated
                observer.unobserve(el);
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    animatedElements.forEach(el => {
        observer.observe(el);
    });
}


// --------------------------------------------
// 8. Analytics Stub
// --------------------------------------------
/**
 * Sends a conversion event to analytics platforms.
 * This is a stub function. Replace with your actual tracking code.
 * @param {string} eventName - The name of the event (e.g., 'click_whatsapp').
 */
function sendConversionEvent(eventName) {
    console.log(`Analytics Event (stub): ${eventName}`);
    
    /* // Example: Google Analytics (gtag.js)
    if (typeof gtag === 'function') {
        gtag('event', 'conversion', {
            'event_name': eventName,
            'send_to': 'YOUR_GA_CONVERSION_ID'
        });
    }

    // Example: Meta Pixel (Facebook)
    if (typeof fbq === 'function') {
        fbq('track', 'Lead', { event_name: eventName });
    }
    */
}