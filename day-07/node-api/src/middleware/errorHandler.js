// Express error-handling middleware (must be registered last).
const { HttpError } = require("../utils/httpError");

// eslint-disable-next-line no-unused-vars
function errorHandler(error, req, res, next) {
  const status = error instanceof HttpError ? error.status : 500;
  if (status === 500) console.error(error);
  res.status(status).json({
    success: false,
    message: status === 500 ? "Internal server error" : error.message,
  });
}

function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

module.exports = { errorHandler, notFound };
