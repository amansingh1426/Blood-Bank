const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { once } = require('node:events');

test('registration creates a usable session without exposing a password', async t => {
  process.env.JWT_SECRET = crypto.randomBytes(32).toString('hex');
  const server = require('../index').listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port + '/api';
  const credentials = { email: 'sample@example.org', password: crypto.randomUUID() };
  const post = (path, body) => fetch(base + path, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const response = await post('/auth/register', {
    ...credentials, name: 'Sample Donor', role: 'donor', phone: '+14155552671',
    bloodType: 'O+', location: 'Sample City',
  });
  assert.equal(response.status, 201);
  const session = await response.json();
  assert.equal('password' in session.user, false);
  assert.equal((await post('/auth/login', credentials)).status, 200);
  assert.equal((await fetch(base + '/users/profile')).status, 401);
  const headers = { Authorization: 'Bearer ' + session.token };
  assert.equal((await fetch(base + '/users/profile', { headers })).status, 200);
  assert.equal((await fetch(base + '/admin/users', { headers })).status, 403);
});
