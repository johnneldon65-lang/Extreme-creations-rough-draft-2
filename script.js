const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const navLinks = document.querySelectorAll(".primary-nav a");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  primaryNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  primaryNav.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
    closeMenu();
  }
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function prepareReveal(selector, animation, staggerStep = 0) {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.classList.add("reveal", animation);
    if (staggerStep > 0) {
      element.style.setProperty("--reveal-delay", `${Math.min(index * staggerStep, 360)}ms`);
    }
  });
}

prepareReveal(".hero-copy .hero-badge, .hero-copy h1, .hero-subtext, .hero-proof", "slide-left", 90);
prepareReveal(".hero-actions .button", "fade-up", 90);
prepareReveal(".hero-art", "scale-in");
prepareReveal(".section-heading", "fade-up");
prepareReveal(".service-card, .artist-card, .aftercare-list article", "fade-up", 70);
prepareReveal(".gallery-grid figure", "scale-in", 60);
prepareReveal(".about-panel > div", "slide-left");
prepareReveal(".about-panel > p", "slide-right");
prepareReveal(".proof-panel .eyebrow, .proof-panel blockquote, .proof-panel > p:last-child", "slide-left", 90);
prepareReveal(".cta-panel > div:first-child", "slide-left");
prepareReveal(".cta-actions .button", "fade-up", 90);
prepareReveal(".contact-info", "slide-left");
prepareReveal(".contact-panel", "slide-right");
prepareReveal(".footer-grid > *", "fade-up", 70);

if (prefersReducedMotion) {
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("is-visible");
  });
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -8% 0px",
    },
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    const rect = element.getBoundingClientRect();
    const isInitiallyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

    if (isInitiallyVisible) {
      element.classList.add("is-visible");
      return;
    }

    revealObserver.observe(element);
  });

  document.body.classList.add("animations-ready");

  let ticking = false;

  function updateScrollPosition() {
    document.documentElement.style.setProperty("--scroll-y", String(window.scrollY));
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollPosition);
        ticking = true;
      }
    },
    { passive: true },
  );

  updateScrollPosition();
}
