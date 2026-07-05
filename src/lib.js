/**
 * Greet someone by name.
 * @param {string} name
 * @returns {string}
 */
export function greet(name) {
  const trimmed = name?.trim();
  if (!trimmed) {
    throw new Error("name is required");
  }
  return `Hello, ${trimmed}!`;
}

/**
 * Add two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
export function add(a, b) {
  return a + b;
}
