/* ══════════════════════════════════════════
   ui.js — Manipulación del DOM / interfaz
══════════════════════════════════════════ */

/* ── STATUS BAR ── */

/**
 * Actualiza el texto del status bar inferior
 * @param {string} msg
 * @param {'info'|'ok'|'err'} tipo
 */
function setStatus(msg, tipo = 'info') {
  const el = document.getElementById('statusText');
  el.className   = 'status-' + tipo;
  el.textContent = msg;
}

/* ── MODE BADGE ── */

/**
 * Actualiza el badge de modo (sin modo / nuevo / editar)
 * @param {string|null} m
 */
function setMode(m) {
  modo = m;
  const badge = document.getElementById('modeBadge');

  if (m === 'nuevo') {
    badge.className = 'mode-badge mode-nuevo';
    badge.innerHTML = '<span class="mode-dot"></span> Modo nuevo';
  } else if (m === 'editar') {
    badge.className = 'mode-badge mode-editar';
    badge.innerHTML = '<span class="mode-dot"></span> Modo editar';
  } else {
    badge.className = 'mode-badge mode-none';
    badge.innerHTML = '<span class="mode-dot"></span> Sin modo';
  }
}

/* ── BOTONES CRUD ── */

/**
 * Habilita o deshabilita Editar/Eliminar según si hay fila seleccionada
 */
function actualizarBotones() {
  const tieneSeleccion = selectedIdx >= 0;
  document.getElementById('btnEditar').classList.toggle('disabled', !tieneSeleccion);
  document.getElementById('btnEliminar').classList.toggle('disabled', !tieneSeleccion);
}

/* ── FORMULARIO ── */

/**
 * Limpia todos los campos del formulario y resetea el estado
 */
function limpiarForm() {
  ['idLibro', 'nombreLibro', 'editorial', 'autor', 'numCopias'].forEach(id => {
    const el = document.getElementById(id);
    el.value    = '';
    el.disabled = false;
    el.classList.remove('error');
  });

  ['errIdLibro', 'errNombre', 'errCopias'].forEach(id => {
    document.getElementById(id).style.display = 'none';
  });

  document.getElementById('fechaDisplay').textContent = hoy();
  selectedIdx = -1;
  setMode(null);
  actualizarBotones();
}

/**
 * Carga los datos de un libro en el formulario para editarlo
 * @param {object} libro
 */
function cargarFormulario(libro) {
  document.getElementById('idLibro').value    = libro.id;
  document.getElementById('idLibro').disabled = true; // ID no editable
  document.getElementById('nombreLibro').value = libro.nombre;
  document.getElementById('editorial').value   = libro.editorial;
  document.getElementById('autor').value        = libro.autor;
  document.getElementById('numCopias').value    = libro.copias;
  document.getElementById('fechaDisplay').textContent = libro.fecha;
}

/**
 * Lee y retorna los valores actuales del formulario
 * @returns {object}
 */
function leerFormulario() {
  return {
    id:        document.getElementById('idLibro').value.trim(),
    nombre:    document.getElementById('nombreLibro').value.trim(),
    editorial: document.getElementById('editorial').value.trim(),
    autor:     document.getElementById('autor').value.trim(),
    copias:    document.getElementById('numCopias').value.trim() || '0',
    fecha:     hoy()
  };
}

/* ── NAVEGACIÓN CON ENTER ENTRE CAMPOS ── */

/**
 * Orden de tabulación de los campos del formulario.
 * Al presionar Enter en el último campo se dispara Guardar.
 */
const CAMPOS_ORDEN = ['idLibro', 'nombreLibro', 'editorial', 'autor', 'numCopias'];

CAMPOS_ORDEN.forEach((id, i) => {
  document.getElementById(id).addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();

    const siguiente = CAMPOS_ORDEN[i + 1];
    if (siguiente) {
      const el = document.getElementById(siguiente);
      /* Si el campo está deshabilitado, salta al próximo disponible */
      if (el.disabled) {
        const proximo = CAMPOS_ORDEN.slice(i + 2).find(cid => !document.getElementById(cid).disabled);
        if (proximo) document.getElementById(proximo).focus();
      } else {
        el.focus();
        el.select();
      }
    } else {
      /* Último campo → ejecutar Guardar */
      accionGuardar();
    }
  });
});

/* ── VALIDACIÓN EN TIEMPO REAL (copias) ── */
document.getElementById('numCopias').addEventListener('input', function () {
  const errEl = document.getElementById('errCopias');
  if (this.value && !/^\d+$/.test(this.value)) {
    this.classList.add('error');
    errEl.style.display = 'block';
  } else {
    this.classList.remove('error');
    errEl.style.display = 'none';
  }
});
