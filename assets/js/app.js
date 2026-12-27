const labels = {
  overview: ["Visão geral", "Visão geral"],
  ai: ["AI Center", "Central de inteligência artificial"],
  social: ["Social Hub", "Comunidade e conexões"],
  games: ["Games", "Jogos e experiências interativas"],
  marketplace: ["Marketplace", "Produtos e negócios digitais"],
  tools: ["Tools", "Ferramentas digitais"],
  analytics: ["Analytics", "Indicadores e resultados"],
  settings: ["Configurações", "Preferências da plataforma"]
};

const overview = document.getElementById("view-overview");
const placeholder = document.getElementById("view-placeholder");
const title = document.getElementById("placeholderTitle");
const description = document.getElementById("placeholderDescription");
const currentSection = document.getElementById("currentSection");

function navigate(view) {
  const selected = labels[view] ? view : "overview";
  const isOverview = selected === "overview";
  overview.classList.toggle("active", isOverview);
  placeholder.classList.toggle("active", !isOverview);
  currentSection.textContent = labels[selected][0];
  title.textContent = labels[selected][0];
  description.textContent = isOverview
    ? ""
    : labels[selected][1] + " — este módulo será implementado nas próximas etapas.";
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === selected);
  });
  document.getElementById("sidebar").classList.remove("open");
}

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => navigate(button.dataset.view));
});
document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => navigate(button.dataset.go));
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") document.getElementById("sidebar").classList.remove("open");
});