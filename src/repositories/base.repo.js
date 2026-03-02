const prisma = require('../config/db');

const findAll = (model, options = {}) => {
  return prisma[model].findMany(options);
};

const findById = (model, id, options = {}) => {
  return prisma[model].findUnique({ where: { id }, ...options });
};

const create = (model, data, options = {}) => {
  return prisma[model].create({ data, ...options });
};

const update = (model, id, data, options = {}) => {
  return prisma[model].update({ where: { id }, data, ...options });
};

const remove = (model, id, options = {}) => {
  return prisma[model].delete({ where: { id }, ...options });
};

module.exports = { findAll, findById, create, update, remove };