// Express middleware: reject invalid employee payloads before the controller.
// (The service layer validates again, so both servers behave identically.)
const { validateEmployeeInput } = require("../utils/validation");

function validateEmployeeBody(req, res, next) {
  const { errors } = validateEmployeeInput(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors.join("; ") });
  }
  return next();
}

module.exports = { validateEmployeeBody };
