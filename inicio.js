// JAVA DE INICIO
document.addEventListener("DOMContentLoaded", function() {
  const inicio = document.querySelector(".inicio-overlay");
  if (inicio) {
    inicio.style.opacity = 0;
    inicio.style.transition = "opacity 1.5s ease";
    setTimeout(() => {
      inicio.style.opacity = 1;
    }, 300);
  }
});
