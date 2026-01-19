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


