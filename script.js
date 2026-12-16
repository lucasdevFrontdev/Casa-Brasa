// Casa Brasa — pequenos detalhes que deixam a experiência mais gostosa.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Entrada suave dos elementos conforme a pessoa navega pela página.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Fecha o menu mobile depois que um link é selecionado.
  const nav = document.querySelector("#mainNav");
  const toggler = document.querySelector(".menu-toggle");
  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992 && nav.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });

  // Atualiza o estado acessível do botão do menu.
  nav?.addEventListener("hidden.bs.collapse", () => toggler?.setAttribute("aria-expanded", "false"));
  nav?.addEventListener("shown.bs.collapse", () => toggler?.setAttribute("aria-expanded", "true"));

  // Pausa o carrossel quando a aba não está visível, economizando recursos.
  const carouselElement = document.querySelector("#foodCarousel");
  if (carouselElement && window.bootstrap) {
    const carousel = bootstrap.Carousel.getOrCreateInstance(carouselElement);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) carousel.pause();
      else carousel.cycle();
    });
  }
});