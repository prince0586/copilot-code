// Result of a prompt with explicit error handling and examples.
function addNumbers(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error("Invalid input: Both arguments must be numbers.");
  }
  if (a === null || b === null || a === undefined || b === undefined) {
    throw new Error("Invalid input: Arguments cannot be null or undefined.");
  }
  return a + b;
}