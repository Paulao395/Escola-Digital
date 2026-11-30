import * as cursoService from '../services/cursoService.js';

export const listar = async (req, res, next) => {
  try {
    res.status(200).json(await cursoService.listar());
  } catch (err) { next(err); }
};

export const detalhar = async (req, res, next) => {
  try {
    res.status(200).json(await cursoService.detalhar(req.params.id));
  } catch (err) { next(err); }
};

export const criar = async (req, res, next) => {
  try {
    const curso = await cursoService.criar(req.body, req.usuarioId);
    res.status(201).json(curso);
  } catch (err) { next(err); }
};

export const atualizar = async (req, res, next) => {
  try {
    const curso = await cursoService.atualizar(req.params.id, req.body);
    res.status(200).json(curso);
  } catch (err) { next(err); }
};

export const remover = async (req, res, next) => {
  try {
    await cursoService.remover(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
};
