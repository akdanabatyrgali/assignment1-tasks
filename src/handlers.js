const { randomUUID } = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validate } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

function info(req, res) {
  sendJson(res, 200, {
    fullName: 'Batyrgali Akdana',
    group: 'SE-2534',
    variant: 0,
    resource: 'Tasks',
    endpoints: [
      'GET /', 'GET /api/tasks', 'GET /api/tasks/:id',
      'POST /api/tasks', 'PUT /api/tasks/:id',
      'PATCH /api/tasks/:id', 'DELETE /api/tasks/:id',
      'GET /api/tasks?status=done'
    ]
  });
}

async function getAll(req, res, url) {
  let tasks = await readAll();
  const status = url.searchParams.get('status');
  if (status !== null) {
    tasks = tasks.filter(task => task.status.toLowerCase() === status.toLowerCase());
  }
  sendJson(res, 200, { count: tasks.length, data: tasks });
}

async function getOne(req, res, id) {
  const tasks = await readAll();
  const task = tasks.find(task => task.id === id);
  if (!task) return sendError(res, 404, 'Task not found');
  sendJson(res, 200, { data: task });
}

async function create(req, res) {
  const body = await parseBody(req);
  const { data, errors } = validate(body);
  if (errors.length) return sendError(res, 400, 'Validation failed', errors);

  const tasks = await readAll();
  const now = new Date().toISOString();
  const task = { id: randomUUID(), ...data, createdAt: now, updatedAt: now };
  tasks.push(task);
  await writeAll(tasks);
  sendJson(res, 201, { data: task }, { Location: '/api/tasks/' + task.id });
}

async function replace(req, res, id) {
  const tasks = await readAll();
  const index = tasks.findIndex(task => task.id === id);
  if (index === -1) return sendError(res, 404, 'Task not found');

  const body = await parseBody(req);
  const { data, errors } = validate(body);
  if (errors.length) return sendError(res, 400, 'Validation failed', errors);

  tasks[index] = {
    id: tasks[index].id,
    ...data,
    createdAt: tasks[index].createdAt,
    updatedAt: new Date().toISOString()
  };
  await writeAll(tasks);
  sendJson(res, 200, { data: tasks[index] });
}

async function update(req, res, id) {
  const tasks = await readAll();
  const index = tasks.findIndex(task => task.id === id);
  if (index === -1) return sendError(res, 404, 'Task not found');

  const body = await parseBody(req);
  const { data, errors } = validate(body, true);
  if (errors.length) return sendError(res, 400, 'Validation failed', errors);

  tasks[index] = { ...tasks[index], ...data, updatedAt: new Date().toISOString() };
  await writeAll(tasks);
  sendJson(res, 200, { data: tasks[index] });
}

async function remove(req, res, id) {
  const tasks = await readAll();
  const index = tasks.findIndex(task => task.id === id);
  if (index === -1) return sendError(res, 404, 'Task not found');

  tasks.splice(index, 1);
  await writeAll(tasks);
  res.writeHead(204);
  res.end();
}

module.exports = { info, getAll, getOne, create, replace, update, remove };
