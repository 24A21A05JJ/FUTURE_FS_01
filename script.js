// Smooth animation on scroll

const cards = document.querySelectorAll(
  ".skill-card, .soft-card, .project-card, .cert-card, .contact-card, .info-card"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

cards.forEach((card) => {
  card.classList.add("hidden");
  observer.observe(card);
});