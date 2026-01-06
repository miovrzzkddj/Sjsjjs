/**
 * Shared Constants
 * الثوابت المشتركة في المشروع
 */

// Device specifications for Realme C25 Y
export const DEVICE_SPECS = {
  MODEL: 'Realme C25 Y',
  PROCESSOR: 'Unisoc T610',
  RAM: 4096, // MB
  SCREEN_WIDTH: 720,
  SCREEN_HEIGHT: 1600,
  SCREEN_SIZE: 6.5, // inches
  OS: 'Android 11',
  UI: 'Realme UI 2.0',
};

// Performance thresholds optimized for device
export const PERFORMANCE = {
  MAX_MEMORY_MB: 150,
  MAX_CPU_PERCENT: 70,
  TARGET_FPS: 60,
  MAX_RESPONSE_TIME_MS: 500,
  CACHE_SIZE_MB: 50,
  MAX_CONCURRENT_REQUESTS: 5,
};

// Search configuration
export const SEARCH_CONFIG = {
  MAX_RESULTS: 50,
  DEFAULT_RESULTS: 10,
  MIN_QUERY_LENGTH: 2,
  MAX_QUERY_LENGTH: 200,
  DEBOUNCE_MS: 300,
  CACHE_TTL_SECONDS: 3600,
  MAX_SUGGESTIONS: 5,
};

// Language support
export const LANGUAGES = {
  ARABIC: 'ar',
  ENGLISH: 'en',
  DEFAULT: 'ar',
};

// Arabic language constants
export const ARABIC = {
  // Arabic stop words (كلمات التوقف)
  STOP_WORDS: [
    'في', 'من', 'إلى', 'على', 'عن', 'مع', 'هذا', 'هذه', 'ذلك', 'تلك',
    'الذي', 'التي', 'اللذان', 'اللتان', 'الذين', 'اللاتي', 'اللواتي',
    'هو', 'هي', 'هم', 'هن', 'أنا', 'نحن', 'أنت', 'أنتم', 'أنتن',
    'كان', 'كانت', 'كانوا', 'يكون', 'تكون', 'يكونوا',
    'ما', 'ماذا', 'متى', 'أين', 'كيف', 'لماذا', 'من', 'ماذا',
    'هل', 'أم', 'لكن', 'لكن', 'إن', 'أن', 'لو', 'لولا',
    'قد', 'لقد', 'لم', 'لن', 'لا', 'ليس', 'ليست', 'ليسوا',
    'كل', 'بعض', 'جميع', 'أي', 'أية', 'كلا', 'كلتا',
    'و', 'أو', 'ثم', 'ف', 'ب', 'ل', 'ك',
  ],
  
  // Arabic diacritics (التشكيل)
  DIACRITICS: [
    '\u064B', // Tanween Fath
    '\u064C', // Tanween Damm
    '\u064D', // Tanween Kasr
    '\u064E', // Fatha
    '\u064F', // Damma
    '\u0650', // Kasra
    '\u0651', // Shadda
    '\u0652', // Sukun
    '\u0653', // Maddah
    '\u0654', // Hamza Above
    '\u0655', // Hamza Below
    '\u0656', // Subscript Alef
  ],
  
  // Arabic normalization map
  NORMALIZE_MAP: {
    'أ': 'ا',
    'إ': 'ا',
    'آ': 'ا',
    'ة': 'ه',
    'ى': 'ي',
  },
};

// API endpoints
export const API_ENDPOINTS = {
  SEARCH: '/api/search',
  SUGGESTIONS: '/api/suggestions',
  HISTORY: '/api/history',
  ANALYTICS: '/api/analytics',
  HEALTH: '/api/health',
};

// HTTP status codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

// Error codes
export const ERROR_CODES = {
  INVALID_QUERY: 'INVALID_QUERY',
  QUERY_TOO_SHORT: 'QUERY_TOO_SHORT',
  QUERY_TOO_LONG: 'QUERY_TOO_LONG',
  NO_RESULTS: 'NO_RESULTS',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
};

// Cache keys
export const CACHE_KEYS = {
  SEARCH_RESULT: 'search:result:',
  SUGGESTIONS: 'search:suggestions:',
  USER_HISTORY: 'user:history:',
  ANALYTICS: 'analytics:',
};

// Event types
export const EVENTS = {
  SEARCH_QUERY: 'search:query',
  SEARCH_RESULT: 'search:result',
  SEARCH_ERROR: 'search:error',
  USER_CLICK: 'user:click',
  USER_FEEDBACK: 'user:feedback',
};

// AI Model configuration
export const AI_CONFIG = {
  MAX_TOKENS: 512,
  TEMPERATURE: 0.7,
  TOP_K: 40,
  TOP_P: 0.9,
  EMBEDDING_DIM: 384,
  MAX_SEQUENCE_LENGTH: 128,
};

// Logging levels
export const LOG_LEVELS = {
  ERROR: 'error',
  WARN: 'warn',
  INFO: 'info',
  DEBUG: 'debug',
};

export default {
  DEVICE_SPECS,
  PERFORMANCE,
  SEARCH_CONFIG,
  LANGUAGES,
  ARABIC,
  API_ENDPOINTS,
  HTTP_STATUS,
  ERROR_CODES,
  CACHE_KEYS,
  EVENTS,
  AI_CONFIG,
  LOG_LEVELS,
};
