import * as numerosModel from '../models/numeros.model.js';

export function historial() {
  return numerosModel.obtenerTodos();
}

export function guardar(valor) {
  if (!Number.isInteger(valor)) {
    const error = new Error('El valor debe ser un número entero');
    error.status = 400;
    throw error;
  }
  return numerosModel.guardar(valor);
}

export function eliminar(id) {
  const numero = numerosModel.obtenerPorId(id);
  if (!numero) {
    const error = new Error(`No existe un número con id ${id}`);
    error.status = 404;
    throw error;
  }
  numerosModel.eliminar(id);
}
