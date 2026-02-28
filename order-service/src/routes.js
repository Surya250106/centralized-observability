const express = require("express");
const router = express.Router();
const { writeLog } = require("./logger");
const { incrementRequestCounter } = require("./metrics");

router.get("/", (req, res) => {
  incrementRequestCounter();
  writeLog("info", "Order service root endpoint hit");

  res.json({
    service: "order-service",
    status: "running"
  });
});

router.get("/orders", (req, res) => {
  incrementRequestCounter();
  writeLog("info", "Fetching orders list");

  res.json({
    orders: [
      { id: 1, item: "Laptop", quantity: 1 },
      { id: 2, item: "Phone", quantity: 2 }
    ]
  });
});

module.exports = router;