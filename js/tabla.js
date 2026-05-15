/* ══════════════════════════════════════════
   tabla.js — Renderizado de la grilla de libros
══════════════════════════════════════════ */

/**
 * Renderiza la tabla completa según el arreglo global `libros`
 */
function renderTabla() {
  const tbody = document.getElementById('tablaBody');
  const label = document.getElementById('contadorLabel');

  label.textContent = libros.length + ' registro' + (libros.length !== 1 ? 's' : '');

  if (!libros.length) {
    tbody.innerHTML = `
      <tr class="empty-row">
        <td colspan="6">No hay libros registrados. Presione "Nuevo" para agregar.</td>
      </tr>`;
    return;
  }

  tbody.innerHTML = libros.map((l, i) => `
    <tr class="${selectedIdx === i ? 'selected' : ''}" onclick="selectRow(${i})">
      <td>${esc(l.id)}</td>
      <td class="nombre-col" title="${esc(l.nombre)}">${esc(l.nombre)}</td>
      <td title="${esc(l.editorial)}">${l.editorial ? esc(l.editorial) : '<span class="vacio">—</span>'}</td>
      <td title="${esc(l.autor)}">${l.autor ? esc(l.autor) : '<span class="vacio">—</span>'}</td>
      <td style="text-align:center">${esc(l.copias)}</td>
      <td>${esc(l.fecha)}</td>
    </tr>
  `).join('');
}

/**
 * Selecciona una fila de la grilla y actualiza el estado
 * @param {number} i - Índice del libro en el arreglo
 */
function selectRow(i) {
  selectedIdx = i;
  actualizarBotones();
  renderTabla();
  setStatus(`Libro seleccionado: ${libros[i].id} — "${libros[i].nombre}"`, 'info');
}
