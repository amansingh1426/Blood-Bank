const test = require('node:test');
const assert = require('node:assert/strict');
const config = require('../config');
const JWT_SECRET = require('node:crypto').randomBytes(32).toString('hex');

test('rejects missing and weak signing configuration', () => {
  for (const key of [undefined, 'short', ' '.repeat(32)]) {
    assert.throws(() => config({ JWT_SECRET: key }));
  }
});
test('demo data is opt-in and forbidden in production', () => {
  assert.equal(config({ JWT_SECRET }).demoPassword, undefined);
  const demo = { JWT_SECRET, DEMO_PASSWORD: require('node:crypto').randomUUID() };
  assert.equal(config(demo).demoPassword, demo.DEMO_PASSWORD);
  assert.throws(() => config({ ...demo, NODE_ENV: 'production' }));
});
