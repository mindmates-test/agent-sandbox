function chunk(list, size) {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError('size must be a whole number of at least 1');
  }
  const parts = [];
  for (let i = 0; i < list.length; i += size) parts.push(list.slice(i, i + size));
  return parts;
}
module.exports = { chunk };
