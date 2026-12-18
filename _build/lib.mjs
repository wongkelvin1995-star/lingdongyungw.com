// 灵动云官网静态生成：公共常量、套餐数据与页面模板
// 站点定位：灵动云官方网站（2026-12-18 起）。"官网/官方"只针对灵动云品牌，
// 不得写成与 Clash、FlClash、Clash Verge Rev、Mihomo、Shadowrocket、V2rayN 等项目有合作、授权或认证关系。
// 内部链接统一写成 href="@/xxx.html"，渲染时按页面所在目录换算成相对路径。

export const SITE = 'https://lingdongyungw.com';
export const REG = 'https://varnexa.lingdongaff.com/#/?code=PfgSERFW';
export const TODAY = '2026-12-18';
export const PRICE_DATE = '2026-12-09';
export const BRAND = '灵动云';
export const SITE_NAME = '灵动云官网';
// Cloudflare Pages 会把 /x.html 重定向到 /x，所以对外 URL 统一用无扩展名形式。
// 换到保留 .html 的主机（如 Apache、Nginx 默认配置）时改为 false 再重新生成。
export const CLEAN_URLS = true;
export const NOTICE = '本站是灵动云官方网站。注册与购买按钮带有推广参数，价格不受影响；账号、订单与售后在灵动云用户中心办理。';

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// 注册链接带推广参数：必须带 sponsored 标注
export const reg = (text, cls = 'btn primary') => `<a class="${cls}" href="${REG}" target="_blank" rel="sponsored nofollow noopener">${text}</a>`;

// 灵动云的品牌标识卡片
export const brandChip = () => `<div class="brand-chip"><img src="@/assets/img/lingdongyun-logo.png" alt="灵动云（LingDongYun）品牌标识" width="188" height="191"><span><b>灵动云 LingDongYun</b><small>灵动云品牌标识</small></span></div>`;

// ---------- 套餐数据（核对日期见 PRICE_DATE） ----------
export const CYCLES = [
  { name: '月付', months: 1, disc: 1 },
  { name: '季付', months: 3, disc: 0.95 },
  { name: '半年付', months: 6, disc: 0.9 },
  { name: '年付', months: 12, disc: 0.85 },
  { name: '两年付', months: 24, disc: 0.8 },
  { name: '三年付', months: 36, disc: 0.75 },
];
export const PLANS = [
  { name: '拂风', gb: 100, monthly: 20 },
  { name: '驭浪', gb: 300, monthly: 50 },
  { name: '破晓', gb: 700, monthly: 100 },
  { name: '凌霄', gb: 1500, monthly: 180 },
];
export const COUPON = { code: 'ld888', rate: 0.8 };
export const CHUANYUN = { name: '穿云', yearly: 99, gb: 70, days: 30 };
export const PACKS = [
  { name: '闲云', gb: 150, price: 199 },
  { name: '惊云', gb: 400, price: 499 },
  { name: '飞云', gb: 800, price: 899 },
];
export const SUB_THRESHOLD = 200; // 第三方订阅申请门槛：年付且实付金额（元）

const r2 = x => Math.round(x * 100 + 1e-7) / 100;
export const money = x => '¥' + String(r2(x));
export const total = (plan, cyc, rate = 1) => r2(plan.monthly * cyc.months * cyc.disc * rate);
export const perMonth = (plan, cyc, rate = 1) => r2(total(plan, cyc, rate) / cyc.months);
export const yearly = CYCLES[3];

export function priceTable(rate = 1) {
  const head = '<thead><tr><th>套餐</th>' + CYCLES.map(c => `<th>${c.name}<br><span class="th-sub">一次付 ${c.months} 个月</span></th>`).join('') + '</tr></thead>';
  const rows = PLANS.map(p => `<tr><td><b>${p.name}</b><br>${p.gb} GB/月</td>` + CYCLES.map(c =>
    `<td>${money(total(p, c, rate))}<small>${c.months === 1 ? '按月付款' : '折合 ' + money(perMonth(p, c, rate)) + '/月'}</small></td>`).join('') + '</tr>').join('');
  return `<div class="tw"><table>${head}<tbody>${rows}</tbody></table></div>`;
}

// ---------- 导航 ----------
// 站点标识：灵动云品牌星形图标，favicon 为同一图形。ICON_V 用于刷新浏览器的图标缓存，换图标时加 1。
export const ICON_V = 4;
export const LOGO_SIZE = 'width="36" height="36"';
export const LOGO = `<img class="mark" src="@/assets/img/lingdongyun-logo.png" alt="灵动云品牌图标" ${LOGO_SIZE}>`;
const NAV = [
  ['home', '首页', 'index.html'],
  ['pricing', '套餐价格', 'pricing.html'],
  ['clients', '客户端', 'clients.html'],
  ['guide', '选购指南', 'blog/airport-guide-2026-2027.html'],
  ['blog', '知识中心', 'blog/index.html'],
  ['verify', '节点线路', 'nodes.html'],
  ['help', '帮助中心', 'faq.html'],
];
const FOOT = [
  ['套餐与订阅', [['套餐价格', 'pricing.html'], ['订阅申请条件', 'subscription.html'], ['优惠码说明', 'blog/lingdongyun-coupon.html'], ['退款怎么申请', 'refund.html']]],
  ['客户端与教程', [['客户端获取方式', 'download.html'], ['第三方客户端兼容', 'clients.html'], ['使用教程', 'guide.html'], ['在线网络速测', 'speedtest.html']]],
  ['知识中心', [['全部专题文章', 'blog/index.html'], ['2026–2027 年度机场选购指南', 'blog/airport-guide-2026-2027.html'], ['灵动云怎么样', 'blog/lingdongyun-review.html'], ['故障排查指南', 'blog/lingdongyun-troubleshooting.html']]],
  ['实测与验证', [['节点地区与线路', 'nodes.html'], ['IP 质量与验证资料', 'verify.html'], ['实测记录', 'records.html'], ['可用性快照', 'status.html'], ['更新记录', 'announcements.html']]],
  ['关于本站', [['关于本站', 'about.html'], ['常见问题', 'faq.html'], ['灵动云客服渠道', 'contact.html'], ['使用条款', 'terms.html'], ['隐私政策', 'privacy.html']]],
];

