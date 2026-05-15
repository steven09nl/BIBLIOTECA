/* ══════════════════════════════════════════
   validacion.js — Reglas de validación del formulario
══════════════════════════════════════════ */

/**
 * Valida todos los campos del formulario.
 * Marca visualmente los errores y retorna true si es válido.
 * @returns {boolean}
 */
function validarFormulario() {
  let valido = true;

  const id     = document.getElementById('idLibro').value.trim();
  const nombre = document.getElementById('nombreLibro').value.trim();
  const copias = document.getElementById('numCopias').value.trim();

  const inpId  = document.getElementById('idLibro');
  const inpNom = document.getElementById('nombreLibro');
  const inpCop = document.getElementById('numCopias');

  const errId  = document.getElementById('errIdLibro');
  const errNom = document.getElementById('errNombre');
  const errCop = document.getElementById('errCopias');

  /* ID obligatorio */
  if (!id) {
    inpId.classList.add('error');
    errId.textContent   = 'El ID es obligatorio';
    errId.style.display = 'block';
    valido = false;
  } else {
    inpId.classList.remove('error');
    errId.style.display = 'none';
  }

  /* Nombre obligatorio */
  if (!nombre) {
    inpNom.classList.add('error');
    errNom.style.display = 'block';
    valido = false;
  } else {
    inpNom.classList.remove('error');
    errNom.style.display = 'none';
  }

  /* Copias: solo numérico */
  if (copias && !/^\d+$/.test(copias)) {
    inpCop.classList.add('error');
    errCop.style.display = 'block';
    valido = false;
  } else {
    inpCop.classList.remove('error');
    errCop.style.display = 'none';
  }

  return valido;
}
