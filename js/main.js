/* ══════════════════════════════════════════
   main.js — Inicialización de la aplicación
══════════════════════════════════════════ */

/**
 * Actualiza la fecha mostrada en el topbar y en el campo del formulario
 */
function actualizarFecha() {
  const f = hoy();
  document.getElementById('topbarFecha').textContent  = f;
  document.getElementById('fechaDisplay').textContent = f;
}

/* Inicializa la fecha al cargar y la refresca cada minuto */
actualizarFecha();
setInterval(actualizarFecha, 60_000);

/* Renderiza la tabla vacía inicial */
renderTabla();
