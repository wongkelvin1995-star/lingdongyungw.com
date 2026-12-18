// vpn.lingdongyungw.com「灵动云使用手册（非官方）」：常量与文档式模板
// 套餐数据直接取主站的定义，保证两站价格一致。
export { PLANS, CYCLES, CHUANYUN, PACKS, COUPON, SUB_THRESHOLD, PRICE_DATE, money, total, perMonth, yearly } from '../../_build/lib.mjs';
import { PRICE_DATE as PRICE_DATE_TEXT } from '../../_build/lib.mjs';

export const SITE = 'https://vpn.lingdongyungw.com';
export const MAIN = 'https://lingdongyungw.com';
export const REG = 'https://varnexa.lingdongaff.com/#/?code=PfgSERFW';
export const TODAY = '2026-12-18';
export const SITE_NAME = '灵动云使用手册';
export const ICON_V = 1;
export const NOTICE = '非官方手册：本站由个人站长运营，是第三方整理的灵动云使用说明，不是灵动云官方网站，不处理售后。标明"推广链接"的按钮跳转后购买，本站可能获得佣金，价格不受影响。';

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const ext = (text, url) => `<a href="${url}" target="_blank" rel="noopener nofollow">${text}</a>`;
export const main = (text, p = '') => `<a href="${MAIN}/${p}">${text}</a>`;
export const reg = (text, cls = 'btn') => `<a class="${cls}" href="${REG}" target="_blank" rel="sponsored nofollow noopener">${text}</a>`;
export const tip = (title, html) => `<div class="call tip"><b class="t">${title}</b>${html}</div>`;
export const warn = (title, html) => `<div class="call warn"><b class="t">${title}</b>${html}</div>`;
export const steps = items => `<ol class="steps">${items.map(([t, d]) => `<li><b>${t}</b>${d}</li>`).join('')}</ol>`;

// 站点标识：靛紫色圆角方块里的一本翻开的书（本站自己的图形）
export const MARK_INNER = '<rect width="64" height="64" rx="15" fill="#5a3fd6"/><path d="M32 20C27 17 21 16 16 17v27c5-1 11 0 16 3 5-3 11-4 16-3V17c-5-1-11 0-16 3z" fill="none" stroke="#fff" stroke-width="3.2" stroke-linejoin="round"/><path d="M32 20v27" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>';
const MARK = `<svg viewBox="0 0 64 64" role="img" aria-label="${SITE_NAME} LOGO">${MARK_INNER}</svg>`;

// 目录：[分组, [[key, 标题, 文件]]]
export const TOC = [
  ['开始使用', [['home', '手册首页', 'index.html'], ['start', '注册与选套餐', 'start.html'], ['install', '安装官方客户端', 'install.html'], ['ios', 'iPhone 与 iPad', 'ios.html']]],
  ['日常使用', [['nodes', '选节点与连接', 'nodes.html'], ['traffic', '流量怎么算', 'traffic.html'], ['renew', '续费、升级与优惠码', 'renew.html'], ['scenes', '按用途设置', 'scenarios.html']]],
  ['进阶', [['third', '第三方客户端与订阅', 'third-party.html']]],
  ['帮助', [['fix', '故障速查', 'fix.html'], ['safe', '账号与安全', 'security.html'], ['faq', '常见问题', 'faq.html'], ['gloss', '术语表', 'glossary.html'], ['about', '关于本手册', 'about.html']]],
];
export const ORDER = TOC.flatMap(([, list]) => list);

export const cleanPath = p => p.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
export const canonical = p => SITE + '/' + cleanPath(p);
const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
const sideNav = cur => TOC.map(([g, list]) => `<h2>${g}</h2>${list.map(([k, name, p]) => `<a href="@/${p}"${k === cur ? ' class="on" aria-current="page"' : ''}>${name}</a>`).join('')}`).join('');

