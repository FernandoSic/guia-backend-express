// CONTROLLER: recibe la petición (req), llama al service y responde (res).
import * as notasService from '../services/notas.service.js';

export function listar(req, res) {
  const notas = notasService.listar();
  res.json(notas);
}

export function guardar(req, res) {
  try {
    const nota = notasService.guardar(req.body?.texto);
    res.status(201).json(nota);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
}

export function eliminar(req, res) {
  try {
    notasService.eliminar(req.params.id);
    res.json({ mensaje: 'Nota eliminada' });
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
}
