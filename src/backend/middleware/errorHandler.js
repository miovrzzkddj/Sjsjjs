/**
 * Error Handler Middleware
 * معالج الأخطاء
 */

import { HTTP_STATUS } from '../../shared/constants/index.js';

export function errorHandler(err, req, res, next) {
  // Log error
  console.error('Error:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString(),
  });

  // Determine status code
  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;

  // Send error response
  res.status(statusCode).json({
    success: false,
    error: {
      message: err.message || 'حدث خطأ في الخادم',
      code: err.code || 'INTERNAL_ERROR',
      ...(process.env.NODE_ENV === 'development' && {
        stack: err.stack,
        details: err.details,
      }),
    },
    timestamp: new Date().toISOString(),
  });
}

export default errorHandler;
