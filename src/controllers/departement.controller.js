// src/controllers/departement.controller.js
const service = require('../services/departement.service');
const { makeCrud, catchAsync } = require('./base.controller');
const { success } = require('../utils/response');

const extra = {
  archive: catchAsync(async (req, res) => {
    const data = await service.archive(req.params.id);
    success(res, data, 'Département archivé');
  }),
};

module.exports = makeCrud(service, 'Département', extra);
