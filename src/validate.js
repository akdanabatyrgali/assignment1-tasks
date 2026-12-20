const statuses = ['todo', 'in-progress', 'done'];
const allowedFields = ['title', 'description', 'status', 'dueDate'];

function validate(body, partial = false) {
  const errors = [];
  const data = {};

  for (const field of allowedFields) {
    if (Object.hasOwn(body, field)) data[field] = body[field];
  }

  if (!partial && !Object.hasOwn(data, 'title')) {
    errors.push('title is required');
  } else if (Object.hasOwn(data, 'title')) {
    if (typeof data.title !== 'string' ||
        data.title.length < 1 || data.title.length > 100) {
      errors.push('title must be a string of 1-100 characters');
    }
  }

  if (!partial && !Object.hasOwn(data, 'status')) {
    errors.push('status is required');
  } else if (Object.hasOwn(data, 'status') && !statuses.includes(data.status)) {
    errors.push('status must be one of: todo, in-progress, done');
  }

  if (Object.hasOwn(data, 'description') &&
      typeof data.description !== 'string') {
    errors.push('description must be a string');
  }

  if (Object.hasOwn(data, 'dueDate') && !validDate(data.dueDate)) {
    errors.push('dueDate must be a valid date in YYYY-MM-DD format');
  }

  return { data, errors };
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value;
}

module.exports = { validate };
