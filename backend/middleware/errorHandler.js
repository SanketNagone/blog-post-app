/**
 * Centralized error handler middleware.
 * Catches errors thrown from route handlers and sends a consistent JSON response.
 */
const errorHandler = (err, req, res, next) => {
  // Use the status code set on the error, or fall back to 500
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    // Only expose stack trace in development
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = { errorHandler };
