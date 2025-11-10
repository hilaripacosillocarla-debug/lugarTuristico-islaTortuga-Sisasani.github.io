document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita que el formulario se envíe realmente

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    // Validaciones simples
    if (nombre === "" || email === "" || mensaje === "") {
      alert("Por favor completa todos los campos.");
      return;
    }

    // Validación básica de correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Por favor ingresa un correo electrónico válido.");
      return;
    }

    // Si todo está correcto
    alert("¡Gracias por tu mensaje, " + nombre + "! Nos pondremos en contacto contigo pronto.");

    // Limpiar el formulario
    form.reset();
  });
});
