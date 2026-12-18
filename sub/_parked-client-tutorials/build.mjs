// 备用：客户端教程站（尚未分配域名）。node sub/_parked-client-tutorials/build.mjs  ->  _dist-client-tutorials/
// 启用前先把 lib.mjs 里的 SITE 改成实际的二级域名。
// 生成后会自动验收，有问题时以非零状态退出（部署平台会因此中止发布）。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, TODAY, NOTICE, REG, render, canonical, cleanPath, setMark } from './lib.mjs';
import { CLIENT_PAGES } from './clients.mjs';
import { SYSTEM_PAGES } from './systems.mjs';
import { HOME, CONCEPT_PAGES } from './concepts.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const OUT = path.join(ROOT, '_dist-client-tutorials');
const out = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };

// 站点标识沿用主站的图形
const svg = fs.readFileSync(path.join(ROOT, 'favicon.svg'), 'utf8');
setMark(svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''));

fs.rmSync(OUT, { recursive: true, force: true });
const pages = [HOME, ...CLIENT_PAGES, ...SYSTEM_PAGES, ...CONCEPT_PAGES];
for (const p of pages) out(p.path, render(p));

// 样式：主站样式 + 代码块
const css = fs.readFileSync(path.join(ROOT, 'assets', 'style.css'), 'utf8') + `
pre{background:#0f1f3d;color:#e6ecf8;border-radius:10px;padding:14px 16px;overflow-x:auto;font-size:14px;line-height:1.6;margin:14px 0 20px}
pre code{background:none;padding:0;color:inherit;font-size:inherit}
code{font-family:ui-monospace,SFMono-Regular,Consolas,"Liberation Mono",monospace;background:#eef3fc;border-radius:5px;padding:1px 6px;font-size:.92em}
.prose h3{font-size:18px}
`;
out('assets/style.css', css);
for (const f of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png']) fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f));
const key = fs.readdirSync(ROOT).find(f => /^[0-9a-f]{32}\.txt$/.test(f));
if (key) fs.copyFileSync(path.join(ROOT, key), path.join(OUT, key));

const indexable = pages.filter(p => !p.noindex);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map(p => `  <url><loc>${canonical(p.path)}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}
</urlset>
`);
out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(HERE, 'urls.txt'), indexable.map(p => canonical(p.path)).join('\n') + '\n', 'utf8');

// ---------------- 验收 ----------------
const fails = [];
const html = Object.fromEntries(pages.map(p => [p.path, fs.readFileSync(path.join(OUT, p.path), 'utf8')]));
const pick = (s, re) => (s.match(re) || [, ''])[1];
const seen = { title: {}, desc: {}, h1: {}, kw: {} };
for (const p of pages) {
  const h = html[p.path];
  const h1s = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(m => m[1]);
  if (h1s.length !== 1) fails.push(`${p.path} 的 H1 数量为 ${h1s.length}`);
  for (const [k, v] of [['title', p.title], ['desc', p.desc], ['h1', h1s[0]], ['kw', p.kw]]) { if (!v && k !== 'kw') fails.push(`${p.path} 缺少 ${k}`); if (v) (seen[k][v] ||= []).push(p.path); }
  if (!h.includes(NOTICE.slice(0, 20))) fails.push(`${p.path} 缺少第三方声明横幅`);
  if (!p.noindex && pick(h, /<link rel="canonical" href="([^"]*)"/) !== canonical(p.path)) fails.push(`${p.path} canonical 不正确`);
  if (/官网|官方网站/.test(p.title) || /官网|官方网站/.test(h1s[0] || '')) fails.push(`${p.path} 标题或 H1 含"官网"`);
  for (const m of h.matchAll(/<a\b[^>]*lingdongaff\.com[^>]*>/g)) if (!/rel="sponsored nofollow noopener"/.test(m[0])) fails.push(`${p.path} 推广链接缺少 sponsored 标注`);
  const main = pick(h, /<main[^>]*>([\s\S]*?)<\/main>/);
  const hs = [...main.matchAll(/<h([1-6])[\s>]/g)].map(m => +m[1]);
  for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i - 1] > 1) { fails.push(`${p.path} 标题层级跳级 h${hs[i - 1]}→h${hs[i]}`); break; }
  const text = main.replace(/<[^>]+>/g, '');
  if (!p.noindex && text.replace(/\s+/g, '').length < 300) fails.push(`${p.path} 正文过少`);
  for (const w of ['我们', '官方认证', '官方推荐', '好评率', '永不掉线']) if (text.includes(w)) fails.push(`${p.path} 含不应出现的表述"${w}"`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { const d = JSON.parse(m[1]); if (d['@type'] === 'FAQPage') for (const q of d.mainEntity) if (!text.includes(q.acceptedAnswer.text)) fails.push(`${p.path} FAQ 结构化数据与可见内容不一致`); } catch { fails.push(`${p.path} JSON-LD 无法解析`); } }
  // 内部链接与锚点
  for (const m of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|data:)/.test(u)) continue;
    const [raw, hash] = u.replace(/\?[^#]*/, '').split('#');
    let t = raw === '' || raw === './' ? p.path : raw.replace(/^\//, '');
    if (t === '' || t.endsWith('/')) t += 'index.html';
    if (!path.extname(t)) t += '.html';
    if (!fs.existsSync(path.join(OUT, t))) { fails.push(`${p.path} 链接失效：${u}`); continue; }
    if (hash && t.endsWith('.html') && !new RegExp(`\\sid="${hash}"`).test(fs.readFileSync(path.join(OUT, t), 'utf8'))) fails.push(`${p.path} 锚点不存在：${u}`);
    if (/\.html($|#)/.test(u)) fails.push(`${p.path} 内部链接仍带 .html：${u}`);
  }
}
for (const [k, map] of Object.entries(seen)) for (const [v, ps] of Object.entries(map)) if (ps.length > 1) fails.push(`重复 ${k}：${ps.join(', ')}`);
if (!html['index.html'].includes(REG)) fails.push('首页缺少推广链接（或披露位置变化）');

console.log(`教程站：生成 ${pages.length} 个页面，${indexable.length} 个进入 sitemap，输出到 _dist-client-tutorials/`);
if (fails.length) { console.log(`验收失败 ${fails.length} 项：`); for (const f of fails) console.log('  ✗ ' + f); process.exit(1); }
console.log('验收通过：0 项失败');
