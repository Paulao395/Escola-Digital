import * as cursoModel from '../models/cursoModel.js';
import * as aulaModel from '../models/aulaModel.js';

export const verificarDonoCurso = async (req, res, next) => {
  const curso = await cursoModel.buscarCursoPorId(req.params.id);
  if (!curso) return res.status(404).json({ erro: 'Curso não encontrado' });
  if (curso.usuarioId !== req.usuarioId) {
    return res.status(403).json({ erro: 'Sem permissão: você não é o dono deste curso' });
  }
  req.curso = curso;
  next();
};

export const verificarDonoAula = async (req, res, next) => {
  const aula = await aulaModel.buscarAulaPorId(req.params.id);
  if (!aula) return res.status(404).json({ erro: 'Aula não encontrada' });

  const curso = await cursoModel.buscarCursoPorId(aula.cursoId);
  if (!curso || curso.usuarioId !== req.usuarioId) {
    return res.status(403).json({ erro: 'Sem permissão: você não é o dono do curso desta aula' });
  }
  req.aula = aula;
  next();
};
