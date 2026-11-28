const navbar = document.querySelector(".site-navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("site-navbar--scrolled", window.scrollY > 10);
}, { passive: true });