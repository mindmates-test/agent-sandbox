'use strict';

const assert = require('node:assert/strict');
const { truncate } = require('./truncate.js');

// Text that already fits is returned unchanged.
assert.equal(truncate('hello', 5), 'hello');
assert.equal(truncate('hello', 10), 'hello');
assert.equal(truncate('', 0), '');
assert.equal(truncate('', 3), '');

// Text that is cut ends with "…", and the "…" counts towards max.
assert.equal(truncate('hello world', 6), 'hello\u2026');
assert.equal(truncate('hello world', 6).length, 6);
assert.equal(truncate('hello world', 2), 'h\u2026');
assert.equal(truncate('hello world', 1), '\u2026');
assert.equal(truncate('hello', 4), 'hel\u2026');

// max of 0 leaves no room for anything.
assert.equal(truncate('hello', 0), '');

// Invalid arguments are rejected.
assert.throws(() => truncate(42, 3), TypeError);
assert.throws(() => truncate('hello', -1), RangeError);
assert.throws(() => truncate('hello', 2.5), RangeError);
assert.throws(() => truncate('hello', '3'), RangeError);

console.log('truncate tests passed');
