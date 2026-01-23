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

// pop-up about
const clickableCounter = document.querySelector('.counter.clickable');
const modal = document.getElementById('metricModal');
const closeBtn = document.querySelector('.metric-close');

if (clickableCounter) {
    clickableCounter.addEventListener('click', () => {
        modal.style.display = 'flex';
    });
}

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});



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


// projects section

const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextBtn = document.querySelector('.carousel-btn.next');
const prevBtn = document.querySelector('.carousel-btn.prev');
const indicatorsContainer = document.querySelector('.carousel-indicators');
const currentProjectSpan = document.querySelector('.current-project');
const totalProjectsSpan = document.querySelector('.total-projects');

let currentIndex = 0;

// Create indicators
slides.forEach((_, index) => {
    const indicator = document.createElement('div');
    indicator.classList.add('indicator');
    if (index === 0) indicator.classList.add('active');
    indicator.addEventListener('click', () => goToSlide(index));
    indicatorsContainer.appendChild(indicator);
});

const indicators = Array.from(indicatorsContainer.children);

// Update total projects
totalProjectsSpan.textContent = slides.length;

function updateCarousel() {
    const slideWidth = slides[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    
    // Update indicators
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentIndex);
    });

    // Update counter
    currentProjectSpan.textContent = currentIndex + 1;

    // Update button states
    prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
    prevBtn.style.cursor = currentIndex === 0 ? 'not-allowed' : 'pointer';
    nextBtn.style.opacity = currentIndex === slides.length - 1 ? '0.5' : '1';
    nextBtn.style.cursor = currentIndex === slides.length - 1 ? 'not-allowed' : 'pointer';
}

function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    currentIndex = index;
    updateCarousel();
}

nextBtn.addEventListener('click', () => {
    if (currentIndex < slides.length - 1) {
        goToSlide(currentIndex + 1);
    }
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        goToSlide(currentIndex - 1);
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevBtn.click();
    } else if (e.key === 'ArrowRight') {
        nextBtn.click();
    }
});

// Touch/Swipe support
let touchStartX = 0;
let touchEndX = 0;

track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchStartX - touchEndX > 50) {
        nextBtn.click();
    }
    if (touchEndX - touchStartX > 50) {
        prevBtn.click();
    }
}

// Update on window resize
window.addEventListener('resize', updateCarousel);

// Initialize
updateCarousel();