// page: { key, path, title, desc, kw, h1, lead, body, ld?, noindex?, absRoot?, raw? }
export function render(page) {
  const root = page.absRoot ? '/' : '';
  const fix = html => html
    .replace(/href="@\/([^"#]*)(#[^"]*)?"/g, (m, p, hash) => `href="${(root + (/\.html$/.test(p) ? cleanPath(p) : p)) || './'}${hash || ''}"`)
    .replace(/@\//g, root);
  const url = canonical(page.path);
  const i = ORDER.findIndex(([k]) => k === page.key);
  const prev = i > 0 ? ORDER[i - 1] : null, next = i >= 0 && i < ORDER.length - 1 ? ORDER[i + 1] : null;
  const lds = [];
  if (page.key !== 'home' && !page.noindex) lds.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '手册首页', item: canonical('index.html') }, { '@type': 'ListItem', position: 2, name: page.h1, item: url }] });
  if (page.article !== false && !page.noindex && page.key !== 'home') lds.push({ '@context': 'https://schema.org', '@type': 'Article', headline: page.h1, description: page.desc, datePublished: TODAY, dateModified: TODAY, inLanguage: 'zh-CN', author: { '@type': 'Organization', name: SITE_NAME + '（非官方）', url: SITE + '/' }, publisher: { '@type': 'Organization', name: SITE_NAME + '（非官方）', url: SITE + '/' }, mainEntityOfPage: url });
  for (const x of page.ld || []) lds.push(x);
  const inner = page.raw ? page.body : `<div class="crumb"><a href="@/index.html">手册首页</a> › ${esc(page.h1)}</div>
<h1>${page.h1}</h1>${page.lead ? `<p class="lead">${page.lead}</p>` : ''}
<div class="meta">非官方手册 · 更新于 <time datetime="${TODAY}">${TODAY}</time> · 以灵动云官网和客服的说明为准</div>
${page.body}
${prev || next ? `<nav class="pager" aria-label="上一篇和下一篇">${prev ? `<a href="@/${prev[2]}"><small>上一篇</small><b>‹ ${prev[1]}</b></a>` : '<span></span>'}${next ? `<a class="next" href="@/${next[2]}"><small>下一篇</small><b>${next[1]} ›</b></a>` : '<span></span>'}</nav>` : ''}`;
  return fix(`<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.desc)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="${page.key === 'home' ? 'website' : 'article'}"><meta property="og:site_name" content="${SITE_NAME}（非官方）"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.desc)}">${page.noindex ? '' : `<meta property="og:url" content="${url}">`}<meta property="og:locale" content="zh_CN">
<meta name="twitter:card" content="summary">
<link rel="icon" href="@/favicon.ico?v=${ICON_V}" sizes="48x48">
<link rel="icon" href="@/favicon.svg?v=${ICON_V}" type="image/svg+xml">
<link rel="apple-touch-icon" href="@/apple-touch-icon.png?v=${ICON_V}" sizes="180x180">
<meta name="theme-color" content="#5a3fd6">
<link rel="stylesheet" href="@/assets/handbook.css">
${lds.map(ld).join('\n')}
</head><body>
<a class="skip" href="#main">跳到正文</a>
<div class="notice" role="note">${NOTICE}</div>
<header class="top"><div class="in">
<a class="brand" href="@/index.html" aria-label="${SITE_NAME}首页" title="返回手册首页">${MARK}<span>${SITE_NAME}</span><small>非官方</small></a>
<span class="sp"></span><a class="lk" href="@/fix.html">故障速查</a><a class="lk" href="@/faq.html">常见问题</a>
${reg('去灵动云注册（推广链接）', 'btn sm')}
</div></header>
<div class="side-m"><details><summary>手册目录</summary><nav aria-label="手册目录（移动端）">${sideNav(page.key)}</nav></details></div>
<div class="shell">
<aside class="side"><nav aria-label="手册目录">${sideNav(page.key)}</nav></aside>
<main id="main"><div class="doc">${inner}</div></main>
</div>
<footer class="foot"><div class="in">
<p><b>${SITE_NAME}（非官方）</b> · 本站由个人站长运营，是第三方整理的使用说明，与灵动云品牌方无隶属关系，"灵动云"名称与标识归其权利人所有。本站不提供客户端下载，不处理售后和退款。</p>
<p>套餐与政策资料核对于 ${PRICE_DATE_TEXT}，实测数据来自<a href="${MAIN}/records">灵动云测评的实测记录</a>，均以灵动云官网和客服的说明为准。请遵守你所在国家或地区的法律法规。 <a href="@/about.html">关于本手册与推广披露</a></p>
</div></footer>
</body></html>
`);
}