const cards = document.querySelectorAll(".col-md-4.pt-2.ml-2");

cards.forEach((card, index) => {
  card.style.opacity = 0;
  card.style.transition = "opacity 0.6s ease";
  setTimeout(() => {
    card.style.opacity = 1;
  }, 200 * index);
});

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.05)";
    card.style.transition = "transform 0.3s";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});
