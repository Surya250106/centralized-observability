const request = require("supertest");
const app = require("../src/server");
const metrics = require("../src/metrics");
const logger = require("../src/logger");

jest.mock("../src/logger");

describe("Order Service API", () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("GET /health should return 200", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("OK");
  });

  test("GET / should return service status", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.body.service).toBe("order-service");
    expect(res.body.status).toBe("running");

    expect(logger.writeLog).toHaveBeenCalledWith(
      "info",
      "Order service root endpoint hit"
    );
  });

  test("GET /orders should return order list", async () => {
    const res = await request(app).get("/orders");

    expect(res.statusCode).toBe(200);
    expect(res.body.orders).toBeDefined();
    expect(Array.isArray(res.body.orders)).toBe(true);

    expect(logger.writeLog).toHaveBeenCalledWith(
      "info",
      "Fetching orders list"
    );
  });

  test("GET /metrics should return Prometheus format", async () => {
    const res = await request(app).get("/metrics");

    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toContain("text/plain");
    expect(res.text).toContain("# HELP http_requests_total");
    expect(res.text).toContain("# TYPE http_requests_total counter");
  });

});