
 // COURSE TABS
const courseTabs = document.querySelectorAll(".course-tab");
const tabPanels = document.querySelectorAll(".tab-panel");

courseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {

        courseTabs.forEach((item) => {
            item.classList.remove("active");
        });

        tabPanels.forEach((panel) => {
            panel.classList.remove("active");
        });

        tab.classList.add("active");

        const selectedTab = tab.dataset.tab;
        const selectedPanel = document.getElementById(selectedTab);

        if (selectedPanel) {
            selectedPanel.classList.add("active");
        }
    });
});


// SCROLL TO TOP
const scrollToTopBtn = document.getElementById("scrollToTop");

if (scrollToTopBtn) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            scrollToTopBtn.style.display = "flex";
        } else {
            scrollToTopBtn.style.display = "none";
        }

    });

    scrollToTopBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}


// FULL PAGE SCROLL REVEAL ANIMATION
document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll("section");

    sections.forEach(function (section) {
        section.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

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

    } else {

        sections.forEach(function (section) {
            section.classList.add("show");
        });

    }

});


// HELPER FUNCTION
function createTextElement(tag, text, className = "") {

    const element = document.createElement(tag);

    element.textContent = text;

    if (className) {
        element.className = className;
    }

    return element;
}


// LOAD SELECTED COURSE DETAILS
async function loadCourseDetails() {

    try {

        // GET COURSE ID FROM URL
        const params = new URLSearchParams(window.location.search);
        const courseId = params.get("id");

        // DIRECT PAGE OPEN - SHOW DEFAULT HTML CONTENT
        if (!courseId) {
        return;
    }


        // LOAD JSON FILE
        const response = await fetch("jsonfolder/coursedetails.json");

        if (!response.ok) {
            throw new Error("Course JSON file load failed");
        }

        const courses = await response.json();


        // FIND SELECTED COURSE
        const course = courses.find(
            item => String(item.id) === String(courseId)
        );


        // CHECK COURSE AVAILABILITY
        if (!course) {

            document.getElementById("course-title").textContent =
                "Course not found";

            document.getElementById("course-description").textContent =
                "The selected course could not be found.";

            return;
        }


        // DISPLAY COURSE IMAGE
        const courseImage = document.getElementById("course-image");

        if (courseImage) {
            courseImage.src = course.image || "Assets/coursedetails.jpg";
            courseImage.alt = course.title || "Course Image";
        }


        // DISPLAY COURSE TITLE
        const courseTitle = document.getElementById("course-title");

        if (courseTitle) {
            courseTitle.textContent = course.title || "Course Details";
        }


        // DISPLAY COURSE DESCRIPTION
        const courseDescription =
            document.getElementById("course-description");

        if (courseDescription) {
            courseDescription.textContent =
                course.description || "Course description is not available.";
        }


        // DISPLAY COURSE PRICE
        const coursePrice = document.getElementById("course-price");

        if (coursePrice) {
            coursePrice.textContent =
                "Price - ₹" + (course.price ?? "Not available");
        }


        // DISPLAY COURSE DURATION
        const courseDuration =
            document.getElementById("course-duration");

        if (courseDuration) {
            courseDuration.textContent =
                course.duration || "Not available";
        }


        // DISPLAY COURSE LESSONS
        const courseLessons =
            document.getElementById("course-lessons");

        if (courseLessons) {
            courseLessons.textContent =
                course.lessons ?? "Not available";
        }


        // DISPLAY COURSE META
        const durationMeta =
            document.getElementById("course-duration-meta");

        if (durationMeta) {
            durationMeta.textContent =
                course.duration || "Duration unavailable";
        }


        const lessonsMeta =
            document.getElementById("course-lessons-meta");

        if (lessonsMeta) {
            lessonsMeta.textContent =
                (course.lessons ?? "N/A") + " Lessons";
        }


        // AUTOMATIC YOUTUBE VIDEO SEARCH
        const videoLink =
            document.getElementById("course-video-link");

        const videoThumbnail =
            document.getElementById("course-video-thumbnail");

        const videoContainer =
            document.getElementById("course-video-container");

        if (videoLink && videoThumbnail && videoContainer) {

            const searchQuery = encodeURIComponent(
                course.title + " tutorial"
            );

            videoLink.href =
                `https://www.youtube.com/results?search_query=${searchQuery}`;

            videoThumbnail.src =
                course.image || "Assets/coursedetails.jpg";

            videoThumbnail.alt = course.title + " Tutorial";

            videoContainer.style.display = "block";
        }


        // COURSE OVERVIEW - PARAGRAPH FORMAT
        const overview = document.getElementById("course-overview");

        if (overview) {

            overview.replaceChildren();

            const heading = createTextElement(
                "h2",
                "Course Overview"
            );

            const description = createTextElement(
                "p",
                course.overview || course.description ||
                "Course description is not available."
            );

            const details = createTextElement(
                "p",
                `This ${course.title} course is designed to help learners understand the subject step by step. Throughout the course, you will explore important concepts, learn useful techniques, and understand how to apply your knowledge in practical situations.`
            );

            const learning = createTextElement(
                "p",
                `By completing this course, you can develop your understanding of ${course.title}, improve your practical skills, and gain confidence in applying what you have learned.`
            );

            overview.appendChild(heading);
            overview.appendChild(description);
            overview.appendChild(details);
            overview.appendChild(learning);
        }


        // COURSE CURRICULUM - PARAGRAPH FORMAT
        const curriculum =
            document.getElementById("course-curriculum");

        if (curriculum) {

            curriculum.replaceChildren();

            const heading = createTextElement(
                "h2",
                "Course Curriculum"
            );

            const paragraph1 = createTextElement(
                "p",
                course.curriculum ||
                `The ${course.title} course begins with an introduction to the subject. You will understand its basic concepts, important terms, and how the subject is used in real-world situations.`
            );

            const paragraph2 = createTextElement(
                "p",
                `As you continue learning, you will explore the main concepts and techniques related to ${course.title}. Each topic helps you build a stronger understanding of the subject.`
            );

            const paragraph3 = createTextElement(
                "p",
                `The course also focuses on practical learning. You will understand how to apply the concepts through exercises and activities related to the subject.`
            );

            const paragraph4 = createTextElement(
                "p",
                `At the end of the course, you will have an opportunity to bring together what you have learned and apply your knowledge in a practical project.`
            );

            curriculum.appendChild(heading);
            curriculum.appendChild(paragraph1);
            curriculum.appendChild(paragraph2);
            curriculum.appendChild(paragraph3);
            curriculum.appendChild(paragraph4);
        }

    } catch (error) {
        console.error("Course details error:", error);
        const title = document.getElementById("course-title");
        if (title) {
            title.textContent = "Unable to load course";
        }
    }
}

loadCourseDetails();