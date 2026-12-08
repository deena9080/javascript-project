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

// SECOND SECTION CARD BLOG ONE BY ONE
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

// COURSE DETAILS CARD
const coursesList = document.getElementById("courses-list");
const loadMoreBtn = document.getElementById("load-more-btn");
const viewLessBtn = document.getElementById("view-less-btn");
const template = document.getElementById("course-card-template");

// Variables
let allCourses = [];
let displayedCourses = 0;
const coursesPerLoad = 6;

async function loadCourses() {
    try {
        const response = await fetch("jsonfolder/course.json");
        if (!response.ok) {
            throw new Error("JSON file load aagala!");
        }
        allCourses = await response.json();
        console.log("Courses loaded successfully:", allCourses);
        showCourses();
    } catch (error) {
        console.error("Course loading error:", error);
        coursesList.textContent =
            "Courses load aagala. Please check JSON file path.";

    }

}

function showCourses() {

 const nextCourses = allCourses.slice(
        displayedCourses,
        displayedCourses + coursesPerLoad
    );
nextCourses.forEach(course => {
        // Copy HTML template
        const card = template.content.cloneNode(true);

        // Assign course ID
        card.querySelector(".course-card").dataset.courseId = course.id;
        

        // Course image
        const image = card.querySelector(".course-img");
        image.src = course.image;
        image.alt = course.title;

        // Course category
        card.querySelector(".course-category").textContent =
            course.category;
        // Course title
        card.querySelector(".course-title").textContent =
            course.title;
        // Course lessons
        card.querySelector(".course-lessons").textContent =
            course.lessons;
        // Course duration
        card.querySelector(".course-duration").textContent =
            course.duration;
        // Course price
        card.querySelector(".course-fee").textContent =
            "Course Fee - ₹" + course.price;
        
        // Add card to HTML
        coursesList.appendChild(card); });
    // Update displayed course count
    displayedCourses += nextCourses.length;
    // Load More button visibility
    if (displayedCourses >= allCourses.length) {
    loadMoreBtn.style.display = "none";
    viewLessBtn.style.display = "inline-flex";
} else {
    loadMoreBtn.style.display = "inline-flex";
    viewLessBtn.style.display = "none";
}

}

loadMoreBtn.addEventListener("click", showCourses);
viewLessBtn.addEventListener("click", function () {
    coursesList.innerHTML = "";
    displayedCourses = 0;
    showCourses();
    document.querySelector(".course-section").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});
if (coursesList && loadMoreBtn && template) {
    loadCourses();
} else {
    console.error("HTML IDs check");

}

// COMPANY SLIDE ANIMATION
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

// COURSE CARD CLICK
document.getElementById("courses-list").addEventListener("click", (event) => {

    const card = event.target.closest(".course-card");

    if (card) {
        const courseId = card.dataset.courseId;

        window.location.href = `coursedetails.html?id=${courseId}`;
    }

});
