// Casa Brasa — interações leves, acessíveis e pensadas para todos os ecrãs.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const header = document.querySelector(".site-header");
  const backToTop = document.querySelector(".back-to-top");
  const updateScrollUI = () => {
    const scrolled = window.scrollY > 24;
    header?.classList.toggle("is-scrolled", scrolled);
    backToTop?.classList.toggle("visible", window.scrollY > 520);
  };
  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });

  // Revela os elementos ao entrar no campo de visão; respeita quem reduz movimento.
  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Menu mobile: fecha após navegação e mantém aria-expanded sincronizado.
  const nav = document.querySelector("#mainNav");
  const toggler = document.querySelector(".menu-toggle");
  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992 && nav.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
  nav?.addEventListener("hidden.bs.collapse", () => toggler?.setAttribute("aria-expanded", "false"));
  nav?.addEventListener("shown.bs.collapse", () => toggler?.setAttribute("aria-expanded", "true"));

  // Destaca no menu a seção que está sendo visitada.
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll('.navbar-nav a[href^="#"]')];
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-28% 0px -62% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Pausa o carrossel quando a aba não está visível.
  const carouselElement = document.querySelector("#foodCarousel");
  if (carouselElement && window.bootstrap) {
    const carousel = bootstrap.Carousel.getOrCreateInstance(carouselElement);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) carousel.pause();
      else carousel.cycle();
    });
  }
});