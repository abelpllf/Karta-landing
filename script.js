document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Mensaje enviado de prueba. Sustituye este aviso por tu endpoint o enlace de WhatsApp.");
      form.reset();
    });
  }
});
