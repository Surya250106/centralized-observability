const request = require("supertest");
const express = require("express");
const routes = require("../src/routes");
const health = require("../src/health");

const app = express();
app.use(express.json());
app.use("/", routes);
app.use("/", health);

describe("Log Aggregator API", () => {

  const validLog = {
    level: "info",
    message: "Test log",
    timestamp: new Date().toISOString(),
    service_name: "user-service",
    environment: "development"
  };

  test("GET /health should return 200", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("OK");
  });

  test("POST /logs should return 202 for valid log", async () => {
    const res = await request(app)
      .post("/logs")
      .send(validLog);

    expect(res.statusCode).toBe(202);
  });

  test("POST /logs should return 400 for missing field", async () => {
    const invalidLog = {
      level: "info",
      message: "Missing fields"
    };

    const res = await request(app)
      .post("/logs")
      .send(invalidLog);

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test("GET /logs should return stored logs", async () => {
    await request(app).post("/logs").send(validLog);

    const res = await request(app).get("/logs");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test("Should store only last 10 logs", async () => {
    for (let i = 0; i < 12; i++) {
      await request(app)
        .post("/logs")
        .send({
          ...validLog,
          message: `Log ${i}`
        });
    }

    const res = await request(app).get("/logs");

    expect(res.body.length).toBe(10);
    expect(res.body[0].message).toBe("Log 2"); 
  });

});