import { Router } from 'express';
import * as numerosController from '../controllers/numeros.controller.js';

const router = Router();

router.get('/', numerosController.historial);
router.post('/', numerosController.guardar);
router.delete('/:id', numerosController.eliminar);

export default router;
