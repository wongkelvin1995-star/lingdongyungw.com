import { TODAY, PRICE_DATE, PLANS, CYCLES, CHUANYUN, PACKS, COUPON, SUB_THRESHOLD, money, total, perMonth, yearly, priceTable, reg, prose, esc, brandChip } from './lib.mjs';
import { RECORDS } from './records.mjs';

const fu = PLANS[0];
const cyPm = money(CHUANYUN.yearly / 12);
const meta = extra => `<div class="meta">${extra ? extra + ' · ' : ''}页面更新于 ${TODAY}</div>`;
const faqLd = qa => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });

// ---------------- 套餐价格 ----------------
const pricing = {
  path: 'pricing.html', nav: 'pricing', crumb: [['套餐价格', 'pricing.html']],
  title: '灵动云套餐价格 2026–2027｜月付 ¥20 起，年付实付与折月价一览',
  desc: `灵动云全部套餐价格：拂风、驭浪、破晓、凌霄四档六种周期的实付总价与折月价，穿云年付 ${money(CHUANYUN.yearly)}，不限时流量包，以及优惠码 ${COUPON.code} 的适用范围。`,
  kw: '灵动云套餐', kw2: ['灵动云价格', '灵动云多少钱', '便宜机场'], intent: '价格与购买',
  body: prose(`<h1>灵动云套餐价格：实付金额与折月价</h1>
${meta('价格核对于 ' + PRICE_DATE + ' · 实付以灵动云结算页为准')}
${brandChip()}
<p>灵动云的最低月付价格是 <b>${money(fu.monthly)}</b>（拂风，${fu.gb} GB/月）。周期越长折扣越多：季付 95 折、半年付 9 折、年付 85 折、两年付 8 折、三年付 75 折。</p>
<div class="box">表格每格上面是<b>一次实际付款的金额</b>，下面是折算到每月的价格。折月价只用于比较，不能按这个价格单独购买一个月。</div>
<h2 id="cycle">周期套餐（IEPL 专线）</h2>${priceTable()}
<h2 id="compare">各档套餐规格</h2>
<div class="tw"><table><thead><tr><th>套餐</th><th>每月流量</th><th>线路类型</th><th>流量倍率</th><th>设备限制</th><th>适合的用量</th></tr></thead><tbody>
<tr><td><b>拂风</b></td><td>100 GB</td><td>IEPL + BGP</td><td>1x</td><td>不限同时在线台数</td><td>日常浏览、少量视频</td></tr>
<tr><td><b>驭浪</b></td><td>300 GB</td><td>IEPL + BGP</td><td>1x</td><td>不限同时在线台数</td><td>经常看高清视频</td></tr>
<tr><td><b>破晓</b></td><td>700 GB</td><td>IEPL + BGP</td><td>1x</td><td>不限同时在线台数</td><td>多人共用或大文件传输</td></tr>
<tr><td><b>凌霄</b></td><td>1500 GB</td><td>IEPL + BGP</td><td>1x</td><td>不限同时在线台数</td><td>高用量、团队使用</td></tr>
</tbody></table></div>
<p class="note">"不限同时在线台数"指设备数量不设上限，流量仍按套餐额度计算，速度取决于线路负载和你的本地网络。</p>
<h2 id="coupon">使用优惠码 ${COUPON.code} 后的价格（8 折）</h2>
<p>优惠码适用于上面四档周期套餐。下表按"周期折扣后再 8 折"计算，是否叠加、最终金额以结算页显示为准。使用说明见<a href="@/blog/lingdongyun-coupon.html">优惠码 ${COUPON.code} 使用方法</a>。</p>${priceTable(COUPON.rate)}
<h2 id="chuanyun">穿云、不限时流量包与私人定制</h2>
<div class="tw"><table><thead><tr><th>套餐</th><th>流量</th><th>实际付款</th><th>折算</th><th>说明</th></tr></thead><tbody>
<tr><td><b>${CHUANYUN.name}</b></td><td>${CHUANYUN.gb} GB / ${CHUANYUN.days} 天</td><td>${money(CHUANYUN.yearly)}，一次付 12 个月</td><td>折合 ${cyPm}/月</td><td>IPLC 专线，每 ${CHUANYUN.days} 天刷新，仅有年付</td></tr>
${PACKS.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gb} GB</td><td>${money(p.price)}，一次性</td><td>约 ${money(p.price / p.gb)}/GB</td><td>流量不过期</td></tr>`).join('')}
<tr><td><b>至尊私人定制</b></td><td>500 GB/月</td><td>¥680，按月付</td><td>无</td><td>独立带宽、专属公网 IP，约 2–3 个工作日交付</td></tr>
</tbody></table></div><p>以上五项不适用优惠码 ${COUPON.code}。</p>
<h2 id="rules">流量与计费规则</h2><ul><li>周期套餐流量每月重置，未用完不结转。</li><li>月内用完可购买同档重置包，价格等于该套餐的月付价。</li><li>全部节点按 1 倍流量计费。</li><li>付款方式：支付宝、USDT；微信支付需咨询灵动云客服。</li><li>没有免费试用；退款与升级补差价见<a href="@/refund.html">退款怎么申请</a>。</li></ul>
<h2 id="sub">第三方订阅申请资格</h2><p>官方客户端对所有套餐开放。第三方订阅链接需要申请：年付且实付金额达到 ${money(SUB_THRESHOLD)} 的用户可向灵动云客服申请，资格由客服确认。按年付原价计算，四档周期套餐的年付金额（${PLANS.map(p => p.name + ' ' + money(total(p, yearly))).join('、')}）均达到门槛；穿云年付 ${money(CHUANYUN.yearly)} 未达到。详见<a href="@/subscription.html">订阅申请条件</a>。</p>
<h2 id="choose">怎么选</h2><p>第一次用，先买拂风月付 ${money(fu.monthly)}，在晚高峰用几天再决定。流量用得少、想压低成本，穿云年付 ${money(CHUANYUN.yearly)} 的总价最低，但每 ${CHUANYUN.days} 天只有 ${CHUANYUN.gb} GB。确定长期使用再考虑年付。两年付、三年付单价更低，但灵动云 2026 年 7 月才成立，长周期预付的风险需要自己权衡。月付与年付的详细比较见<a href="@/blog/lingdongyun-pricing-monthly-vs-yearly.html">灵动云套餐价格详解</a>。</p>
<p style="margin:28px 0">${reg('前往灵动云查看套餐（推广链接）', 'btn primary lg')}</p>`, true),
};

// ---------------- 客户端获取方式 ----------------
const download = {
  path: 'download.html', nav: 'clients', crumb: [['客户端获取方式', 'download.html']],
  title: '灵动云客户端下载方式｜Windows、macOS、Android、iOS 从哪里获取',
  desc: '灵动云官方客户端支持 Windows、macOS 和 Android，iOS 使用 Nextin。安装包只在登录后的用户中心提供，这里说明各系统的获取位置、安装步骤和辨别来路不明安装包的方法。',
  kw: '灵动云客户端', kw2: ['灵动云下载', '灵动云客户端下载', '灵动云 iOS'], intent: '下载与安装',
  body: prose(`<h1>灵动云客户端下载与安装方式</h1>${meta()}
