const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || 500;
  let message = err.message || "Server error";

  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  } else if (err.code === 11000) {
    status = 409;
    message = "A lead with this email already exists";
  } else if (err.name === "CastError") {
    status = 400;
    message = "Invalid lead ID";
  }
    if (status === 500) {
    console.error(err);
    message = "Internal server error";
  }

  res.status(status).json({ success: false, message });
};

module.exports = errorHandler;