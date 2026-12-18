// 生成全站静态页面：node _build/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { SITE, SITE_NAME, CLEAN_URLS, TODAY, render, prose, canonical } from './lib.mjs';
import { home } from './home.mjs';
import { PAGES } from './pages.mjs';
import { ARTICLES_A } from './articles1.mjs';
import { ARTICLES_B } from './articles2.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (rel, text) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text, 'utf8'); };

const ARTICLES = [...ARTICLES_A, ...ARTICLES_B];
const link = ([name, href]) => href.startsWith('@/') ? `<a href="${href}">${name}</a>` : `<a href="${href}" target="_blank" rel="noopener nofollow">${name}</a>`;

function articlePage(a) {
  const p = `blog/${a.slug}.html`;
  return {
    path: p, nav: a.slug === 'airport-guide-2026-2027' ? 'guide' : 'blog', type: 'article',
    crumb: [['知识中心', 'blog/index.html'], [a.h1, p]],
    title: a.title, desc: a.desc, kw: a.kw, kw2: a.kw2, intent: '信息型文章',
    ld: [{
      '@context': 'https://schema.org', '@type': 'Article', headline: a.h1, description: a.desc,
      datePublished: a.pub, dateModified: a.upd, inLanguage: 'zh-CN',
      author: { '@type': 'Organization', name: SITE_NAME, url: SITE + '/' },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE + '/' },
      mainEntityOfPage: canonical(p),
    }],
    body: prose(`<article><h1>${a.h1}</h1>
<div class="meta">发布于 <time datetime="${a.pub}">${a.pub}</time> · 更新于 <time datetime="${a.upd}">${a.upd}</time> · 作者：${SITE_NAME}站长 · 第三方测评</div>
${a.body}
<h2>资料来源</h2><ul class="src">${a.sources.map(s => `<li>${link(s)}</li>`).join('')}</ul>
<h2>相关内容</h2><ul>${a.related.map(s => `<li>${link(s)}</li>`).join('')}</ul>
<p class="note">本文由第三方测评站撰写，本站含灵动云的推广链接。文中关于灵动云的数据来自站长实测或品牌方资料，已分别注明日期与局限。请遵守你所在地的法律法规。</p>
</article>`),
  };
}

const GROUPS = [
  ['年度选购指南', ['airport-guide-2026-2027', 'proxy-tool-evaluation-2027', 'yearly-vs-monthly-cost']],
  ['了解灵动云', ['lingdongyun-review', 'what-is-lingdongyun-vpn', 'lingdongyun-pricing-monthly-vs-yearly', 'lingdongyun-coupon']],
  ['客户端与工具', ['proxy-tools-and-clients', 'official-vs-third-party-clients', 'lingdongyun-clash-subscription', 'flclash-lingdongyun', 'device-setup-windows-mac-android-ios']],
  ['线路与技术', ['vpn-airport-guide', 'iepl-vs-iplc', 'native-ip-and-ip-quality']],
  ['使用场景与排障', ['ai-tools-and-remote-work-network', 'lingdongyun-troubleshooting']],
];
const bySlug = Object.fromEntries(ARTICLES.map(a => [a.slug, a]));
const blogIndex = {
  path: 'blog/index.html', nav: 'blog', crumb: [['知识中心', 'blog/index.html']],
  title: '灵动云网络知识中心｜机场选购、VPN、Clash 与专线技术专题',
  desc: `灵动云测评的网络知识中心：${ARTICLES.length} 篇原创专题，涵盖 2026–2027 年度机场选购、VPN 与机场的区别、Clash 与 FlClash、IEPL 与 IPLC 专线、IP 质量判断和故障排查。`,
  kw: '科学上网指南', kw2: ['网络知识中心', '梯子教程', '机场知识'], intent: '内容聚合',
  ld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: '灵动云测评网络知识中心', url: canonical('blog/index.html'), inLanguage: 'zh-CN' }],
  body: prose(`<h1>灵动云网络知识中心</h1><div class="meta">共 ${ARTICLES.length} 篇原创专题 · 页面更新于 ${TODAY}</div>
<p>这里的文章由本站撰写，解释选购机场、使用客户端和判断线路质量时会遇到的实际问题。涉及灵动云的数据都注明了来源、日期和局限。本站含灵动云的推广链接。</p>
${GROUPS.map(([g, slugs]) => `<h2>${g}</h2><div class="grid g2">${slugs.map(s => { const a = bySlug[s]; return `<div class="card"><h3><a href="@/blog/${a.slug}.html">${a.h1}</a></h3><p>${a.desc}</p><span class="when">更新于 ${a.upd}</span></div>`; }).join('')}</div>`).join('')}`, true),
};
for (const [, slugs] of GROUPS) for (const s of slugs) if (!bySlug[s]) throw new Error('未知文章 ' + s);
if (new Set(GROUPS.flatMap(g => g[1])).size !== ARTICLES.length) throw new Error('知识中心分组与文章数量不一致');

