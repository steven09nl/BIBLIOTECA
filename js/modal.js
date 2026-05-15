/* ══════════════════════════════════════════
   modal.js — Lógica del modal de confirmación
══════════════════════════════════════════ */

/* SVG icons para cada tipo de modal */
const MODAL_ICONS = {
  save: `<svg viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  delete: `<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>`,
  exit: `<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`
};

/**
 * Muestra el modal de confirmación
 * @param {string}   titulo - Título del modal
 * @param {string}   msg    - Descripción / detalle
 * @param {'save'|'delete'|'exit'} icono
 * @param {Function} cbSi   - Callback ejecutado al confirmar
 */
function mostrarConfirm(titulo, msg, icono, cbSi) {
  confirmCallback = cbSi;

  document.getElementById('modalTitle').textContent = titulo;
  document.getElementById('modalMsg').textContent   = msg;

  const iconEl = document.getElementById('modalIcon');
  iconEl.className = 'modal-icon ' + icono;
  iconEl.innerHTML  = MODAL_ICONS[icono] || '';

  const btnSi = document.getElementById('btnSi');
  btnSi.className = (icono === 'save') ? 'btn btn-primary' : 'btn btn-danger';

  document.getElementById('overlay').classList.add('open');
}

/**
 * El usuario confirmó → ejecuta callback y cierra
 */
function confirmarSi() {
  document.getElementById('overlay').classList.remove('open');
  if (confirmCallback) confirmCallback();
  confirmCallback = null;
}

/**
 * El usuario canceló → solo cierra
 */
function confirmarNo() {
  document.getElementById('overlay').classList.remove('open');
  confirmCallback = null;
}

/* Cerrar al hacer clic en el fondo oscuro */
document.getElementById('overlay').addEventListener('click', function (e) {
  if (e.target === this) confirmarNo();
});
