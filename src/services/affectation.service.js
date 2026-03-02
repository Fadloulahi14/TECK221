// src/services/affectation.service.js
const repo = require('../repositories/affectation.repo');
const employeRepo = require('../repositories/employe.repo');
const projetRepo = require('../repositories/projet.repo');
const HttpError = require('../utils/httpError');
const { getAll: baseGetAll, getById: baseGetById, create: baseCreate, update: baseUpdate, remove: baseRemove } = require('./base.service');

const STATUTS_BLOQUES = ['TERMINE', 'ANNULE'];

const getAll = () => baseGetAll(repo);

const getById = async (id) => {
  return baseGetById(repo, id, 'Affectation');
};

const getByProjet = (projetId) => repo.findByProjet(projetId);

const getByEmploye = (employeId) => repo.findByEmploye(employeId);

const create = async ({ employeId, projetId, role, dateAffectation }) => {
  const employe = await employeRepo.findById(employeId);
  if (!employe) throw new HttpError(404, `Employé #${employeId} introuvable`);

  const projet = await projetRepo.findById(projetId);
  if (!projet) throw new HttpError(404, `Projet #${projetId} introuvable`);

  if (STATUTS_BLOQUES.includes(projet.statut)) {
    throw new HttpError(
      400,
      `Impossible d'affecter un employé à un projet au statut "${projet.statut}"`
    );
  }

  const doublon = await repo.findByEmployeAndProjet(employeId, projetId);
  if (doublon) {
    throw new HttpError(
      409,
      `L'employé #${employeId} est déjà affecté au projet #${projetId}`
    );
  }

  if (dateAffectation < projet.dateDebut) {
    throw new HttpError(
      400,
      `La date d'affectation (${dateAffectation.toISOString()}) doit être >= à la date de début du projet (${projet.dateDebut.toISOString()})`
    );
  }

  return baseCreate(repo, { employeId, projetId, role, dateAffectation });
};

const update = async (id, data) => {
  await baseGetById(repo, id, 'Affectation');
  return baseUpdate(repo, id, data, 'Affectation');
};

const remove = async (id) => {
  await baseGetById(repo, id, 'Affectation');
  return baseRemove(repo, id, 'Affectation');
};

module.exports = { getAll, getById, getByProjet, getByEmploye, create, update, remove };
