// src/services/employe.service.js
const repo = require('../repositories/employe.repo');
const deptRepo = require('../repositories/departement.repo');
const HttpError = require('../utils/httpError');
const { getAll: baseGetAll, getById: baseGetById, create: baseCreate, update: baseUpdate, remove: baseRemove } = require('./base.service');

const getAll = () => baseGetAll(repo);

const getById = async (id) => {
  return baseGetById(repo, id, "Employé");
};

const create = async (data) => {
  const existingEmail = await repo.findByEmail(data.email);
  if (existingEmail) throw new HttpError(409, `L'email "${data.email}" est déjà utilisé`);

  const dept = await deptRepo.findById(data.departementId);
  if (!dept) throw new HttpError(400, `Le département #${data.departementId} n'existe pas`);
  if (dept.archive) throw new HttpError(400, `Le département #${data.departementId} est archivé`);

  return baseCreate(repo, data);
};

const update = async (id, data) => {

  if (data.email) {
    const existing = await repo.findByEmail(data.email);
    if (existing && existing.id !== id) {
      throw new HttpError(409, `L'email "${data.email}" est déjà utilisé`);
    }
  }

  if (data.departementId) {
    const dept = await deptRepo.findById(data.departementId);
    if (!dept) throw new HttpError(400, `Le département #${data.departementId} n'existe pas`);
    if (dept.archive) throw new HttpError(400, `Le département #${data.departementId} est archivé`);
  }

  return baseUpdate(repo, id, data, "Employé");
};

const remove = async (id) => {
  await baseGetById(repo, id, "Employé");
  const nbAffectations = await repo.countAffectations(id);
  if (nbAffectations > 0) {
    throw new HttpError(
      409,
      `Impossible de supprimer cet employé : il possède ${nbAffectations} affectation(s) active(s).`
    );
  }
  return baseRemove(repo, id, "Employé");
};

module.exports = { getAll, getById, create, update, remove };