<div class="box warn"><b>本站是说明站，页面不放安装包。</b>灵动云的客户端只在登录后的灵动云用户中心提供。本页说明各系统去哪里获取、怎么安装。</div>
<div class="tw"><table><thead><tr><th>系统</th><th>客户端</th><th>获取位置</th><th>登录方式</th></tr></thead><tbody>
<tr><td><b>Windows</b></td><td>官方客户端</td><td>灵动云用户中心的客户端下载页</td><td>注册账号</td></tr>
<tr><td><b>macOS</b></td><td>官方客户端</td><td>灵动云用户中心的客户端下载页</td><td>注册账号</td></tr>
<tr><td><b>Android</b></td><td>官方客户端</td><td>灵动云用户中心的客户端下载页</td><td>注册账号</td></tr>
<tr><td><b>iOS / iPadOS</b></td><td>Nextin</td><td>联系灵动云客服获取使用方式</td><td>按客服指引</td></tr>
</tbody></table></div>
<p style="margin:22px 0">${reg('前往灵动云注册并下载（推广链接）', 'btn primary lg')}</p>
<h2>安装步骤</h2><ol><li>注册并登录灵动云用户中心。</li><li>进入客户端下载页，选择与你的系统对应的版本。</li><li>安装后打开客户端，用注册的账号登录，节点会自动加载。</li><li>选择一个节点并连接。第一次连接时，系统可能会询问是否允许添加网络配置，选择允许。</li></ol>
<h2>各系统的注意事项</h2><ul><li><b>Windows</b>：如果安全软件拦截安装，请确认安装包来自灵动云用户中心后再放行。</li><li><b>macOS</b>：首次打开若提示无法验证开发者，可在"系统设置 › 隐私与安全性"中选择仍要打开。</li><li><b>Android</b>：需要允许安装来自浏览器的应用，并在首次连接时同意建立 VPN 连接。</li><li><b>iOS</b>：官方客户端没有 iOS 版本，使用 Nextin，获取方式需要联系灵动云客服。</li></ul>
<p>各系统支持的最低版本以客服答复为准，安装遇到版本不兼容时请联系灵动云客服。</p>
<div class="box warn">网盘、论坛或聊天群里分发的安装包，以及网上出售的"灵动云订阅链接"，都不是官方渠道。</div>
<h2>想用 Clash、FlClash 或 Shadowrocket</h2><p>第三方客户端需要订阅链接，订阅链接有申请条件，见<a href="@/subscription.html">订阅申请条件</a>。各客户端的情况见<a href="@/clients.html">第三方客户端兼容中心</a>。</p>
<h2>下一步</h2><p>安装完成后，按<a href="@/guide.html">使用教程</a>完成连接；连不上时看<a href="@/blog/lingdongyun-troubleshooting.html">故障排查指南</a>。</p>`),
};

// ---------------- 第三方客户端兼容中心 ----------------
const subNeed = `需要订阅链接（<a href="@/subscription.html">申请条件</a>）`;
const clients = {
  path: 'clients.html', nav: 'clients', crumb: [['第三方客户端兼容中心', 'clients.html']],
  title: '灵动云第三方客户端兼容中心｜Clash、FlClash、Shadowrocket、V2rayN',
  desc: '灵动云官方客户端与 Clash、FlClash、Clash Verge Rev、Mihomo、Shadowrocket、V2rayN 的支持系统、安装来源、订阅资格与兼容情况，注明哪些没有经过版本测试。',
  kw: 'Clash机场推荐', kw2: ['FlClash', '小火箭机场推荐', '灵动云 Clash', 'Clash Verge Rev', 'V2rayN'], intent: '工具与设备',
  body: prose(`<h1>灵动云官方客户端与第三方工具兼容中心</h1>${meta()}
<p>灵动云默认通过它的官方客户端提供服务。如果你更习惯 Clash 系客户端或 Shadowrocket，需要先向灵动云取得订阅链接。下表汇总七种客户端的情况。</p>
<div class="box">本页说明灵动云订阅与第三方客户端的兼容情况，<b>不是任何第三方客户端的官方认证</b>。这些客户端是各自开发者的产品，不是灵动云开发的，本站也没有逐一做过版本测试。实际能否使用，以你拿到订阅后的测试为准。</div>
<div class="tw"><table><thead><tr><th>客户端</th><th>支持系统</th><th>安装来源</th><th>使用条件</th><th>兼容情况</th></tr></thead><tbody>
<tr><td><b>灵动云官方客户端</b></td><td>Windows、macOS、Android</td><td>灵动云用户中心</td><td>所有套餐</td><td>官方支持</td></tr>
<tr><td><b>Clash</b>（原版）</td><td>已停止维护</td><td>原仓库已删除</td><td>—</td><td>不建议使用，请改用下面的 Mihomo 系客户端</td></tr>
<tr><td><b>FlClash</b></td><td>Windows、macOS、Android、Linux</td><td>GitHub 发布页</td><td>${subNeed}</td><td>订阅链接可导入，未做版本测试</td></tr>
<tr><td><b>Clash Verge Rev</b></td><td>Windows、macOS、Linux</td><td>GitHub 发布页</td><td>${subNeed}</td><td>订阅链接可导入，未做版本测试</td></tr>
<tr><td><b>Mihomo</b>（内核）</td><td>Windows、macOS、Linux 等</td><td>GitHub 发布页</td><td>${subNeed}</td><td>订阅链接可导入，未做版本测试</td></tr>
<tr><td><b>Shadowrocket</b></td><td>iOS、iPadOS</td><td>App Store（付费，需非中国大陆区账号）</td><td>${subNeed}</td><td>订阅链接可导入，未做版本测试</td></tr>
<tr><td><b>V2rayN</b></td><td>Windows 等</td><td>GitHub 发布页</td><td>${subNeed}</td><td>未确认，需要向客服确认</td></tr>
</tbody></table></div>
<h2 id="official">灵动云官方客户端</h2><p>支持 Windows、macOS 和 Android，对所有套餐开放。用账号登录后节点自动加载，不需要订阅链接。iOS 使用 Nextin，获取方式联系灵动云客服。安装方法见<a href="@/download.html">客户端获取方式</a>。</p>
<h2 id="clash">Clash</h2><p>原版 Clash 的代码仓库已于 2023 年 11 月删除，不再更新。现在人们说的"Clash"多指延续其配置格式的 Mihomo 内核，以及基于它的图形客户端，例如 FlClash 和 Clash Verge Rev。新用户不需要再找原版 Clash。</p>
<h2 id="flclash">FlClash</h2><p>FlClash 是基于 Mihomo 内核的开源多平台客户端，支持 Windows、macOS、Android 和 Linux，从它的 GitHub 发布页下载。取得灵动云订阅链接后，在"配置"里添加 URL 即可。导入步骤和常见设置见<a href="@/blog/flclash-lingdongyun.html">FlClash 与灵动云的客户端兼容性指南</a>。</p>
<h2 id="verge">Clash Verge Rev</h2><p>Clash Verge Rev 是桌面端的图形客户端，支持 Windows、macOS 和 Linux，同样使用 Mihomo 内核。在"订阅"页粘贴链接并导入，选中后开启系统代理。</p>
<h2 id="mihomo">Mihomo</h2><p>Mihomo 是内核，本身没有图形界面，通过配置文件运行，适合路由器、服务器或习惯命令行的用户。普通用户选 FlClash 或 Clash Verge Rev 就够了，它们已经内置了这个内核。</p>
<h2 id="shadowrocket">Shadowrocket</h2><p>Shadowrocket（常被称为小火箭）是 iOS 上的付费客户端，需要使用非中国大陆区的 Apple ID 在 App Store 购买。点右上角加号，类型选 Subscribe，粘贴订阅链接保存即可。</p>
<h2 id="v2rayn">V2rayN</h2><p>V2rayN 主要使用分享链接格式的订阅，与 Clash 系的配置格式不同。灵动云的订阅能否在 V2rayN 中直接使用，本站没有测试过，以客服答复为准。需要使用 V2rayN 的用户，请在申请订阅时向灵动云客服确认。</p>
<h2 id="protocol">关于兼容协议</h2><p>灵动云节点使用的具体协议，本页不逐一列出，以客服答复和客服提供的订阅内容为准。选择第三方客户端时，请使用较新的版本，旧版本可能不支持订阅中的部分协议或字段。</p>
<h2 id="faq">常见问题</h2>
<details><summary>所有套餐都能拿到订阅链接吗？</summary><p>不是。年付且实付满 ${money(SUB_THRESHOLD)} 的用户可以申请，资格由灵动云客服确认。官方客户端则对所有套餐开放。</p></details>
<details><summary>灵动云是 FlClash 官方认证的吗？</summary><p>不是。FlClash 是独立的开源项目，不是灵动云开发的，与灵动云没有合作、授权或认证关系。</p></details>
<details><summary>导入后节点全部超时怎么办？</summary><p>先更新客户端和内核到较新版本，再刷新订阅。仍然不行时参考<a href="@/blog/lingdongyun-troubleshooting.html">故障排查指南</a>。</p></details>
<h2>资料来源</h2><ul class="src"><li><a href="https://github.com/chen08209/FlClash" target="_blank" rel="noopener nofollow">FlClash 代码仓库</a></li><li><a href="https://github.com/clash-verge-rev/clash-verge-rev" target="_blank" rel="noopener nofollow">Clash Verge Rev 代码仓库</a></li><li><a href="https://github.com/MetaCubeX/mihomo" target="_blank" rel="noopener nofollow">Mihomo 代码仓库</a></li><li><a href="https://github.com/2dust/v2rayN" target="_blank" rel="noopener nofollow">V2rayN 代码仓库</a></li></ul>`),
};

// ---------------- 订阅申请条件 ----------------
const subscription = {
  path: 'subscription.html', nav: 'clients', crumb: [['订阅申请条件', 'subscription.html']],
  title: '灵动云订阅链接怎么申请｜第三方订阅资格与申请流程',
  desc: `灵动云默认通过官方客户端提供服务。年付且实付满 ${money(SUB_THRESHOLD)} 的用户可向客服申请专属订阅链接。这里说明资格、申请步骤与使用注意事项，最终资格以灵动云客服答复为准。`,
  kw: '灵动云订阅', kw2: ['灵动云订阅链接', '灵动云 Clash 订阅'], intent: '政策查询',
  body: prose(`<h1>灵动云第三方订阅资格与申请条件</h1>${meta()}
