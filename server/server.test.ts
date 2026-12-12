import assert from 'node:assert/strict';
import * as https from 'node:https';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import { mock } from './mock.ts';
import { createMockServer, generateCertificate } from './server.ts';

let server: https.Server;
let port: number;
let cert: string;

before(async () => {
  const tls = await generateCertificate();
  cert = tls.cert;
  server = await createMockServer({ delayMs: 0, tls });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  port = (server.address() as AddressInfo).port;
});

after(() => new Promise<void>((resolve) => server.close(() => resolve())));

function get(): Promise<{ status: number; headers: https.IncomingHttpHeaders; body: string }> {
  return new Promise((resolve, reject) => {
    // Trust exactly the generated certificate; certificate validation stays enabled.
    https.get({ host: '127.0.0.1', servername: 'localhost', port, ca: cert }, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => resolve({ status: res.statusCode ?? 0, headers: res.headers, body }));
    }).on('error', reject);
  });
}

test('serves the mock listings over HTTPS with CORS headers', async () => {
  const res = await get();
  assert.equal(res.status, 200);
  assert.equal(res.headers['access-control-allow-origin'], 'http://localhost:4200');
  assert.equal(res.headers['content-type'], 'application/json');
  assert.deepEqual(JSON.parse(res.body), mock);
  assert.equal(JSON.parse(res.body).listings.length, 15);
});

test('rejects clients that do not trust the throwaway certificate', async () => {
  await assert.rejects(
    new Promise((resolve, reject) => {
      https.get({ host: '127.0.0.1', port }, resolve).on('error', reject);
    }),
  );
});
