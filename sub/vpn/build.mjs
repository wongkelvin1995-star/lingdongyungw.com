// 生成 vpn.lingdongyungw.com「灵动云使用手册（非官方）」：node sub/vpn/build.mjs  ->  _dist-vpn/
// 生成后自动验收；有问题时以非零状态退出，部署平台会因此中止发布。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, TODAY, NOTICE, REG, MARK_INNER, render, canonical } from './lib.mjs';
import { PAGES } from './pages.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const OUT = path.join(ROOT, '_dist-vpn');
const out = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };

fs.rmSync(OUT, { recursive: true, force: true });
for (const p of PAGES) out(p.path, render(p));
out('assets/handbook.css', fs.readFileSync(path.join(HERE, 'style.css')));
out('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${MARK_INNER}</svg>\n`);
for (const f of fs.readdirSync(path.join(HERE, 'static'))) fs.copyFileSync(path.join(HERE, 'static', f), path.join(OUT, f));
const key = fs.readdirSync(ROOT).find(f => /^[0-9a-f]{32}\.txt$/.test(f));
if (key) fs.copyFileSync(path.join(ROOT, key), path.join(OUT, key));

const indexable = PAGES.filter(p => !p.noindex);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map(p => `  <url><loc>${canonical(p.path)}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}
</urlset>
`);
out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(HERE, 'urls.txt'), indexable.map(p => canonical(p.path)).join('\n') + '\n', 'utf8');

// ---------------- 验收 ----------------
const fails = [], notes = [];
const html = Object.fromEntries(PAGES.map(p => [p.path, fs.readFileSync(path.join(OUT, p.path), 'utf8')]));
const pick = (s, re) => (s.match(re) || [, ''])[1];
const mainOf = h => pick(h, /<main[^>]*>([\s\S]*?)<\/main>/);
const sentences = h => new Set(h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, '\n').split(/[\n。！？；]/).map(s => s.trim()).filter(s => s.length >= 14));
const seen = { title: {}, desc: {}, h1: {}, kw: {} };
for (const p of PAGES) {
  const h = html[p.path], m = mainOf(h), text = m.replace(/<[^>]+>/g, '');
  const h1s = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(x => x[1]);
  if (h1s.length !== 1) fails.push(`${p.path} 的 H1 数量为 ${h1s.length}`);
  for (const [k, v] of [['title', p.title], ['desc', p.desc], ['h1', h1s[0]], ['kw', p.kw]]) { if (!v && k !== 'kw') fails.push(`${p.path} 缺少 ${k}`); if (v) (seen[k][v] ||= []).push(p.path); }
  if (!h.includes(NOTICE.slice(0, 24))) fails.push(`${p.path} 缺少非官方声明横幅`);
  if (!h.includes('与灵动云品牌方无隶属关系')) fails.push(`${p.path} 页脚缺少无隶属关系声明`);
  if (!p.noindex && pick(h, /<link rel="canonical" href="([^"]*)"/) !== canonical(p.path)) fails.push(`${p.path} canonical 不正确`);
  // 标题里出现"官网""官方"时必须同时带"非官方"
  if (/官网|官方/.test(p.title.replace(/非官方/g, '')) && !/官方客户端/.test(p.title)) fails.push(`${p.path} 标题含未否定的"官方"`);
  for (const a of h.matchAll(/<a\b[^>]*lingdongaff\.com[^>]*>([\s\S]*?)<\/a>/g)) { if (!/rel="sponsored nofollow noopener"/.test(a[0])) fails.push(`${p.path} 推广链接缺少 sponsored 标注`); if (!/推广链接/.test(a[1])) fails.push(`${p.path} 推广链接按钮上没有写明"推广链接"`); }
  const hs = [...m.matchAll(/<h([1-6])[\s>]/g)].map(x => +x[1]);
  for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i - 1] > 1) { fails.push(`${p.path} 标题层级跳级 h${hs[i - 1]}→h${hs[i]}`); break; }
  if (!p.noindex && text.replace(/\s+/g, '').length < 350) fails.push(`${p.path} 正文过少`);
  for (const w of ['我们', '官方手册', '官方认证', '官方推荐', '好评率', '满意度', '永不掉线', '无限流量', '不限速']) if (text.includes(w) && !(w === '官方手册' && /不是|非/.test(text))) fails.push(`${p.path} 含不应出现的表述"${w}"`);
  for (const s of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { const d = JSON.parse(s[1]); if (/Review|Rating/.test(d['@type'])) fails.push(`${p.path} 含评分类结构化数据`); if (d['@type'] === 'FAQPage') for (const q of d.mainEntity) if (!text.includes(q.acceptedAnswer.text)) fails.push(`${p.path} FAQ 结构化数据与可见内容不一致`); } catch { fails.push(`${p.path} JSON-LD 无法解析`); } }
  for (const l of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = l[1];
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

// 指向主站的链接必须真的存在（主站页面在仓库根目录）
for (const p of PAGES) for (const l of html[p.path].matchAll(/href="https:\/\/lingdongyungw\.com\/([^"#]*)/g)) {
  let t = l[1]; if (t === '' || t.endsWith('/')) t += 'index.html'; else if (!path.extname(t)) t += '.html';
  if (!fs.existsSync(path.join(ROOT, t))) fails.push(`${p.path} 指向主站的链接不存在：/${l[1]}`);
}

// 与主站的文字重复度：手册每一页里，有多少句子原样出现在主站任意页面
const mainFiles = [...fs.readdirSync(ROOT).filter(f => f.endsWith('.html')), ...fs.readdirSync(path.join(ROOT, 'blog')).filter(f => f.endsWith('.html')).map(f => 'blog/' + f)];
const mainSents = new Set();
for (const f of mainFiles) for (const s of sentences(mainOf(fs.readFileSync(path.join(ROOT, f), 'utf8')))) mainSents.add(s);
let worst = ['', 0];
for (const p of PAGES.filter(p => !p.noindex)) {
  const ss = sentences(mainOf(html[p.path])); let hit = 0; for (const s of ss) if (mainSents.has(s)) hit++;
  const r = ss.size ? hit / ss.size : 0;
  if (r > worst[1]) worst = [p.path, r];
  if (r > 0.12) fails.push(`${p.path} 与主站重复的句子占 ${(r * 100).toFixed(0)}%，超过 12%`);
}
notes.push(`与主站重复度最高的页面：${worst[0]}（${(worst[1] * 100).toFixed(1)}% 的句子与主站相同）`);
if ((html['index.html'].match(new RegExp(REG.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length < 1) fails.push('首页缺少带披露的推广链接');

console.log(`手册站：生成 ${PAGES.length} 个页面，${indexable.length} 个进入 sitemap，输出到 _dist-vpn/`);
for (const n of notes) console.log(n);
if (fails.length) { console.log(`验收失败 ${fails.length} 项：`); for (const f of fails) console.log('  ✗ ' + f); process.exit(1); }
console.log('验收通过：0 项失败');
