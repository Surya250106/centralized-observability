const request = require("supertest");
const app = require("../src/server");
const logger = require("../src/logger");

jest.mock("../src/logger");

describe("User Service API", () => {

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
    expect(res.body.service).toBe("user-service");
    expect(res.body.status).toBe("running");

    expect(logger.writeLog).toHaveBeenCalledWith(
      "info",
      "User service root endpoint hit"
    );
  });

  test("GET /users should return users list", async () => {
    const res = await request(app).get("/users");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.users)).toBe(true);
    expect(res.body.users.length).toBeGreaterThan(0);

    expect(logger.writeLog).toHaveBeenCalledWith(
      "info",
      "Fetching users list"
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