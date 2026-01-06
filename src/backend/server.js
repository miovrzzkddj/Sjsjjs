/**
 * Backend Server
 * خادم API للوكيل البحث
 */

import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import dotenv from 'dotenv';
import searchRoutes from './api/search.js';
import { errorHandler } from './middleware/errorHandler.js';
import { requestLogger } from './middleware/logger.js';
import { rateLimiter } from './middleware/rateLimiter.js';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new SocketServer(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST'],
  },
});

// Configuration
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';
const NODE_ENV = process.env.NODE_ENV || 'development';

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https:'],
    },
  },
}));

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
}));

// Compression
app.use(compression({
  level: 6,
  threshold: 1024,
}));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use(requestLogger);

// Rate limiting
app.use(rateLimiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    environment: NODE_ENV,
  });
});

// API routes
app.use('/api', searchRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'Realme C25 Y Search Agent API',
    version: '1.0.0',
    description: 'وكيل بحث ذكي مُحسّن لهاتف Realme C25 Y',
    endpoints: {
      health: '/health',
      search: '/api/search',
      suggestions: '/api/suggestions',
      history: '/api/history',
    },
  });
});

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('search', async (data) => {
    try {
      // Handle real-time search
      socket.emit('search:progress', { status: 'processing' });
      
      // Simulate search processing
      // In production, this would call the actual search engine
      setTimeout(() => {
        socket.emit('search:result', {
          query: data.query,
          results: [],
          timestamp: Date.now(),
        });
      }, 100);
    } catch (error) {
      socket.emit('search:error', {
        message: error.message,
      });
    }
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Error handling
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'المسار المطلوب غير موجود',
    path: req.path,
  });
});

// Start server
function startServer() {
  httpServer.listen(PORT, HOST, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║  🚀 Realme C25 Y Search Agent API                         ║
║  📱 محرك بحث ذكي مُحسّن للموبايل                         ║
╠════════════════════════════════════════════════════════════╣
║  🌐 Server: http://${HOST}:${PORT}                        ║
║  🔧 Environment: ${NODE_ENV}                              ║
║  ⏰ Started: ${new Date().toLocaleString('ar-SA')}        ║
╚════════════════════════════════════════════════════════════╝
    `);
  });
}

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  httpServer.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  httpServer.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Start the server if not in test mode
if (NODE_ENV !== 'test') {
  startServer();
}

export { app, httpServer, io };
export default app;
