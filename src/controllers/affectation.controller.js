const service = require('../services/affectation.service');
const { makeCrud, catchAsync } = require('./base.controller');
const { success } = require('../utils/response');

const extras = {
  getByProjet: catchAsync(async (req, res) => {
    const data = await service.getByProjet(req.params.projetId);
    success(res, data);
  }),

  getByEmploye: catchAsync(async (req, res) => {
    const data = await service.getByEmploye(req.params.employeId);
    success(res, data);
  }),
};

module.exports = makeCrud(service, 'Affectation', extras);
