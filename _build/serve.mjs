// 本地预览服务器：node _build/serve.mjs [端口]
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = +process.argv[2] || 4173;
// 第二个参数：要预览的目录（相对项目根目录），默认是项目根目录
const ROOT = process.argv[3] ? path.resolve(BASE, process.argv[3]) : BASE;
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  // 模拟 Cloudflare Pages：/x.html 跳转到 /x，/x 对应 x.html
  if (p.endsWith('.html') && p !== '/404.html') { res.writeHead(308, { location: p.replace(/\/index\.html$/, '/').replace(/\.html$/, '') }); return res.end(); }
  if (p.endsWith('/')) p += 'index.html';
  let f = path.join(ROOT, p);
  if (!path.extname(f) && fs.existsSync(f + '.html')) f += '.html';
  if (f.startsWith(ROOT) && !p.startsWith('/_build') && !p.startsWith('/_dist') && !p.startsWith('/sub/') && fs.existsSync(f) && fs.statSync(f).isFile()) {
    res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
    fs.createReadStream(f).pipe(res);
  } else {
    res.writeHead(404, { 'content-type': MIME['.html'] });
    res.end(fs.readFileSync(path.join(ROOT, '404.html')));
  }
}).listen(PORT, '127.0.0.1', () => console.log(`预览地址 http://localhost:${PORT}/`));
