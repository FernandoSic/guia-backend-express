// CONTROLLER: recibe la petición (req), llama al service y responde (res).
// No valida ni escribe SQL. Es la única capa que usa req y res.
// Lo usa el router.
import * as notasService from '../services/notas.service.js';

export function listar(req, res) {
  const notas = notasService.listar();
  res.json(notas); // sin res.status(), el código es 200
}

export function guardar(req, res) {
  try {
    // ?. evita que falle si el cliente no mandó cuerpo (req.body sería undefined)
    const nota = notasService.guardar(req.body?.texto);
    res.status(201).json(nota);
  } catch (error) {
    // Aquí llega el error que lanzó el service.
    // Si no trae status, es un fallo inesperado del servidor → 500
    res.status(error.status || 500).json({ error: error.message });
  }
}

export function eliminar(req, res) {
  try {
    // req.params.id es el :id de la ruta (llega como texto: '3')
    notasService.eliminar(req.params.id);
    res.json({ mensaje: 'Nota eliminada' });
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
}
