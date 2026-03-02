// src/repositories/affectation.repo.js
const { findAll: baseFindAll, findById: baseFindById, create: baseCreate, update: baseUpdate, remove: baseRemove } = require('./base.repo');

const model = 'affectation';

const findAll = () => {
  return baseFindAll(model, {
    include: { employe: true, projet: true },
    orderBy: { createdAt: 'desc' },
  });
};

const findById = (id) => {
  return baseFindById(model, id, { include: { employe: true, projet: true } });
};

const findByEmployeAndProjet = (employeId, projetId) => {
  return prisma.affectation.findUnique({
    where: { employeId_projetId: { employeId, projetId } },
  });
};

const findByProjet = (projetId) => {
  return prisma.affectation.findMany({
    where: { projetId },
    include: { employe: true },
  });
};

const findByEmploye = (employeId) => {
  return prisma.affectation.findMany({
    where: { employeId },
    include: { projet: true },
  });
};

const create = (data) => {
  return baseCreate(model, data, { include: { employe: true, projet: true } });
};

const update = (id, data) => {
  return baseUpdate(model, id, data, { include: { employe: true, projet: true } });
};

const remove = (id) => {
  return baseRemove(model, id);
};

module.exports = { findAll, findById, findByEmployeAndProjet, findByProjet, findByEmploye, create, update, remove };
