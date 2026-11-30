(() => {
  const targets = document.querySelectorAll(
    ".section-heading, .feature-card, .catalog-card, .detail-card, .gallery-card, " +
      ".model-panel, .options-panel, .table-wrap, .table-explanation, .license-note, .callout"
  );

  if (
    !targets.length ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
  );

  targets.forEach((target) => {
    target.classList.add("reveal-on-scroll");
    observer.observe(target);
  });
})();
