import * as authService from '../services/authService.js';

export const cadastrar = async (req, res, next) => {
  try {
    const usuario = await authService.cadastrar(req.body);
    res.status(201).json(usuario);
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const resultado = await authService.login(req.body);
    res.status(200).json(resultado);
  } catch (err) { next(err); }
};

export const perfil = async (req, res, next) => {
  try {
    const usuario = await authService.perfil(req.usuarioId);
    res.status(200).json(usuario);
  } catch (err) { next(err); }
};
