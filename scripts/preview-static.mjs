import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');
const port = Number(process.env.PORT || 4173);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  let target = path.join(distDir, safePath === '/' ? 'index.html' : safePath);

  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    const nested = path.join(target, 'index.html');
    if (fs.existsSync(nested)) target = nested;
  }

  if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    const nestedFallback = path.join(distDir, safePath, 'index.html');
    target = fs.existsSync(nestedFallback) ? nestedFallback : path.join(distDir, 'index.html');
  }

  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(target).pipe(res);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Static SSG preview server listening at http://127.0.0.1:${port}`);
});
