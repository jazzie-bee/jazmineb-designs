const navbar = document.querySelector(".site-navbar");
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#primary-nav");

/* solid navbar after scrolling */
function updateNavbar() {
  navbar.classList.toggle("site-navbar--scrolled", window.scrollY > 10);
}
updateNavbar();
window.addEventListener("scroll", updateNavbar, { passive: true });

/* hamburger menu */
function setMenu(open) {
  menu.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  toggle.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

window.matchMedia("(min-width: 601px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});