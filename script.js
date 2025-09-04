// Smooth scroll active link highlight
document.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const scrollPos = window.scrollY + 150;
  sections.forEach((sec) => {
    if (
      scrollPos >= sec.offsetTop &&
      scrollPos < sec.offsetTop + sec.offsetHeight
    ) {
      document
        .querySelectorAll("nav a")
        .forEach((a) => a.classList.remove("active"));
      const activeLink = document.querySelector(`nav a[href="#${sec.id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
});

// Mobile friendly menu toggle (optional)
const nav = document.querySelector("nav");
const toggleBtn = document.createElement("button");
toggleBtn.innerText = "☰";
toggleBtn.style.background = "none";
toggleBtn.style.border = "none";
toggleBtn.style.color = "#7dd3fc";
toggleBtn.style.fontSize = "22px";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.display = "none";

document.querySelector("header").prepend(toggleBtn);

toggleBtn.addEventListener("click", () => {
  nav.style.display =
    nav.style.display === "flex" || nav.style.display === "" ? "none" : "flex";
});

// Responsive show/hide nav
function handleResize() {
  if (window.innerWidth < 640) {
    nav.style.display = "none";
    nav.style.flexDirection = "column";
    toggleBtn.style.display = "block";
  } else {
    nav.style.display = "flex";
    nav.style.flexDirection = "row";
    toggleBtn.style.display = "none";
  }
}
window.addEventListener("resize", handleResize);
handleResize();

// Small animation for skills
const skills = document.querySelectorAll(".skill");
skills.forEach((skill, index) => {
  skill.style.opacity = "0";
  skill.style.transform = "translateY(10px)";
  setTimeout(() => {
    skill.style.transition = "all 0.6s ease";
    skill.style.opacity = "1";
    skill.style.transform = "translateY(0)";
  }, 200 * index);
});
