// ROUTER: qué controller atiende cada método + ruta. No tiene lógica.
// Las rutas empiezan en '/' porque server.js les agrega el prefijo /api/notas.
import { Router } from 'express';
import * as notasController from '../controllers/notas.controller.js';

const router = Router();

router.get('/', notasController.listar);           // GET    /api/notas
router.post('/', notasController.guardar);         // POST   /api/notas
router.delete('/:id', notasController.eliminar);   // DELETE /api/notas/3  (:id es una variable)

export default router;
