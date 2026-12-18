// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Filtro de projetos
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    cards.forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      card.classList.toggle("hidden", f !== "all" && !tags.includes(f));
    });
  });
});

// Animação ao rolar
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
  { threshold: 0.12 }
);
document.querySelectorAll(".section, .card, .imob-card, .stack-col").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});
