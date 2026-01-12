/**
 * Result of a 3-Step "Chain Prompt" for Kebab-Case.
 * Handles CamelCase, PascalCase, and multiple delimiters.
 */
function toKebabCase(str) {
  if (typeof str !== 'string') {
    throw new TypeError(`Input must be a string, received: ${typeof str}`);
  }

  return str
    // Step 2 logic: Handle CamelCase transitions
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    // Step 1 logic: Standardize to lowercase
    .toLowerCase()
    // Step 2 logic: Handle underscores and spaces
    .replace(/[_\s]+/g, '-')
    // Step 3 logic: Cleanup trailing/leading hyphens
    .replace(/-+/g, '-')      
    .replace(/^-+|-+$/g, ''); 
}