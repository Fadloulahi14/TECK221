const { success, created } = require('../utils/response');

const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const sendSuccess = (res, data, message = 'Succès', statusCode = 200) => {
  return success(res, data, message, statusCode);
};

const makeCrud = (service, resourceName, extraHandlers = {}) => {
  const handlers = {
    getAll: catchAsync(async (req, res) => {
      const data = await service.getAll(req);
      sendSuccess(res, data);
    }),

    getById: catchAsync(async (req, res) => {
      const data = await service.getById(req.params.id);
      sendSuccess(res, data);
    }),

    create: catchAsync(async (req, res) => {
      const data = await service.create(req.body);
      created(res, data, `${resourceName} créé avec succès`);
    }),

    update: catchAsync(async (req, res) => {
      const data = await service.update(req.params.id, req.body);
      sendSuccess(res, data, `${resourceName} mis à jour`);
    }),

    remove: catchAsync(async (req, res) => {
      await service.remove(req.params.id);
      sendSuccess(res, null, `${resourceName} supprimé`);
    }),
  };

  return Object.assign(handlers, extraHandlers);
};

module.exports = { catchAsync, makeCrud, sendSuccess };