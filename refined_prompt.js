/**
 * Result of a "Refined Prompt" for CamelCase.
 * Handles spaces, underscores, and hyphens.
 */
function toCamelCase(str) {
  if (typeof str !== 'string') {
    throw new TypeError(`Expected a string, but received ${typeof str}`);
  }

  if (str.trim() === '') return '';

  return str
    .trim()
    .split(/[_\-\s]+/)
    .map((word, index) => {
      const lowered = word.toLowerCase();
      return index === 0 
        ? lowered 
        : lowered.charAt(0).toUpperCase() + lowered.slice(1);
    })
    .join('');
}