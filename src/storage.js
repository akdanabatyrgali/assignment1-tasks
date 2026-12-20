const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, '..', 'data', 'tasks.json');

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(filePath, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await writeAll([]);
    return [];
  }
}

async function writeAll(tasks) {
  await fs.writeFile(filePath, JSON.stringify(tasks, null, 2), 'utf8');
}

module.exports = { readAll, writeAll };
