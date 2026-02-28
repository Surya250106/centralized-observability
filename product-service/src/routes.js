const express = require("express");
const router = express.Router();
const { writeLog } = require("./logger");
const { incrementRequestCounter } = require("./metrics");

router.get("/", (req, res) => {
  incrementRequestCounter();
  writeLog("info", "Product service root endpoint hit");

  res.json({
    service: "product-service",
    status: "running"
  });
});

router.get("/products", (req, res) => {
  incrementRequestCounter();
  writeLog("info", "Fetching products list");

  res.json({
    products: [
      { id: 1, name: "Laptop", price: 1200 },
      { id: 2, name: "Phone", price: 800 }
    ]
  });
});

module.exports = router;