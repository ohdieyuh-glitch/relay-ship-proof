const test = require('node:test');
const assert = require('node:assert');
const { normalizeProjectName } = require('../src/normalize.js');

test('trims and lowercases with hyphens', () => {
  assert.strictEqual(normalizeProjectName('  My Project  '), 'my-project');
});
test('underscores become hyphens', () => {
  assert.strictEqual(normalizeProjectName('Hello_World'), 'hello-world');
});
test('collapses repeated separators', () => {
  assert.strictEqual(normalizeProjectName('a--b__c'), 'a-b-c');
});
