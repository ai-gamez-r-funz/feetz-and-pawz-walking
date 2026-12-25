// Tiny static server for local play:  node tools/serve.mjs [root] [port]
import http from 'http';
import fs from 'fs';
import path from 'path';
const root = path.resolve(process.argv[2] || path.join(import.meta.dirname, '..')), port = +(process.argv[3] || 8080);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.glb': 'model/gltf-binary', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
http.createServer((q, r) => {
  let p = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (p.endsWith(path.sep)) p += 'index.html';
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': T[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' });
    r.end(d);
  });
}).listen(port, '127.0.0.1', () => console.log(`Go walking at http://localhost:${port}`));
