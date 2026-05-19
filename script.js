document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("formContacto");
  const mensajeEnviado = document.getElementById("mensajeEnviado");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !email || !mensaje) {
      mensajeEnviado.textContent = "Por favor completa todos los campos antes de enviar.";
      mensajeEnviado.style.color = "#c0392b";
      return;
    }

    mensajeEnviado.textContent = `Gracias, ${nombre}. Hemos recibido tu mensaje y te contactaremos pronto.`;
    mensajeEnviado.style.color = "var(--success)";
    form.reset();
  });
});
