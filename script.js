const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const yearNode = document.querySelector("[data-year]");
const siteHeader = document.querySelector(".site-header");
const pageBody = document.body;

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const syncHeaderState = () => {
  if (!siteHeader) {
    return;
  }

  if (window.scrollY > 24) {
    siteHeader.classList.add("scrolled");
    pageBody.classList.add("banner-hidden");
  } else {
    siteHeader.classList.remove("scrolled");
    pageBody.classList.remove("banner-hidden");
  }
};

syncHeaderState();
window.addEventListener("scroll", syncHeaderState, { passive: true });

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}