const pages = [home(ARTICLES), ...PAGES, blogIndex, ...ARTICLES.map(articlePage)];
for (const p of pages) out(p.path, render(p));

// 旧 URL 跳转（静态兜底，服务器端 301 见 .htaccess）
const REDIRECTS = [];
for (const [from, to] of REDIRECTS) {
  out(from, `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>页面已移动</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${canonical(to)}">
<meta http-equiv="refresh" content="0;url=${canonical(to)}">
</head><body><p>页面已移动到 <a href="${canonical(to)}">${canonical(to)}</a>。</p></body></html>
`);
}

// sitemap / robots
const indexable = pages.filter(p => !p.noindex);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map(p => `  <url><loc>${canonical(p.path)}</loc><lastmod>${p.upd || TODAY}</lastmod></url>`).join('\n')}
</urlset>
`);
out('robots.txt', `User-agent: *
Allow: /
Disallow: /_build/

Sitemap: ${SITE}/sitemap.xml
`);

// IndexNow 密钥文件（只生成一次）
let key = fs.readdirSync(ROOT).map(f => (f.match(/^([0-9a-f]{32})\.txt$/) || [])[1]).find(Boolean);
if (!key) { key = crypto.randomBytes(16).toString('hex'); out(key + '.txt', key); }

// Apache 规则：HTTPS、去 www、首页去 index.html、旧 URL 301、404
if (CLEAN_URLS) { try { fs.rmSync(path.join(ROOT, '.htaccess')); } catch {} } else out('.htaccess', `RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\\. [NC]
RewriteRule ^ https://lingdongyungw.com%{REQUEST_URI} [R=301,L]
RewriteCond %{THE_REQUEST} \\s/index\\.html[\\s?]
RewriteRule ^index\\.html$ / [R=301,L]
${REDIRECTS.map(([f, t]) => `Redirect 301 /${f} /${t}`).join('\n')}
ErrorDocument 404 /404.html
`);

// 关键词与 URL 映射
const strip = s => s.replace(/<[^>]+>/g, '');
const map = indexable.map(p => ({
  url: canonical(p.path), title: p.title,
  h1: strip((p.body.match(/<h1>([\s\S]*?)<\/h1>/) || [, ''])[1]),
  primaryKeyword: p.kw, secondaryKeywords: p.kw2 || [], intent: p.intent,
}));
fs.writeFileSync(path.join(ROOT, '_build', 'seo-keyword-map.json'), JSON.stringify(map, null, 2), 'utf8');
fs.writeFileSync(path.join(ROOT, '_build', 'urls.txt'), indexable.map(p => canonical(p.path)).join('\n') + '\n', 'utf8');

// 已被静态页面取代的旧文件
for (const f of ['data/records.js', 'assets/site.js']) { const full = path.join(ROOT, f); if (fs.existsSync(full)) fs.rmSync(full); }
try { fs.rmdirSync(path.join(ROOT, 'data')); } catch {}

console.log(`生成 ${pages.length} 个页面，其中 ${indexable.length} 个进入 sitemap；IndexNow key: ${key}`);
