import * as https from 'node:https';
import { pathToFileURL } from 'node:url';
import { generate } from 'selfsigned';
import { mock as mockResponse } from './mock.ts';

export interface MockServerOptions {
  /** Artificial latency before the response is sent (ms). */
  delayMs?: number;
  /** Origin allowed by CORS. */
  allowedOrigin?: string;
  /** TLS key and certificate (PEM). Defaults to a throwaway self-signed pair generated in memory. */
  tls?: { key: string; cert: string };
}

/** Generates a throwaway self-signed certificate for `localhost`. */
export async function generateCertificate(): Promise<{ key: string; cert: string }> {
  const pems = await generate([{ name: 'commonName', value: 'localhost' }], {
    days: 30,
    keySize: 2048,
    algorithm: 'sha256',
  });
  return { key: pems.private, cert: pems.cert };
}

/**
 * Creates the HTTPS mock API. A throwaway self-signed certificate is generated
 * in memory on every start, so no key or certificate is stored in the repository.
 */
export async function createMockServer(options: MockServerOptions = {}): Promise<https.Server> {
  const { delayMs = 2000, allowedOrigin = 'http://localhost:4200' } = options;
  const tls = options.tls ?? (await generateCertificate());

  return https.createServer({ key: tls.key, cert: tls.cert }, (_req, res) => {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Content-Type', 'application/json');
    setTimeout(() => res.end(JSON.stringify(mockResponse)), delayMs);
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const port = Number(process.env['PORT'] ?? 3001);
  const server = await createMockServer();
  server.listen(port, () => {
    console.log(`Server running at https://localhost:${port}/`);
  });
}
