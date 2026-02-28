const express = require("express");
const router = express.Router();

// GET /health
router.get("/health", (req, res) => {
  res.status(200).send("OK");
});

module.exports = router;