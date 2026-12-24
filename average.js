function average(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) return null;
  return numbers.reduce((a, b) => a + b, 0) / numbers.length;
}
module.exports = { average };
