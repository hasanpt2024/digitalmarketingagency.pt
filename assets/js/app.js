/**
 * Global JavaScript Framework Controller Application
 * Handling System State, Form Controllers, UI Interactions, Components.
 */

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initCounters();
    initPortfolioFilters();
    initAccordions();
    initForms();
    initDarkMode();
});

// Dynamic Scroll Trackers & Sticky Menu Elements
function initNavigation() {
    const navbar = document.getElementById("navbar");
    const scrollProgress = document.getElementById("scroll-progress");
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    window.addEventListener("scroll", () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
            const progress = (window.scrollY / totalHeight) * 100;
            if(scrollProgress) scrollProgress.style.width = `${progress}%`;
        }

        if (window.scrollY > 50) {
            navbar?.classList.add("bg-slate-900/90", "backdrop-blur-md", "shadow-xl");
        } else {
            navbar?.classList.remove("bg-slate-900/90", "backdrop-blur-md", "shadow-xl");
        }
    });

    if(mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }
}

// Optimized Functional Counter System
function initCounters() {
    const counters = document.querySelectorAll(".counter-stat");
    const speed = 200;

    const runCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Intersection Observer implementation for performance execution
    if(counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    runCounters();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });
        observer.observe(counters[0].parentElement);
    }
}

// Client Gallery Grid Filter Architecture
function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(".portfolio-item");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("bg-blue-600", "text-white"));
            btn.classList.add("bg-blue-600", "text-white");
            const filterValue = btn.getAttribute("data-filter");

            items.forEach(item => {
                if (filterValue === "all" || item.classList.contains(filterValue)) {
                    item.classList.remove("hidden");
                } else {
                    item.classList.add("hidden");
                }
            });
        });
    });
}

// Global UI Form Logic Control Configuration
function initAccordions() {
    const headers = document.querySelectorAll(".accordion-header");
    headers.forEach(header => {
        header.addEventListener("click", () => {
            const body = header.nextElementSibling;
            const icon = header.querySelector(".accordion-icon");
            body.classList.toggle("hidden");
            icon.classList.toggle("rotate-180");
        });
    });
}

// Safe System and User Validation Form Controller Configuration
function initForms() {
    const contactForm = document.getElementById("agency-contact-form");
    const newsletterForm = document.getElementById("newsletter-form");

    if(contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            // Secure Hook configuration placeholder point for Integration of EmailJS Service
            alert("Thank you! Your inquiry has been transmitted securely.");
            contactForm.reset();
        });
    }

    if(newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Subscribed successfully to our premium insight pipeline.");
            newsletterForm.reset();
        });
    }
}

// Theme Engine Selector Logic Controller UI Utility Toggle
function initDarkMode() {
    const toggleBtn = document.getElementById("theme-toggle");
    if(toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            document.documentElement.classList.toggle("dark");
        });
    }
}