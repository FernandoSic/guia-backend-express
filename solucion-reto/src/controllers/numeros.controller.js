import * as numerosService from '../services/numeros.service.js';

export function historial(req, res) {
  const numeros = numerosService.historial();
  res.json(numeros);
}

export function guardar(req, res) {
  try {
    const numero = numerosService.guardar(req.body?.valor);
    res.status(201).json(numero);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
}

export function eliminar(req, res) {
  try {
    numerosService.eliminar(req.params.id);
    res.json({ mensaje: 'Número eliminado' });
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
}
