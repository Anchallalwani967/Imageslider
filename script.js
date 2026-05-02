let index = 0;
const slides = document.querySelectorAll(".slide");

// Show slide
function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));

    index = (i + slides.length) % slides.length;
    slides[index].classList.add("active");
}

// Next / Prev buttons
function changeSlide(step) {
    showSlide(index + step);
}

// Auto slide
setInterval(() => {
    changeSlide(1);
}, 3000); // changes every 3 seconds