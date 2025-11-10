// Mostrar mensaje al pasar el mouse sobre un miembro
document.addEventListener("DOMContentLoaded", function() {
    const miembros = document.querySelectorAll(".miembro");

    miembros.forEach(miembro => {
        miembro.addEventListener("mouseenter", function() {
            this.style.transform = "scale(1.05)";
        });
        miembro.addEventListener("mouseleave", function() {
            this.style.transform = "scale(1)";
        });
    });
});
