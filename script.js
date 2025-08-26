// Scroll animation - sections slide up
document.addEventListener("scroll", function () {
  const sections = document.querySelectorAll(".section");
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 100;
    if (sectionTop < triggerPoint) {
      section.classList.add("visible");
    }
  });
});

// Contact form submit simulation
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  status.textContent = "? Thank you! Your message has been received.";
  form.reset();
});