<div class="box">本页内容核对于 ${PRICE_DATE}，政策如有调整，以结算页与客服答复为准。是否符合资格，由灵动云客服根据订单确认。</div>
<p>灵动云默认通过官方客户端提供服务，官方客户端对所有套餐开放，不需要订阅链接。只有想使用 Clash 系客户端或 Shadowrocket 等第三方工具时，才需要申请订阅链接。</p>
<h2>申请资格</h2><ul><li>订单为<b>年付</b>。</li><li>该订单的<b>实际付款金额达到 ${money(SUB_THRESHOLD)}</b>。</li><li>最终资格由灵动云客服根据订单确认。</li></ul>
<div class="tw"><table><thead><tr><th>套餐（年付）</th><th>年付原价</th><th>对照 ${money(SUB_THRESHOLD)} 门槛</th></tr></thead><tbody>
${PLANS.map(p => `<tr><td><b>${p.name}</b></td><td>${money(total(p, yearly))}</td><td>${total(p, yearly) >= SUB_THRESHOLD ? '达到' : '未达到'}</td></tr>`).join('')}
<tr><td><b>${CHUANYUN.name}</b></td><td>${money(CHUANYUN.yearly)}</td><td>未达到</td></tr>
</tbody></table></div>
<p class="note">拂风年付原价为 ${money(total(fu, yearly))}，使用优惠码 ${COUPON.code} 后实付 ${money(total(fu, yearly, COUPON.rate))}，低于门槛。这类情况以及两年付、三年付、不限时流量包是否符合资格，以客服答复为准，请在购买前向灵动云客服确认。</p>
<h2>申请步骤</h2><ol><li>完成符合条件的年付订单。</li><li>在灵动云用户中心通过在线客服或工单提出申请，说明需要订阅链接。</li><li>客服核对订单后，提供专属订阅链接。</li><li>把链接导入你使用的客户端，方法见<a href="@/blog/lingdongyun-clash-subscription.html">Clash 订阅兼容性与申请说明</a>。</li></ol>
<h2>使用时的注意事项</h2><ul><li>订阅链接与你的账号绑定，等同于账号凭证。</li><li>不要把链接发到群聊、论坛或截图公开，别人使用会消耗你的流量。</li><li>怀疑链接泄露时，联系灵动云客服处理。</li><li>网上出售或免费分享的"灵动云订阅链接"都不是官方渠道。</li></ul>
<h2>不符合条件怎么办</h2><p>可以直接使用官方客户端，功能上不受套餐限制。获取方式见<a href="@/download.html">客户端获取方式</a>。</p>
<p>这项政策的记录时间见<a href="@/announcements.html">更新记录</a>。</p>`),
};

// ---------------- 节点地区与线路 ----------------
const nodes = {
  path: 'nodes.html', nav: 'verify', crumb: [['节点地区与线路', 'nodes.html']],
  title: '灵动云节点地区与线路说明｜60 节点、IEPL / IPLC、1x 倍率',
  desc: '灵动云共 60 个节点：香港 20 个，台湾、日本、新加坡、美国各 10 个，全部 1 倍计费。说明线路类型、各地区适合的用途和选节点的方法。',
  kw: '灵动云节点', kw2: ['稳定机场', 'IEPL 专线机场', '灵动云线路'], intent: '线路信息',
  body: prose(`<h1>灵动云节点地区与网络连接说明</h1>${meta()}
