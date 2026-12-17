// SERVICE: la lógica de negocio (validar y decidir).
// No conoce req ni res, y no escribe SQL: le pide los datos al model.
import * as notasModel from '../models/notas.model.js';

export function listar() {
  return notasModel.obtenerTodas();
}

export function guardar(texto) {
  if (typeof texto !== 'string' || texto.trim() === '') {
    const error = new Error('El texto es obligatorio');
    error.status = 400;
    throw error;
  }
  return notasModel.guardar(texto.trim());
}

export function eliminar(id) {
  const nota = notasModel.obtenerPorId(id);
  if (!nota) {
    const error = new Error(`No existe una nota con id ${id}`);
    error.status = 404;
    throw error;
  }
  notasModel.eliminar(id);
}
