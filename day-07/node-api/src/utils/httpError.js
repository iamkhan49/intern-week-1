// Error carrying an HTTP status code, thrown by services and
// converted to a JSON response by the error handlers.
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

module.exports = { HttpError };
