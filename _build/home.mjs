import { experienceSection, faqSection, ctaSection, homeFaqLd } from './homefaq.mjs';
import { SITE, TODAY, PRICE_DATE, PLANS, CYCLES, CHUANYUN, COUPON, SUB_THRESHOLD, WEBSITE, SITE_NAME, LOGO, LOGO_SIZE, money, total, perMonth, yearly, reg, brandChip } from './lib.mjs';

export function home(articles) {
  const fu = PLANS[0];
  const fuYear = total(fu, yearly), fuYearPm = perMonth(fu, yearly);
  const cyPm = money(CHUANYUN.yearly / 12);
  const latest = articles.slice(0, 6);

  const compareRows = PLANS.map(p => {
    const y = total(p, yearly);
    return `<tr><td><b>${p.name}</b></td><td>${p.gb} GB</td><td>月 / 季 / 半年 / 年 / 两年 / 三年</td><td>${money(p.monthly)}</td><td>${money(y)}<small>折合 ${money(perMonth(p, yearly))}/月</small></td><td>IEPL</td><td>1x</td><td>不限台数</td><td>${y >= SUB_THRESHOLD ? '年付原价达到门槛' : '未达门槛'}</td></tr>`;
  }).join('') +
    `<tr><td><b>${CHUANYUN.name}</b></td><td>${CHUANYUN.gb} GB / ${CHUANYUN.days} 天</td><td>仅年付</td><td>无月付</td><td>${money(CHUANYUN.yearly)}<small>折合 ${cyPm}/月</small></td><td>IPLC</td><td>1x</td><td>不限台数</td><td>未达门槛</td></tr>`;

  const body = `
<section class="hero has-brand"><div class="wrap"><div class="hero-text"><span class="tag">灵动云官方网站 · 更新于 ${TODAY}</span>
<h1>2026–2027 灵动云官网｜年度机场选购指南与 VPN 梯子知识中心</h1>
<h2 class="hero-sub">科学上网、Clash 订阅、跨境网络连接与多设备梯子工具的一站式参考</h2>
<p>灵动云（LingDongYun）是 2026 年 7 月成立的网络加速服务品牌。这里是灵动云官方网站，提供全部套餐的实付价格、官方客户端的获取方式、节点与专线说明、第三方订阅的申请条件，以及带日期的实测数据。</p>
<div class="row"><a class="btn primary lg" href="@/pricing.html">查看套餐价格 ›</a>${reg('前往灵动云注册（推广链接）', 'btn lg')}</div></div>
<div class="hero-art"><div class="ring"><img src="@/assets/img/lingdongyun-logo.png" alt="灵动云（LingDongYun）品牌标识" width="188" height="191"></div><p><b>灵动云 LingDongYun</b><br>IEPL / IPLC 专线网络加速服务 · 2026 年 7 月成立</p></div>
</div></section>

<section id="intro"><div class="wrap"><h2>灵动云是什么，本站能帮你弄清什么</h2><p class="sub">搜索"灵动云"的人，通常想先弄清下面四件事。</p>
<div class="grid g2">
<div class="card"><h3>服务内容</h3><p>灵动云提供基于 IEPL 与 IPLC 专线的跨境网络加速，也就是常说的机场或 VPN 梯子服务。共 60 个节点，分布在香港、台湾、日本、新加坡和美国，全部按 1 倍流量计费。优点和不足见<a href="@/blog/lingdongyun-review.html">灵动云怎么样</a>。</p></div>
<div class="card"><h3>价格</h3><p>周期套餐月付 ${money(fu.monthly)} 起（拂风，${fu.gb} GB/月）。年付一次付 ${money(fuYear)}，折合 ${money(fuYearPm)}/月。完整六种周期见<a href="@/pricing.html">套餐价格</a>。</p></div>
<div class="card"><h3>怎么用</h3><p>默认通过灵动云官方客户端使用，支持 Windows、macOS 和 Android，登录账号即可连接；iOS 使用 Nextin 客户端。安装包只在登录后的灵动云用户中心提供，本站页面不放安装包，获取方式见<a href="@/download.html">客户端获取方式</a>。</p></div>
<div class="card"><h3>能不能用 Clash</h3><p>第三方订阅链接需要申请：年付且实付满 ${money(SUB_THRESHOLD)} 的用户可以向客服申请，资格由客服确认。条件见<a href="@/subscription.html">订阅申请条件</a>。</p></div>
</div></div></section>

<section class="alt" id="lowest"><div class="wrap"><h2>最低价格与年付折月</h2><p class="sub">折月价只是换算结果，下面每一项都写明了实际付款周期和金额。价格核对于 ${PRICE_DATE}。</p>
<div class="grid g3">
<div class="card"><h3>拂风 · 月付</h3><div class="price">${money(fu.monthly)}<small> /月</small></div><ul class="tick"><li>每次付 ${money(fu.monthly)}，使用 1 个月</li><li>${fu.gb} GB/月，IEPL 专线</li><li>适合第一次使用时先试</li></ul><a class="btn" href="@/pricing.html">查看全部周期</a></div>
<div class="card hl"><h3>拂风 · 年付</h3><div class="price">${money(fuYear)}<small> /年</small></div><ul class="tick"><li>一次付 ${money(fuYear)}，使用 12 个月</li><li>折合 ${money(fuYearPm)}/月，不能按月单独购买</li><li>${fu.gb} GB/月，每月重置</li></ul>${reg('前往购买（推广链接）')}</div>
<div class="card"><h3>穿云 · 年付小流量</h3><div class="price">${money(CHUANYUN.yearly)}<small> /年</small></div><ul class="tick"><li>一次付 ${money(CHUANYUN.yearly)}，使用 12 个月</li><li>折合 ${cyPm}/月，仅有年付</li><li>每 ${CHUANYUN.days} 天刷新 ${CHUANYUN.gb} GB，IPLC 专线</li></ul><a class="btn" href="@/pricing.html#chuanyun">查看详情</a></div>
</div></div></section>

<section id="advantages"><div class="wrap"><h2>灵动云的核心特点</h2><p class="sub">以下是可以对照套餐资料和实测记录核实的事实。不足之处见<a href="@/blog/lingdongyun-review.html">灵动云怎么样</a>。</p>
<div class="grid g3">
<div class="card feat"><div class="ic">≋</div><h3>IEPL / IPLC 专线</h3><p>周期套餐为 IEPL 专线加 BGP 调度，穿云为 IPLC 专线。</p></div>
<div class="card feat"><div class="ic">◎</div><h3>60 节点 · 5 个地区</h3><p>香港 20 个，台湾、日本、新加坡、美国各 10 个。</p></div>
<div class="card feat"><div class="ic">×1</div><h3>全节点 1 倍计费</h3><p>没有高倍率节点，用多少流量就扣多少。</p></div>
<div class="card feat"><div class="ic">▭</div><h3>不限同时在线设备数</h3><p>设备数量不设上限，流量仍按套餐额度计算。</p></div>
<div class="card feat"><div class="ic">⌂</div><h3>官方客户端</h3><p>Windows、macOS、Android 登录即用，无需手动导入配置。</p></div>
<div class="card feat"><div class="ic">≡</div><h3>带日期的实测</h3><p>本站的测试注明日期、条件和局限，表现不好的结果同样写出。</p></div>
</div></div></section>

<section class="alt" id="annual-guide"><div class="wrap"><h2>2026–2027 年度机场选购指南</h2><p class="sub">这是一份选购方法，不是排行榜。本站是灵动云自己的站点，由一家服务商给同行排名没有公信力，所以不做机场排名。</p>
<p>选机场时值得逐项核对的是：线路类型是否写明、流量倍率是否统一、晚高峰是否有带日期的测试、长周期预付的风险，以及客户端和订阅的获取条件。每一项怎么查、怎么判断，写在<a href="@/blog/airport-guide-2026-2027.html">2026–2027 年度机场推荐：如何选择适合自己的网络服务</a>里；评估工具本身的标准见<a href="@/blog/proxy-tool-evaluation-2027.html">2027 年度梯子工具选购与评估标准</a>。</p></div></section>

<section id="vpn"><div class="wrap"><h2>VPN 与科学上网服务介绍</h2><p class="sub">"机场""VPN""梯子"说的常常是同一类服务，但技术上并不相同。</p>
<div class="grid g3">
<div class="card"><h3>灵动云 VPN 是什么</h3><p>灵动云属于代理订阅类的网络加速服务，通过客户端按规则分流流量。</p><a href="@/blog/what-is-lingdongyun-vpn.html">阅读服务与使用指南 ›</a></div>
<div class="card"><h3>机场与传统 VPN 的区别</h3><p>两者在协议、分流方式和客户端上都有差别，适用场景也不同。</p><a href="@/blog/vpn-airport-guide.html">阅读区别说明 ›</a></div>
<div class="card"><h3>梯子工具怎么分类</h3><p>内核、图形客户端和订阅是三个层次，分清后选工具会容易很多。</p><a href="@/blog/proxy-tools-and-clients.html">阅读分类指南 ›</a></div>
</div></div></section>

<section class="alt" id="plans"><div class="wrap"><h2>灵动云全系列套餐比较</h2><p class="sub">年付一栏上面是实际付款金额，下面是折算到每月的价格。六种周期的完整价格见<a href="@/pricing.html">套餐价格页</a>。</p>
<div class="tw"><table><thead><tr><th>套餐</th><th>每月流量</th><th>计费周期</th><th>月付价</th><th>年付实付</th><th>线路</th><th>倍率</th><th>设备</th><th>第三方订阅申请</th></tr></thead><tbody>${compareRows}</tbody></table></div>
<p class="note">优惠码 ${COUPON.code} 适用于拂风、驭浪、破晓、凌霄四档，不适用于穿云和不限时流量包。"第三方订阅申请"按年付原价实付金额对照 ${money(SUB_THRESHOLD)} 门槛列出，使用优惠码后实付低于门槛的情况以客服确认为准。另有不限时流量包和至尊私人定制，见套餐价格页。</p></div></section>

<section id="lines"><div class="wrap"><h2>IEPL 与 IPLC 专线技术介绍</h2><p class="sub">两者都是运营商提供的跨境专线，流量不经过公共互联网的国际出口。</p>
<p>IPLC 是传统的点对点国际专线，IEPL 是基于以太网的国际专线，对使用者来说，两者的共同点是路径固定、晚高峰受公网拥堵的影响较小。灵动云的周期套餐使用 IEPL 专线并配合 BGP 调度，穿云使用 IPLC 专线。专线不等于不会波动：出口带宽和落地机房同样影响速度。两种专线的区别和判断方法见<a href="@/blog/iepl-vs-iplc.html">IEPL 与 IPLC 专线有什么区别</a>。</p></div></section>

<section class="alt" id="nodes"><div class="wrap"><h2>节点地区及网络连接说明</h2><p class="sub">下表的延迟来自 2026-11-29 晚高峰的一次本站实测，不代表长期表现。</p>
<div class="tw"><table><thead><tr><th>地区</th><th>节点数</th><th>平均延迟</th><th>最低</th><th>最高</th></tr></thead><tbody><tr><td>新加坡</td><td>10</td><td>11.7 ms</td><td>10 ms</td><td>18 ms</td></tr><tr><td>香港</td><td>20</td><td>27.1 ms</td><td>26 ms</td><td>29 ms</td></tr><tr><td>台湾</td><td>10</td><td>36.6 ms</td><td>34 ms</td><td>39 ms</td></tr><tr><td>日本</td><td>10</td><td>48.8 ms</td><td>46 ms</td><td>52 ms</td></tr><tr><td>美国</td><td>10</td><td>99.5 ms</td><td>96 ms</td><td>103 ms</td></tr></tbody></table></div>
<p>各地区适合的用途和选节点的方法见<a href="@/nodes.html">节点地区与线路说明</a>，原始读数见<a href="@/records.html">实测记录</a>。</p></div></section>

<section id="ip-quality"><div class="wrap"><h2>原生 IP 与 IP 质量检测说明</h2><p class="sub">本站只写实际测过的数据，没有测过的项目不写结论。</p>
<p>目前已公开的 IP 样本只有一条：2026-11-10 测试的日本5 节点，出口位于日本千叶县船桥市，自治系统号为 AS45691。各节点的 IP 类型和风险检测结果本站尚未测试，因此不对"原生 IP"比例或解锁率下任何结论。已测和未测的项目列在<a href="@/verify.html">IP 质量与验证资料</a>，判断方法见<a href="@/blog/native-ip-and-ip-quality.html">原生 IP 与 IP 纯净度应该如何判断</a>。</p></div></section>

<section class="alt" id="clients"><div class="wrap"><h2>官方客户端与第三方工具兼容性</h2><p class="sub">灵动云默认通过官方客户端提供服务；第三方客户端需要先取得订阅链接。</p>
<div class="tw"><table><thead><tr><th>客户端</th><th>支持系统</th><th>使用条件</th></tr></thead><tbody>
<tr><td><b>灵动云官方客户端</b></td><td>Windows、macOS、Android</td><td>所有套餐，登录账号即可</td></tr>
<tr><td><b>Nextin</b>（iOS）</td><td>iPhone、iPad</td><td>联系客服获取使用方式</td></tr>
<tr><td>Clash 系客户端（FlClash、Clash Verge Rev、Mihomo）</td><td>Windows、macOS、Android、Linux</td><td>需取得订阅链接</td></tr>
<tr><td>Shadowrocket</td><td>iPhone、iPad</td><td>需取得订阅链接</td></tr>
<tr><td>V2rayN</td><td>Windows 等</td><td>尚未列入已确认的兼容清单</td></tr>
</tbody></table></div>
<p>每个客户端的安装来源、订阅资格和常见问题见<a href="@/clients.html">第三方客户端兼容中心</a>；两类客户端的差别见<a href="@/blog/official-vs-third-party-clients.html">官方客户端与第三方客户端有什么区别</a>。</p></div></section>

<section id="clash"><div class="wrap"><h2>Clash 与 FlClash 专题</h2><p class="sub">FlClash 等是独立的开源项目，不是灵动云开发的，与灵动云没有合作或认证关系。</p>
<div class="grid g2">
<div class="card"><h3>灵动云 Clash 订阅兼容性与申请说明</h3><p>谁可以申请订阅链接、怎么申请、拿到后如何导入 Clash 系客户端。</p><a href="@/blog/lingdongyun-clash-subscription.html">阅读申请说明 ›</a></div>
<div class="card"><h3>FlClash 与灵动云的客户端兼容性指南</h3><p>FlClash 的安装来源、导入步骤，以及 TUN、系统代理等常见设置。</p><a href="@/blog/flclash-lingdongyun.html">阅读兼容性指南 ›</a></div>
</div></div></section>

<section class="alt" id="devices"><div class="wrap"><h2>Windows、macOS、Android、iOS 设备支持</h2><p class="sub">四个平台都可以使用，同一账号不限同时在线的设备数量。</p>
<div class="grid g4">
<div class="card"><h3>Windows</h3><p>官方客户端，登录即用。</p></div>
<div class="card"><h3>macOS</h3><p>官方客户端，登录即用。</p></div>
<div class="card"><h3>Android</h3><p>官方客户端，登录即用。</p></div>
<div class="card"><h3>iOS</h3><p>使用 Nextin，获取方式联系客服。</p></div>
</div>
<p style="margin-top:20px">安装包只在登录后的用户中心提供，见<a href="@/download.html">客户端下载</a>。各系统的连接步骤见<a href="@/blog/device-setup-windows-mac-android-ios.html">Windows、Mac、安卓及 iPhone 网络连接指南</a>。</p></div></section>

<section id="scenarios"><div class="wrap"><h2>AI 工具、影音及跨境办公使用场景</h2><p class="sub">不同用途看重的指标不一样，先想清楚用途再选节点和套餐。</p>
<div class="grid g3">
<div class="card"><h3>AI 工具</h3><p>看重出口地区是否稳定、IP 是否频繁变化。能连通不等于账号和付费功能一定可用。</p></div>
<div class="card"><h3>影音</h3><p>看重下载带宽和流量额度。高清视频耗流量快，按每月用量选套餐。</p></div>
<div class="card"><h3>跨境办公</h3><p>视频会议看重上传速度和抖动。本站的一次实测中，日本5 节点上传只有 2.17 Mbps，这类场景请先自己测。</p></div>
</div>
<p style="margin-top:20px">更完整的取舍方法见<a href="@/blog/ai-tools-and-remote-work-network.html">AI 工具与跨境办公网络如何选择</a>。</p></div></section>

<section class="alt" id="subscription"><div class="wrap"><h2>第三方订阅资格与申请政策</h2><p class="sub">不是所有套餐都能获得第三方订阅链接。</p>
<ul><li>灵动云默认通过官方客户端提供服务，官方客户端对所有套餐开放。</li><li>年付且实付金额达到 ${money(SUB_THRESHOLD)} 的用户，可以向客服申请专属订阅链接。</li><li>是否符合资格，由客服根据订单确认。</li><li>订阅链接仅限本人使用，请勿外传。</li></ul>
<p>以上政策核对于 ${PRICE_DATE}，如有调整，以结算页与灵动云客服的答复为准。完整条件与申请步骤见<a href="@/subscription.html">订阅申请条件</a>。</p></div></section>

<section id="articles"><div class="wrap"><h2>最新原创网络知识文章</h2><p class="sub">全部 ${articles.length} 篇专题见<a href="@/blog/index.html">知识中心</a>。</p>
<div class="grid g3">${latest.map(a => `<div class="card"><h3><a href="@/blog/${a.slug}.html">${a.h1}</a></h3><p>${a.desc}</p><span class="when">更新于 ${a.upd}</span></div>`).join('')}</div></div></section>

<section class="alt" id="notice"><div class="wrap"><h2>政策变动记录与可用性快照</h2><p class="sub">这两页是核对记录与实测快照，不是实时监控；与账户相关的通知以灵动云用户中心为准。</p>
<div class="grid g2">
<div class="card"><h3>更新记录</h3><p>最近一条：${TODAY}，本站新增知识中心、客户端兼容中心和订阅申请条件页。</p><a href="@/announcements.html">查看更新记录 ›</a></div>
<div class="card"><h3>可用性快照</h3><p>本页不是实时监控。最近一次全节点实测在 2026-11-29 晚高峰，60 个节点全部有响应。</p><a href="@/status.html">查看可用性快照 ›</a></div>
</div></div></section>

${experienceSection()}
${faqSection()}
${ctaSection()}`;

  return {
    path: 'index.html', nav: 'home', bodyClass: 'fp', scripts: ['assets/fullpage.js'],
    // 开场动画每次会话只播一次：在页面渲染前判断，避免闪一下
    headExtra: '<script>try{if(sessionStorage.getItem("ldyIntro"))document.documentElement.className+=" no-intro"}catch(e){}</script>\n<noscript><style>.intro{display:none}</style></noscript>\n',
    bodyStart: `<div class="intro" aria-hidden="true"><div class="intro-in">${LOGO.replace(LOGO_SIZE, 'width="92" height="92"')}<b>${SITE_NAME}</b><span>LingDongYun 官方网站</span><i>点击任意位置进入</i></div></div>\n`,
    title: '灵动云官网 2026–2027｜套餐价格、客户端与 VPN 梯子选购指南',
    desc: `灵动云官网：IEPL 专线 60 节点，月付 ${money(fu.monthly)} 起，年付 ${money(fuYear)} 折合 ${money(fuYearPm)}/月。提供套餐实付价、客户端获取方式、Clash 订阅申请条件与晚高峰实测，附 2026–2027 机场选购指南。`,
    kw: '灵动云机场', kw2: ['灵动云', '灵动云VPN', '灵动云官网'], intent: '品牌官网首页',
    body,
    ld: [WEBSITE, homeFaqLd()],
  };
}
