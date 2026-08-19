const HttpError = require("../util/HttpError");

const notFoundHandler = (req, res, next) => {
  next(new HttpError(404, `Route ${req.originalUrl} not found`));
};

module.exports = notFoundHandler;
