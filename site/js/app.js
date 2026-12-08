// Navegação lateral responsiva e marcação de módulo ativo
document.addEventListener("DOMContentLoaded", () => {
  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".sidebar-nav a").forEach((link) => {
    const target = link.getAttribute("href").split("/").pop();
    if (target === currentFile) {
      link.classList.add("active");
    }
  });

  const toggleBtn = document.getElementById("menu-toggle");
  const sidebar = document.getElementById("sidebar");
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }
});
