const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const rotatingText = document.getElementById("rotating-text");

// Mobile menu toggle
menuToggle.addEventListener("click", function (e) {
  e.stopPropagation();
  navLinks.classList.toggle("active");
});

// Close mobile menu when nav link clicked
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Rotating text
const roles = [
  "Full Stack Developer",
  ".NET Developer",
  "Angular Developer",
  "Web Developer",
  "Problem Solver"
];

let index = 0;

setInterval(() => {
  index = (index + 1) % roles.length;
  rotatingText.textContent = roles[index];
}, 2000);

// Close mobile menu when clicking anywhere outside
document.addEventListener("click", function (e) {
  if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
    navLinks.classList.remove("active");
  }
});