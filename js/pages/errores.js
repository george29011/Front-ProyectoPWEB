// Muestra cada error debajo de su campo (manejo del DOM)
function limpiarErrores(form) {
  form.querySelectorAll('.error').forEach((s) => (s.textContent = ''));
  form.querySelectorAll('input').forEach((i) => i.classList.remove('invalido'));
}

function mostrarErrores(form, errores) {
  limpiarErrores(form);
  for (const campo in errores) {
    const span = form.querySelector(`[data-error="${campo}"]`);
    const input = form.querySelector(`[name="${campo}"]`);
    if (span) span.textContent = errores[campo];
    if (input) input.classList.add('invalido');
  }
}

function mostrarAlerta(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.className = `alerta ${tipo}`;
}
