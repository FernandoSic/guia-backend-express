// ROUTER: qué controller atiende cada método + ruta.
import { Router } from 'express';
import * as notasController from '../controllers/notas.controller.js';

const router = Router();

router.get('/', notasController.listar);
router.post('/', notasController.guardar);
router.delete('/:id', notasController.eliminar);

export default router;
