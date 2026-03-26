// Request Logger Middleware
// Logs all incoming requests for debugging

const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const ip = req.ip || req.connection.remoteAddress;
  const userAgent = req.get('User-Agent') || 'Unknown';
  
  // Log incoming request
  console.log(`📝 INCOMING REQUEST:`);
  console.log(`   Timestamp: ${timestamp}`);
  console.log(`   Method: ${method}`);
  console.log(`   URL: ${url}`);
  console.log(`   IP: ${ip}`);
  console.log(`   User-Agent: ${userAgent}`);
  
  // Log request body for POST/PUT/PATCH requests (only in development)
  if (process.env.NODE_ENV === 'development' && ['POST', 'PUT', 'PATCH'].includes(method)) {
    if (req.body && Object.keys(req.body).length > 0) {
      // Hide sensitive fields like password
      const sanitizedBody = { ...req.body };
      if (sanitizedBody.password) {
        sanitizedBody.password = '[HIDDEN]';
      }
      console.log(`   Body:`, sanitizedBody);
    }
  }
  
  console.log(`---`);
  
  // Override res.json to log response
  const originalJson = res.json;
  res.json = function(data) {
    const timestamp = new Date().toISOString();
    console.log(`📤 RESPONSE:`);
    console.log(`   Timestamp: ${timestamp}`);
    console.log(`   Status: ${res.statusCode}`);
    console.log(`   URL: ${req.originalUrl}`);
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`   Response:`, data);
    }
    
    console.log(`---`);
    
    return originalJson.call(this, data);
  };
  
  next();
};

export default requestLogger;
