// src/controllers/employe.controller.js
const service = require('../services/employe.service');
const { makeCrud } = require('./base.controller');

module.exports = makeCrud(service, 'Employé');
