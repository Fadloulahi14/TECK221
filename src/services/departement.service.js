// src/services/departement.service.js
const repo = require('../repositories/departement.repo');
const HttpError = require('../utils/httpError');
const { getAll: baseGetAll, getById: baseGetById, create: baseCreate, update: baseUpdate, remove: baseRemove } = require('./base.service');

const getAll = (includeArchived) => baseGetAll(repo, includeArchived);

const getById = async (id) => {
  return baseGetById(repo, id, 'Département');
};

const create = async ({ code, libelle }) => {
  const existing = await repo.findByCode(code);
  if (existing) throw new HttpError(409, `Le code département "${code}" est déjà utilisé`);
  return baseCreate(repo, { code, libelle });
};

const update = async (id, data) => {
  if (data.code) {
    const existing = await repo.findByCode(data.code);
    if (existing && existing.id !== id) {
      throw new HttpError(409, `Le code département "${data.code}" est déjà utilisé`);
    }
  }
  return baseUpdate(repo, id, data, 'Département');
};

const archive = async (id) => {
  await baseGetById(repo, id, 'Département');
  return repo.update(id, { archive: true });
};

const remove = async (id) => {
  await baseGetById(repo, id, 'Département');
  const nbEmployes = await repo.countEmployes(id);
  if (nbEmployes > 0) {
    throw new HttpError(
      409,
      `Impossible de supprimer ce département : il contient encore ${nbEmployes} employé(s). Déplacez-les ou archivez le département.`
    );
  }
  return baseRemove(repo, id, 'Département');
};

module.exports = { getAll, getById, create, update, archive, remove };
