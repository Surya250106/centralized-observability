const express = require("express");
const router = express.Router();
const storage = require("./storage");

// Required log schema fields
const REQUIRED_FIELDS = [
  "level",
  "message",
  "timestamp",
  "service_name",
  "environment"
];

// POST /logs
router.post("/logs", (req, res) => {
  const log = req.body;

  // Validate required fields
  for (const field of REQUIRED_FIELDS) {
    if (!log[field]) {
      return res.status(400).json({
        error: `Missing required field: ${field}`
      });
    }
  }

  // Store log
  storage.add(log);

  return res.status(202).send("Accepted");
});

// GET /logs
router.get("/logs", (req, res) => {
  return res.json(storage.getAll());
});

module.exports = router;