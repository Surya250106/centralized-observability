const fs = require("fs");
const path = require("path");

const LOG_DIR = "/var/log/app";
const LOG_FILE = path.join(LOG_DIR, "app.log");

function ensureLogDirectory() {
  if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
  }
}

function writeLog(level, message) {
  ensureLogDirectory();

  const logEntry = {
    level,
    message,
    timestamp: new Date().toISOString()
  };

  fs.appendFileSync(LOG_FILE, JSON.stringify(logEntry) + "\n");
}

module.exports = {
  writeLog
};