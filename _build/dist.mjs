// 生成只含站点文件的发布目录：node _build/dist.mjs  ->  _dist/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_dist');
const SKIP = new Set(['_build', '_dist', '.claude', '.git', '.gitignore', '.htaccess', 'node_modules', 'sub', '_dist-vpn', '_dist-client-tutorials']);
fs.rmSync(OUT, { recursive: true, force: true });
let n = 0;
(function copy(dir, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (dir === ROOT && SKIP.has(e.name)) continue;
    const s = path.join(dir, e.name), d = path.join(to, e.name);
    if (e.isDirectory()) copy(s, d); else { fs.copyFileSync(s, d); n++; }
  }
})(ROOT, OUT);
console.log('已复制 ' + n + ' 个文件到 _dist/');
