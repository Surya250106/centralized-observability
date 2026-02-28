const express = require("express");
const routes = require("./routes");
const healthRoute = require("./health");

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(express.json({ limit: "1mb" }));

// Routes
app.use("/", routes);
app.use("/", healthRoute);

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Log Aggregator running on port ${PORT}`);
});