const express = require("express");
const router = express.Router();
const { writeLog } = require("./logger");
const { incrementRequestCounter } = require("./metrics");

router.get("/", (req, res) => {
  incrementRequestCounter();
  writeLog("info", "User service root endpoint hit");

  res.json({
    service: "user-service",
    status: "running"
  });
});

router.get("/users", (req, res) => {
  incrementRequestCounter();
  writeLog("info", "Fetching users list");

  res.json({
    users: [
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" }
    ]
  });
});

module.exports = router;