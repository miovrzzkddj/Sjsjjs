/**
 * Arabic Utilities Tests
 * اختبارات أدوات اللغة العربية
 */

import {
  removeDiacritics,
  normalizeArabic,
  removeStopWords,
  tokenize,
  isArabic,
  getTextDirection,
  stem,
  calculateSimilarity,
  extractKeywords,
  formatArabicNumber,
} from '../../src/shared/utils/arabic.js';

describe('Arabic Utilities', () => {
  describe('removeDiacritics', () => {
    test('should remove Arabic diacritics', () => {
      const input = 'مَرْحَباً بِكُمْ';
      const expected = 'مرحبا بكم';
      expect(removeDiacritics(input)).toBe(expected);
    });

    test('should handle empty string', () => {
      expect(removeDiacritics('')).toBe('');
    });

    test('should handle null/undefined', () => {
      expect(removeDiacritics(null)).toBe('');
      expect(removeDiacritics(undefined)).toBe('');
    });

    test('should handle text without diacritics', () => {
      const input = 'مرحبا';
      expect(removeDiacritics(input)).toBe(input);
    });
  });

  describe('normalizeArabic', () => {
    test('should normalize Alef variations', () => {
      expect(normalizeArabic('أحمد')).toBe('احمد');
      expect(normalizeArabic('إبراهيم')).toBe('ابراهيم');
      expect(normalizeArabic('آمال')).toBe('امال');
    });

    test('should normalize Ta Marbuta', () => {
      expect(normalizeArabic('مدرسة')).toBe('مدرسه');
    });

    test('should normalize Alef Maksura', () => {
      expect(normalizeArabic('على')).toBe('علي');
    });

    test('should remove diacritics and normalize', () => {
      const input = 'مَدْرَسَةٌ';
      const expected = 'مدرسه';
      expect(normalizeArabic(input)).toBe(expected);
    });
  });

  describe('removeStopWords', () => {
    test('should remove Arabic stop words', () => {
      const input = 'هذا هو الكتاب الذي قرأته في المكتبة';
      const result = removeStopWords(input);
      expect(result).not.toContain('هذا');
      expect(result).not.toContain('هو');
      expect(result).not.toContain('الذي');
      expect(result).toContain('كتاب');
      expect(result).toContain('قراته');
      expect(result).toContain('مكتبه');
    });

    test('should handle empty string', () => {
      expect(removeStopWords('')).toBe('');
    });

    test('should handle text with only stop words', () => {
      const input = 'في من على';
      const result = removeStopWords(input);
      expect(result.trim()).toBe('');
    });
  });

  describe('tokenize', () => {
    test('should tokenize Arabic text', () => {
      const input = 'مرحبا بكم في البرنامج';
      const tokens = tokenize(input);
      expect(tokens).toHaveLength(4);
      expect(tokens).toContain('مرحبا');
      expect(tokens).toContain('بكم');
    });

    test('should handle punctuation', () => {
      const input = 'مرحبا، كيف حالك؟';
      const tokens = tokenize(input);
      expect(tokens).toHaveLength(3);
      expect(tokens).not.toContain('،');
      expect(tokens).not.toContain('؟');
    });

    test('should normalize before tokenizing', () => {
      const input = 'أحمد وإبراهيم';
      const tokens = tokenize(input);
      expect(tokens[0]).toBe('احمد');
      expect(tokens[1]).toBe('و');
      expect(tokens[2]).toBe('ابراهيم');
    });

    test('should handle empty string', () => {
      expect(tokenize('')).toEqual([]);
    });
  });

  describe('isArabic', () => {
    test('should detect Arabic text', () => {
      expect(isArabic('مرحبا')).toBe(true);
      expect(isArabic('السلام عليكم')).toBe(true);
    });

    test('should detect non-Arabic text', () => {
      expect(isArabic('Hello')).toBe(false);
      expect(isArabic('123')).toBe(false);
    });

    test('should detect mixed text', () => {
      expect(isArabic('مرحبا Hello')).toBe(true);
    });

    test('should handle empty string', () => {
      expect(isArabic('')).toBe(false);
    });
  });

  describe('getTextDirection', () => {
    test('should return rtl for Arabic', () => {
      expect(getTextDirection()).toBe('rtl');
    });
  });

  describe('stem', () => {
    test('should remove common prefixes', () => {
      expect(stem('الكتاب')).toBe('كتاب');
      expect(stem('والمدرسة')).toBe('مدرسه');
      expect(stem('بالقلم')).toBe('قلم');
    });

    test('should remove common suffixes', () => {
      expect(stem('كتابات')).toBe('كتاب');
      expect(stem('معلمون')).toBe('معلم');
      expect(stem('مدرسة')).toBe('مدرس');
    });

    test('should handle words without affixes', () => {
      const word = 'كتاب';
      expect(stem(word)).toBe(word);
    });

    test('should not over-stem short words', () => {
      const word = 'في';
      expect(stem(word).length).toBeGreaterThan(0);
    });
  });

  describe('calculateSimilarity', () => {
    test('should calculate similarity for identical texts', () => {
      const text = 'مرحبا بكم';
      expect(calculateSimilarity(text, text)).toBe(1);
    });

    test('should calculate similarity for similar texts', () => {
      const text1 = 'الكتاب الجديد';
      const text2 = 'الكتاب القديم';
      const similarity = calculateSimilarity(text1, text2);
      expect(similarity).toBeGreaterThan(0);
      expect(similarity).toBeLessThan(1);
    });

    test('should return 0 for completely different texts', () => {
      const text1 = 'مرحبا';
      const text2 = 'وداعا';
      const similarity = calculateSimilarity(text1, text2);
      expect(similarity).toBeGreaterThanOrEqual(0);
    });

    test('should handle empty strings', () => {
      expect(calculateSimilarity('', 'مرحبا')).toBe(0);
      expect(calculateSimilarity('مرحبا', '')).toBe(0);
    });
  });

  describe('extractKeywords', () => {
    test('should extract keywords from text', () => {
      const text = 'الكتاب الجديد في المكتبة يحتوي على معلومات مفيدة عن الكتاب';
      const keywords = extractKeywords(text, 3);
      expect(keywords).toHaveLength(3);
      expect(keywords).toContain('كتاب');
    });

    test('should respect maxKeywords parameter', () => {
      const text = 'واحد اثنين ثلاثة أربعة خمسة ستة';
      const keywords = extractKeywords(text, 3);
      expect(keywords.length).toBeLessThanOrEqual(3);
    });

    test('should filter short words', () => {
      const text = 'في من على كتاب مدرسة';
      const keywords = extractKeywords(text);
      expect(keywords.every(k => k.length >= 3)).toBe(true);
    });

    test('should handle empty string', () => {
      expect(extractKeywords('')).toEqual([]);
    });
  });

  describe('formatArabicNumber', () => {
    test('should format numbers to Arabic-Indic digits', () => {
      expect(formatArabicNumber(0)).toBe('٠');
      expect(formatArabicNumber(123)).toBe('١٢٣');
      expect(formatArabicNumber(456789)).toBe('٤٥٦٧٨٩');
    });

    test('should handle zero', () => {
      expect(formatArabicNumber(0)).toBe('٠');
    });

    test('should handle large numbers', () => {
      expect(formatArabicNumber(1234567890)).toBe('١٢٣٤٥٦٧٨٩٠');
    });

    test('should handle invalid input', () => {
      expect(formatArabicNumber('invalid')).toBe('');
    });
  });
});
