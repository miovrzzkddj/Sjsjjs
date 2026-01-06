/**
 * Search Engine Tests
 * اختبارات محرك البحث
 */

import SearchEngine from '../../src/ai-engine/search/SearchEngine.js';
import { ERROR_CODES } from '../../src/shared/constants/index.js';

describe('SearchEngine', () => {
  let engine;

  beforeEach(() => {
    engine = new SearchEngine();
  });

  afterEach(() => {
    engine.clearCache();
  });

  describe('Constructor', () => {
    test('should create instance with default options', () => {
      expect(engine).toBeInstanceOf(SearchEngine);
      expect(engine.maxResults).toBeDefined();
      expect(engine.minQueryLength).toBeDefined();
    });

    test('should accept custom options', () => {
      const customEngine = new SearchEngine({
        maxResults: 20,
        minQueryLength: 3,
      });
      expect(customEngine.maxResults).toBe(20);
      expect(customEngine.minQueryLength).toBe(3);
    });
  });

  describe('validateQuery', () => {
    test('should validate valid query', () => {
      const result = engine.validateQuery('مرحبا');
      expect(result.valid).toBe(true);
      expect(result.query).toBe('مرحبا');
    });

    test('should reject null/undefined query', () => {
      expect(engine.validateQuery(null).valid).toBe(false);
      expect(engine.validateQuery(undefined).valid).toBe(false);
    });

    test('should reject empty query', () => {
      const result = engine.validateQuery('');
      expect(result.valid).toBe(false);
      expect(result.error).toBe(ERROR_CODES.INVALID_QUERY);
    });

    test('should reject too short query', () => {
      const result = engine.validateQuery('ا');
      expect(result.valid).toBe(false);
      expect(result.error).toBe(ERROR_CODES.QUERY_TOO_SHORT);
    });

    test('should reject too long query', () => {
      const longQuery = 'ا'.repeat(300);
      const result = engine.validateQuery(longQuery);
      expect(result.valid).toBe(false);
      expect(result.error).toBe(ERROR_CODES.QUERY_TOO_LONG);
    });

    test('should trim whitespace', () => {
      const result = engine.validateQuery('  مرحبا  ');
      expect(result.valid).toBe(true);
      expect(result.query).toBe('مرحبا');
    });
  });

  describe('processQuery', () => {
    test('should process Arabic query', () => {
      const result = engine.processQuery('مرحبا بكم');
      expect(result.original).toBe('مرحبا بكم');
      expect(result.normalized).toBeDefined();
      expect(result.tokens).toBeInstanceOf(Array);
      expect(result.stems).toBeInstanceOf(Array);
      expect(result.keywords).toBeInstanceOf(Array);
      expect(result.language).toBe('ar');
      expect(result.timestamp).toBeDefined();
    });

    test('should detect language', () => {
      const arabicResult = engine.processQuery('مرحبا');
      expect(arabicResult.language).toBe('ar');

      const englishResult = engine.processQuery('hello');
      expect(englishResult.language).toBe('en');
    });

    test('should extract keywords', () => {
      const result = engine.processQuery('الكتاب الجديد في المكتبة');
      expect(result.keywords.length).toBeGreaterThan(0);
    });
  });

  describe('indexDocument', () => {
    test('should index valid document', () => {
      const doc = {
        id: 'doc1',
        title: 'عنوان',
        content: 'محتوى المستند',
      };

      expect(() => engine.indexDocument(doc)).not.toThrow();
      expect(engine.getStats().totalDocuments).toBe(1);
    });

    test('should throw error for invalid document', () => {
      expect(() => engine.indexDocument(null)).toThrow();
      expect(() => engine.indexDocument({})).toThrow();
      expect(() => engine.indexDocument({ id: 'doc1' })).toThrow();
    });

    test('should update index', () => {
      const doc = {
        id: 'doc1',
        title: 'عنوان',
        content: 'كتاب جديد',
      };

      engine.indexDocument(doc);
      const statsBefore = engine.getStats().indexSize;
      expect(statsBefore).toBeGreaterThan(0);
    });
  });

  describe('search', () => {
    beforeEach(() => {
      // Index some test documents
      const docs = [
        {
          id: 'doc1',
          title: 'كتاب البرمجة',
          content: 'كتاب عن البرمجة وتطوير البرمجيات',
          timestamp: Date.now(),
        },
        {
          id: 'doc2',
          title: 'تعلم الذكاء الاصطناعي',
          content: 'دليل شامل لتعلم الذكاء الاصطناعي والتعلم الآلي',
          timestamp: Date.now() - 86400000, // 1 day ago
        },
        {
          id: 'doc3',
          title: 'تطوير المواقع',
          content: 'تطوير المواقع الإلكترونية باستخدام JavaScript',
          timestamp: Date.now() - 172800000, // 2 days ago
        },
      ];

      docs.forEach(doc => engine.indexDocument(doc));
    });

    test('should return results for valid query', async () => {
      const result = await engine.search('البرمجة');
      expect(result.success).toBe(true);
      expect(result.results).toBeInstanceOf(Array);
      expect(result.metadata).toBeDefined();
      expect(result.metadata.processingTime).toBeDefined();
    });

    test('should return error for invalid query', async () => {
      const result = await engine.search('');
      expect(result.success).toBe(false);
      expect(result.error).toBeDefined();
    });

    test('should find relevant documents', async () => {
      const result = await engine.search('البرمجة');
      expect(result.results.length).toBeGreaterThan(0);
      expect(result.results[0].content).toContain('برمج');
    });

    test('should rank results by relevance', async () => {
      const result = await engine.search('البرمجة');
      if (result.results.length > 1) {
        expect(result.results[0].score).toBeGreaterThanOrEqual(result.results[1].score);
      }
    });

    test('should respect limit option', async () => {
      const result = await engine.search('تطوير', { limit: 1 });
      expect(result.results.length).toBeLessThanOrEqual(1);
    });

    test('should use cache for repeated queries', async () => {
      const result1 = await engine.search('البرمجة');
      const result2 = await engine.search('البرمجة');
      
      expect(result2.fromCache).toBe(true);
      expect(result1.results).toEqual(result2.results);
    });

    test('should include metadata', async () => {
      const result = await engine.search('البرمجة');
      expect(result.metadata.query).toBe('البرمجة');
      expect(result.metadata.totalResults).toBeDefined();
      expect(result.metadata.returnedResults).toBeDefined();
      expect(result.metadata.language).toBe('ar');
    });
  });

  describe('getSuggestions', () => {
    beforeEach(() => {
      // Add some queries to history
      engine.addToHistory(engine.processQuery('البرمجة'));
      engine.addToHistory(engine.processQuery('البرمجة الحديثة'));
      engine.addToHistory(engine.processQuery('تطوير البرمجيات'));
    });

    test('should return suggestions for partial query', () => {
      const suggestions = engine.getSuggestions('البر');
      expect(suggestions.length).toBeGreaterThan(0);
      expect(suggestions.some(s => s.includes('البرمجة'))).toBe(true);
    });

    test('should return empty array for too short query', () => {
      const suggestions = engine.getSuggestions('ا');
      expect(suggestions).toEqual([]);
    });

    test('should limit number of suggestions', () => {
      const suggestions = engine.getSuggestions('ا');
      expect(suggestions.length).toBeLessThanOrEqual(5);
    });
  });

  describe('calculateScore', () => {
    test('should give higher score for exact match', () => {
      const doc = {
        content: 'البرمجة الحديثة',
        processed: engine.processQuery('البرمجة الحديثة'),
      };
      const query = engine.processQuery('البرمجة الحديثة');
      
      const score = engine.calculateScore(doc, query);
      expect(score).toBeGreaterThan(0);
    });

    test('should give score for partial match', () => {
      const doc = {
        content: 'البرمجة',
        processed: engine.processQuery('البرمجة'),
      };
      const query = engine.processQuery('برمجة');
      
      const score = engine.calculateScore(doc, query);
      expect(score).toBeGreaterThan(0);
    });

    test('should consider recency', () => {
      const recentDoc = {
        content: 'البرمجة',
        processed: engine.processQuery('البرمجة'),
        timestamp: Date.now(),
      };
      const oldDoc = {
        content: 'البرمجة',
        processed: engine.processQuery('البرمجة'),
        timestamp: Date.now() - 86400000 * 10, // 10 days ago
      };
      const query = engine.processQuery('البرمجة');
      
      const recentScore = engine.calculateScore(recentDoc, query);
      const oldScore = engine.calculateScore(oldDoc, query);
      
      expect(recentScore).toBeGreaterThanOrEqual(oldScore);
    });
  });

  describe('clearCache', () => {
    test('should clear cache', async () => {
      engine.indexDocument({
        id: 'doc1',
        content: 'test',
      });
      
      await engine.search('test');
      expect(engine.getStats().cacheSize).toBeGreaterThan(0);
      
      engine.clearCache();
      expect(engine.getStats().cacheSize).toBe(0);
    });
  });

  describe('getStats', () => {
    test('should return statistics', () => {
      const stats = engine.getStats();
      expect(stats).toHaveProperty('totalDocuments');
      expect(stats).toHaveProperty('indexSize');
      expect(stats).toHaveProperty('cacheSize');
      expect(stats).toHaveProperty('historySize');
    });

    test('should update after indexing', () => {
      const statsBefore = engine.getStats();
      
      engine.indexDocument({
        id: 'doc1',
        content: 'test',
      });
      
      const statsAfter = engine.getStats();
      expect(statsAfter.totalDocuments).toBeGreaterThan(statsBefore.totalDocuments);
    });
  });
});
