const request = require("supertest");
const app = require("../src/server");
const logger = require("../src/logger");

jest.mock("../src/logger");

describe("Product Service API", () => {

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
    expect(res.body.service).toBe("product-service");
    expect(res.body.status).toBe("running");

    expect(logger.writeLog).toHaveBeenCalledWith(
      "info",
      "Product service root endpoint hit"
    );
  });

  test("GET /products should return product list", async () => {
    const res = await request(app).get("/products");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.products)).toBe(true);
    expect(res.body.products.length).toBeGreaterThan(0);

    expect(logger.writeLog).toHaveBeenCalledWith(
      "info",
      "Fetching products list"
    );
  });

  test("GET /metrics should return Prometheus format", async () => {
    const res = await request(app).get("/metrics");

    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toContain("text/plain");
    expect(res.text).toContain("# HELP http_requests_total");
    expect(res.text).toContain("# TYPE http_requests_total counter");
    expect(res.text).toContain("http_requests_total");
  });

});