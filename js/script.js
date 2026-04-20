/**
 * Fiastara Arthanev Portfolio
 * JavaScript for interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functionality
    initThemeToggle();
    initSmoothScroll();
    initScrollReveal();
    initMobileMenu();
});

/**
 * Dark/Light Mode Toggle
 */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
}

/**
 * Smooth Scroll for Navigation
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                const navMobile = document.getElementById('navMobile');
                if (navMobile && navMobile.classList.contains('active')) {
                    navMobile.classList.remove('active');
                }
                
                // Calculate offset for fixed header
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll Reveal Animation using Intersection Observer
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    // Configuration for the observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };
    
    // Create the observer
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the in-view class to trigger the animation
                entry.target.classList.add('in-view');
                
                // Stop observing once revealed (optional - remove if you want it to re-animate)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Start observing each element
    revealElements.forEach(el => {
        observer.observe(el);
    });
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');
    
    if (menuToggle && navMobile) {
        menuToggle.addEventListener('click', () => {
            navMobile.classList.toggle('active');
            
            // Update icon
            const icon = menuToggle.querySelector('i');
            if (navMobile.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking a link
        const mobileLinks = navMobile.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMobile.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

/**
 * Navbar Background on Scroll
 */
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(246, 244, 232, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.08)';
    } else {
        header.style.background = 'var(--glass)';
        header.style.boxShadow = 'none';
    }
    
    // Update for dark mode
    const theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark' && window.scrollY > 50) {
        header.style.background = 'rgba(26, 26, 26, 0.95)';
    }
});

/**
 * Add stagger delay to reveal elements for better visual effect
 */
function addStaggerDelay() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, sectionIndex) => {
        const reveals = section.querySelectorAll('.reveal');
        reveals.forEach((el, index) => {
            // Add stagger delay based on index within section
            el.style.transitionDelay = `${index * 0.1}s`;
        });
    });
}

// Call stagger function after DOM is loaded
document.addEventListener('DOMContentLoaded', addStaggerDelay);
