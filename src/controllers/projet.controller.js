// src/controllers/projet.controller.js
const service = require('../services/projet.service');
const { makeCrud } = require('./base.controller');

module.exports = makeCrud(service, 'Projet');
