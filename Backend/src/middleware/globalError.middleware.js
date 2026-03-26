// Global Error Handling Middleware
// This catches all errors that occur in the application

const globalErrorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log the full error in terminal
  console.error('🔥 GLOBAL ERROR:');
  console.error('Method:', req.method);
  console.error('URL:', req.originalUrl);
  console.error('Timestamp:', new Date().toISOString());
  console.error('Error Name:', err.name);
  console.error('Error Message:', err.message);
  console.error('Stack Trace:', err.stack);
  console.error('--- End of Error ---');

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const message = 'Validation Error';
    const errors = Object.values(err.errors).map(val => ({
      field: val.path,
      message: val.message
    }));
    
    return res.status(400).json({
      success: false,
      errorType: 'ValidationError',
      message,
      errors,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }

  // Mongoose Duplicate Key Error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    const message = `${field} '${value}' already exists`;
    
    return res.status(400).json({
      success: false,
      errorType: 'DuplicateKeyError',
      message,
      field,
      value,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }

  // Mongoose Cast Error
  if (err.name === 'CastError') {
    const message = 'Resource not found';
    
    return res.status(404).json({
      success: false,
      errorType: 'CastError',
      message,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }

  // JWT Error
  if (err.name === 'JsonWebTokenError') {
    const message = 'Invalid token';
    
    return res.status(401).json({
      success: false,
      errorType: 'JWTError',
      message,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }

  // JWT Expired Error
  if (err.name === 'TokenExpiredError') {
    const message = 'Token expired';
    
    return res.status(401).json({
      success: false,
      errorType: 'TokenExpiredError',
      message,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }

  // Syntax Error (Invalid JSON)
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    const message = 'Invalid JSON in request body';
    
    return res.status(400).json({
      success: false,
      errorType: 'SyntaxError',
      message,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }

  // Default Error
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    errorType: err.name || 'UnknownError',
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

export default globalErrorHandler;
