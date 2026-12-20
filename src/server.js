const http = require('http');
const { route } = require('./router');
const { sendError } = require('./utils');
const { readAll } = require('./storage');

const PORT = Number(process.env.PORT || 3000);

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`);
  });

  try {
    await route(req, res);
  } catch (error) {
    if (error.status === 400) {
      sendError(res, 400, error.message);
    } else {
      console.error(error);
      sendError(res, 500, 'Internal server error');
    }
  }
});

async function start() {
  try {
    await readAll();
  } catch (error) {
    console.error('Unable to read data:', error.message);
  }
  server.listen(PORT, () => console.log('Server running on port ' + PORT));
}

start();
