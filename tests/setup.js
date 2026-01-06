/**
 * Jest Setup File
 * إعداد بيئة الاختبارات
 */

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.PORT = '3001';
process.env.LOG_LEVEL = 'error';

// Global test timeout
jest.setTimeout(10000);

// Mock console methods in tests to reduce noise
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Global test utilities
global.testUtils = {
  // Helper to create mock search queries
  createMockQuery: (text, options = {}) => ({
    text,
    language: options.language || 'ar',
    timestamp: options.timestamp || Date.now(),
    userId: options.userId || 'test-user',
  }),
  
  // Helper to create mock search results
  createMockResults: (count = 5) => {
    return Array.from({ length: count }, (_, i) => ({
      id: `result-${i}`,
      title: `نتيجة ${i + 1}`,
      description: `وصف النتيجة ${i + 1}`,
      url: `https://example.com/result-${i}`,
      score: 1 - (i * 0.1),
      timestamp: Date.now(),
    }));
  },
  
  // Helper to wait for async operations
  wait: (ms = 100) => new Promise(resolve => setTimeout(resolve, ms)),
};

// Cleanup after all tests
afterAll(async () => {
  // Close any open connections
  await new Promise(resolve => setTimeout(resolve, 500));
});
