// 自动验收：node _build/check.mjs [--online]
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://lingdongyungw.com';
const online = process.argv.includes('--online');
const fails = [], warns = [], info = {};
const fail = m => fails.push(m), warn = m => warns.push(m);
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = rel => fs.existsSync(path.join(ROOT, rel));

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = path.posix.join(dir, e.name);
    if (e.isDirectory()) { if (!['_build', '_dist', '_dist-vpn', '_dist-client-tutorials', 'sub', '.claude', '.git'].includes(e.name)) walk(rel, acc); }
    else if (e.name.endsWith('.html')) acc.push(rel);
  }
  return acc;
}
const files = walk('.');
const text = html => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, '');
const pick = (html, re) => (html.match(re) || [, ''])[1];

// ---- 逐页解析 ----
const pages = files.map(f => {
  const html = read(f);
  const main = pick(html, /<main[^>]*>([\s\S]*?)<\/main>/);
  return {
    f, html, main,
    title: pick(html, /<title>([\s\S]*?)<\/title>/),
    desc: pick(html, /<meta name="description" content="([^"]*)"/),
    canonical: pick(html, /<link rel="canonical" href="([^"]*)"/),
    noindex: /<meta name="robots" content="noindex"/.test(html),
    h1s: [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(m => m[1].replace(/<[^>]+>/g, '')),
    redirect: /http-equiv="refresh"/.test(html),
  };
});
const real = pages.filter(p => !p.redirect);
const indexable = real.filter(p => !p.noindex);
const clean = f => f.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
const expectCanon = f => SITE + '/' + clean(f);

// 3. Title / H1 / Description 重复与结构
for (const key of ['title', 'desc']) {
  const seen = {};
  for (const p of real) { (seen[p[key]] ||= []).push(p.f); if (!p[key]) fail(`${p.f} 缺少 ${key}`); }
  for (const [v, fs_] of Object.entries(seen)) if (fs_.length > 1) fail(`重复 ${key}：${fs_.join(', ')}`);
}
{
  const seen = {};
  for (const p of real) {
    if (p.h1s.length !== 1) fail(`${p.f} 的 H1 数量为 ${p.h1s.length}`);
    else (seen[p.h1s[0]] ||= []).push(p.f);
  }
  for (const [v, fs_] of Object.entries(seen)) if (fs_.length > 1) fail(`重复 H1：${fs_.join(', ')}`);
}
for (const p of indexable) {
  if (p.title.length > 62) warn(`${p.f} 标题较长（${p.title.length} 字）`);
  if (p.desc.length < 40 || p.desc.length > 130) warn(`${p.f} 描述长度 ${p.desc.length} 字`);
  if (!/<html lang="zh-CN">/.test(p.html)) fail(`${p.f} 缺少 lang`);
  if (!/name="viewport"/.test(p.html)) fail(`${p.f} 缺少 viewport`);
  if (!/property="og:title"/.test(p.html) || !/property="og:url"/.test(p.html)) fail(`${p.f} 缺少 Open Graph`);
  // 标题层级：不允许跳级（h1→h3）
  const hs = [...p.main.matchAll(/<h([1-6])[\s>]/g)].map(m => +m[1]);
  for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i - 1] > 1) { fail(`${p.f} 标题层级跳级 h${hs[i - 1]}→h${hs[i]}`); break; }
}

// 8. Canonical
for (const p of indexable) if (p.canonical !== expectCanon(p.f)) fail(`${p.f} canonical 为 ${p.canonical}，应为 ${expectCanon(p.f)}`);
for (const p of real.filter(p => p.noindex)) if (p.canonical) fail(`${p.f} 为 noindex 却带 canonical`);

