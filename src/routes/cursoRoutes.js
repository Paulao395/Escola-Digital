import { Router } from 'express';
import * as cursoController from '../controllers/cursoController.js';
import * as aulaController from '../controllers/aulaController.js';
import { autenticar } from '../middlewares/authMiddleware.js';
import { verificarDonoCurso } from '../middlewares/donoMiddleware.js';

const router = Router();

router.get('/', cursoController.listar);
router.get('/:id', cursoController.detalhar);
router.post('/', autenticar, cursoController.criar);
router.put('/:id', autenticar, verificarDonoCurso, cursoController.atualizar);
router.delete('/:id', autenticar, verificarDonoCurso, cursoController.remover);

router.get('/:id/aulas', aulaController.listarPorCurso);
router.post('/:id/aulas', autenticar, verificarDonoCurso, aulaController.criar);

export default router;
