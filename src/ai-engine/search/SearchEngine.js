/**
 * Search Engine
 * محرك البحث الذكي المُحسّن لـ Realme C25 Y
 */

import { SEARCH_CONFIG, ERROR_CODES } from '../../shared/constants/index.js';
import {
  normalizeArabic,
  tokenize,
  stem,
  extractKeywords,
  isArabic,
} from '../../shared/utils/arabic.js';

export class SearchEngine {
  constructor(options = {}) {
    this.maxResults = options.maxResults || SEARCH_CONFIG.MAX_RESULTS;
    this.minQueryLength = options.minQueryLength || SEARCH_CONFIG.MIN_QUERY_LENGTH;
    this.maxQueryLength = options.maxQueryLength || SEARCH_CONFIG.MAX_QUERY_LENGTH;
    this.cache = new Map();
    this.searchHistory = [];
    this.index = new Map(); // Simple inverted index
  }

  /**
   * Validate search query
   * @param {string} query - استعلام البحث
   * @returns {Object} - نتيجة التحقق
   */
  validateQuery(query) {
    if (!query || typeof query !== 'string') {
      return {
        valid: false,
        error: ERROR_CODES.INVALID_QUERY,
        message: 'استعلام غير صالح',
      };
    }

    const trimmed = query.trim();

    if (trimmed.length < this.minQueryLength) {
      return {
        valid: false,
        error: ERROR_CODES.QUERY_TOO_SHORT,
        message: `الاستعلام قصير جداً (الحد الأدنى ${this.minQueryLength} أحرف)`,
      };
    }

    if (trimmed.length > this.maxQueryLength) {
      return {
        valid: false,
        error: ERROR_CODES.QUERY_TOO_LONG,
        message: `الاستعلام طويل جداً (الحد الأقصى ${this.maxQueryLength} حرف)`,
      };
    }

    return {
      valid: true,
      query: trimmed,
    };
  }

  /**
   * Process search query
   * @param {string} query - استعلام البحث
   * @returns {Object} - الاستعلام المُعالج
   */
  processQuery(query) {
    const normalized = normalizeArabic(query);
    const tokens = tokenize(normalized);
    const stems = tokens.map(token => stem(token));
    const keywords = extractKeywords(query);
    const language = isArabic(query) ? 'ar' : 'en';

    return {
      original: query,
      normalized,
      tokens,
      stems,
      keywords,
      language,
      timestamp: Date.now(),
    };
  }

  /**
   * Index a document
   * @param {Object} document - المستند
   */
  indexDocument(document) {
    if (!document || !document.id || !document.content) {
      throw new Error('Invalid document format');
    }

    const processed = this.processQuery(document.content);

    // Add to inverted index
    for (const stem of processed.stems) {
      if (!this.index.has(stem)) {
        this.index.set(stem, new Set());
      }
      this.index.get(stem).add(document.id);
    }

    // Store document
    if (!this.documents) {
      this.documents = new Map();
    }
    this.documents.set(document.id, {
      ...document,
      processed,
    });
  }

  /**
   * Search documents
   * @param {string} query - استعلام البحث
   * @param {Object} options - خيارات البحث
   * @returns {Promise<Object>} - نتائج البحث
   */
  async search(query, options = {}) {
    const startTime = Date.now();

    // Validate query
    const validation = this.validateQuery(query);
    if (!validation.valid) {
      return {
        success: false,
        error: validation.error,
        message: validation.message,
        results: [],
        metadata: {
          query,
          processingTime: Date.now() - startTime,
        },
      };
    }

    // Check cache
    const cacheKey = this.getCacheKey(query, options);
    if (this.cache.has(cacheKey)) {
      const cached = this.cache.get(cacheKey);
      return {
        ...cached,
        fromCache: true,
        metadata: {
          ...cached.metadata,
          processingTime: Date.now() - startTime,
        },
      };
    }

    // Process query
    const processed = this.processQuery(validation.query);

    // Add to history
    this.addToHistory(processed);

    // Perform search
    const results = await this.performSearch(processed, options);

    // Rank results
    const ranked = this.rankResults(results, processed);

    // Limit results
    const limited = ranked.slice(0, options.limit || SEARCH_CONFIG.DEFAULT_RESULTS);

    const response = {
      success: true,
      results: limited,
      metadata: {
        query: validation.query,
        totalResults: ranked.length,
        returnedResults: limited.length,
        processingTime: Date.now() - startTime,
        language: processed.language,
        keywords: processed.keywords,
      },
    };

    // Cache results
    this.cache.set(cacheKey, response);

    return response;
  }

