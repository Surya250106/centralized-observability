const express = require("express");
const routes = require("./routes");
const healthRoute = require("./health");
const { getMetrics } = require("./metrics");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Application routes
app.use("/", routes);

// Health endpoint
app.use("/", healthRoute);

// Metrics endpoint
app.get("/metrics", (req, res) => {
  res.set("Content-Type", "text/plain");
  res.status(200).send(getMetrics());
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

// Only start server if not required as module (for testing)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`User Service running on port ${PORT}`);
  });
}

module.exports = app;