// 2. 内部链接与锚点、图片 alt
const ids = Object.fromEntries(pages.map(p => [p.f, new Set([...p.html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))]));
const external = new Set();
let linkCount = 0;
for (const p of real) {
  for (const m of p.html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^https?:/.test(u)) { if (!u.startsWith(SITE) && !u.startsWith('https://schema.org')) external.add(u); continue; }
    if (/^(mailto:|tel:|data:)/.test(u)) continue;
    linkCount++;
    const [rawPath, hash] = u.replace(/\?[^#]*/, '').split('#');
    let target = rawPath === '' ? p.f : rawPath.startsWith('/') ? rawPath.slice(1) : path.posix.normalize(path.posix.join(path.posix.dirname(p.f), rawPath));
    if (target === '' || target.endsWith('/')) target += 'index.html';
    if (!path.posix.extname(target) && exists(target + '.html')) target += '.html';
    if (!exists(target)) { fail(`${p.f} 链接失效：${u}`); continue; }
    if (/\.html($|#)/.test(u)) fail(`${p.f} 内部链接仍带 .html：${u}`);
    if (hash && target.endsWith('.html') && !ids[target]?.has(hash)) fail(`${p.f} 锚点不存在：${u}`);
  }
  for (const m of p.html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="[^"]+"/.test(m[0])) fail(`${p.f} 图片缺少 alt`);
  for (const m of p.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { fail(`${p.f} JSON-LD 无法解析`); } }
  if (/@\//.test(p.html.replace(/"@(context|type|id)"/g, ''))) fail(`${p.f} 残留未替换的 @/ 链接`);
}
info.internalLinks = linkCount;
info.externalLinks = [...external];
// 注册入口
const REG = 'https://varnexa.lingdongaff.com/#/?code=PfgSERFW';
for (const p of indexable) if (!p.html.includes(REG)) fail(`${p.f} 缺少注册入口`);
// 站点声明：每个页面必须有官网声明横幅和页脚的第三方客户端说明，每个带推广参数的注册链接必须带 sponsored
const NOTICE = '本站是灵动云官方网站。注册与购买按钮带有推广参数，价格不受影响；账号、订单与售后在灵动云用户中心办理。';
const FOOT_CLIENTS = 'Clash、FlClash、Shadowrocket 等第三方客户端是各自开发者的产品，不是灵动云开发的，灵动云与它们没有合作或认证关系';
// 旧的第三方测评站口径不得残留（"第三方客户端 / 第三方订阅 / 第三方工具"指 Clash 等客户端，不在此列）
const STALE = /第三方测评|个人站长|站长|不是灵动云官方网站|非官方|测评对象|归其权利人所有/g;
for (const p of real) {
  if (!p.html.includes(`<div class="notice" role="note">${NOTICE}</div>`)) fail(`${p.f} 缺少官网声明横幅`);
  if (!p.html.includes(FOOT_CLIENTS)) fail(`${p.f} 页脚缺少第三方客户端说明`);
  for (const m of p.html.matchAll(/<a\b[^>]*lingdongaff\.com[^>]*>/g)) if (!/rel="sponsored nofollow noopener"/.test(m[0])) fail(`${p.f} 推广链接缺少 sponsored 标注`);
  for (const m of p.html.matchAll(STALE)) fail(`${p.f} 残留旧口径"${m[0]}"：…${p.html.slice(Math.max(0, m.index - 12), m.index + m[0].length + 12).replace(/\s+/g, ' ')}…`);
  if (!p.html.includes('<meta property="og:site_name" content="灵动云官网">')) fail(`${p.f} 的站点名称不是"灵动云官网"`);
}
for (const f of ['site.webmanifest', 'sitemap.xml', 'robots.txt']) for (const m of read(f).matchAll(STALE)) fail(`${f} 残留旧口径"${m[0]}"`);
{
  const home = real.find(p => p.f === 'index.html');
  if (!home.title.startsWith('灵动云官网')) fail('首页标题不是以"灵动云官网"开头');
  if (!home.h1s.some(h => h.includes('灵动云官网'))) fail('首页 H1 不含"灵动云官网"');
  if (!home.html.includes('是。本站是灵动云官方网站')) fail('首页 FAQ 缺少"是。本站是灵动云官方网站"的回答');
  if (!read('faq.html').includes('是。本站是灵动云官方网站')) fail('常见问题页缺少"是。本站是灵动云官方网站"的回答');
}
// "官网/官方"只针对灵动云品牌：不得把第三方客户端写成灵动云的官方、合作或认证产品
for (const p of real) {
  const t = p.html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, '');
  for (const m of t.matchAll(/[^。；\n]{0,24}(?:合作关系|合作伙伴|官方合作|战略合作|授权合作|合作或认证|合作、授权)[^。；\n]{0,12}/g)) if (!/(不是|没有|不存在|不得)/.test(m[0])) fail(`${p.f} 出现未否定的合作表述：${m[0].trim()}`);
}
// 本次改动没有新增 Organization 实体声明；评分类结构化数据的检查见下文
if (/"@type":\s*"Organization",\s*"@id"/.test(read('index.html'))) fail('首页出现了未经确认的 Organization 实体结构化数据');

// 结构化数据与可见内容一致：FAQPage 的问题必须出现在页面可见文本里
for (const p of real) for (const m of p.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
  const d = JSON.parse(m[1]);
  if (d['@type'] === 'FAQPage') for (const q of d.mainEntity) if (!p.main.includes(q.name)) fail(`${p.f} FAQ 结构化数据与可见内容不一致：${q.name}`);
  if (d['@type'] === 'Article' && !p.main.includes(d.headline)) fail(`${p.f} Article headline 与 H1 不一致`);
  if (d['@type'] === 'BreadcrumbList' && d.itemListElement.at(-1).item !== p.canonical) fail(`${p.f} 面包屑末项与 canonical 不一致`);
}

// 首页底部：FAQ 数量、答案长度、结构化数据与反馈真实性
{
  const idx = read('index.html');
  const faqHtml = pick(idx, /<section class="alt" id="faq">([\s\S]*?)<\/section>/);
  const items = [...faqHtml.matchAll(/<details[^>]*><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)];
  if (items.length < 24) fail(`首页 FAQ 只有 ${items.length} 条，少于 24 条`);
  info.homeFaq = { count: items.length, answerLengths: [] };
  for (const m of items) {
    const ans = m[2].replace(/<a [\s\S]*?<\/a>/g, '').replace(/<[^>]+>/g, '').trim();
    info.homeFaq.answerLengths.push(ans.length);
    if (ans.length < 80 || ans.length > 200) fail(`首页 FAQ 答案长度 ${ans.length} 字，超出 80–200：${m[1]}`);
    if (!/href="[^"]+"/.test(m[2])) fail(`首页 FAQ 缺少内部链接：${m[1]}`);
  }
  if ((faqHtml.match(/<h3 class="faq-cat"/g) || []).length !== 5) fail('首页 FAQ 分类不是 5 个');
  const ldFaq = [...idx.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])).find(d => d['@type'] === 'FAQPage');
  if (!ldFaq) fail('首页缺少 FAQPage 结构化数据');
  else {
    if (ldFaq.mainEntity.length !== items.length) fail('首页 FAQPage 条数与可见问题数不一致');
    const vis = idx.replace(/<[^>]+>/g, '');
    for (const q of ldFaq.mainEntity) if (!vis.includes(q.acceptedAnswer.text)) fail(`首页 FAQPage 答案与可见内容不一致：${q.name}`);
  }
  if (!/<section id="experience">/.test(idx) || (idx.match(/class="card fb/g) || []).length !== 6) fail('首页使用体验卡片不是 6 张');
  if (!idx.includes('不是用户评价')) fail('首页使用体验区缺少"不是用户评价"的说明');
  if (!idx.includes('灵动云机场值得入手吗？选择适合自己的网络加速方案')) fail('首页底部转化区标题缺失');
}
// 全站不得出现评分类结构化数据或虚构的评价指标
for (const p of real) {
  if (/"@type":\s*"(Review|AggregateRating|Rating)"/.test(p.html)) fail(`${p.f} 含评分类结构化数据`);
  const t2 = p.main.replace(/<[^>]+>/g, '');
  for (const w of ['好评率', '满意度', '五星好评', '用户真实反馈', '用户真实评价']) if (t2.includes(w) && !/没有评分或好评率/.test(t2)) fail(`${p.f} 含无依据的评价表述"${w}"`);
}

// 首页展示效果：资源存在，且不影响无脚本和减少动效的访客
{
  const idx = read('index.html'), css = read('assets/style.css');
  if (!exists('assets/img/bg-sky.webp') || !exists('assets/fullpage.js')) fail('首页背景图或整屏滑动脚本缺失');
  if (!/<body class="sky fp">/.test(idx) || !/class="intro" aria-hidden="true"/.test(idx)) fail('首页缺少整屏模式或开场动画标记');
  if (!idx.includes('<noscript><style>.intro{display:none}</style></noscript>')) fail('开场动画缺少无脚本兜底');
  if (!/prefers-reduced-motion:reduce\)\{\.intro\{display:none\}/.test(css)) fail('开场动画缺少减少动效兜底');
  if (!/animation:introOut/.test(css)) fail('开场动画不会自动结束');
  if (!/class="intro"[\s\S]*?<img class="mark" src="assets\/img\/lingdongyun-logo\.png" alt="灵动云品牌图标" width="92" height="92">/.test(idx.slice(0, idx.indexOf('<header')))) fail('开场动画缺少灵动云品牌图标');
  for (const p of real) if (p.f !== 'index.html' && /class="sky fp"|fullpage\.js|class="intro"/.test(p.html)) fail(`${p.f} 不应带首页的整屏或开场效果`);
  for (const p of real) if (!/<body class="sky( fp)?">/.test(p.html) || !/rel="preload" as="image" href="[^"]*bg-sky\.webp"/.test(p.html)) fail(`${p.f} 缺少背景图设置`);
}

// 4. 价格核对：用改版前页面上的原始数值独立对照
const ORIGINAL = {
  拂风: [[20, 20], [57, 19], [108, 18], [204, 17], [384, 16], [540, 15]],
  驭浪: [[50, 50], [142.5, 47.5], [270, 45], [510, 42.5], [960, 40], [1350, 37.5]],
  破晓: [[100, 100], [285, 95], [540, 90], [1020, 85], [1920, 80], [2700, 75]],
  凌霄: [[180, 180], [513, 171], [972, 162], [1836, 153], [3456, 144], [4860, 135]],
};
const COUPONED = {
  拂风: [[16, 16], [45.6, 15.2], [86.4, 14.4], [163.2, 13.6], [307.2, 12.8], [432, 12]],
  驭浪: [[40, 40], [114, 38], [216, 36], [408, 34], [768, 32], [1080, 30]],
  破晓: [[80, 80], [228, 76], [432, 72], [816, 68], [1536, 64], [2160, 60]],
  凌霄: [[144, 144], [410.4, 136.8], [777.6, 129.6], [1468.8, 122.4], [2764.8, 115.2], [3888, 108]],
};
const months = [1, 3, 6, 12, 24, 36];
{
  const html = read('pricing.html');
  const tables = [...html.matchAll(/<table>([\s\S]*?)<\/table>/g)].map(m => m[1]).filter(t => t.includes('月付') && t.includes('三年付'));
  if (tables.length !== 2) fail(`pricing.html 周期价格表数量为 ${tables.length}，应为 2`);
  [ORIGINAL, COUPONED].forEach((exp, ti) => {
    for (const [name, cells] of Object.entries(exp)) {
      const row = pick(tables[ti] || '', new RegExp(`<tr><td><b>${name}</b>([\\s\\S]*?)</tr>`));
      const got = [...row.matchAll(/<td>¥([\d.]+)<small>([^<]*)<\/small><\/td>/g)].map(m => [+m[1], m[2]]);
      cells.forEach(([tot, pm], i) => {
        if (!got[i] || got[i][0] !== tot) fail(`价格不符：${ti ? '用码后 ' : ''}${name} 第 ${i + 1} 档应为 ¥${tot}，页面为 ${got[i]?.[0]}`);
        if (Math.abs(tot / months[i] - pm) > 0.005) fail(`折月计算错误：${name} ¥${tot}/${months[i]} 个月 ≠ ¥${pm}`);
        if (i > 0 && got[i] && !got[i][1].includes(`¥${pm}/月`)) fail(`折月价不符：${name} 第 ${i + 1} 档应含 ¥${pm}/月，页面为"${got[i][1]}"`);
      });
    }
  });
  if (!html.includes('¥99，一次付 12 个月') || !html.includes('折合 ¥8.25/月')) fail('穿云价格或折月价缺失');
  if (Math.abs(99 / 12 - 8.25) > 0.001) fail('穿云折月计算错误');
  // 折月价旁必须有实际付款：首页三张价格卡
  const idx = read('index.html');
  for (const s of ['一次付 ¥204，使用 12 个月', '折合 ¥17/月', '一次付 ¥99，使用 12 个月', '折合 ¥8.25/月']) if (!idx.includes(s)) fail(`首页缺少价格说明：${s}`);
}

// 5. 不依赖 JS 的正文量
for (const p of indexable) {
  const n = text(p.main).length;
  if (n < 300) fail(`${p.f} 静态正文过少（${n} 字）`);
  p.words = n;
}
info.staticTextChars = Object.fromEntries(indexable.map(p => [p.f, p.words]));

// 7. Sitemap
{
  const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const want = indexable.map(p => expectCanon(p.f));
  for (const u of want) if (!locs.includes(u)) fail(`sitemap 缺少 ${u}`);
  for (const u of locs) if (!want.includes(u)) fail(`sitemap 多出 ${u}`);
  if (new Set(locs).size !== locs.length) fail('sitemap 有重复 URL');
  info.sitemapUrls = locs.length;
  if (!read('robots.txt').includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt 未声明 sitemap');
  const key = fs.readdirSync(ROOT).find(f => /^[0-9a-f]{32}\.txt$/.test(f));
  if (!key || read(key).trim() !== key.slice(0, 32)) fail('IndexNow 密钥文件缺失或内容不符'); else info.indexNowKeyFile = key;
}

// 9. 关键词堆砌与重复内容
const KW = ['灵动云', '机场', 'VPN', '梯子', '科学上网', 'Clash'];
info.keywordDensity = {};
for (const p of indexable) {
  const t = text(p.main), dens = {};
  for (const k of KW) { const c = t.split(k).length - 1; const d = c * k.length / t.length; if (c) dens[k] = +(d * 100).toFixed(2); if (d > 0.045) warn(`${p.f} 关键词"${k}"密度 ${(d * 100).toFixed(1)}%`); }
  info.keywordDensity[p.f] = dens;
  if (/<meta name="keywords"/.test(p.html)) warn(`${p.f} 仍有 meta keywords`);
}
// 正文相似度：按句子集合求 Jaccard
const sents = p => new Set(p.main.replace(/<[^>]+>/g, '\n').split(/[\n。！？]/).map(s => s.trim()).filter(s => s.length >= 14));
const S = indexable.map(p => [p.f, sents(p)]);
info.similarPairs = [];
for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) {
  const a = S[i][1], b = S[j][1]; let inter = 0; for (const x of a) if (b.has(x)) inter++;
  const jac = inter / (a.size + b.size - inter || 1);
  if (jac > 0.12) info.similarPairs.push([S[i][0], S[j][0], +jac.toFixed(2)]);
  if (jac > 0.3) fail(`正文高度相似：${S[i][0]} 与 ${S[j][0]}（${(jac * 100).toFixed(0)}%）`);
}
// 主关键词唯一
{
  const map = JSON.parse(read('_build/seo-keyword-map.json')), seen = {};
  for (const m of map) (seen[m.primaryKeyword] ||= []).push(m.url);
  for (const [k, us] of Object.entries(seen)) if (us.length > 1) fail(`主关键词"${k}"被多个页面使用：${us.join(', ')}`);
  info.keywordMapEntries = map.length;
}

// 9/10. 禁用与需复核的表述
// 2026-12-18 站点改为官网定位后，去掉了原先用来强制第三方口径的"品牌官网 / 品牌方运营 / 品牌方自测 / 自测 / 由灵动云撰写"
const BANNED = ['我们', '行业第一', '年度最佳', '顶级机场', '永不掉线', '100% 解锁', '无限流量', '无限带宽', '不限速'];
const allowCtx = { '永不掉线': /"永不掉线"/, '100% 解锁': /"100% 解锁"/ }; // 仅允许作为反例被引用
info.bannedHits = [];
for (const p of real) { const t = p.main.replace(/<[^>]+>/g, ''); for (const b of BANNED) if (t.includes(b) && !(allowCtx[b] && allowCtx[b].test(t))) { info.bannedHits.push([p.f, b]); fail(`${p.f} 含禁用表述"${b}"`); } }
for (const p of real) { const t = p.main.replace(/<[^>]+>/g, ''); for (const m of t.matchAll(/[^。；\n]{0,16}(官方公告|官方状态页|官方文件|官方立场)/g)) if (!/(不是|不代表)/.test(m[0])) fail(`${p.f} 出现未否定的官方表述：${m[0].trim()}`); }
info.certMentions = [];
for (const p of real) { const t = p.main.replace(/<[^>]+>/g, ''); for (const m of t.matchAll(/[^。；\n]{0,30}(官方认证|官方推荐|认证关系|独立认证)[^。；\n]{0,20}/g)) { info.certMentions.push([p.f, m[0].trim()]); if (!/(不是|没有|不存在|不做|未经|声称|目前没有)/.test(m[0])) fail(`${p.f} 出现未否定的认证表述：${m[0].trim()}`); } }
info.unverifiedMentions = [];
for (const p of real) { const t = p.main.replace(/<[^>]+>/g, '\n'); for (const m of t.matchAll(/[^。\n]{0,40}(未测试|没有测过|没有查到|没有确切信息|没有做过)[^。\n]{0,30}/g)) info.unverifiedMentions.push([p.f, m[0].trim()]); }

// 1. HTTP 状态码（本地静态服务器）
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('.html') && p !== '/404.html') { res.writeHead(308, { location: p.replace(/\/index\.html$/, '/').replace(/\.html$/, '') }); return res.end(); }
  if (p.endsWith('/')) p += 'index.html';
  let f = path.join(ROOT, p);
  if (!path.extname(f) && fs.existsSync(f + '.html')) f += '.html';
  if (f.startsWith(ROOT) && fs.existsSync(f) && fs.statSync(f).isFile()) { res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); }
  else { res.writeHead(404, { 'content-type': MIME['.html'] }); res.end(fs.readFileSync(path.join(ROOT, '404.html'))); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const urls = [...indexable.map(p => '/' + clean(p.f)), '/sitemap.xml', '/robots.txt', '/assets/style.css', '/assets/speedtest.js', '/favicon.ico', '/favicon-16x16.png', '/favicon-32x32.png', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/site.webmanifest', '/assets/img/lingdongyun-logo.png', '/' + info.indexNowKeyFile];
// 图标与旧 Logo 残留
try { const mf = JSON.parse(read('site.webmanifest')); for (const ic of mf.icons) if (!exists(ic.src.slice(1))) fail(`manifest 图标不存在：${ic.src}`); if (mf.name !== '灵动云官网' || mf.short_name !== '灵动云官网') fail('site.webmanifest 的名称不是"灵动云官网"'); } catch { fail('site.webmanifest 无法解析'); }
for (const f of ['favicon.svg', 'favicon-48x48.png']) if (exists(f)) fail(`旧的"评"字图标文件仍然存在：${f}`);
for (const p of real) {
  if (/assets\/logo\.svg|favicon-32\.png|viewBox="0 0 32 24"/.test(p.html)) fail(`${p.f} 残留旧 Logo 引用`);
  if (!/rel="icon" href="[^"]*favicon\.ico\?v=\d+"/.test(p.html) || !/rel="apple-touch-icon"/.test(p.html) || !/rel="manifest"/.test(p.html)) fail(`${p.f} 图标引用不完整`);
  // 页眉与页脚的站点标识：灵动云品牌图标 + 站点名称
  if ((p.html.match(/<a class="logo"[^>]*><img class="mark" src="[^"]*assets\/img\/lingdongyun-logo\.png" alt="灵动云品牌图标" width="36" height="36"><span>灵动云官网<\/span><\/a>/g) || []).length !== 2) fail(`${p.f} 页眉或页脚缺少站点标识`);
  // 旧的"评"字标识与已删除的图标文件不得残留
  if (/aria-label="灵动云测评 LOGO"|<svg class="mark"|favicon\.svg|favicon-48x48/.test(p.html)) fail(`${p.f} 残留旧的"评"字标识或已删除的图标引用`);
}
let ok200 = 0;
for (const u of urls) { const r = await fetch(base + u, { redirect: 'manual' }); if (r.status === 200) ok200++; else fail(`HTTP ${r.status}：${u}`); await r.arrayBuffer(); }
{ const r = await fetch(base + '/no-such-page'); const b = await r.text(); if (r.status !== 404 || !b.includes('页面不存在')) fail('404 页面未正确返回'); }
info.http200 = `${ok200}/${urls.length}`;
server.close();

// 外部链接（可选，需联网）
if (online) {
  info.externalStatus = {};
  for (const u of external) { try { const r = await fetch(u, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 link-check' } }); info.externalStatus[u] = r.status; if (r.status >= 400) warn(`外部链接 ${r.status}：${u}`); await r.arrayBuffer(); } catch (e) { info.externalStatus[u] = 'ERR ' + e.message; warn(`外部链接无法访问：${u}`); } }
}

info.pages = { total: pages.length, indexable: indexable.length };
fs.writeFileSync(path.join(ROOT, '_build', 'check-result.json'), JSON.stringify({ fails, warns, info }, null, 2), 'utf8');
console.log(`页面 ${pages.length}（可收录 ${indexable.length}），内部链接 ${linkCount}，HTTP 200 ${info.http200}，sitemap ${info.sitemapUrls}`);
console.log(`相似页面对（>12%）：${JSON.stringify(info.similarPairs)}`);
console.log(`警告 ${warns.length}：`); for (const w of warns) console.log('  - ' + w);
console.log(`失败 ${fails.length}：`); for (const f of fails) console.log('  ✗ ' + f);
process.exit(fails.length ? 1 : 0);
