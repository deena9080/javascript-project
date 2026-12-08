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