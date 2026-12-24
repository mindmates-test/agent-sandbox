'use strict';

const ELLIPSIS = '\u2026';

/**
 * Shortens text to at most max characters. When the text was cut, it ends
 * with "…" and that ellipsis counts towards max.
 *
 * @param {string} text
 * @param {number} max non-negative integer
 * @returns {string}
 */
function truncate(text, max) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  if (!Number.isInteger(max) || max < 0) {
    throw new RangeError('max must be a non-negative integer');
  }
  if (text.length <= max) {
    return text;
  }
  if (max === 0) {
    return '';
  }
  return text.slice(0, max - 1) + ELLIPSIS;
}

module.exports = { truncate };
