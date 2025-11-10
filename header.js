// JAVA DEL MENÚ 
document.addEventListener("DOMContentLoaded", function() {
  const menuBtn = document.getElementById("menu_btn");
  const nav = document.getElementById("nav");

  menuBtn.addEventListener("click", function() {
    nav.classList.toggle("active");
  });
});