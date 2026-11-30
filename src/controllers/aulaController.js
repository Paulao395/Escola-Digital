import * as aulaService from '../services/aulaService.js';

export const listarPorCurso = async (req, res, next) => {
  try {
    res.status(200).json(await aulaService.listarPorCurso(req.params.id));
  } catch (err) { next(err); }
};

export const criar = async (req, res, next) => {
  try {
    const aula = await aulaService.criar(req.params.id, req.body);
    res.status(201).json(aula);
  } catch (err) { next(err); }
};

export const atualizar = async (req, res, next) => {
  try {
    const aula = await aulaService.atualizar(req.params.id, req.body);
    res.status(200).json(aula);
  } catch (err) { next(err); }
};

export const remover = async (req, res, next) => {
  try {
    await aulaService.remover(req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
};
