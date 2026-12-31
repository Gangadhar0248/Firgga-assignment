const notFound = (req, res) => res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Server error';

  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid resource ID';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((error) => error.message).join(', ');
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'Duplicate resource';
  }

  res.status(statusCode).json({ success: false, message });
};

module.exports = { notFound, errorHandler };
