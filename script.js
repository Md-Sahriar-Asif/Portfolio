/*about section tabs*/
// Counter animation (Intersection Observer)
const counters = document.querySelectorAll('.counter');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = parseFloat(counter.dataset.target);
        let current = 0;
        const increment = target / 120;

        const update = () => {
            current += increment;
            if (current < target) {
                counter.textContent = target % 1 !== 0
                    ? current.toFixed(2)
                    : Math.floor(current);
                requestAnimationFrame(update);
            } else {
                counter.textContent = target % 1 !== 0
                    ? target.toFixed(2)
                    : target;
            }
        };

        update();
        observer.unobserve(counter);
    });
}, { threshold: 0.6 });

counters.forEach(counter => observer.observe(counter));


/*Responsive design */
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active");
});


// home section

const typed = new Typed('.multiple-text', {
    strings: ['Final Year CSE Student', 'SWE Enthusiast', 'Problem Solver'],
    typeSpeed: 70,
    backSpeed: 70,
    backDelay: 1200,
    loop: true,
  });


  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const targetId = this.getAttribute("href").substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: "smooth" });
        }
    });
});


// Skill ripple effect
document.addEventListener("DOMContentLoaded", () => {

    // Skill ripple effect
    document.querySelectorAll('.skill-item').forEach(item => {
        item.addEventListener('click', e => {
            const ripple = document.createElement('span');
            const size = Math.max(item.offsetWidth, item.offsetHeight);
            const rect = item.getBoundingClientRect();

            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(0, 127, 115, 0.3)';
            ripple.style.animation = 'ripple 0.6s ease-out';

            item.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Ripple animation
    const style = document.createElement('style');
    style.innerHTML = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }`;
    document.head.appendChild(style);

    // Scroll animation
    const skillCategories = document.querySelectorAll('.skill-category');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.2 });

    skillCategories.forEach(cat => observer.observe(cat));

});



