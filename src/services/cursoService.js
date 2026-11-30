import * as cursoModel from '../models/cursoModel.js';

const criarErro = (status, message) => Object.assign(new Error(message), { status });

const validarDadosCurso = ({ titulo, descricao, carga_horaria }) => {
  if (!titulo || !descricao) {
    throw criarErro(400, 'Título e descrição são obrigatórios');
  }
  if (carga_horaria !== undefined && carga_horaria !== null && (typeof carga_horaria !== 'number' || carga_horaria < 0)) {
    throw criarErro(400, 'Carga horária deve ser um número positivo');
  }
};

export const listar = () => cursoModel.listarCursos();

export const detalhar = async (id) => {
  const curso = await cursoModel.buscarCursoPorId(id);
  if (!curso) throw criarErro(404, 'Curso não encontrado');
  return curso;
};

export const criar = async (dados, usuarioId) => {
  validarDadosCurso(dados);
  const { id } = await cursoModel.criarCurso({ ...dados, usuarioId });
  return cursoModel.buscarCursoPorId(id);
};

export const atualizar = async (id, dados) => {
  validarDadosCurso(dados);
  await cursoModel.atualizarCurso(id, dados);
  return cursoModel.buscarCursoPorId(id);
};

export const remover = (id) => cursoModel.removerCurso(id);
