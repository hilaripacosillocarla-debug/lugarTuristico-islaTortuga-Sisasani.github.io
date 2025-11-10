document.addEventListener("DOMContentLoaded", () => {
  const videos = document.querySelectorAll(".videos-grid video");
  const lightbox = document.getElementById("lightbox-video");
  const player = document.getElementById("lightbox-video-player");

  // Al hacer clic en un video
  videos.forEach(v => {
    v.addEventListener("click", () => {
      player.src = v.currentSrc || v.src;
      lightbox.style.display = "flex";
      player.play();
    });
  });

  // Cierra el lightbox al hacer clic en cualquier parte
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      player.pause();
      lightbox.style.display = "none";
      player.src = ""; // detiene el video
    }
  });
});
