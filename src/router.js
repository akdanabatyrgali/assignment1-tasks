const handlers = require('./handlers');
const { sendJson, sendError } = require('./utils');

function notAllowed(res, methods) {
  sendJson(res, 405, {
    error: { status: 405, message: 'Method not allowed' }
  }, { Allow: methods });
}

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname;
  const method = req.method;

  if (path === '/') {
    if (method === 'GET') return handlers.info(req, res);
    return notAllowed(res, 'GET');
  }

  if (path === '/api/tasks') {
    if (method === 'GET') return handlers.getAll(req, res, url);
    if (method === 'POST') return handlers.create(req, res);
    return notAllowed(res, 'GET, POST');
  }

  const match = path.match(/^\/api\/tasks\/([^/]+)$/);
  if (match) {
    const id = match[1];
    if (method === 'GET') return handlers.getOne(req, res, id);
    if (method === 'PUT') return handlers.replace(req, res, id);
    if (method === 'PATCH') return handlers.update(req, res, id);
    if (method === 'DELETE') return handlers.remove(req, res, id);
    return notAllowed(res, 'GET, PUT, PATCH, DELETE');
  }

  sendError(res, 404, 'Route not found');
}

module.exports = { route };
