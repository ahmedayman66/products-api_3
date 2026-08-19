const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || "Internal server error";
  let errors = err.errors || undefined;

  console.error("Error occurred:", err);

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    status = 400;
    message = "Mongoose Validation Failed";
    errors = Object.values(err.errors).map((element) => ({
      field: element.path,
      message: element.message,
      value: element.value,
    }));
  }
  // Mongoose Duplicate Key Error
  else if (err.code === 11000) {
    status = 400;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    const value = err.keyValue ? err.keyValue[field] : "";
    message = `${field} '${value}' already exists`;
  }
  // Mongoose CastError (Invalid ObjectId)
  else if (err.name === "CastError") {
    status = 400;
    message = `Invalid format for '${err.path}': ${err.value}`;
  }

  return res.status(status).json({
    status: "fail",
    statusCode: status,
    message,
    ...(errors && { errors }),
  });
};

module.exports = errorHandler;
