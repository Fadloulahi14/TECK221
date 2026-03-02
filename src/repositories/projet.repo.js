
const { findAll: baseFindAll, findById: baseFindById, create: baseCreate, update: baseUpdate, remove: baseRemove, countAffectations: baseCountAffectations } = require('./base.repo');

const model = 'projet';

const findAll = () => {
  return baseFindAll(model, { orderBy: { createdAt: 'desc' } });
};

const findById = (id) => {
  return baseFindById(model, id);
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

const countAffectations = (id) => {
  return prisma.affectation.count({ where: { projetId: id } });
};

module.exports = { findAll, findById, create, update, remove, countAffectations };
