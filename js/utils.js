/* ══════════════════════════════════════════
   utils.js — Funciones utilitarias generales
══════════════════════════════════════════ */

/**
 * Retorna la fecha actual en formato dd/mm/aaaa
 * @returns {string}
 */
function hoy() {
  const d = new Date();
  const dd   = String(d.getDate()).padStart(2, '0');
  const mm   = String(d.getMonth() + 1).padStart(2, '0');
  const aaaa = d.getFullYear();
  return `${dd}/${mm}/${aaaa}`;
}

/**
 * Escapa caracteres HTML especiales para evitar XSS
 * @param {string} s
 * @returns {string}
 */
function esc(s) {
  return String(s || '')
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;');
}

/**
 * Muestra un toast de notificación en la esquina inferior derecha
 * @param {string} msg   - Mensaje a mostrar
 * @param {string} tipo  - '' | 'ok' | 'err'
 */
function toast(msg, tipo = '') {
  const tc = document.getElementById('toastContainer');
  const t  = document.createElement('div');
  t.className   = 'toast ' + tipo;
  t.textContent = msg;
  tc.appendChild(t);

  setTimeout(() => {
    t.style.animation = 'toastOut 0.25s ease forwards';
    setTimeout(() => t.remove(), 260);
  }, 2800);
}
