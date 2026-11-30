import { run, get, all } from '../config/database.js';

export const listarAulasPorCurso = (cursoId) =>
  all('SELECT * FROM aulas WHERE cursoId = ?', [cursoId]);

export const buscarAulaPorId = (id) => get('SELECT * FROM aulas WHERE id = ?', [id]);

export const criarAula = ({ titulo, duracao, cursoId }) =>
  run('INSERT INTO aulas (titulo, duracao, cursoId) VALUES (?, ?, ?)', [titulo, duracao, cursoId]);

export const atualizarAula = (id, { titulo, duracao }) =>
  run('UPDATE aulas SET titulo = ?, duracao = ? WHERE id = ?', [titulo, duracao, id]);

export const removerAula = (id) => run('DELETE FROM aulas WHERE id = ?', [id]);