// 对外 URL 路径：CLEAN_URLS 时去掉 .html，index.html 归到目录
export const cleanPath = p => !CLEAN_URLS
  ? (p === 'index.html' ? '' : p)
  : p.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
export const canonical = path => SITE + '/' + cleanPath(path);
const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;

export const WEBSITE = {
  '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website',
  name: SITE_NAME, url: SITE + '/', inLanguage: 'zh-CN',
  description: '灵动云官方网站：套餐价格、客户端获取方式、节点与线路说明、订阅申请条件和带日期的实测记录。',
  image: SITE + '/icon-512.png',
};

// page: { path, title, desc, body, crumb?, nav?, ld?, type?, noindex?, scripts?, absRoot? }
export function render(page) {
  const depth = page.path.split('/').length - 1;
  const root = page.absRoot ? '/' : '../'.repeat(depth);
  const fix = html => html
    .replace(/href="@\/([^"#]*)(#[^"]*)?"/g, (m, p, hash) => {
      const c = /\.html$/.test(p) ? cleanPath(p) : p;
      return `href="${(root + c) || './'}${hash || ''}"`;
    })
    .replace(/@\//g, root);
  const url = canonical(page.path);
  const lds = [];
  if (page.crumb) {
    const items = [['首页', 'index.html'], ...page.crumb];
    lds.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: canonical(p) })) });
  }
  for (const x of page.ld || []) lds.push(x);
  const crumb = page.crumb ? `<nav class="crumb wrap" aria-label="面包屑"><a href="@/index.html">首页</a>${page.crumb.map(([name, p], i) => i === page.crumb.length - 1 ? ` › <span>${esc(name)}</span>` : ` › <a href="@/${p}">${esc(name)}</a>`).join('')}</nav>` : '';
  const head = `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.desc)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="${page.type || 'website'}"><meta property="og:site_name" content="${SITE_NAME}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.desc)}">${page.noindex ? '' : `<meta property="og:url" content="${url}">`}<meta property="og:locale" content="zh_CN">
<meta name="twitter:card" content="summary">
<link rel="icon" href="@/favicon.ico?v=${ICON_V}" sizes="48x48">
<link rel="icon" href="@/favicon-32x32.png?v=${ICON_V}" type="image/png" sizes="32x32">
<link rel="icon" href="@/favicon-16x16.png?v=${ICON_V}" type="image/png" sizes="16x16">
<link rel="apple-touch-icon" href="@/apple-touch-icon.png?v=${ICON_V}" sizes="180x180">
<link rel="manifest" href="@/site.webmanifest">
<meta name="theme-color" content="#1557d6">
<link rel="stylesheet" href="@/assets/style.css">
<link rel="preload" as="image" href="@/assets/img/bg-sky.webp" type="image/webp">
${lds.map(ld).join('\n')}
${page.headExtra || ''}</head><body class="sky${page.bodyClass ? ' ' + page.bodyClass : ''}">
${page.bodyStart || ''}<a class="skip" href="#main">跳到正文</a>
<div class="notice" role="note">${NOTICE}</div>
<header class="top"><div class="wrap bar">
<a class="logo" href="@/index.html" aria-label="${SITE_NAME}首页" title="返回${SITE_NAME}首页">${LOGO}<span>${SITE_NAME}</span></a>
<nav class="nav" aria-label="主导航">${NAV.map(([k, name, p]) => `<a href="@/${p}"${page.nav === k ? ' class="on" aria-current="page"' : ''}>${name}</a>`).join('')}</nav>
<div class="acts"><a class="btn ghost" href="@/pricing.html">查看套餐</a>${reg('立即注册')}</div>
</div></header>
${crumb}
<main id="main">${page.body}</main>
<footer class="foot"><div class="wrap fgrid fgrid5">
${FOOT.map(([h, links]) => `<nav aria-label="${h}"><h4>${h}</h4>${links.map(([n, p]) => `<a href="@/${p}">${n}</a>`).join('')}</nav>`).join('\n')}
</div><div class="wrap fine"><a class="logo" href="@/index.html">${LOGO}<span>${SITE_NAME}</span></a>
<p>本站是灵动云官方网站。价格与资料核对于 ${PRICE_DATE}，页面更新于 ${TODAY}，实际以灵动云结算页为准。测试数据是特定时间和条件下的结果，速度与可用性不作保证。Clash、FlClash、Shadowrocket 等第三方客户端是各自开发者的产品，不是灵动云开发的，灵动云与它们没有合作或认证关系。请遵守你所在国家或地区的法律法规。</p></div></footer>
${(page.scripts || []).map(s => `<script src="@/${s}"></script>`).join('')}
</body></html>
`;
  return fix(head);
}

export function prose(inner, wide) {
  return `<div class="wrap prose"${wide ? ' style="max-width:1120px"' : ''}>${inner}</div>`;
}
