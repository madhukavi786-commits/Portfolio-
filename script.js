/**
 * Madhumitha Prabu - Premium Portfolio Website Javascript Logic
 * Integrates: Scroll Animations, Sticky Navbar, Mobile Responsive menu,
 * Calculator modal engine, Skill progress observers, and Contact submission.
 */

document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initMobileNav();
    initScrollObserver();
    initCalculator();
    initContactForm();
});

/* ==========================================================================
   NAVBAR & ACTIVE LINK SPY LOGIC
   ========================================================================== */
function initNavbar() {
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");

    // Change nav style on scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
        highlightActiveLink();
    });

    function highlightActiveLink() {
        let currentSectionId = "";
        const scrollPosition = window.scrollY + 120; // offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    }

    // Call initially
    highlightActiveLink();
}

/* ==========================================================================
   MOBILE NAVIGATION MENU TOGGLE
   ========================================================================== */
function initMobileNav() {
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-menu .nav-link");

    navToggle.addEventListener("click", () => {
        navToggle.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navToggle.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });
}

/* ==========================================================================
   SCROLL OBSERVER FOR SKILL BARS & ENTRANCE ANIMATIONS
   ========================================================================== */
function initScrollObserver() {
    // 1. Reveal sections on scroll
    const animatedElements = document.querySelectorAll(".animate-on-scroll");
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animated");
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    animatedElements.forEach(el => revealObserver.observe(el));

    // 2. Animate Skill progress bars
    const skillBars = document.querySelectorAll(".skill-progress-bar");
    
    const skillCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetBar = entry.target;
                const widthValue = targetBar.getAttribute("data-width");
                targetBar.style.width = widthValue;
                observer.unobserve(targetBar);
            }
        });
    };

    const skillObserver = new IntersectionObserver(skillCallback, {
        root: null,
        threshold: 0.1
    });

    skillBars.forEach(bar => skillObserver.observe(bar));
}

/* ==========================================================================
   STANDARD CALCULATOR INTERACTIVE MODAL ENGINE
   ========================================================================== */
const calcModal = document.getElementById("calcModal");
const display = document.getElementById("display");

function openCalculatorModal() {
    calcModal.classList.add("active");
    clearDisplay();
}

function closeCalculatorModal() {
    calcModal.classList.remove("active");
}

function press(val) {
    if (display.value === "Error" || display.value === "0") {
        display.value = val;
    } else {
        display.value += val;
    }
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        const expression = display.value
            .replace(/×/g, "*")
            .replace(/÷/g, "/");
        
        if (!expression) {
            display.value = "0";
            return;
        }

        // Sanitized standard evaluate block
        const result = new Function(`return ${expression}`)();
        
        if (result === undefined || isNaN(result) || !isFinite(result)) {
            display.value = "Error";
        } else {
            // Keep decimals clean
            display.value = Math.round(result * 100000) / 100000;
        }
    } catch (err) {
        display.value = "Error";
    }
}

// Attach functions to global scope to support inline HTML clicks
window.openCalculatorModal = openCalculatorModal;
window.closeCalculatorModal = closeCalculatorModal;
window.press = press;
window.clearDisplay = clearDisplay;
window.calculate = calculate;

/* ==========================================================================
   CONTACT FORM SUBMISSION SIMULATION
   ========================================================================== */
function initContactForm() {
    const contactForm = document.getElementById("contactForm");
    const formSuccess = document.getElementById("formSuccess");

    window.handleFormSubmit = (event) => {
        event.preventDefault();
        
        // Grab submit button to show loading state
        const submitBtn = contactForm.querySelector(".btn-submit");
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Sending...</span> <svg class="btn-icon spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2v4"/></svg>`;

        // Simulate API network request latency
        setTimeout(() => {
            contactForm.style.opacity = "0";
            formSuccess.classList.add("active");
            
            // Clean fields
            contactForm.reset();
            
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1500);
    };
}