// vpn.lingdongyungw.com 客户端教程站：公共常量与页面模板
// 内部链接写成 href="@/xxx.html"，渲染时换成无扩展名的相对路径。
export const SITE = 'https://vpn.lingdongyungw.com';
export const MAIN = 'https://lingdongyungw.com';
export const REG = 'https://varnexa.lingdongaff.com/#/?code=PfgSERFW';
export const TODAY = '2026-12-18';
export const SITE_NAME = '梯子客户端教程';
export const ICON_V = 1;
export const NOTICE = '本站由个人站长运营，是第三方教程站，与文中任何客户端项目、任何机场品牌都没有隶属或认证关系。标明"推广链接"的按钮跳转后购买，本站可能获得佣金，价格不受影响。';

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const code = s => `<pre><code>${esc(s.trim())}</code></pre>`;
export const ext = (text, url) => `<a href="${url}" target="_blank" rel="noopener nofollow">${text}</a>`;
export const reg = (text, cls = 'btn primary') => `<a class="${cls}" href="${REG}" target="_blank" rel="sponsored nofollow noopener">${text}</a>`;

// 官方来源（2026-12-18 查阅）
export const SRC = {
  verge: ['Clash Verge Rev 代码仓库', 'https://github.com/clash-verge-rev/clash-verge-rev'],
  vergeDoc: ['Clash Verge Rev 官方文档', 'https://www.clashverge.dev/'],
  flclash: ['FlClash 代码仓库', 'https://github.com/chen08209/FlClash'],
  v2rayn: ['v2rayN 代码仓库', 'https://github.com/2dust/v2rayN'],
  v2raynWiki: ['v2rayN Wiki', 'https://github.com/2dust/v2rayN/wiki'],
  v2rayng: ['v2rayNG 代码仓库', 'https://github.com/2dust/v2rayNG'],
  mihomo: ['Mihomo 代码仓库', 'https://github.com/MetaCubeX/mihomo'],
  mihomoDoc: ['Mihomo 配置文档', 'https://wiki.metacubex.one/config/'],
  rocket: ['Shadowrocket App Store 页面', 'https://apps.apple.com/us/app/shadowrocket/id932747118'],
  cf: ['Cloudflare Speed Test', 'https://speed.cloudflare.com/'],
};

const NAV = [
  ['home', '首页', 'index.html'],
  ['verge', 'Clash Verge Rev', 'clash-verge-rev.html'],
  ['flclash', 'FlClash', 'flclash.html'],
  ['rocket', 'Shadowrocket', 'shadowrocket.html'],
  ['v2rayn', 'v2rayN', 'v2rayn.html'],
  ['os', '按系统', 'windows.html'],
  ['fix', '排错', 'troubleshooting.html'],
];
const FOOT = [
  ['客户端教程', [['Clash Verge Rev', 'clash-verge-rev.html'], ['FlClash', 'flclash.html'], ['Shadowrocket', 'shadowrocket.html'], ['v2rayN', 'v2rayn.html'], ['Mihomo 内核', 'mihomo.html']]],
  ['按系统', [['Windows', 'windows.html'], ['macOS', 'macos.html'], ['Android', 'android.html'], ['iPhone / iPad', 'ios.html'], ['Linux', 'linux.html']]],
  ['基础概念', [['订阅链接的导入与更新', 'subscription.html'], ['系统代理、TUN 与出站模式', 'proxy-modes.html'], ['DNS 与 fake-ip', 'dns.html'], ['下载来源与安装包校验', 'download-safety.html']]],
  ['帮助', [['按报错排查', 'troubleshooting.html'], ['常见问题', 'faq.html'], ['本站说明与推广披露', 'about.html']]],
];

export const cleanPath = p => p.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
export const canonical = p => SITE + '/' + cleanPath(p);
const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;

let MARK = '';
export const setMark = inner => { MARK = `<svg class="mark" viewBox="0 0 64 64" width="36" height="36" role="img" aria-label="${SITE_NAME} LOGO">${inner}</svg>`; };

