# Verification

Run `npm install --prefix server` then `node --test server/tests/*.test.js` for secret validation and demo isolation. Build the API with `docker build -t blood-api .` and run with `docker run --env-file server/.env -p 5000:5000 blood-api`. Check GET /api/health.

Demo capture pending — record a synthetic donor registration. Future work includes persistent storage and per-resource access tests. Rotate any previously deployed default signing key and demo passwords before release.

Vite proxies /api to Express. The browser stores only a per-tab token. Earlier demo versions could store plaintext registration details in browser storage. Clear previous demo site data before use and rotate any reused passwords. Dashboard examples remain simulated.
