function formatDuration(seconds) {
  if (!Number.isInteger(seconds) || seconds < 0) throw new RangeError('seconds must be a non-negative integer');
  if (seconds === 0) return '0s';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [[h, 'h'], [m, 'm'], [s, 's']].filter(([n]) => n > 0).map(([n, u]) => n + u).join(' ');
}
module.exports = { formatDuration };