<p>灵动云目前共有 60 个节点，分布在五个地区，全部按 1 倍流量计费。</p>
<div class="tw"><table><thead><tr><th>地区</th><th>节点数</th><th>流量倍率</th><th>2026-11-29 晚高峰平均延迟</th><th>常见用途</th></tr></thead><tbody>
<tr><td><b>香港</b></td><td>20</td><td>1x</td><td>27.1 ms</td><td>日常浏览、对延迟敏感的应用</td></tr>
<tr><td><b>新加坡</b></td><td>10</td><td>1x</td><td>11.7 ms</td><td>日常浏览、东南亚服务</td></tr>
<tr><td><b>台湾</b></td><td>10</td><td>1x</td><td>36.6 ms</td><td>台湾地区的内容与服务</td></tr>
<tr><td><b>日本</b></td><td>10</td><td>1x</td><td>48.8 ms</td><td>日本地区的内容与服务</td></tr>
<tr><td><b>美国</b></td><td>10</td><td>1x</td><td>99.5 ms</td><td>需要美国出口的服务</td></tr>
</tbody></table></div>
<p class="note">延迟为官方客户端显示的读数，来自一次本站实测，测试地点在中国，未注明省市与运营商。它不含带宽信息，也不代表长期表现。原始数据见<a href="@/records.html">实测记录</a>。</p>
<h2>线路类型</h2><ul><li><b>周期套餐</b>（拂风、驭浪、破晓、凌霄）：IEPL 专线，配合 BGP 调度。</li><li><b>穿云</b>：IPLC 专线。</li></ul><p>线路类型按套餐区分，没有第三方机构的独立验证。两种专线的原理和差别见<a href="@/blog/iepl-vs-iplc.html">IEPL 与 IPLC 专线有什么区别</a>。</p>
<h2>流量倍率</h2><p>所有节点都是 1 倍计费：实际用了 1 GB，就从套餐里扣 1 GB。没有需要额外留意的高倍率节点。</p>
<h2>怎么选节点</h2><ol><li>没有地区要求时，选延迟最低的地区，通常是新加坡或香港。</li><li>某项服务只在特定地区提供时，选对应地区的节点。</li><li>同一地区有多个节点，某个节点慢或连不上时，先换同地区的其他节点。</li><li>视频会议、直播等看重上传的场景，先用<a href="@/speedtest.html">网络速测</a>实测上传速度和抖动。</li></ol>
<h2>影响连接质量的因素</h2><p>专线只解决跨境这一段。你本地的宽带或移动网络、所在地区到专线入口的线路、节点落地机房的带宽，都会影响最终速度。同一个节点在不同时间测出的结果可能相差很大。</p>
<h2>相关内容</h2><p>节点的 IP 归属地和 ASN 等信息见<a href="@/verify.html">IP 质量与验证资料</a>。</p>`),
};

// ---------------- IP 质量与验证资料 ----------------
const verify = {
  path: 'verify.html', nav: 'verify', crumb: [['IP 质量与验证资料', 'verify.html']],
  title: '灵动云 IP 质量与验证资料｜IP 归属地、ASN 与检测说明',
  desc: '灵动云网络验证资料：节点地区、线路类型、流量倍率、IP 归属地与 ASN 样本、检测工具和日期，并标明每条数据的来源与局限，以及哪些项目没有测过。',
  kw: '灵动云原生IP', kw2: ['灵动云 IP 质量', '机场 IP 纯净度', '灵动云测速'], intent: '技术验证',
  body: prose(`<h1>灵动云网络技术与 IP 质量验证资料</h1>${meta()}
