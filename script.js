const navbar = document.querySelector(".site-navbar");
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#primary-nav");
const backToTop = document.querySelector(".back-to-top");

/* solid navbar after scrolling */
function updateNavbar() {
  navbar.classList.toggle("site-navbar--scrolled", window.scrollY > 10);
}

function onScroll() {
  navbar.classList.toggle("site-navbar--scrolled", window.scrollY > 10);
  backToTop?.classList.toggle("is-visible", window.scrollY > 400);
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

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

/* Lightbox for logofolio and poster pages */
const lightbox = document.querySelector(".lightbox");

if (lightbox) {
  const items = [...document.querySelectorAll(".gallery-item")];
  const lbImg = lightbox.querySelector(".lightbox-img");
  const lbCaption = lightbox.querySelector(".lightbox-caption");
  let current = 0;

  function show(index) {
    current = (index + items.length) % items.length; // wraps around
    const item = items[current];
    const thumb = item.querySelector("img");

    lbImg.src = item.dataset.full || thumb.src;
    lbImg.alt = thumb.alt;
    lbCaption.textContent = item.dataset.caption || "";
  }

  items.forEach((item, i) => {
    item.addEventListener("click", () => {
      show(i);
      lightbox.showModal();
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => show(current - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => show(current + 1));

  // clicking the empty area around the image closes it
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
}