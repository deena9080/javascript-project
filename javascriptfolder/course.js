// COURSE CARD CLICK
document.getElementById("courses-list").addEventListener("click", (event) => {

    const card = event.target.closest(".course-card");

    if (card) {
        const courseId = card.dataset.courseId;

        window.location.href = `coursedetails.html?id=${courseId}`;
    }

});


// COURSE DETAILS 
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
        const response = await fetch("jsonfolder/coursedetails.json");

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
        // Card click panna vera page-ku pogathu
        coursesList.appendChild(card);
    });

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

// Load More button
loadMoreBtn.addEventListener("click", function () {
    showCourses();
});

// View Less button
viewLessBtn.addEventListener("click", function () {
    coursesList.innerHTML = "";
    displayedCourses = 0;
    showCourses();

    window.scrollTo({
        top: coursesList.offsetTop,
        behavior: "smooth"
    });
});
// Initial course loading
loadCourses();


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