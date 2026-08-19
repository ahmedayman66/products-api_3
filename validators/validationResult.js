const { validationResult } = require("express-validator");
const HttpError = require("../util/HttpError");

const handleValidationResults = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg,
      value: err.value,
    }));
    const customError = new HttpError(400, "Validation failed", formattedErrors);
    return next(customError);
  }
  next();
};

module.exports = handleValidationResults;
