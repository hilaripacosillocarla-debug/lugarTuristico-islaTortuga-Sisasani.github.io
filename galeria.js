// Espera a que se cargue el documento
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".galeria-grid img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  // Al hacer clic en una imagen
  images.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
    });
  });

  // Cierra el lightbox al hacer clic en la imagen ampliada o el fondo
  lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
  });
});
