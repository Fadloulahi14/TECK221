// src/repositories/employe.repo.js
const { findAll: baseFindAll, findById: baseFindById, findByEmail: baseFindByEmail, findByDepartement: baseFindByDepartement, create: baseCreate, update: baseUpdate, remove: baseRemove } = require('./base.repo');

const model = 'employe';

const findAll = () => {
  return baseFindAll(model, {
    include: { departement: true },
    orderBy: { nom: 'asc' },
  });
};

const findById = (id) => {
  return baseFindById(model, id, { include: { departement: true } });
};

const findByEmail = (email) => {
  return prisma.employe.findUnique({ where: { email } });
};

const findByDepartement = (departementId) => {
  return prisma.employe.findMany({ where: { departementId } });
};

const create = (data) => {
  return baseCreate(model, data, { include: { departement: true } });
};

const update = (id, data) => {
  return baseUpdate(model, id, data, { include: { departement: true } });
};

const remove = (id) => {
  return baseRemove(model, id);
};

const countAffectations = (id) => {
  return prisma.affectation.count({ where: { employeId: id } });
};

module.exports = { findAll, findById, findByEmail, findByDepartement, create, update, remove, countAffectations };
