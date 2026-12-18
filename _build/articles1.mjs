import { TODAY, PLANS, CYCLES, CHUANYUN, PACKS, COUPON, SUB_THRESHOLD, money, total, perMonth, yearly } from './lib.mjs';

const fu = PLANS[0];
const D = { pub: TODAY, upd: TODAY };
const SRC = {
  records: ['灵动云实测记录', '@/records.html'],
  pricing: ['灵动云套餐价格（核对日期见页面）', '@/pricing.html'],
  sub: ['灵动云订阅申请条件', '@/subscription.html'],
  flclash: ['FlClash 代码仓库', 'https://github.com/chen08209/FlClash'],
  verge: ['Clash Verge Rev 代码仓库', 'https://github.com/clash-verge-rev/clash-verge-rev'],
  mihomo: ['Mihomo 代码仓库', 'https://github.com/MetaCubeX/mihomo'],
  mihomoDoc: ['Mihomo 文档', 'https://wiki.metacubex.one/'],
  v2rayn: ['V2rayN 代码仓库', 'https://github.com/2dust/v2rayN'],
  wg: ['WireGuard 官方网站', 'https://www.wireguard.com/'],
  ovpn: ['OpenVPN 官方网站', 'https://openvpn.net/'],
  cf: ['Cloudflare Speed Test', 'https://speed.cloudflare.com/'],
};

