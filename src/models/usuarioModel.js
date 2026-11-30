import { run, get } from '../config/database.js';

export const criarUsuario = ({ nome, email, senha }) =>
  run('INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)', [nome, email, senha]);

export const buscarPorEmail = (email) =>
  get('SELECT * FROM usuarios WHERE email = ?', [email]);

export const buscarPorId = (id) =>
  get('SELECT id, nome, email FROM usuarios WHERE id = ?', [id]);
