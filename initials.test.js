const assert = require('node:assert');
const { initials } = require('./initials');
assert.strictEqual(initials('ada lovelace'), 'AL');
assert.strictEqual(initials('  ada    lovelace  '), 'AL');
assert.strictEqual(initials(''), '');
assert.strictEqual(initials('   '), '');
console.log('ok');
