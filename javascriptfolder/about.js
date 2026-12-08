// SECOND SECTION
const journeyCards = document.querySelectorAll(".journey-card");
const journeyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-card");
            journeyObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});
journeyCards.forEach((card) => {
    journeyObserver.observe(card);
});

// STICKY COUNTER FUNCTION
// Counter Animation
const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            let count = 0;
            const speed = 80;
            const updateCounter = () => {
                const increment = Math.ceil(target / speed);
                if (count < target) {
                    count += increment;
                    if (count > target) {
                        count = target;
                    }
                    counter.textContent = count;
                    requestAnimationFrame(updateCounter);
                }
            };
            updateCounter();
            counterObserver.unobserve(counter);
        }
    });
}, {
    threshold: 0.5
});
counters.forEach((counter) => {
    counterObserver.observe(counter);
});

// FULL SCROLL ANIMATION
document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll("section");
    sections.forEach(function (section) {
        section.classList.add("reveal");
    });
    const observer = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );
    sections.forEach(function (section) {
        observer.observe(section);
    });
});


// Scroll To Top Button
const scrollToTopBtn = document.getElementById("scrollToTop");

// Show button when scrolling
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        scrollToTopBtn.style.display = "flex";
    } else {
        scrollToTopBtn.style.display = "none";
    }
});

// Scroll smoothly to top
scrollToTopBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});