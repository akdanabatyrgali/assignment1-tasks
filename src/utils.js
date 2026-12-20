function sendJson(res, status, body, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...headers
  });
  res.end(JSON.stringify(body));
}

function sendError(res, status, message, details) {
  const error = { status, message };
  if (details !== undefined) error.details = details;
  sendJson(res, status, { error });
}

async function parseBody(req) {
  req.setEncoding('utf8');
  let body = '';
  for await (const chunk of req) {
    body += chunk;
  }

  let data;
  try {
    data = JSON.parse(body);
  } catch {
    const error = new Error('Invalid JSON');
    error.status = 400;
    throw error;
  }

  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    const error = new Error('Body must be a JSON object');
    error.status = 400;
    throw error;
  }
  return data;
}

module.exports = { sendJson, sendError, parseBody };
