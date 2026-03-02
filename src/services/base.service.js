const HttpError = require('../utils/httpError');


const getAll = (repo, ...args) => {
  return repo.findAll(...args);
};

const getById = async (repo, id, resourceName = 'Ressource') => {
  const entity = await repo.findById(id);
  if (!entity) throw new HttpError(404, `${resourceName} #${id} introuvable`);
  return entity;
};

const create = async (repo, data) => {
  return repo.create(data);
};

const update = async (repo, id, data, resourceName = 'Ressource') => {
  await getById(repo, id, resourceName);
  return repo.update(id, data);
};

const remove = async (repo, id, resourceName = 'Ressource') => {
  await getById(repo, id, resourceName);
  return repo.remove(id);
};

module.exports = { getAll, getById, create, update, remove };