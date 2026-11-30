import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as usuarioModel from '../models/usuarioModel.js';

const criarErro = (status, message) => Object.assign(new Error(message), { status });

export const cadastrar = async ({ nome, email, senha }) => {
  if (!nome || !email || !senha) {
    throw criarErro(400, 'Nome, e-mail e senha são obrigatórios');
  }
  const existente = await usuarioModel.buscarPorEmail(email);
  if (existente) {
    throw criarErro(400, 'E-mail já cadastrado');
  }
  const hash = await bcrypt.hash(senha, 10);
  const { id } = await usuarioModel.criarUsuario({ nome, email, senha: hash });
  return { id, nome, email };
};

export const login = async ({ email, senha }) => {
  if (!email || !senha) {
    throw criarErro(401, 'E-mail ou senha inválidos');
  }
  const usuario = await usuarioModel.buscarPorEmail(email);
  if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
    throw criarErro(401, 'E-mail ou senha errados');
  }
  const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  return { token };
};

export const perfil = async (usuarioId) => {
  const usuario = await usuarioModel.buscarPorId(usuarioId);
  if (!usuario) throw criarErro(404, 'Usuário não encontrado');
  return usuario;
};
