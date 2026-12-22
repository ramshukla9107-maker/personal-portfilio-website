// Welcome message in console
console.log("Welcome to Ram Kushal Shukla's Portfolio!");

// Highlight active navigation link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
link.addEventListener("click", function() {

    navLinks.forEach(item => {
        item.classList.remove("active");
    });

    this.classList.add("active");
});

});

// Scroll reveal animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

entries.forEach(entry => {

    if (entry.isIntersecting) {
        entry.target.classList.add("show");
    }

});

}, {
threshold: 0.15
});

sections.forEach(section => {
observer.observe(section);
});