/* ══════════════════════════════════════════
   acciones.js — Lógica CRUD de los botones
══════════════════════════════════════════ */

/**
 * Ordena el arreglo `libros` en orden ascendente por ID.
 * Usa comparación alfanumérica natural (ej: LIB-2 < LIB-10).
 */
function ordenarLibros() {
  libros.sort((a, b) =>
    a.id.localeCompare(b.id, undefined, { numeric: true, sensitivity: 'base' })
  );
}

/* ── NUEVO ── */
function accionNuevo() {
  limpiarForm();
  setMode('nuevo');
  setStatus('Modo NUEVO — complete los datos y presione Guardar.', 'info');
  document.getElementById('idLibro').focus();
}

/* ── EDITAR ── */
function accionEditar() {
  if (selectedIdx < 0) return;
  cargarFormulario(libros[selectedIdx]);
  setMode('editar');
  setStatus(`Modo EDITAR — modificando "${libros[selectedIdx].id}". Presione Guardar para confirmar.`, 'info');
  document.getElementById('nombreLibro').focus();
}

/* ── GUARDAR ── */
function accionGuardar() {
  if (!validarFormulario()) {
    setStatus('Complete los campos obligatorios correctamente.', 'err');
    return;
  }

  const libro = leerFormulario();

  if (modo === 'editar' && selectedIdx >= 0) {
    /* ─ Actualizar libro existente ─ */
    mostrarConfirm(
      '¿Desea guardar cambios?',
      `Se actualizarán los datos del libro "${libro.id}".`,
      'save',
      () => {
        libros[selectedIdx] = libro;
        ordenarLibros();
        renderTabla();
        limpiarForm();
        setStatus(`Libro "${libro.id}" actualizado y reordenado correctamente.`, 'ok');
        toast(`✓ Libro actualizado: ${libro.id}`, 'ok');
      }
    );
  } else {
    /* ─ Registrar libro nuevo ─ */
    if (libros.some(l => l.id === libro.id)) {
      setStatus(`Ya existe un libro con el ID "${libro.id}".`, 'err');
      const inpId = document.getElementById('idLibro');
      const errId = document.getElementById('errIdLibro');
      inpId.classList.add('error');
      errId.textContent   = 'Este ID ya existe en el sistema';
      errId.style.display = 'block';
      return;
    }

    mostrarConfirm(
      '¿Desea guardar cambios?',
      `Se registrará el libro "${libro.nombre}" con ID ${libro.id}.`,
      'save',
      () => {
        libros.push(libro);
        ordenarLibros();
        renderTabla();
        limpiarForm();
        setStatus(`Libro "${libro.id}" registrado y ordenado correctamente.`, 'ok');
        toast(`✓ Libro registrado: ${libro.id}`, 'ok');
      }
    );
  }
}

/* ── ELIMINAR ── */
function accionEliminar() {
  if (selectedIdx < 0) return;
  const l = libros[selectedIdx];

  mostrarConfirm(
    '¿Desea eliminar este libro?',
    `El libro "${l.nombre}" (${l.id}) será eliminado permanentemente.`,
    'delete',
    () => {
      libros.splice(selectedIdx, 1);
      limpiarForm();
      renderTabla();
      setStatus(`Libro "${l.id}" eliminado.`, 'ok');
      toast(`Libro eliminado: ${l.id}`, 'err');
    }
  );
}

/* ── CANCELAR ── */
function accionCancelar() {
  limpiarForm();
  setStatus('Formulario limpiado. Cajas de texto restablecidas.', 'info');
}

/* ── MOSTRAR DATOS ── */
function accionMostrar() {
  renderTabla();
  const n = libros.length;
  setStatus(`Mostrando ${n} libro${n !== 1 ? 's' : ''} en el sistema.`, 'ok');
}

/* ── SALIR ── */
function accionSalir() {
  mostrarConfirm(
    '¿Desea salir del sistema?',
    'Todos los datos en memoria se perderán al cerrar.',
    'exit',
    () => {
      document.querySelector('.main').style.opacity       = '0.25';
      document.querySelector('.main').style.pointerEvents = 'none';
      setStatus('Sesión terminada. Recarga la página para reiniciar.', 'err');
      toast('Sesión cerrada.', '');
    }
  );
}
