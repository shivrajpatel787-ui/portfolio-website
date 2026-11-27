 // Typing effect
const words = ["backend developer", "MERN Stack Developer", ];
let w = 0, c = 0, deleting = false;
const typing = document.getElementById("typing");

function type() {
  const word = words[w];
  typing.textContent = word.substring(0, c);
  if (!deleting && c < word.length) c++;
  else if (deleting && c > 0) c--;
  else {
    deleting = !deleting;
    if (!deleting) w = (w + 1) % words.length;
    setTimeout(type, 1000);
    return;
  }
  setTimeout(type, deleting ? 60 : 120);
}
type();

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// Fade-in on scroll
const sections = document.querySelectorAll(".section");
sections.forEach(s => s.classList.add("reveal"));
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("show"); });
}, { threshold: 0.15 });
sections.forEach(s => observer.observe(s));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
