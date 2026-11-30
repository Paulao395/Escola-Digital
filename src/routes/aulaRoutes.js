import { Router } from 'express';
import * as aulaController from '../controllers/aulaController.js';
import { autenticar } from '../middlewares/authMiddleware.js';
import { verificarDonoAula } from '../middlewares/donoMiddleware.js';

const router = Router();

router.put('/:id', autenticar, verificarDonoAula, aulaController.atualizar);
router.delete('/:id', autenticar, verificarDonoAula, aulaController.remover);

export default router;