export const ARTICLES_A = [
{
  slug: 'airport-guide-2026-2027', ...D,
  h1: '2026–2027 年度机场推荐：如何选择适合自己的网络服务？',
  title: '2026–2027 年度机场推荐：如何选择适合自己的网络服务｜灵动云',
  desc: '一份 2026–2027 年的机场选购方法：先明确用途，再按线路、倍率、晚高峰数据、预付风险等八项逐一核对，并附灵动云在每一项上的公开情况。',
  kw: '2026机场推荐', kw2: ['2027机场推荐', '年度机场推荐', '机场推荐', 'VPN推荐'],
  body: `<p>先说明立场：本站是灵动云自己的站点，由一家服务商给同行排名没有公信力，所以不做机场排名。这篇文章提供的是一套可以拿去核对任何一家服务的方法，最后列出灵动云在每一项上的情况，包括不足的地方。</p>
<h2>第一步：先明确自己的用途</h2>
<ul><li><b>日常浏览和查资料</b>：对带宽要求低，更看重延迟和稳定。</li><li><b>看高清视频</b>：看重下载带宽和每月流量。1080p 视频每小时大约消耗 2–3 GB。</li><li><b>视频会议和远程办公</b>：看重上传速度和抖动。</li><li><b>使用 AI 工具</b>：看重出口地区是否固定、IP 是否频繁变化。</li></ul>
<p>用途决定了哪些指标对你重要。只看"速度快"三个字，选不出适合自己的服务。</p>
<h2>第二步：按八项逐一核对</h2>
<ol>
<li><b>线路类型是否写明。</b>专线（IEPL、IPLC）和公网中转的晚高峰表现差别很大。没有写明线路类型的服务，默认按公网线路来预期。</li>
<li><b>流量倍率是否统一。</b>有些服务的热门节点是 2 倍甚至更高倍率，标称的流量实际要打折。</li>
<li><b>有没有带日期的晚高峰数据。</b>凌晨测出的速度没有参考价值。要看 20:00–23:00 的结果，并且注明测试时间。</li>
<li><b>价格是否写清实际付款。</b>"每月 ¥8"如果只能一次付一年，就应该同时写出年付总额。</li>
<li><b>预付周期有多长。</b>周期越长单价越低，但服务变差或停止运营时损失也越大。</li>
<li><b>有没有试用或退款途径。</b>没有试用时，至少要有月付可以先试。</li>
<li><b>客户端从哪里获取。</b>官方渠道是否明确，是否需要自己找第三方软件。</li>
<li><b>运营时间和信息公开程度。</b>成立多久、有没有公告和状态记录、联系得上客服吗。</li>
</ol>
<h2>需要警惕的说法</h2>
<ul><li>"永不掉线""100% 解锁"这类绝对化承诺。</li><li>只有折月价、找不到实际付款金额。</li><li>测速截图没有日期和测试条件。</li><li>声称获得某个开源客户端的"官方认证"。这些项目一般不做商业认证。</li></ul>
<h2>灵动云在这八项上的情况</h2>
<div class="tw"><table><thead><tr><th>核对项</th><th>灵动云的情况</th></tr></thead><tbody>
<tr><td>线路类型</td><td>周期套餐为 IEPL 专线加 BGP 调度，穿云为 IPLC 专线</td></tr>
<tr><td>流量倍率</td><td>60 个节点全部 1 倍</td></tr>
<tr><td>晚高峰数据</td><td>有一次：2026-11-29 20:00–21:00，60 个节点全部有响应。只有延迟，没有同时段的带宽数据</td></tr>
<tr><td>实际付款</td><td>月付到三年付共六种周期；各周期的实付总价和折月价见本站价格页</td></tr>
<tr><td>预付周期</td><td>月付到三年付都有。品牌 2026 年 7 月成立，长周期请谨慎</td></tr>
<tr><td>试用与退款</td><td>没有免费试用；有月付；退款需向客服申请，条件以客服答复为准</td></tr>
<tr><td>客户端</td><td>官方客户端支持 Windows、macOS、Android；iOS 使用 Nextin</td></tr>
<tr><td>运营与公开</td><td>成立时间短，运营记录不到半年；目前没有实时状态页和公开的故障历史</td></tr>
</tbody></table></div>
<h2>给不同用户的建议</h2>
<p>第一次接触这类服务，先买任意一家的月付，在晚高峰用一周，再决定是否续费。已经有稳定在用的服务、只想找备用线路，选小流量的年付或不过期的流量包更划算。需要团队共用，先确认设备数和流量是否够用，再看有没有固定出口的方案。</p>`,
  related: [['2027 年度梯子工具选购与评估标准', '@/blog/proxy-tool-evaluation-2027.html'], ['年付机场与月付机场的成本比较', '@/blog/yearly-vs-monthly-cost.html'], ['灵动云套餐价格', '@/pricing.html']],
  sources: [SRC.records, SRC.pricing],
},
{
  slug: 'what-is-lingdongyun-vpn', ...D,
  h1: '灵动云 VPN 是什么？网络加速服务与使用指南',
  title: '灵动云 VPN 是什么？网络加速服务与使用指南',
  desc: '解释灵动云 VPN 的服务性质：基于专线的代理订阅类网络加速服务，说明它的组成、适合与不适合的人群，以及从购买到连接的最短路径。',
  kw: '灵动云VPN', kw2: ['灵动云是什么', '灵动云机场', 'VPN'],
  body: `<p>很多人搜索"灵动云 VPN"，想知道它到底是哪一类服务。简单说：灵动云是通常被称为"机场"的代理订阅类网络加速服务，习惯上也被叫作 VPN 或梯子，但它的工作方式和传统 VPN 并不一样。</p>
<h2>服务由哪几部分组成</h2>
<ul><li><b>节点</b>：位于香港、台湾、日本、新加坡和美国的 60 个出口服务器。</li><li><b>线路</b>：连接国内入口和境外节点的专线。周期套餐用 IEPL，穿云用 IPLC。</li><li><b>客户端</b>：安装在你设备上的软件，负责把需要加速的流量送到节点。</li><li><b>套餐</b>：决定你每月有多少流量可用、付多少钱。</li></ul>
<h2>它是怎么工作的</h2>
<p>你在设备上打开客户端并连接一个节点后，客户端会按规则判断每个连接：访问境外服务的流量走节点，访问国内网站的流量直接走本地网络。这叫分流。和把全部流量都送进隧道的传统 VPN 相比，分流不会拖慢国内网站，也更省流量。两者的详细区别见<a href="@/blog/vpn-airport-guide.html">VPN 机场与传统 VPN 有什么区别</a>。</p>
<h2>适合谁</h2>
<ul><li>需要稳定访问境外网站、文档和开发资源的人。</li><li>在多台设备上使用、不想被设备数量限制的人。</li><li>在意晚高峰表现、愿意为专线付费的人。</li></ul>
<h2>不太适合谁</h2>
<ul><li>必须先免费试用才肯付费的人。灵动云没有免费试用，只能从月付开始。</li><li>对上传速度要求很高的人，例如经常直播或上传大文件。本站的一次实测中，日本5 节点上传只有 2.17 Mbps，请先用月付实测。</li><li>需要有长期运营记录作为保证的人。灵动云 2026 年 7 月才成立。</li></ul>
<h2>最短的上手路径</h2>
<ol><li>注册账号，购买拂风月付（${money(fu.monthly)}，${fu.gb} GB）。</li><li>在用户中心下载官方客户端并登录。</li><li>选一个香港或新加坡节点连接。</li><li>晚高峰用几天，再决定是否续费或换周期。</li></ol>
<p>每一步的细节在<a href="@/guide.html">使用教程</a>里。</p>
<h2>关于合规</h2>
<p>不同国家和地区对跨境网络服务的规定不同。使用前请了解并遵守你所在地的法律法规，不要用于任何违法用途。</p>`,
  related: [['灵动云怎么样：优点与不足', '@/blog/lingdongyun-review.html'], ['灵动云套餐价格详解：月付与年付如何选择', '@/blog/lingdongyun-pricing-monthly-vs-yearly.html'], ['客户端获取方式', '@/download.html']],
  sources: [SRC.records, SRC.pricing],
},
{
  slug: 'lingdongyun-pricing-monthly-vs-yearly', ...D,
  h1: '灵动云套餐价格详解：月付与年付如何选择？',
  title: '灵动云套餐价格详解：月付与年付如何选择｜按用量选档位',
  desc: `按每月用量选择灵动云套餐：${fu.gb} GB 能用多久、拂风与穿云谁更划算、每 GB 单价对比，以及什么情况下该选月付、年付或不过期流量包。`,
  kw: '灵动云价格', kw2: ['灵动云套餐', '灵动云年付', '高性价比机场'],
  body: (() => {
    const yFu = total(fu, yearly);
    const cyGbYear = CHUANYUN.gb * 12;
    const perGb = (price, gb) => money(price / gb);
    return `<p>完整的价格表在<a href="@/pricing.html">套餐价格页</a>。这篇文章解决另一个问题：面对四档周期套餐、穿云和流量包，应该怎么选。</p>
<h2>先估算每月用多少流量</h2>
<ul><li>网页浏览、聊天、查资料：每月通常不到 20 GB。</li><li>每天看 1 小时 1080p 视频：每小时约 2–3 GB，每月约 60–90 GB。</li><li>经常看 4K 视频或多人共用：每月数百 GB。</li></ul>
<p>不确定的话，先买拂风月付用一个月，在客户端里看实际用量。</p>
<h2>按用量对应档位</h2>
<div class="tw"><table><thead><tr><th>每月用量</th><th>建议</th><th>月付价</th></tr></thead><tbody>
<tr><td>70 GB 以内，且确定长期用</td><td>穿云（仅年付）</td><td>无月付，年付 ${money(CHUANYUN.yearly)}</td></tr>
${PLANS.map((p, i) => `<tr><td>${i === 0 ? '100 GB 以内' : PLANS[i - 1].gb + '–' + p.gb + ' GB'}</td><td>${p.name}</td><td>${money(p.monthly)}</td></tr>`).join('')}
<tr><td>用量很少且不规律</td><td>不限时流量包（${PACKS[0].name} ${PACKS[0].gb} GB）</td><td>一次性 ${money(PACKS[0].price)}</td></tr>
</tbody></table></div>
<h2>每 GB 的单价对比</h2>
<div class="tw"><table><thead><tr><th>方案</th><th>实际付款</th><th>可用流量</th><th>每 GB 约</th></tr></thead><tbody>
<tr><td>拂风月付</td><td>${money(fu.monthly)}/月</td><td>${fu.gb} GB</td><td>${perGb(fu.monthly, fu.gb)}</td></tr>
<tr><td>拂风年付</td><td>${money(yFu)}/年</td><td>${fu.gb * 12} GB（每月 ${fu.gb} GB）</td><td>${perGb(yFu, fu.gb * 12)}</td></tr>
<tr><td>穿云年付</td><td>${money(CHUANYUN.yearly)}/年</td><td>约 ${cyGbYear} GB（每 ${CHUANYUN.days} 天 ${CHUANYUN.gb} GB）</td><td>${perGb(CHUANYUN.yearly, cyGbYear)}</td></tr>
<tr><td>${PACKS[0].name}流量包</td><td>${money(PACKS[0].price)} 一次性</td><td>${PACKS[0].gb} GB，不过期</td><td>${perGb(PACKS[0].price, PACKS[0].gb)}</td></tr>
</tbody></table></div>
<p>单价只在流量用得完的前提下才有意义。周期套餐的流量每月重置、不结转，每月只用 30 GB 的人，买 ${fu.gb} GB 的套餐，实际单价是表中的三倍多。</p>
<h2>月付还是年付</h2>
<ul><li><b>选月付</b>：第一次使用；只是短期需要；还没在晚高峰验证过。</li><li><b>选年付</b>：已经用过至少一个月并且满意；确定未来一年都需要。拂风年付比连续 12 次月付少付 ${money(fu.monthly * 12 - yFu)}。</li><li><b>两年付、三年付</b>：单价最低，但预付时间长。灵动云成立时间不长，请把这一点考虑进去。</li></ul>
<h2>穿云和拂风怎么选</h2>
<p>穿云总价低，但有三个限制：只有年付、每 ${CHUANYUN.days} 天只有 ${CHUANYUN.gb} GB、不能用优惠码。它使用 IPLC 专线，拂风使用 IEPL 专线。用量稳定在 ${CHUANYUN.gb} GB 以内的轻度用户适合穿云；用量不确定或想先试的，选拂风月付。</p>
<h2>优惠码和订阅资格会互相影响</h2>
<p>优惠码 ${COUPON.code} 可以让四档周期套餐再打 8 折。但第三方订阅链接的申请条件是年付且实付满 ${money(SUB_THRESHOLD)}：拂风年付原价 ${money(yFu)}，用码后实付 ${money(total(fu, yearly, COUPON.rate))}，低于门槛。如果你需要订阅链接，下单前请先向客服确认。</p>`;
  })(),
  related: [['灵动云套餐价格', '@/pricing.html'], ['年付机场与月付机场的成本比较', '@/blog/yearly-vs-monthly-cost.html'], ['灵动云优惠码使用方法', '@/blog/lingdongyun-coupon.html']],
  sources: [SRC.pricing, SRC.sub, ['Netflix 帮助中心：流量用量说明', 'https://help.netflix.com/en/node/87']],
},
{
  slug: 'vpn-airport-guide', ...D,
  h1: 'VPN 机场与传统 VPN 有什么区别？',
  title: 'VPN 机场与传统 VPN 有什么区别？协议、分流与适用场景',
  desc: '解释机场、VPN、梯子、科学上网几种说法的关系，对比机场与传统 VPN 在协议、流量处理方式、客户端和计费上的差别，帮助你判断该用哪一类。',
  kw: 'VPN机场', kw2: ['机场和VPN的区别', '梯子', '科学上网', '翻墙出海', '魔法梯子'],
  body: `<p>"机场""VPN""梯子""科学上网"经常被混着用。它们指向的需求相同，技术上却是两类东西。</p>
<h2>几个说法分别指什么</h2>
<ul><li><b>科学上网、翻墙、梯子、魔法</b>：都是口语说法，指访问境外网络服务这件事，或者用来做这件事的工具，不特指某种技术。</li><li><b>VPN</b>：严格来说是虚拟专用网络，一种把设备接入另一个网络的技术，最初用于企业远程办公。</li><li><b>机场</b>：提供多个代理节点并以订阅方式售卖的服务。名字来自早期一款客户端的纸飞机图标。</li></ul>
<h2>技术上的四点区别</h2>
<div class="tw"><table><thead><tr><th>对比项</th><th>传统 VPN</th><th>机场</th></tr></thead><tbody>
<tr><td>工作方式</td><td>在设备和服务器之间建立一条加密隧道</td><td>通过代理协议转发指定的连接</td></tr>
<tr><td>常见协议</td><td>WireGuard、OpenVPN、IPsec</td><td>各类代理协议，由服务方决定</td></tr>
<tr><td>流量处理</td><td>默认全部流量进隧道</td><td>按规则分流，国内流量直连</td></tr>
<tr><td>节点切换</td><td>在应用内选服务器</td><td>订阅里包含多个节点，可按规则自动选择</td></tr>
<tr><td>客户端</td><td>服务商自己的应用</td><td>官方客户端或通用的第三方客户端</td></tr>
<tr><td>计费</td><td>多为按时间，不限流量</td><td>多为按流量加时间</td></tr>
</tbody></table></div>
<h2>分流为什么重要</h2>
<p>全部流量都走隧道时，访问国内网站也要绕到境外再回来，速度变慢，有些国内服务还会因为检测到境外 IP 而限制功能。分流让国内流量照常直连，只有需要的部分走节点。这是很多人从传统 VPN 换到机场的主要原因。</p>
<h2>各自适合什么场景</h2>
<ul><li><b>传统 VPN</b>：接入公司内网；在公共 Wi-Fi 上保护全部流量；希望设置简单、不关心规则。</li><li><b>机场</b>：日常同时使用国内和境外服务；需要在多个地区的节点之间切换；按用量付费更划算。</li></ul>
<h2>灵动云属于哪一类</h2>
<p>灵动云属于机场：提供 60 个节点，按流量计费，通过官方客户端或订阅使用。它的线路使用 IEPL 和 IPLC 专线，这是线路层面的特点，与上面说的协议分类是两回事。专线的含义见<a href="@/blog/iepl-vs-iplc.html">IEPL 与 IPLC 专线有什么区别</a>。</p>
<h2>选之前要问自己的三个问题</h2>
<ol><li>我需要全部流量都加密，还是只需要访问特定的境外服务？</li><li>我每月大概用多少流量？</li><li>我愿意花时间了解客户端设置，还是希望装上就能用？</li></ol>`,
  related: [['科学上网工具与梯子客户端的分类指南', '@/blog/proxy-tools-and-clients.html'], ['灵动云 VPN 是什么', '@/blog/what-is-lingdongyun-vpn.html'], ['2026–2027 年度机场选购指南', '@/blog/airport-guide-2026-2027.html']],
  sources: [SRC.wg, SRC.ovpn, SRC.mihomoDoc],
},
{
  slug: 'proxy-tools-and-clients', ...D,
  h1: '科学上网工具与梯子客户端的分类指南',
  title: '科学上网工具与梯子客户端的分类指南｜内核、客户端与订阅',
  desc: '把科学上网工具分成内核、图形客户端和订阅服务三层来理解，说明系统代理与 TUN 模式、规则与全局模式的区别，以及各平台常见的梯子客户端。',
  kw: '梯子工具', kw2: ['科学上网工具', '梯子客户端', '网络加速器'],
  body: `<p>刚接触时最容易困惑的是名字太多：Clash、Mihomo、FlClash、V2rayN、小火箭、机场、订阅。把它们放进三个层次，就清楚了。</p>
<h2>三个层次</h2>
<div class="tw"><table><thead><tr><th>层次</th><th>作用</th><th>例子</th></tr></thead><tbody>
<tr><td><b>内核</b></td><td>真正处理网络流量的程序，没有界面</td><td>Mihomo、Xray、sing-box</td></tr>
<tr><td><b>图形客户端</b></td><td>给内核加上界面，方便导入订阅和切换节点</td><td>FlClash、Clash Verge Rev、V2rayN、Shadowrocket，以及各服务商的官方客户端</td></tr>
<tr><td><b>订阅服务</b></td><td>提供节点和线路，也就是机场</td><td>灵动云等</td></tr>
</tbody></table></div>
<p>客户端本身不提供节点，机场本身不一定提供客户端。你需要的是"一个客户端加一份订阅"，或者一个把两者合在一起的官方客户端。</p>
<h2>按平台看常见客户端</h2>
<ul><li><b>Windows</b>：Clash Verge Rev、FlClash、V2rayN。</li><li><b>macOS</b>：Clash Verge Rev、FlClash。</li><li><b>Android</b>：FlClash 等。</li><li><b>iOS</b>：Shadowrocket 等，需要在 App Store 购买。</li></ul>
<p>灵动云的官方客户端覆盖 Windows、macOS 和 Android，登录账号即可，不涉及订阅和内核的选择。</p>
<h2>两种接管流量的方式</h2>
<ul><li><b>系统代理</b>：客户端把自己设为系统的代理服务器。浏览器等遵守系统代理设置的程序会走代理，但部分应用和游戏不遵守，流量就不会经过客户端。</li><li><b>TUN 模式</b>：客户端创建一块虚拟网卡，在更底层接管流量，基本所有程序都能覆盖。需要管理员权限或系统授权。</li></ul>
<p>遇到"浏览器能用，某个应用不能用"，多半是因为那个应用不走系统代理，开启 TUN 模式通常可以解决。</p>
<h2>三种出站模式</h2>
<ul><li><b>规则</b>：按规则判断，境外走节点，国内直连。日常用这个。</li><li><b>全局</b>：全部流量走节点。排查规则问题时临时使用。</li><li><b>直连</b>：全部不走节点，相当于暂时关闭。</li></ul>
<h2>选择时的简单原则</h2>
<ol><li>服务商有官方客户端，就先用官方客户端。</li><li>需要自定义规则或已经习惯某个第三方客户端，再考虑第三方，并确认能否取得订阅。</li><li>只从项目的官方发布页或应用商店下载，不用来路不明的修改版。</li></ol>
<p>如何评估一个客户端是否值得长期使用，见<a href="@/blog/proxy-tool-evaluation-2027.html">2027 年度梯子工具选购与评估标准</a>。</p>`,
  related: [['官方客户端与第三方客户端有什么区别', '@/blog/official-vs-third-party-clients.html'], ['第三方客户端兼容中心', '@/clients.html'], ['VPN 机场与传统 VPN 有什么区别', '@/blog/vpn-airport-guide.html']],
  sources: [SRC.mihomo, SRC.flclash, SRC.verge, SRC.v2rayn],
},
{
  slug: 'lingdongyun-clash-subscription', ...D,
  h1: '灵动云 Clash 订阅兼容性与申请说明',
  title: '灵动云 Clash 订阅兼容性与申请说明｜谁能申请、怎么导入',
  desc: `灵动云 Clash 订阅说明：订阅链接的申请条件（年付且实付满 ${money(SUB_THRESHOLD)}）、申请步骤、导入 Clash 系客户端的方法、更新订阅与防止泄露的注意事项。`,
  kw: '灵动云Clash', kw2: ['灵动云订阅', 'Clash机场推荐', 'Clash 订阅'],
  body: `<p>灵动云默认通过官方客户端提供服务，所以用户中心里不会直接显示订阅链接。想在 Clash 系客户端里使用，需要先申请。</p>
<h2>谁可以申请</h2>
<p>订单为年付，并且该订单实付金额达到 ${money(SUB_THRESHOLD)}。资格由客服根据订单确认。逐档对照和使用优惠码后的情况见<a href="@/subscription.html">订阅申请条件</a>。</p>
<h2>申请步骤</h2>
<ol><li>登录用户中心，打开在线客服或提交工单。</li><li>说明你需要订阅链接，以及打算使用的客户端。</li><li>客服核对订单后提供专属链接。</li></ol>
<h2>"Clash"现在指什么</h2>
<p>原版 Clash 的仓库已于 2023 年 11 月删除。现在说的 Clash 订阅，指的是沿用其配置格式、由 Mihomo 内核支持的订阅。实际使用的是 FlClash、Clash Verge Rev 这类基于 Mihomo 的客户端。</p>
<h2>导入方法</h2>
<ul><li><b>FlClash</b>：打开"配置"，添加，选择 URL，粘贴链接并保存，回到首页选中后启动。详细设置见<a href="@/blog/flclash-lingdongyun.html">FlClash 与灵动云的客户端兼容性指南</a>。</li><li><b>Clash Verge Rev</b>：打开"订阅"，粘贴链接，点导入，选中后开启系统代理。</li><li><b>Shadowrocket</b>：点右上角加号，类型选 Subscribe，粘贴链接保存。</li></ul>
<h2>保持订阅更新</h2>
<p>节点信息调整后，旧的本地配置可能连不上。在客户端里手动更新一次订阅，或者设置自动更新间隔，例如每 24 小时一次。导入后节点全部超时，第一步就是更新订阅和客户端版本。</p>
<h2>兼容性说明的边界</h2>
<p>订阅链接可以导入上述客户端，但本站没有逐一做过版本测试；V2rayN 能否使用需要向客服确认。这些客户端不是灵动云开发的，灵动云与它们之间不存在合作或认证关系。</p>
<h2>防止订阅泄露</h2>
<ul><li>链接等同于你的账号凭证，不要发给别人，也不要出现在截图里。</li><li>不要把链接粘贴到来历不明的"订阅转换"网站。</li><li>发现流量异常减少时，联系客服处理。</li></ul>`,
  related: [['订阅申请条件', '@/subscription.html'], ['FlClash 与灵动云的客户端兼容性指南', '@/blog/flclash-lingdongyun.html'], ['第三方客户端兼容中心', '@/clients.html']],
  sources: [SRC.sub, SRC.mihomo, SRC.verge],
},
{
  slug: 'flclash-lingdongyun', ...D,
  h1: 'FlClash 与灵动云的客户端兼容性指南',
  title: 'FlClash 与灵动云的客户端兼容性指南｜安装、导入与常用设置',
  desc: 'FlClash 是基于 Mihomo 内核的开源多平台客户端。说明它的官方下载来源、导入灵动云订阅的步骤、出站模式与 TUN 设置，以及与灵动云之间的关系。',
  kw: 'FlClash', kw2: ['FlClash 教程', 'FlClash 机场', '灵动云 FlClash'],
  body: `<div class="box">FlClash 是独立的开源项目。灵动云不是 FlClash 的官方认证或推荐品牌，本文只说明如何在 FlClash 中使用灵动云的订阅。</div>
<h2>FlClash 是什么</h2>
<p>FlClash 是一款开源的多平台图形客户端，内核为 Mihomo，支持 Windows、macOS、Android 和 Linux。它的界面在各平台上基本一致，适合在电脑和手机上都想用同一套操作的人。</p>
<h2>从哪里下载</h2>
<p>只从 FlClash 在 GitHub 的发布页下载，选择与你系统对应的安装包。搜索引擎结果里的"FlClash 下载站"多数不是官方来源。</p>
<h2>使用前提</h2>
<p>需要灵动云的订阅链接。申请条件是年付且实付满 ${money(SUB_THRESHOLD)}，见<a href="@/subscription.html">订阅申请条件</a>。不符合条件时，可以使用灵动云官方客户端。</p>
<h2>导入步骤</h2>
<ol><li>打开 FlClash，进入"配置"页。</li><li>点添加按钮，选择 URL。</li><li>粘贴订阅链接，保存，等待下载完成。</li><li>回到首页，确认当前选中的是刚添加的配置。</li><li>点启动按钮。Android 上首次启动会请求建立 VPN 连接，选择允许。</li></ol>
<h2>常用设置</h2>
<ul><li><b>出站模式</b>：日常保持"规则"。只有排查问题时才临时改成"全局"。</li><li><b>系统代理</b>（桌面端）：开启后浏览器等程序走代理。</li><li><b>TUN 模式</b>（桌面端）：某些应用不走系统代理时开启，需要管理员权限。</li><li><b>自动更新</b>：在配置的编辑页设置更新间隔，让节点信息保持最新。</li><li><b>Android 后台</b>：把 FlClash 加入电池优化白名单，避免被系统在后台关闭。</li></ul>
<h2>常见问题</h2>
<ul><li><b>节点全部超时</b>：更新订阅；把 FlClash 升级到最新版本；确认本机时间准确。</li><li><b>能连接但打不开网页</b>：检查是否同时开着其他代理软件；尝试开启 TUN 模式。</li><li><b>导入时报错</b>：确认粘贴的是完整链接，前后没有多余的空格。</li></ul>
<h2>版本测试情况</h2>
<p>本站没有针对特定 FlClash 版本做过测试，目前没有可以公开的版本测试记录。建议使用 FlClash 的最新稳定版，导入后自己验证。</p>`,
  related: [['灵动云 Clash 订阅兼容性与申请说明', '@/blog/lingdongyun-clash-subscription.html'], ['第三方客户端兼容中心', '@/clients.html'], ['连接异常与网络故障排查指南', '@/blog/lingdongyun-troubleshooting.html']],
  sources: [SRC.flclash, SRC.mihomo, SRC.sub],
},
{
  slug: 'iepl-vs-iplc', ...D,
  h1: 'IEPL 与 IPLC 专线有什么区别？',
  title: 'IEPL 与 IPLC 专线有什么区别？原理、差异与判断方法',
  desc: '解释 IPLC 与 IEPL 两种国际专线的原理与差别，说明专线相对公网线路的优势和局限，BGP 调度的作用，以及普通用户判断线路质量的实际方法。',
  kw: 'IEPL', kw2: ['IPLC', 'IEPL专线', 'IPLC和IEPL区别', '稳定机场'],
  body: `<p>选机场时经常看到"IEPL 专线""IPLC 专线"。两者都指运营商提供的国际专线，区别主要在底层技术，对使用体验的影响没有名字看上去那么大。</p>
<h2>两个名词的含义</h2>
<ul><li><b>IPLC</b>（International Private Leased Circuit，国际专用租用电路）：传统的点对点国际专线，在两个地点之间提供一条独占的固定带宽电路。</li><li><b>IEPL</b>（International Ethernet Private Line，国际以太网专线）：以以太网方式提供的国际专线，接口和带宽调整更灵活。</li></ul>
<h2>共同点：不走公共互联网的国际出口</h2>
<p>普通的跨境访问要经过公共互联网的国际出口，晚高峰时这里容易拥堵，表现为延迟升高、丢包和速度下降。专线是运营商单独提供的通道，带宽独占或有保障，路径固定，所以晚高峰受到的影响小得多。这一点上 IEPL 和 IPLC 是一样的。</p>
<h2>两者的差别</h2>
<div class="tw"><table><thead><tr><th>对比项</th><th>IPLC</th><th>IEPL</th></tr></thead><tbody>
<tr><td>提供方式</td><td>传统电路</td><td>以太网</td></tr>
<tr><td>带宽调整</td><td>相对固定</td><td>较灵活</td></tr>
<tr><td>接入</td><td>需要对应的电路接口</td><td>标准以太网接口</td></tr>
<tr><td>对普通用户的体感</td><td colspan="2">在带宽充足时没有明显差别</td></tr>
</tbody></table></div>
<p>换句话说，"IEPL 一定比 IPLC 好"或者反过来的说法都不准确。实际体验更多取决于服务商买了多少带宽、有多少用户在共用。</p>
<h2>BGP 调度是做什么的</h2>
<p>国内不同运营商之间互联并不总是顺畅。BGP 多线接入让电信、联通、移动的用户都能就近进入专线入口，减少跨运营商绕路。灵动云的周期套餐在 IEPL 专线前配有 BGP 调度。</p>
<h2>专线不能保证什么</h2>
<ul><li><b>不保证不拥堵</b>：专线带宽是有限的，用户多了同样会慢。</li><li><b>不保证上传快</b>：本站在 2026-11-10 的一次实测里，日本5 节点下载 191.43 Mbps，上传只有 2.17 Mbps。</li><li><b>不决定落地质量</b>：出了专线后，节点所在机房的带宽和 IP 质量是另一回事。</li></ul>
<h2>普通用户怎么判断</h2>
<ol><li>看晚高峰（20:00–23:00）和凌晨的延迟差距。专线线路两个时段的差距应当很小。</li><li>看延迟是否稳定。同一节点多次测试的结果应该接近。</li><li>测上传和抖动，而不只是下载。</li><li>连续观察几天，而不是只测一次。</li></ol>
<p>本站在 2026-11-29 晚高峰的实测里，60 个节点全部有响应，同一地区内各节点的延迟相差只有几毫秒。这是一次性的结果，你可以用<a href="@/speedtest.html">网络速测</a>自己验证。</p>
<h2>灵动云使用哪种</h2>
<p>拂风、驭浪、破晓、凌霄四档周期套餐使用 IEPL 专线，穿云使用 IPLC 专线。</p>`,
  related: [['节点地区与线路说明', '@/nodes.html'], ['原生 IP 与 IP 纯净度应该如何判断', '@/blog/native-ip-and-ip-quality.html'], ['实测记录', '@/records.html']],
  sources: [SRC.records, SRC.cf],
},
];
