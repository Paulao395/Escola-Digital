import * as aulaModel from '../models/aulaModel.js';
import * as cursoModel from '../models/cursoModel.js';

const criarErro = (status, message) => Object.assign(new Error(message), { status });

const validarDadosAula = ({ titulo, duracao }) => {
  if (!titulo || typeof duracao !== 'number' || duracao <= 0) {
    throw criarErro(400, 'Título e duração (número positivo) são obrigatórios');
  }
};

export const listarPorCurso = async (cursoId) => {
  const curso = await cursoModel.buscarCursoPorId(cursoId);
  if (!curso) throw criarErro(404, 'Curso não encontrado');
  return aulaModel.listarAulasPorCurso(cursoId);
};

export const criar = async (cursoId, dados) => {
  validarDadosAula(dados);
  const { id } = await aulaModel.criarAula({ ...dados, cursoId });
  return aulaModel.buscarAulaPorId(id);
};

export const atualizar = async (id, dados) => {
  validarDadosAula(dados);
  await aulaModel.atualizarAula(id, dados);
  return aulaModel.buscarAulaPorId(id);
};

export const remover = (id) => aulaModel.removerAula(id);
