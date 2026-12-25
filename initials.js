function initials(name) {
  return String(name).split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase()).join('');
}
module.exports = { initials };
