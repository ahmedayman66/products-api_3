const { param } = require("express-validator");

const validateMongoId = (paramName = "id") => [
  param(paramName)
    .trim()
    .notEmpty()
    .withMessage(`Parameter '${paramName}' is required`)
    .isMongoId()
    .withMessage(`Invalid ID format for '${paramName}'`),
];

module.exports = { validateMongoId };
