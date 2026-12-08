// COMPANY SLIDERS
document.addEventListener("DOMContentLoaded", function () {
    const companySlider = document.querySelector(".company-slider");
    const companyTrack = document.querySelector(".company-track");

    if (!companySlider || !companyTrack) {
        console.error("Company slider HTML check pannunga!");
        return;
    }
    let position = 0;
    let speed = 0.6;
    let isPaused = false;
    function moveCompanies() {

        if (!isPaused) {
            position -= speed;
            // First set of logos mudinja,
            // second set-la irundhu continue aagum
            if (Math.abs(position) >= companyTrack.scrollWidth / 2) {
                position = 0;
            }
            companyTrack.style.transform =
                `translateX(${position}px)`;
        }

        requestAnimationFrame(moveCompanies);
    }
    // Mouse hover - pause
    companySlider.addEventListener("mouseenter", function () {
        isPaused = true;
    });
    // Mouse leave - resume
    companySlider.addEventListener("mouseleave", function () {
        isPaused = false;
    });
    moveCompanies();
});

// 1.Full Page Scroll Reveal Animation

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