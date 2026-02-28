let requestCounter = 0;

function incrementRequestCounter() {
  requestCounter++;
}

function getMetrics() {
  return `
# HELP http_requests_total Total number of HTTP requests.
# TYPE http_requests_total counter
http_requests_total ${requestCounter}
`;
}

module.exports = {
  incrementRequestCounter,
  getMetrics
};