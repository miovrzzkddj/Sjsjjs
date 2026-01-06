/**
 * Arabic Language Utilities
 * أدوات معالجة اللغة العربية
 */

import { ARABIC } from '../constants/index.js';

/**
 * Remove Arabic diacritics (التشكيل)
 * @param {string} text - النص العربي
 * @returns {string} - النص بدون تشكيل
 */
export function removeDiacritics(text) {
  if (!text || typeof text !== 'string') return '';
  
  let result = text;
  for (const diacritic of ARABIC.DIACRITICS) {
    result = result.replace(new RegExp(diacritic, 'g'), '');
  }
  return result;
}

/**
 * Normalize Arabic text
 * @param {string} text - النص العربي
 * @returns {string} - النص المُطبّع
 */
export function normalizeArabic(text) {
  if (!text || typeof text !== 'string') return '';
  
  let result = removeDiacritics(text);
  
  // Apply normalization map
  for (const [from, to] of Object.entries(ARABIC.NORMALIZE_MAP)) {
    result = result.replace(new RegExp(from, 'g'), to);
  }
  
  return result;
}

/**
 * Remove Arabic stop words
 * @param {string} text - النص العربي
 * @returns {string} - النص بدون كلمات التوقف
 */
export function removeStopWords(text) {
  if (!text || typeof text !== 'string') return '';
  
  const words = text.split(/\s+/);
  const filtered = words.filter(word => {
    const normalized = normalizeArabic(word.trim());
    return normalized && !ARABIC.STOP_WORDS.includes(normalized);
  });
  
  return filtered.join(' ');
}

/**
 * Tokenize Arabic text
 * @param {string} text - النص العربي
 * @returns {string[]} - مصفوفة الكلمات
 */
export function tokenize(text) {
  if (!text || typeof text !== 'string') return [];
  
  // Normalize first
  const normalized = normalizeArabic(text);
  
  // Split by whitespace and punctuation
  const tokens = normalized
    .split(/[\s\u060C\u061B\u061F\u066A\u066B\u066C]+/)
    .filter(token => token.length > 0);
  
  return tokens;
}

/**
 * Check if text is Arabic
 * @param {string} text - النص
 * @returns {boolean} - هل النص عربي
 */
export function isArabic(text) {
  if (!text || typeof text !== 'string') return false;
  
  // Arabic Unicode range: \u0600-\u06FF
  const arabicPattern = /[\u0600-\u06FF]/;
  return arabicPattern.test(text);
}

/**
 * Get Arabic text direction
 * @returns {string} - 'rtl' for Arabic
 */
export function getTextDirection() {
  return 'rtl';
}

/**
 * Simple Arabic stemmer
 * @param {string} word - الكلمة العربية
 * @returns {string} - جذر الكلمة
 */
export function stem(word) {
  if (!word || typeof word !== 'string') return '';
  
  let stemmed = normalizeArabic(word);
  
  // Remove common prefixes (ال، و، ف، ب، ك، ل)
  const prefixes = ['ال', 'و', 'ف', 'ب', 'ك', 'ل'];
  for (const prefix of prefixes) {
    if (stemmed.startsWith(prefix) && stemmed.length > prefix.length + 2) {
      stemmed = stemmed.substring(prefix.length);
    }
  }
  
  // Remove common suffixes (ة، ات، ين، ون، ها، هم، هن، ك، كم، كن)
  const suffixes = ['ات', 'ين', 'ون', 'ها', 'هم', 'هن', 'كم', 'كن', 'ة', 'ك'];
  for (const suffix of suffixes) {
    if (stemmed.endsWith(suffix) && stemmed.length > suffix.length + 2) {
      stemmed = stemmed.substring(0, stemmed.length - suffix.length);
    }
  }
  
  return stemmed;
}

/**
 * Calculate similarity between two Arabic texts
 * @param {string} text1 - النص الأول
 * @param {string} text2 - النص الثاني
 * @returns {number} - نسبة التشابه (0-1)
 */
export function calculateSimilarity(text1, text2) {
  if (!text1 || !text2) return 0;
  
  const tokens1 = new Set(tokenize(text1).map(stem));
  const tokens2 = new Set(tokenize(text2).map(stem));
  
  if (tokens1.size === 0 || tokens2.size === 0) return 0;
  
  // Calculate Jaccard similarity
  const intersection = new Set([...tokens1].filter(x => tokens2.has(x)));
  const union = new Set([...tokens1, ...tokens2]);
  
  return intersection.size / union.size;
}

/**
 * Extract keywords from Arabic text
 * @param {string} text - النص العربي
 * @param {number} maxKeywords - أقصى عدد للكلمات المفتاحية
 * @returns {string[]} - الكلمات المفتاحية
 */
export function extractKeywords(text, maxKeywords = 5) {
  if (!text || typeof text !== 'string') return [];
  
  // Remove stop words and tokenize
  const cleaned = removeStopWords(text);
  const tokens = tokenize(cleaned);
  
  // Count frequency
  const frequency = {};
  for (const token of tokens) {
    const stemmed = stem(token);
    if (stemmed.length >= 3) {
      frequency[stemmed] = (frequency[stemmed] || 0) + 1;
    }
  }
  
  // Sort by frequency and return top keywords
  const sorted = Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxKeywords)
    .map(([word]) => word);
  
  return sorted;
}

/**
 * Format Arabic number
 * @param {number} num - الرقم
 * @returns {string} - الرقم بالعربية
 */
export function formatArabicNumber(num) {
  if (typeof num !== 'number') return '';
  
  // Convert to Arabic-Indic digits
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num)
    .split('')
    .map(digit => arabicDigits[parseInt(digit)] || digit)
    .join('');
}

export default {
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
};
