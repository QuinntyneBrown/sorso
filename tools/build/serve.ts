// Serves dist/ the way a plain static host does: no rewrite rule, 404.html for unknown paths.
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { mkdtempSync, rmSync, existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { brotliCompressSync, gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { writeCatalogPages } from './catalog-pages.ts';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../dist');
const flag = process.argv.indexOf('--port');
const port = Number(flag > 0 ? process.argv[flag + 1] : (process.env['PORT'] ?? 4173));
// --catalog <dir> answers for the built price list with the one `catalog:build --out <dir>` wrote there, and for the
// addresses of its stores and offers, so tests can hold the market still.
const swap = process.argv.indexOf('--catalog');
const held = swap > 0 ? path.resolve(process.argv[swap + 1]) : null;
const catalog = held && path.join(held, readdirSync(held).find((name) => /^catalog\.[0-9a-f]+\.json$/.test(name))!);

// Serve actual index files, even for fixture ids that are absent from today's catalog.
const pages = catalog && mkdtempSync(path.join(tmpdir(), 'sorso-pages-'));
if (catalog && pages) {
  process.on('exit', () => rmSync(pages, { recursive: true, force: true }));
  process.on('SIGTERM', () => process.exit(0));
  process.on('SIGINT', () => process.exit(0));
  writeCatalogPages(path.join(dist, 'index.html'), catalog, pages);
}

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
};
// Compressing is slow and synchronous: done for every request it queues a page's later files behind other pages'.
const packed = new Map<string, { stamp: number; body: Buffer }>();
function compressed(file: string, encoding: 'br' | 'gzip'): Buffer {
  const stamp = statSync(file).mtimeMs;
  const key = `${encoding} ${file}`;
  let held = packed.get(key);
  if (held?.stamp !== stamp) {
    const raw = readFileSync(file);
    packed.set(key, (held = { stamp, body: encoding === 'br' ? brotliCompressSync(raw) : gzipSync(raw) }));
  }
  return held.body;
}

const isFile = (file: string) => existsSync(file) && statSync(file).isFile();

const server = createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405).end();
    return;
  }
  const url = new URL(request.url ?? '/', 'http://localhost');
  const root = pages && /^\/(store|deal)\//.test(url.pathname) ? pages : dist;
  const target = path.join(root, path.normalize(decodeURIComponent(url.pathname)));
  if (!target.startsWith(root)) {
    response.writeHead(400).end();
    return;
  }
  if (!url.pathname.endsWith('/') && !isFile(target) && isFile(path.join(target, 'index.html'))) {
    response.writeHead(301, { location: `${url.pathname}/${url.search}` }).end();
    return;
  }
  let file = url.pathname.endsWith('/') ? path.join(target, 'index.html') : target;
  if (catalog && /^\/data\/catalog\.[0-9a-f]+\.json$/.test(url.pathname)) file = catalog;
  let status = 200;
  if (!isFile(file)) {
    file = path.join(dist, '404.html');
    status = 404;
  }
  if (!isFile(file)) {
    response.writeHead(404, { 'content-type': 'text/plain' }).end('Not found');
    return;
  }
  const type = types[path.extname(file)] ?? 'application/octet-stream';
  const headers: Record<string, string> = { 'content-type': type, 'cache-control': 'no-cache' };
  let body: Buffer = readFileSync(file);
  if (/text|javascript|json|svg|manifest/.test(type)) {
    const accept = String(request.headers['accept-encoding'] ?? '');
    if (accept.includes('br')) [body, headers['content-encoding']] = [compressed(file, 'br'), 'br'];
    else if (accept.includes('gzip')) [body, headers['content-encoding']] = [compressed(file, 'gzip'), 'gzip'];
  }
  headers['content-length'] = String(body.length);
  response.writeHead(status, headers).end(request.method === 'HEAD' ? undefined : body);
});
// Port 0 takes any free port, so the line names the one that was given.
server.listen(port, '127.0.0.1', () => console.log(`sorso served at http://127.0.0.1:${(server.address() as AddressInfo).port}`));