<div class="box"><b>数据性质说明：</b>本页的数据分两类：本站在特定时间和条件下的实测，以及灵动云的服务资料与自检，每条都标了来源。它们都是灵动云自己的数据，不是第三方机构的独立认证。没有测过的项目标为"未测试"，不写结论。</div>
<h2>验证项目一览</h2>
<div class="tw"><table><thead><tr><th>项目</th><th>内容</th><th>来源与状态</th></tr></thead><tbody>
<tr><td><b>节点地区</b></td><td>香港 20、台湾 10、日本 10、新加坡 10、美国 10，共 60 个</td><td>服务资料；2026-11-29 实测客户端列表为 60 个</td></tr>
<tr><td><b>线路类型</b></td><td>周期套餐 IEPL + BGP；穿云 IPLC</td><td>服务资料，没有第三方机构的独立验证</td></tr>
<tr><td><b>流量倍率</b></td><td>全部节点 1x</td><td>服务资料</td></tr>
<tr><td><b>IP 归属地</b></td><td>1 条样本：日本5 节点，出口位于日本千叶县船桥市</td><td>本站实测，仅单节点</td></tr>
<tr><td><b>ASN</b></td><td>1 条样本：日本5 节点，AS45691</td><td>本站实测，仅单节点</td></tr>
<tr><td><b>IP 地址类型</b></td><td>各节点为住宅、机房还是其他类型</td><td>未测试</td></tr>
<tr><td><b>IP 风险检测结果</b></td><td>各节点的风险评分</td><td>未测试</td></tr>
<tr><td><b>客户端兼容性测试</b></td><td>第三方客户端的测试版本与日期</td><td>未测试</td></tr>
</tbody></table></div>
<h2>已有的实测样本</h2>
<div class="tw"><table><thead><tr><th>检测日期</th><th>内容</th><th>检测工具</th><th>来源</th></tr></thead><tbody>
<tr><td>2026-11-29</td><td>晚高峰节点延迟，60 个节点全部有响应，平均 41.8 ms</td><td>官方客户端延迟读数</td><td>本站实测，单次</td></tr>
<tr><td>2026-11-30</td><td>17 项常见服务的连通性，全部可连通</td><td>连通性检测</td><td>灵动云自检，未复测</td></tr>
<tr><td>2026-11-10</td><td>日本5 节点的测速、IP 归属地与 ASN</td><td>IPCheck.ing（Cloudflare 测速）</td><td>本站实测，单节点单次</td></tr>
<tr><td>日期未注明</td><td>新加坡、香港、日本、美国四节点的下载与上传速度</td><td>Cloudflare Speed Test</td><td>本站实测，凌晨时段</td></tr>
</tbody></table></div>
<p>每条样本的完整读数、测试条件和局限见<a href="@/records.html">实测记录</a>。</p>
<h2>关于"原生 IP"</h2><p>本站没有测过各节点的 IP 类型，目前没有可以公开的相关数据，因此不对节点是否为原生 IP 下结论，也不对任何流媒体或 AI 服务的解锁率作判断。连通性检测只说明当次能否连上，不代表账号注册或付费功能可用。概念和判断方法见<a href="@/blog/native-ip-and-ip-quality.html">原生 IP 与 IP 纯净度应该如何判断</a>。</p>
<h2>你可以自己验证</h2><ol><li>连接某个节点后，打开任意一个 IP 查询网站，查看出口 IP 的归属地和 ASN。</li><li>在同一个网站查看 IP 类型与风险评分。不同网站的数据库不一样，建议对照两三个。</li><li>用<a href="@/speedtest.html">网络速测</a>在晚高峰测延迟、抖动、下载和上传。</li><li>换一个时间段再测一次，比较两次结果的差距。</li></ol>
<h2>客户端兼容性</h2><p>官方客户端支持 Windows、macOS 和 Android。第三方客户端的情况见<a href="@/clients.html">第三方客户端兼容中心</a>。灵动云与 FlClash 等开源项目没有认证关系。</p>`),
};

// ---------------- 实测记录 ----------------
function recHtml(r) {
  let h = `<article class="card rec"><div class="when">${esc(r.date || '日期未注明')}${r.time ? ' · ' + esc(r.time) : ''}<span class="pill">${esc(r.source)}</span></div><h2>${esc(r.title)}</h2><p>${esc(r.summary)}</p>`;
  if (r.img) h += `<figure><a href="@/assets/img/${r.img[0]}"><img src="@/assets/img/${r.img[0]}" alt="${esc(r.img[1])}" loading="lazy" width="${r.img[2]}" height="${r.img[3]}"></a><figcaption>${esc(r.img[1])}（点击看大图）</figcaption></figure>`;
  for (const t of r.tables || []) h += `<div class="tw"><table><thead><tr>${t.head.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(row => `<tr>${row.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (r.points) h += `<ul>${r.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (r.note) h += `<div class="box warn">${esc(r.note)}</div>`;
  return h + '</article>';
}
const records = {
  path: 'records.html', nav: 'verify', crumb: [['实测记录', 'records.html']],
  title: '灵动云节点测速与实测记录｜晚高峰 60 节点延迟、下载速度',
  desc: '灵动云机场历次实测记录：2026-11-29 晚高峰 60 节点延迟、2026-11-10 日本节点测速、四节点 Cloudflare 测速等，按日期倒序，标明来源、测试条件与局限。',
  kw: '灵动云测速', kw2: ['灵动云延迟', '灵动云晚高峰'], intent: '实测数据',
  body: prose(`<h1>灵动云实测记录</h1>${meta('按日期倒序')}
<div class="box">这里是带日期的人工测试记录，不是实时监控。每条都标了来源（本站实测或灵动云自检）和测试条件，包括表现不好的结果。灵动云当前是否可用，请以你自己的实际连接为准。</div>
<div id="records">${[...RECORDS].sort((a, b) => (a.date || '0') < (b.date || '0') ? 1 : -1).map(recHtml).join('')}</div>
<p>想测一下自己当前的网络？用<a href="@/speedtest.html">网络速测</a>工具。数据的整体情况见<a href="@/verify.html">IP 质量与验证资料</a>。</p>`, true),
};

// ---------------- 在线测速 ----------------
const speedtest = {
  path: 'speedtest.html', nav: 'verify', crumb: [['网络速测', 'speedtest.html']],
  title: '在线网络速测｜延迟、下载、上传与连通性检测',
  desc: '浏览器端在线测速工具：测试你当前网络的延迟、抖动、下载和上传速度，并检测 Google、YouTube、ChatGPT 等站点的连通性，可用于连接灵动云前后的对比。',
  kw: '网络测速', kw2: ['在线测速', '梯子测速', '连通性检测'], intent: '工具',
  scripts: ['assets/speedtest.js'],
  body: prose(`<h1>在线网络速测</h1><div class="meta">在你的浏览器里运行，测的是你当前这条网络 · 页面更新于 ${TODAY}</div>
<div class="box">这个工具测的是<b>你的设备当前的网络出口</b>到 Cloudflare 测速服务器的表现，不是灵动云节点的监控。先不连节点测一次，再连上节点测一次，就能对比出差别。测速会消耗约 30–60 MB 流量。</div>
<p><button class="btn primary lg" id="go" type="button">开始测速</button> <span id="st" style="color:var(--mut);margin-left:10px" aria-live="polite"></span></p>
<div class="prog"><i id="pg"></i></div>
<div class="gauge"><div class="card"><b id="v-lat">–</b><span>延迟 ms（中位数）</span></div><div class="card"><b id="v-jit">–</b><span>抖动 ms</span></div><div class="card"><b id="v-down">–</b><span>下载 Mbps</span></div><div class="card"><b id="v-up">–</b><span>上传 Mbps</span></div></div>
<h2>连通性检测</h2><p>从你的浏览器直接请求下列站点，5 秒内有响应记为可连通。只代表当前能否连上，不代表账号或付费功能可用。</p>
<div class="grid g4" id="conn"></div>
<noscript><p>此工具需要启用 JavaScript 才能运行。</p></noscript>
<h2>结果怎么看</h2><ul><li>延迟低于 100 ms，日常浏览和视频基本无感。</li><li>抖动大（几十毫秒以上）会影响视频会议和游戏。</li><li>下载 25 Mbps 以上可看 4K 视频；上传慢会影响直播和传文件。</li></ul>
<p>测试在你的浏览器内完成，结果不会上传到本站。本站的灵动云测试样本见<a href="@/records.html">实测记录</a>。</p>`, true),
};

// ---------------- 可用性快照 ----------------
const status = {
  path: 'status.html', nav: 'verify', crumb: [['可用性快照', 'status.html']],
  title: '灵动云现在能用吗？最近实测快照与自查方法',
  desc: '灵动云可用性快照：本页不是实时监控，这里列出最近的实测快照，以及自己判断灵动云当前是否可用的方法；与账户相关的通知以用户中心为准。',
  kw: '灵动云能用吗', kw2: ['灵动云打不开', '灵动云服务状态'], intent: '状态查询',
  body: prose(`<h1>灵动云可用性快照</h1>${meta()}
<div class="box warn">本页是可用性快照，不是实时监控，不能反映此刻的节点状态。这里记录的是最近的实测快照；与账户相关的通知以灵动云用户中心为准。</div>
<h2>最近的快照</h2>
<div class="tw"><table><thead><tr><th>日期</th><th>范围</th><th>结果</th><th>来源</th></tr></thead><tbody>
<tr><td>2026-11-29 20:00–21:00</td><td>全部 60 个节点的延迟</td><td>60 个全部有响应，平均 41.8 ms</td><td>本站实测</td></tr>
<tr><td>2026-11-30</td><td>17 项常见服务的连通性</td><td>全部可连通</td><td>灵动云自检</td></tr>
</tbody></table></div><p>详细读数见<a href="@/records.html">实测记录</a>。</p>
<h2>故障记录</h2><p>本页没有接入持续监控数据，因此没有故障历史可以提供。今后测试中遇到大面积连不上的情况，会记在这里和<a href="@/announcements.html">更新记录</a>里，并注明日期。</p>
<h2>怎么判断现在是否可用</h2><ol><li>打开官方客户端，看节点列表的延迟读数：有数字表示节点有响应，显示超时表示当前连不上。</li><li>换同地区的其他节点，再换其他地区。</li><li>如果全部节点超时，先确认本地网络正常，再参考<a href="@/blog/lingdongyun-troubleshooting.html">故障排查指南</a>。</li><li>仍无法连接时，联系<a href="@/contact.html">灵动云客服</a>。</li></ol>`),
};

// ---------------- 更新记录 ----------------
const announcements = {
  path: 'announcements.html', nav: 'help', crumb: [['更新记录', 'announcements.html']],
  title: '灵动云政策与价格变动记录｜本站更新日志',
  desc: '灵动云订阅政策与套餐价格的核对日期，以及本站内容的更新日志，按日期倒序排列。这里是核对与更新记录，与账户相关的通知以用户中心为准。',
  kw: '灵动云最新消息', kw2: ['灵动云政策变动', '灵动云价格变化'], intent: '动态记录',
  body: prose(`<h1>灵动云政策变动与本站更新记录</h1>${meta('按日期倒序')}
<div class="box">这里是政策变动与更新记录，按核对日期整理，不逐条通知到账户。与你的账户、订单相关的通知，以灵动云用户中心为准。</div>
<article class="card rec"><div class="when">${TODAY}<span class="pill">本站更新</span></div><h2>本站新增知识中心与客户端兼容中心</h2><p>新增<a href="@/blog/index.html">知识中心</a>的专题文章、<a href="@/clients.html">第三方客户端兼容中心</a>、<a href="@/verify.html">IP 质量与验证资料</a>、<a href="@/nodes.html">节点地区与线路说明</a>和<a href="@/status.html">可用性快照</a>页面。</p></article>
<article class="card rec"><div class="when">${TODAY}<span class="pill">政策记录</span></div><h2>记录灵动云的第三方订阅申请条件</h2><p>灵动云默认通过官方客户端提供服务；年付且实付金额达到 ${money(SUB_THRESHOLD)} 的用户，可以向客服申请专属订阅链接，资格由客服确认。详见<a href="@/subscription.html">订阅申请条件</a>。</p></article>
<article class="card rec"><div class="when">${PRICE_DATE}<span class="pill">价格核对</span></div><h2>核对灵动云套餐价格</h2><p>本站展示的全部套餐价格于 ${PRICE_DATE} 核对。此后如有调整，以灵动云结算页显示的金额为准，本站核对后会更新<a href="@/pricing.html">套餐价格</a>页的日期。</p></article>`),
};

// ---------------- 使用教程 ----------------
const guide = {
  path: 'guide.html', nav: 'clients', crumb: [['使用教程', 'guide.html']],
  title: '灵动云使用教程｜注册、购买、安装到连接的完整步骤',
  desc: '灵动云新手教程：注册账号、选择套餐与使用优惠码、安装官方客户端、选择节点连接，以及符合条件时导入第三方客户端的步骤。',
  kw: '灵动云教程', kw2: ['灵动云怎么用', '灵动云使用教程', '科学上网教程'], intent: '使用教程',
  body: prose(`<h1>灵动云使用教程：从注册到连接</h1>${meta()}
<h2>一、注册与购买</h2><ol><li>进入灵动云用户中心注册账号（${reg('注册链接，带推广参数', '')}）。</li><li>选择套餐和周期。第一次使用建议选月付，价格见<a href="@/pricing.html">套餐价格</a>。</li><li>四档周期套餐可在结算页的优惠码栏填写 <b>${COUPON.code}</b>，确认金额变化后再付款。</li><li>支持支付宝和 USDT；微信支付需要先咨询灵动云客服。</li></ol>
<h2>二、安装官方客户端</h2><ol><li>登录灵动云用户中心，进入客户端下载页，下载对应系统的版本。</li><li>安装后用注册的账号登录，节点会自动加载，不需要手动导入订阅。</li></ol><p>官方客户端支持 Windows、macOS 和 Android；iOS 使用 Nextin。安装包只在用户中心提供，本站页面不放安装包，各系统的细节见<a href="@/download.html">客户端获取方式</a>。</p>
<h2>三、选择节点并连接</h2><ol><li>在节点列表中选一个延迟较低的节点，通常是香港或新加坡。</li><li>需要特定地区的服务时，选对应地区的节点。</li><li>点击连接。连接后可以用<a href="@/speedtest.html">网络速测</a>确认效果。</li></ol><p>各地区节点的特点见<a href="@/nodes.html">节点地区与线路说明</a>。</p>
<h2>四、使用第三方客户端（可选）</h2><p>想用 FlClash、Clash Verge Rev 或 Shadowrocket，需要先取得订阅链接。年付且实付满 ${money(SUB_THRESHOLD)} 的用户可以向灵动云客服申请，见<a href="@/subscription.html">订阅申请条件</a>。拿到链接后：</p>
<ul><li><b>FlClash</b>：打开"配置"，点添加，选择 URL，粘贴订阅链接并保存，回到首页选中该配置后启动。</li><li><b>Clash Verge Rev</b>：打开"订阅"，粘贴链接，点导入，选中后开启系统代理。</li><li><b>Shadowrocket</b>：点右上角加号，类型选 Subscribe，粘贴链接保存，选择节点后打开开关。</li></ul>
<h2>五、建议的试用方法</h2><p>灵动云没有免费试用。买了月付后，请在晚高峰（20:00–23:00）连续用几天，重点看你最常用的那几项服务。满意再考虑换成长周期。</p>
<h2>遇到问题</h2><p>连不上、速度慢或部分应用不走代理，见<a href="@/blog/lingdongyun-troubleshooting.html">连接异常与网络故障排查指南</a>；仍未解决请在用户中心联系<a href="@/contact.html">灵动云客服</a>。</p>`),
};

// ---------------- 常见问题 ----------------
const QA = [
  ['这个网站是灵动云官网吗？', '是。本站是灵动云官方网站；Clash、FlClash、Shadowrocket 等第三方客户端不是灵动云开发的。注册和购买按钮带有推广参数，会跳转到灵动云用户中心，你支付的价格不变；账号、订单与售后在用户中心办理。'],
  ['灵动云是什么？', '灵动云（LingDongYun）是 2026 年 7 月成立的网络加速服务品牌，也就是常说的机场或 VPN 梯子服务，使用 IEPL 与 IPLC 专线，60 个节点分布在香港、台湾、日本、新加坡和美国。'],
  ['灵动云最低多少钱？', `周期套餐最低是拂风：${fu.gb} GB/月，月付 ${money(fu.monthly)}。年付一次付 ${money(total(fu, yearly))}，折合 ${money(perMonth(fu, yearly))}/月。另有穿云，仅年付 ${money(CHUANYUN.yearly)}，折合 ${cyPm}/月，每 ${CHUANYUN.days} 天 ${CHUANYUN.gb} GB。`],
  ['折月价可以直接按月购买吗？', '不可以。折月价是把长周期的总价平均到每个月得出的数字，只用于比较。要享受这个价格，需要一次付清对应周期的全部金额。'],
  ['优惠码怎么用？', `优惠码 ${COUPON.code} 为 8 折，适用于拂风、驭浪、破晓、凌霄四档周期套餐，不适用于穿云、不限时流量包和至尊私人定制。在结算页填写，金额变化后再付款。`],
  ['有免费试用吗？', '没有。第一次使用建议先买月付。'],
  ['可以退款吗？', '可以向灵动云的在线客服或工单提出退款申请，退款的时限、比例等具体条件以灵动云客服的答复为准。退款在用户中心办理，本站页面不连接订单系统。'],
  ['支持哪些付款方式？', '支付宝和 USDT。微信支付需要先咨询灵动云客服。'],
  ['客户端支持哪些设备？', '官方客户端支持 Windows、macOS 和 Android；iOS 使用 Nextin，获取方式需要联系灵动云客服。安装包只在登录后的用户中心提供。'],
  ['同时可以连几台设备？', '不限同时在线的设备数量。流量按套餐额度计算，多台设备共用同一份流量。'],
  ['可以导入 Clash、FlClash 或 Shadowrocket 吗？', `需要先取得订阅链接。年付且实付满 ${money(SUB_THRESHOLD)} 的用户可以向灵动云客服申请，资格由客服确认。`],
  ['流量用完了怎么办？', '周期套餐的流量每月重置，未用完不结转。月内用完可以购买同档重置包，价格等于该套餐的月付价。'],
  ['节点是原生 IP 吗？能解锁流媒体吗？', '本站没有测过各节点的 IP 类型，不对原生 IP 比例或解锁率下结论。请以你自己的实际测试为准。'],
  ['晚高峰会变慢吗？', '2026-11-29 晚高峰的一次实测中，60 个节点全部有响应，平均延迟 41.8 ms。这只是单次结果，另一次测试中日本5 节点的上传速度明显偏弱，不同时间差异可能较大。'],
  ['遇到问题找谁？', '找灵动云的客服：登录灵动云用户中心后使用在线客服或提交工单。本站是说明站，页面不连接订单系统，账号和订单问题都在用户中心办理。'],
];
const QA_LINKS = { 0: 'about.html', 2: 'pricing.html', 6: 'refund.html', 8: 'download.html', 10: 'subscription.html', 12: 'verify.html', 13: 'records.html', 14: 'contact.html' };
const faq = {
  path: 'faq.html', nav: 'help', crumb: [['常见问题', 'faq.html']],
  title: '灵动云常见问题｜价格、客户端、订阅与退款',
  desc: '灵动云常见问题解答：本站是不是官网、最低价格、折月价含义、优惠码、付款方式、支持设备、订阅链接申请条件、流量重置与退款方式。',
  kw: '灵动云常见问题', kw2: ['灵动云靠谱吗', '灵动云问题'], intent: '问题解答',
  ld: [faqLd(QA)],
  body: prose(`<h1>灵动云常见问题</h1>${meta()}
${QA.map(([q, a], i) => `<details${i < 3 ? ' open' : ''}><summary>${q}</summary><p>${a}${QA_LINKS[i] !== undefined ? ` <a href="@/${QA_LINKS[i]}">查看详情 ›</a>` : ''}</p></details>`).join('')}
<p>想看优点与不足，见<a href="@/blog/lingdongyun-review.html">灵动云怎么样</a>。</p>`),
};

// ---------------- 关于本站 ----------------
const about = {
  path: 'about.html', nav: 'help', crumb: [['关于本站', 'about.html']],
  title: '关于本站｜灵动云官网的站点定位、站点体系与内容原则',
  desc: '本站是灵动云官方网站。说明本站负责什么、主站与 VPN 子站、Clash 子站的分工、注册链接的推广参数、资料核对日期和内容原则。',
  kw: '灵动云官网说明', kw2: ['关于灵动云'], intent: '站点说明',
  body: prose(`<h1>关于本站</h1>${meta()}
<h2>本站是什么</h2><p>本站（lingdongyungw.com）是灵动云官方网站，提供灵动云的套餐价格、客户端获取方式、节点与线路说明、订阅申请条件和带日期的实测记录。</p>
<p>本站是说明站，页面不连接订单系统；注册、购买、客户端下载、售后与退款在灵动云用户中心办理。</p>
<h2>站点体系</h2><p>lingdongyungw.com 下有三个灵动云的站点，分工不同：</p>
<div class="tw"><table><thead><tr><th>站点</th><th>地址</th><th>负责的内容</th></tr></thead><tbody>
<tr><td><b>主站（本站）</b></td><td>lingdongyungw.com</td><td>灵动云品牌综合信息、完整价格表与实测记录</td></tr>
<tr><td><b>VPN 子站</b></td><td>vpn.lingdongyungw.com</td><td>VPN 服务、VPN 基础知识与使用场景</td></tr>
<tr><td><b>Clash 子站</b></td><td>clash.lingdongyungw.com</td><td>Clash 订阅、Clash 客户端生态与机场选购知识</td></tr>
</tbody></table></div>
<p>六种周期的完整价格表、实测记录和退款申请方式只在主站维护，子站不重复刊登。</p>
<h2>注册链接</h2><p>页面上的"前往注册""前往购买"等按钮指向灵动云用户中心。链接里带有一个推广参数，用于统计注册来源，你支付的价格不受影响。</p>
<h2>灵动云是什么</h2>${brandChip()}<p>灵动云（LingDongYun）是 2026 年 7 月成立的网络加速服务品牌，使用 IEPL 与 IPLC 专线，共 60 个节点，分布在香港、台湾、日本、新加坡和美国。它的优点与不足见<a href="@/blog/lingdongyun-review.html">灵动云怎么样</a>。</p>
<h2>与第三方客户端的关系</h2><p>Clash、FlClash、Clash Verge Rev、Mihomo、Shadowrocket、V2rayN 等第三方客户端是各自开发者的产品，不是灵动云开发的。"官网"只针对灵动云品牌：灵动云与这些项目没有合作、授权或认证关系，本站只是说明订阅在这些客户端里怎么使用。</p>
<h2>资料与测试</h2><ul><li>价格与政策资料核对于 ${PRICE_DATE}，实际以灵动云结算页为准。</li><li>实测数据来自本站在特定时间、特定网络下的单次测试，或注明为灵动云自检，不代表所有地区、运营商和时段的结果。</li><li>每条测试都写明日期、工具、条件和局限，见<a href="@/records.html">实测记录</a>。</li></ul>
<h2>内容原则</h2><ul><li>不做机场排名：本站是灵动云自己的站点，由一家服务商给同行排名没有公信力。</li><li>价格写明实际付款周期和金额，折月价只作为换算。</li><li>没有测过的项目写"未测试"，不写结论。</li><li>不展示无法核实的用户评价，不使用"第一""最佳"这类无法证明的说法。</li><li>把限制一并写出，例如成立时间短、没有免费试用、第三方订阅有申请门槛。</li><li>需要按订单判断的问题写"以客服答复为准"，不在页面上作笼统承诺。</li></ul>
<h2>法律提示</h2><p>不同国家和地区对跨境网络服务有不同规定，请了解并遵守你所在地的法律法规。</p>`),
};

// ---------------- 灵动云客服渠道 ----------------
const contact = {
  path: 'contact.html', nav: 'help', crumb: [['灵动云客服渠道', 'contact.html']],
  title: '灵动云客服怎么联系｜在线客服与工单渠道',
  desc: '灵动云的客服渠道：登录灵动云用户中心后使用在线客服或提交工单。本站是说明站，页面不连接订单系统；这里说明各渠道适合的问题和联系前需要准备的信息。',
  kw: '灵动云客服', kw2: ['灵动云联系方式', '灵动云工单'], intent: '客服支持',
  body: prose(`<h1>灵动云客服怎么联系</h1>${meta()}
<div class="box warn">本站是说明站，<b>页面不连接订单系统</b>；注册、购买、客户端下载、售后与退款在灵动云用户中心办理。下面是灵动云的客服渠道。</div>
<div class="tw"><table><thead><tr><th>渠道</th><th>位置</th><th>适合的问题</th><th>响应</th></tr></thead><tbody>
<tr><td><b>在线客服</b></td><td>登录灵动云用户中心后，页面内的在线客服窗口（Crisp）</td><td>购买咨询、订阅申请、简单故障</td><td>客服在线时回复</td></tr>
<tr><td><b>工单</b></td><td>灵动云用户中心的工单页面</td><td>需要核对订单或排查的问题、退款申请</td><td>通常 24 小时内回复，不是承诺时限</td></tr>
</tbody></table></div>
<h2>联系前请准备</h2><ul><li>注册邮箱和相关订单的时间。</li><li>使用的系统和客户端名称、版本。</li><li>出问题的节点名称和大致时间。</li><li>错误提示的截图。截图里请遮住订阅链接。</li></ul>
<h2>安全提醒</h2><ul><li>只通过灵动云用户中心内的渠道联系客服，不要向任何人提供账号密码。</li><li>不要购买他人转售的账号或订阅链接。</li><li>本站页面没有聊天或留言功能，不会通过本站主动联系你；遇到自称灵动云客服主动找上门的，请回到用户中心核实。</li></ul>
<p>常见问题可以先查<a href="@/faq.html">常见问题</a>和<a href="@/blog/lingdongyun-troubleshooting.html">故障排查指南</a>。</p>`),
};

// ---------------- 退款 ----------------
const refund = {
  path: 'refund.html', nav: 'help', crumb: [['退款怎么申请', 'refund.html']],
  title: '灵动云退款怎么申请｜申请方式与升级补差价',
  desc: '灵动云没有免费试用，退款与升级补差价需要向灵动云客服申请。这里说明申请方式和降低预付风险的建议，退款的时限与比例以灵动云客服答复为准。',
  kw: '灵动云退款', kw2: ['灵动云退款政策', '机场退款'], intent: '政策查询',
  body: prose(`<h1>灵动云退款怎么申请</h1>${meta()}
<div class="box">退款在灵动云用户中心办理，本站是说明站，页面不连接订单系统。本页内容核对于 ${PRICE_DATE}，政策如有调整，以结算页与客服答复为准。</div>
<p>灵动云没有免费试用。购买后可以在用户中心向客服提出退款申请，想换更高档的套餐可以申请升级补差价。</p>
<h2>怎么申请</h2><ol><li>登录灵动云用户中心，通过在线客服或工单提出申请。</li><li>说明订单时间、套餐名称和申请原因。</li><li>等待客服核对订单后答复。</li></ol>
<h2>处理条件</h2><p>能否退款、退款的时限和比例如何计算，以灵动云客服根据订单给出的答复为准，本页不作笼统承诺。购买长周期套餐前，建议先向客服问清楚并保留聊天记录。</p>
<h2>降低风险的建议</h2><ul><li>第一次使用先买月付，确认适合自己再换长周期。</li><li>在晚高峰多用几天，测试你最常用的服务。</li><li>两年付和三年付单价更低，但预付时间长，灵动云成立时间又不长，请结合自己的需求决定。</li></ul>
<p>相关页面：<a href="@/pricing.html">套餐价格</a> · <a href="@/blog/yearly-vs-monthly-cost.html">年付与月付的成本比较</a> · <a href="@/contact.html">灵动云客服渠道</a></p>`),
};

// ---------------- 使用条款 ----------------
const terms = {
  path: 'terms.html', nav: 'help', crumb: [['使用条款', 'terms.html']],
  title: '本站使用条款｜灵动云官网',
  desc: '灵动云官网（lingdongyungw.com）的使用条款：本站性质、注册链接、信息准确性、合法使用、第三方软件与商标说明、条款变更。',
  kw: '灵动云官网使用条款', kw2: [], intent: '站点政策',
  body: prose(`<h1>本站使用条款</h1>${meta('最后更新于 ' + TODAY)}
<h2>一、本站性质</h2><p>lingdongyungw.com 是灵动云官方网站，用于介绍服务与使用方法。本站是说明站，页面不连接订单系统；注册、购买、客户端下载、售后与退款在灵动云用户中心办理，适用用户中心的服务协议。详见<a href="@/about.html">关于本站</a>。</p>
<h2>二、注册链接</h2><p>本站的注册与购买按钮指向灵动云用户中心，链接带有统计来源用的推广参数，你支付的价格不变。购买、续费与退款以你在用户中心下单时的条款为准。</p>
<h2>三、信息准确性</h2><p>本站的套餐价格与政策注明了核对日期，之后如有调整，实际以灵动云结算页与客服答复为准。测试数据是特定时间和条件下的结果，不构成对速度、延迟或可用性的保证。需要按订单判断的问题，以灵动云客服的答复为准。</p>
<h2>四、合法使用</h2><p>你需要了解并遵守所在国家或地区的法律法规。请勿将本站信息用于任何违法用途。</p>
<h2>五、第三方软件与商标</h2><p>"灵动云"名称及其标识为灵动云品牌所有。本站提到的 Clash、FlClash、Clash Verge Rev、Mihomo、Shadowrocket、V2rayN 等软件由各自的开发者提供，不是灵动云开发的，名称和商标归各自的权利人所有。灵动云与这些项目没有合作、授权或认证关系，也不对这些软件的功能与安全性负责。</p>
<h2>六、条款变更</h2><p>本条款更新时，会修改页面顶部的更新日期。</p>`),
};

// ---------------- 隐私政策 ----------------
const privacy = {
  path: 'privacy.html', nav: 'help', crumb: [['隐私政策', 'privacy.html']],
  title: '本站隐私政策｜灵动云官网如何处理访问数据',
  desc: '灵动云官网（lingdongyungw.com）隐私政策：本站为静态页面，不设账号系统；说明访问日志、在线测速工具的数据去向，以及跳转到用户中心后的数据处理。',
  kw: '灵动云官网隐私政策', kw2: [], intent: '站点政策',
  body: prose(`<h1>本站隐私政策</h1>${meta('最后更新于 ' + TODAY)}
<p>本政策说明 lingdongyungw.com 这个网站本身如何处理数据。本站是说明站，页面不连接订单系统；你注册、付款和使用服务产生的数据在灵动云用户中心处理，适用用户中心的隐私政策。</p>
<h2>一、本站收集什么</h2><ul><li>本站由静态页面组成，不提供注册、登录或表单提交功能。</li><li>本站的页面不设置用于追踪的 Cookie，也没有嵌入第三方统计或广告脚本。</li><li>本站的托管服务商可能按其惯例记录访问日志，例如 IP 地址、访问时间和请求的页面地址，用于保障服务运行和排查故障。</li></ul>
<h2>二、注册链接</h2><p>点击注册或购买按钮后，你会离开本站进入灵动云用户中心。链接中带有推广参数，用于统计注册来源。此后适用用户中心的隐私政策。</p>
<h2>三、在线测速工具</h2><p><a href="@/speedtest.html">网络速测</a>完全在你的浏览器内运行。点击开始后，你的浏览器会直接连接 Cloudflare 的测速服务器，并向页面列出的站点发起连通性请求。这些服务方会按各自的政策处理你的请求。测速结果只显示在你的页面上，不会发送到本站。</p>
<h2>四、其他外部链接</h2><p>本站包含通往第三方网站（例如开源项目的代码仓库）的链接。离开本站后，适用对方的隐私政策。</p>
<h2>五、政策变更</h2><p>本政策更新时，会修改页面顶部的更新日期。如果本站今后增加统计工具或新的数据收集方式，会先更新本页。</p>`),
};

// ---------------- 404 ----------------
const notFound = {
  path: '404.html', absRoot: true, noindex: true,
  title: '页面不存在（404）｜灵动云官网',
  desc: '你访问的页面不存在或已经移动，可以从这里回到灵动云官网的主要页面。',
  body: prose(`<h1>页面不存在</h1><p>你访问的地址不存在，或者页面已经移动。可以从下面的入口继续：</p>
<ul><li><a href="@/index.html">灵动云官网首页</a></li><li><a href="@/pricing.html">套餐价格</a></li><li><a href="@/download.html">客户端获取方式</a></li><li><a href="@/blog/index.html">知识中心</a></li><li><a href="@/faq.html">常见问题</a></li></ul>`),
};

export const PAGES = [pricing, download, clients, subscription, nodes, verify, records, speedtest, status, announcements, guide, faq, about, contact, refund, terms, privacy, notFound];
