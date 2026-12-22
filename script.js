const roles = ["Web Developer", "UI/UX Designer", "Creative Thinker", "Problem Solver"];
const roleWord = document.getElementById("roleWord");
let roleIndex = 0;
if (roleWord) {
  setInterval(() => {
    roleWord.classList.remove("in");
    roleWord.classList.add("out");
    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleWord.textContent = roles[roleIndex];
      roleWord.classList.remove("out");
      roleWord.classList.add("in");
    }, 180);
  }, 2300);
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  }));
}

const backTop = document.querySelector(".back-top");
window.addEventListener("scroll", () => {
  if (backTop) backTop.classList.toggle("show", window.scrollY > 500);
});
if (backTop) backTop.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".main-nav a");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));
}

// Smoothly reveal content as the visitor scrolls.
const revealItems = document.querySelectorAll(".door-card, .project-feature, .small-project, .app-card, .design-mini-grid > div, .poster, .timeline article");
revealItems.forEach(item => item.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}
