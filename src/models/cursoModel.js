import { run, get, all } from '../config/database.js';

export const listarCursos = () => all('SELECT * FROM cursos');

export const buscarCursoPorId = (id) => get('SELECT * FROM cursos WHERE id = ?', [id]);

export const criarCurso = ({ titulo, descricao, carga_horaria, usuarioId }) =>
  run(
    'INSERT INTO cursos (titulo, descricao, carga_horaria, usuarioId) VALUES (?, ?, ?, ?)',
    [titulo, descricao, carga_horaria ?? null, usuarioId]
  );

export const atualizarCurso = (id, { titulo, descricao, carga_horaria }) =>
  run(
    'UPDATE cursos SET titulo = ?, descricao = ?, carga_horaria = ? WHERE id = ?',
    [titulo, descricao, carga_horaria ?? null, id]
  );

export const removerCurso = (id) => run('DELETE FROM cursos WHERE id = ?', [id]);