export function render(page) {
  const root = page.absRoot ? '/' : '';
  const fix = html => html
    .replace(/href="@\/([^"#]*)(#[^"]*)?"/g, (m, p, hash) => `href="${(root + (/\.html$/.test(p) ? cleanPath(p) : p)) || './'}${hash || ''}"`)
    .replace(/@\//g, root);
  const url = canonical(page.path);
  const lds = [];
  if (page.crumb) lds.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['首页', 'index.html'], ...page.crumb].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: canonical(p) })) });
  for (const x of page.ld || []) lds.push(x);
  const crumb = page.crumb ? `<nav class="crumb wrap" aria-label="面包屑"><a href="@/index.html">首页</a>${page.crumb.map(([name], i) => ` › <span>${esc(name)}</span>`).join('')}</nav>` : '';
  return fix(`<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.desc)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="${page.type || 'website'}"><meta property="og:site_name" content="${SITE_NAME}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.desc)}">${page.noindex ? '' : `<meta property="og:url" content="${url}">`}<meta property="og:locale" content="zh_CN">
<meta name="twitter:card" content="summary">
<link rel="icon" href="@/favicon.ico?v=${ICON_V}" sizes="48x48">
<link rel="icon" href="@/favicon.svg?v=${ICON_V}" type="image/svg+xml">
<link rel="apple-touch-icon" href="@/apple-touch-icon.png?v=${ICON_V}" sizes="180x180">
<meta name="theme-color" content="#1557d6">
<link rel="stylesheet" href="@/assets/style.css">
${lds.map(ld).join('\n')}
</head><body>
<a class="skip" href="#main">跳到正文</a>
<div class="notice" role="note">${NOTICE}</div>
<header class="top"><div class="wrap bar">
<a class="logo" href="@/index.html" aria-label="${SITE_NAME}首页">${MARK}<span>${SITE_NAME}</span></a>
<nav class="nav" aria-label="主导航">${NAV.map(([k, name, p]) => `<a href="@/${p}"${page.nav === k ? ' class="on" aria-current="page"' : ''}>${name}</a>`).join('')}</nav>
<div class="acts"><a class="btn ghost" href="${MAIN}/">灵动云测评主站</a></div>
</div></header>
${crumb}
<main id="main">${page.body}</main>
<footer class="foot"><div class="wrap fgrid">
${FOOT.map(([h, links]) => `<nav aria-label="${h}"><h4>${h}</h4>${links.map(([n, p]) => `<a href="@/${p}">${n}</a>`).join('')}</nav>`).join('\n')}
</div><div class="wrap fine"><a class="logo" href="@/index.html">${MARK}<span>${SITE_NAME}</span></a>
<p>本站由个人站长运营，是第三方教程站，是<a href="${MAIN}/" style="display:inline">灵动云测评</a>的姊妹站。Clash Verge Rev、FlClash、Mihomo、v2rayN、Shadowrocket 等软件由各自的开发者提供，名称和商标归各自的权利人所有，本站与这些项目及任何机场品牌都没有隶属或认证关系。教程按 ${TODAY} 查阅的官方资料编写，软件界面可能随版本变化。请遵守你所在国家或地区的法律法规。</p></div></footer>
${(page.scripts || []).map(s => `<script src="@/${s}"></script>`).join('')}
</body></html>
`);
}

const link = ([name, href]) => href.startsWith('@/') ? `<a href="${href}">${name}</a>` : ext(name, href);
// 教程页通用外壳
export function guide({ path, nav, crumbName, title, desc, kw, h1, intro, body, sources = [], related = [], ld: extra = [] }) {
  return {
    path, nav, title, desc, kw, type: 'article', crumb: [[crumbName || h1, path]],
    ld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: h1, description: desc, datePublished: TODAY, dateModified: TODAY, inLanguage: 'zh-CN', author: { '@type': 'Organization', name: SITE_NAME, url: SITE + '/' }, publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE + '/' }, mainEntityOfPage: canonical(path) }, ...extra],
    body: `<div class="wrap prose"><article><h1>${h1}</h1>
<div class="meta">更新于 <time datetime="${TODAY}">${TODAY}</time> · 第三方教程 · 界面名称以你安装的版本为准</div>
${intro ? `<p>${intro}</p>` : ''}
${body}
${sources.length ? `<h2>资料来源</h2><ul class="src">${sources.map(s => `<li>${link(s)}</li>`).join('')}</ul>` : ''}
${related.length ? `<h2>相关教程</h2><ul>${related.map(s => `<li>${link(s)}</li>`).join('')}</ul>` : ''}
</article></div>`,
  };
}
