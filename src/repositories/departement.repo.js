// src/repositories/departement.repo.js
const { findAll: baseFindAll, findById: baseFindById, create: baseCreate, update: baseUpdate, remove: baseRemove } = require('./base.repo');

const model = 'departement';

const findAll = (includeArchived = false) => {
  return baseFindAll(model, {
    where: includeArchived ? {} : { archive: false },
    orderBy: { code: 'asc' },
  });
};

const findById = (id) => {
  return baseFindById(model, id);
};

const findByCode = (code) => {
  return prisma.departement.findUnique({ where: { code } });
};

const create = (data) => {
  return baseCreate(model, data);
};

const update = (id, data) => {
  return baseUpdate(model, id, data);
};

const remove = (id) => {
  return baseRemove(model, id);
};

const countEmployes = (id) => {
  return prisma.employe.count({ where: { departementId: id } });
};

module.exports = { findAll, findById, findByCode, create, update, remove, countEmployes };
