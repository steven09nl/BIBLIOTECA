/* ══════════════════════════════════════════
   estado.js — Estado global de la aplicación
══════════════════════════════════════════ */

/**
 * Lista de libros registrados en memoria
 * @type {Array<{id:string, nombre:string, editorial:string, autor:string, copias:string, fecha:string}>}
 */
const libros = [];

/**
 * Índice del libro actualmente seleccionado en la grilla (-1 = ninguno)
 * @type {number}
 */
let selectedIdx = -1;

/**
 * Modo activo del formulario: null | 'nuevo' | 'editar'
 * @type {string|null}
 */
let modo = null;

/**
 * Callback a ejecutar cuando el usuario confirma en el modal
 * @type {Function|null}
 */
let confirmCallback = null;
