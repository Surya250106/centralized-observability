// In-memory circular storage (max 10 logs)
const MAX_LOGS = 10;
let logs = [];

function add(log) {
  logs.push(log);
  if (logs.length > MAX_LOGS) {
    logs.shift();
  }
}

function getAll() {
  return logs;
}

module.exports = {
  add,
  getAll
};