  /**
   * Perform actual search
   * @param {Object} processed - الاستعلام المُعالج
   * @param {Object} options - خيارات البحث
   * @returns {Promise<Array>} - النتائج
   */
  async performSearch(processed, options) {
    if (!this.documents || this.documents.size === 0) {
      return [];
    }

    const matchingDocs = new Set();

    // Find documents matching query stems
    for (const stem of processed.stems) {
      if (this.index.has(stem)) {
        const docIds = this.index.get(stem);
        docIds.forEach(id => matchingDocs.add(id));
      }
    }

    // Convert to array of documents
    const results = Array.from(matchingDocs)
      .map(id => this.documents.get(id))
      .filter(Boolean);

    return results;
  }

  /**
   * Rank search results
   * @param {Array} results - النتائج
   * @param {Object} processed - الاستعلام المُعالج
   * @returns {Array} - النتائج المُرتبة
   */
  rankResults(results, processed) {
    return results
      .map(doc => ({
        ...doc,
        score: this.calculateScore(doc, processed),
      }))
      .sort((a, b) => b.score - a.score);
  }

  /**
   * Calculate relevance score
   * @param {Object} document - المستند
   * @param {Object} processed - الاستعلام المُعالج
   * @returns {number} - النقاط
   */
  calculateScore(document, processed) {
    let score = 0;

    // Exact match bonus
    if (document.content.includes(processed.original)) {
      score += 10;
    }

    // Stem matching
    const docStems = new Set(document.processed.stems);
    const matchingStems = processed.stems.filter(stem => docStems.has(stem));
    score += matchingStems.length * 2;

    // Keyword matching
    const docKeywords = new Set(document.processed.keywords);
    const matchingKeywords = processed.keywords.filter(kw => docKeywords.has(kw));
    score += matchingKeywords.length * 3;

    // Recency bonus (if document has timestamp)
    if (document.timestamp) {
      const age = Date.now() - document.timestamp;
      const dayInMs = 24 * 60 * 60 * 1000;
      const recencyScore = Math.max(0, 5 - (age / dayInMs));
      score += recencyScore;
    }

    return score;
  }

  /**
   * Get cache key
   * @param {string} query - الاستعلام
   * @param {Object} options - الخيارات
   * @returns {string} - مفتاح الكاش
   */
  getCacheKey(query, options) {
    return `${query}:${JSON.stringify(options)}`;
  }

  /**
   * Add query to history
   * @param {Object} processed - الاستعلام المُعالج
   */
  addToHistory(processed) {
    this.searchHistory.unshift(processed);
    
    // Keep only last 100 queries
    if (this.searchHistory.length > 100) {
      this.searchHistory = this.searchHistory.slice(0, 100);
    }
  }

  /**
   * Get search suggestions
   * @param {string} partial - الاستعلام الجزئي
   * @returns {Array} - الاقتراحات
   */
  getSuggestions(partial) {
    if (!partial || partial.length < 2) {
      return [];
    }

    const normalized = normalizeArabic(partial.toLowerCase());
    const suggestions = new Set();

    // Get from history
    for (const query of this.searchHistory) {
      if (normalizeArabic(query.original.toLowerCase()).startsWith(normalized)) {
        suggestions.add(query.original);
        if (suggestions.size >= SEARCH_CONFIG.MAX_SUGGESTIONS) {
          break;
        }
      }
    }

    return Array.from(suggestions);
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.cache.clear();
  }

  /**
   * Get statistics
   * @returns {Object} - الإحصائيات
   */
  getStats() {
    return {
      totalDocuments: this.documents ? this.documents.size : 0,
      indexSize: this.index.size,
      cacheSize: this.cache.size,
      historySize: this.searchHistory.length,
    };
  }
}

export default SearchEngine;
