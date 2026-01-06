/**
 * Jest Configuration
 * اختبارات شاملة مع دعم ES Modules
 */

export default {
  // Use Node environment for testing
  testEnvironment: 'node',
  
  // Support ES Modules
  extensionsToTreatAsEsm: ['.js'],
  
  // Transform settings
  transform: {},
  
  // Module paths
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@frontend/(.*)$': '<rootDir>/src/frontend/$1',
    '^@backend/(.*)$': '<rootDir>/src/backend/$1',
    '^@ai-engine/(.*)$': '<rootDir>/src/ai-engine/$1',
    '^@shared/(.*)$': '<rootDir>/src/shared/$1',
  },
  
  // Test match patterns
  testMatch: [
    '**/tests/**/*.test.js',
    '**/__tests__/**/*.js',
  ],
  
  // Coverage configuration
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
    '!src/**/index.js',
  ],
  
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  
  // Setup files
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  
  // Timeout
  testTimeout: 10000,
  
  // Verbose output
  verbose: true,
  
  // Clear mocks between tests
  clearMocks: true,
  
  // Restore mocks between tests
  restoreMocks: true,
};
