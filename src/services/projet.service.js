// src/services/projet.service.js
const repo = require('../repositories/projet.repo');
const HttpError = require('../utils/httpError');
const { getAll: baseGetAll, getById: baseGetById, create: baseCreate, update: baseUpdate, remove: baseRemove } = require('./base.service');

const getAll = () => baseGetAll(repo);

const getById = async (id) => {
  return baseGetById(repo, id, 'Projet');
};

const create = (data) => baseCreate(repo, data);

const update = async (id, data) => {
  const projet = await baseGetById(repo, id, 'Projet');

  if (data.statut === 'TERMINE') {
    const dateFin = data.dateFin ?? projet.dateFin;
    if (!dateFin) {
      throw new HttpError(400, 'Un projet ne peut pas passer à TERMINÉ sans date de fin');
    }
  }

  const dateDebut = data.dateDebut ?? projet.dateDebut;
  const dateFin = data.dateFin !== undefined ? data.dateFin : projet.dateFin;
  if (dateFin && dateFin < dateDebut) {
    throw new HttpError(400, 'La date de fin doit être >= date de début');
  }

  return baseUpdate(repo, id, data, 'Projet');
};

const remove = async (id) => {
  await baseGetById(repo, id, 'Projet');
  const nbAffectations = await repo.countAffectations(id);
  if (nbAffectations > 0) {
    throw new HttpError(
      409,
      `Impossible de supprimer ce projet : il possède ${nbAffectations} affectation(s).`
    );
  }
  return baseRemove(repo, id, 'Projet');
};

module.exports = { getAll, getById, create, update, remove };
