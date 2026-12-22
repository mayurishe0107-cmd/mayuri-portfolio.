const roles = ["Creative Developer", "Web Developer", "UI/UX Explorer", "Problem Solver"];

const roleEl = document.getElementById("role");

let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;

function typeRole() {
  const word = roles[roleIndex];

  if (deleting) {
    charIndex--;
    roleEl.textContent = word.slice(0, charIndex);

    if (charIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  } else {
    const next = roles[roleIndex];
    charIndex++;
    roleEl.textContent = next.slice(0, charIndex);

    if (charIndex >= next.length) {
      deleting = true;
      setTimeout(typeRole, 1400);
      return;
    }
  }

  setTimeout(typeRole, deleting ? 45 : 85);
}

setTimeout(typeRole, 1300);

// Mobile navigation
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

toggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// Active navigation on scroll
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav a");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => {
        a.classList.toggle(
          "active",
          a.getAttribute("href") === "#" + entry.target.id
        );
      });
    }
  });
}, {
  rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => observer.observe(section));

// Cursor glow effect
document.addEventListener("pointermove", e => {
  const glow = document.querySelector(".cursor-glow");

  glow.style.left = (e.clientX - 160) + "px";
  glow.style.top = (e.clientY - 160) + "px";
});
