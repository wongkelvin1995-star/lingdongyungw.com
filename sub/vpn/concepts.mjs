import { guide, code, ext, reg, SRC, SITE, MAIN, SITE_NAME, TODAY, canonical } from './lib.mjs';

const card = (h, p, href, cta) => `<div class="card"><h3><a href="@/${href}">${h}</a></h3><p>${p}</p><a href="@/${href}">${cta} ›</a></div>`;

// ---------------- 首页 ----------------
const home = {
  path: 'index.html', nav: 'home',
  title: '梯子客户端教程｜Clash Verge Rev、FlClash、Shadowrocket、v2rayN 安装与设置',
  desc: '面向新手的代理客户端分步教程：Clash Verge Rev、FlClash、Shadowrocket、v2rayN 在 Windows、macOS、Android、iPhone 和 Linux 上的下载、安装、订阅导入、TUN 模式与常见报错排查。',
  kw: '梯子客户端教程',
  ld: [{ '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', name: SITE_NAME, url: SITE + '/', inLanguage: 'zh-CN', description: '个人站长运营的第三方代理客户端教程站。' }],
  body: `<section class="hero has-brand"><div class="wrap"><div class="hero-text"><span class="tag">个人站长运营 · 第三方教程 · 更新于 ${TODAY}</span>
<h1>梯子客户端教程：从下载安装到排查报错</h1>
<h2 class="hero-sub">Clash Verge Rev、FlClash、Shadowrocket、v2rayN 的分步设置说明</h2>
<p>客户端装好了却连不上，多半卡在三个地方：安装包来源不对、订阅格式不匹配、系统权限没给够。本站按客户端和操作系统分别写了教程，每一步都对照项目的官方资料。</p>
<div class="row"><a class="btn primary lg" href="#by-client">按客户端找教程</a><a class="btn lg" href="#by-os">按系统找教程</a></div></div></div></section>

<section id="by-client"><div class="wrap"><h2>按客户端找教程</h2><p class="sub">先看你的服务商提供哪种订阅格式，再选对应的客户端。</p>
<div class="grid g3">
${card('Clash Verge Rev', '桌面端，支持 Windows、macOS、Linux。使用 Clash 系订阅，有服务模式和 Tun 模式。', 'clash-verge-rev.html', '查看教程')}
${card('FlClash', '一套界面覆盖 Android、Windows、macOS、Linux。使用 Clash 系订阅。', 'flclash.html', '查看教程')}
${card('Shadowrocket', 'iPhone 和 iPad 上的付费客户端，需要其他地区的 Apple ID 购买。', 'shadowrocket.html', '查看教程')}
${card('v2rayN', '支持 Xray、sing-box 等内核，使用分享链接格式的订阅。', 'v2rayn.html', '查看教程')}
${card('Mihomo 内核', '没有界面的内核，适合服务器和路由器，也是读懂配置文件的基础。', 'mihomo.html', '查看入门')}
${card('怎么确认订阅格式', 'Clash 订阅和分享链接订阅不能混用。导入报错时先查这一项。', 'subscription.html', '查看说明')}
</div></div></section>

<section class="alt" id="by-os"><div class="wrap"><h2>按系统找教程</h2><p class="sub">每个系统都有一两处特有的设置，装好客户端后别忘了处理。</p>
<div class="tw"><table><thead><tr><th>系统</th><th>常用客户端</th><th>最容易卡住的地方</th><th>教程</th></tr></thead><tbody>
<tr><td><b>Windows</b></td><td>Clash Verge Rev、FlClash、v2rayN</td><td>WebView2、管理员权限、代理残留</td><td><a href="@/windows.html">Windows 教程</a></td></tr>
<tr><td><b>macOS</b></td><td>Clash Verge Rev、FlClash、v2rayN</td><td>"应用已损坏"提示、芯片架构</td><td><a href="@/macos.html">macOS 教程</a></td></tr>
<tr><td><b>Android</b></td><td>FlClash、v2rayNG</td><td>后台被系统关闭、私人 DNS</td><td><a href="@/android.html">Android 教程</a></td></tr>
<tr><td><b>iPhone / iPad</b></td><td>Shadowrocket</td><td>需要其他地区的 Apple ID</td><td><a href="@/ios.html">iOS 教程</a></td></tr>
<tr><td><b>Linux</b></td><td>Clash Verge Rev、FlClash、v2rayN、Mihomo</td><td>终端和 sudo 不走代理、托盘图标</td><td><a href="@/linux.html">Linux 教程</a></td></tr>
</tbody></table></div></div></section>

<section id="concepts"><div class="wrap"><h2>四个基础概念</h2><p class="sub">弄清这几个概念，大部分设置问题都能自己判断。</p>
<div class="grid g2">
${card('订阅链接的导入与更新', '订阅链接是什么、两种订阅格式的区别、为什么要定期更新，以及怎样避免泄露。', 'subscription.html', '阅读')}
${card('系统代理、TUN 与出站模式', '浏览器能用而别的软件不能用，原因就在这里。', 'proxy-modes.html', '阅读')}
${card('DNS 与 fake-ip', '解析慢、国内网站变慢、局域网设备连不上，往往和 DNS 模式有关。', 'dns.html', '阅读')}
${card('下载来源与安装包校验', '怎样确认安装包来自项目官方，怎样核对文件校验值。', 'download-safety.html', '阅读')}
</div></div></section>

<section class="alt" id="fix"><div class="wrap"><h2>遇到报错</h2><p class="sub">按现象或报错文字查找原因。</p>
<ul><li>节点全部超时、测试结果是 -1</li><li>导入订阅失败或提示格式错误</li><li>已连接但网页打不开</li><li>退出客户端后上不了网</li><li>端口被占用</li></ul>
<p><a class="btn" href="@/troubleshooting.html">打开排错指南</a></p></div></section>

<section id="no-sub"><div class="wrap"><h2>还没有订阅？</h2><p class="sub">本站只讲客户端怎么用，不提供节点，也不出售任何服务。</p>
<div class="box">本站的主站<a href="${MAIN}/">灵动云测评</a>整理了灵动云这家服务的套餐价格、实测数据和不足之处，可以作为挑选时的参考：<a href="${MAIN}/blog/lingdongyun-review">灵动云怎么样？优点、不足与适合人群</a>。注意它默认使用自己的官方客户端，第三方订阅链接需要满足条件后向客服申请，详见<a href="${MAIN}/subscription">订阅申请条件</a>。</div>
<p>${reg('前往灵动云注册（推广链接）', 'btn')}</p>
<p class="note">上面的按钮是推广链接，你通过它购买时本站可能获得佣金，支付的价格不变。本站教程适用于任何提供标准订阅的服务，不限于这一家。</p></div></section>`,
};

// ---------------- 概念与排错 ----------------
const subscription = guide({
  path: 'subscription.html', nav: 'fix', crumbName: '订阅链接',
  title: '订阅链接怎么导入和更新｜Clash 订阅与分享链接订阅的区别',
  desc: '解释订阅链接是什么、Clash 系配置与分享链接两种订阅格式的区别、各客户端对应的格式、导入失败的常见原因、自动更新的设置，以及订阅转换网站和链接泄露的风险。',
  kw: '订阅链接导入',
  h1: '订阅链接的导入与更新',
  intro: '订阅链接是一个网址，客户端访问它就能拿到最新的节点列表。导入失败，最常见的原因是订阅格式和客户端不匹配。',
  body: `<h2>订阅链接是什么</h2>
<p>服务商的节点会调整：新增、下线、更换地址。订阅链接让客户端可以随时重新下载最新的列表，而不用你手动一个个修改。链接里带有识别你账号的信息，所以它等同于账号凭证。</p>
<h2>两种订阅格式</h2>
<div class="tw"><table><thead><tr><th></th><th>Clash 系配置</th><th>分享链接订阅</th></tr></thead><tbody>
<tr><td>内容</td><td>一份完整的 YAML 配置，包含节点、代理组和分流规则</td><td>一串节点分享链接，通常经过 Base64 编码</td></tr>
<tr><td>是否带规则</td><td>带</td><td>不带，分流规则由客户端自己设置</td></tr>
<tr><td>对应的客户端</td><td>Clash Verge Rev、FlClash、Mihomo</td><td>v2rayN、v2rayNG</td></tr>
</tbody></table></div>
<p>Shadowrocket 两种都能识别。很多服务商会同时提供几种格式的链接，在用户中心按客户端名称选择即可。</p>
<h2>怎么判断手里的链接是哪种</h2>
<p>用浏览器打开订阅链接：看到以 <code>proxies:</code>、<code>proxy-groups:</code> 这类字样开头的多行文本，是 Clash 系配置；看到一长串没有空格的字母和数字，是分享链接订阅。看完请关闭页面，不要截图外传。</p>
<h2>各客户端的导入位置</h2>
<ul><li><a href="@/clash-verge-rev.html">Clash Verge Rev</a>："订阅"页面顶部粘贴链接，点导入。</li><li><a href="@/flclash.html">FlClash</a>："配置"页面添加，选择 URL。</li><li><a href="@/shadowrocket.html">Shadowrocket</a>：首页加号，类型选 Subscribe。</li><li><a href="@/v2rayn.html">v2rayN</a>："订阅分组 › 订阅分组设置"里添加，然后更新订阅。</li></ul>
<h2>导入失败的常见原因</h2>
<ol><li><b>格式不匹配</b>：把分享链接订阅导进了 Clash 系客户端，或者反过来。</li><li><b>链接不完整</b>：复制时漏了末尾的字符，或者多了空格和换行。</li><li><b>当前网络打不开订阅地址</b>：用浏览器打开链接试试。打不开的话换一个网络，或者先连上已有的节点再更新。</li><li><b>套餐已到期或流量用完</b>：部分服务会在这种情况下返回空内容。</li><li><b>证书错误</b>：系统时间不准会导致证书校验失败，先校准时间。</li></ol>
<h2>为什么要更新订阅</h2>
<p>本地保存的是上一次下载的节点列表。服务商调整节点后，旧列表里的地址可能已经失效，表现为节点全部超时。更新一次订阅通常就能恢复。建议设置自动更新，间隔 12 到 24 小时即可，太频繁没有意义。</p>
<h2>订阅转换网站的风险</h2>
<p>网上有把一种订阅格式转换成另一种的网站。使用它们时，你的订阅链接会被发送到对方的服务器，对方可以拿到你的全部节点信息并消耗你的流量。优先在服务商的用户中心获取所需格式的链接；确实需要转换时，使用服务商自己提供的转换功能。</p>
<h2>保护订阅链接</h2>
<ul><li>不要把链接发到群聊、论坛，也不要出现在截图里。</li><li>向别人求助时，遮住链接中间的大部分字符。</li><li>发现流量消耗异常时，到用户中心重置订阅链接，旧链接会立即失效。</li><li>不要购买他人转售的订阅链接。</li></ul>`,
  sources: [SRC.vergeDoc, SRC.flclash, ['v2rayN 订阅说明', 'https://github.com/2dust/v2rayN/wiki/Description-of-subscription']],
  related: [['按报错排查', '@/troubleshooting.html'], ['下载来源与安装包校验', '@/download-safety.html'], ['系统代理、TUN 与出站模式', '@/proxy-modes.html']],
});

const modes = guide({
  path: 'proxy-modes.html', nav: 'fix', crumbName: '系统代理与 TUN',
  title: '系统代理和 TUN 模式有什么区别｜规则、全局、直连怎么选',
  desc: '解释系统代理与 TUN 模式的工作方式和各自覆盖的程序范围，规则、全局、直连三种出站模式的用途，以及"浏览器能用但某个软件不能用"时应该怎么设置。',
  kw: 'TUN 模式',
  h1: '系统代理、TUN 与出站模式',
  intro: '客户端里有两组容易混淆的设置：一组决定"哪些程序的流量交给客户端"，另一组决定"交过来的流量怎么处理"。',
  body: `<h2>第一组：流量怎么进入客户端</h2>
<div class="tw"><table><thead><tr><th></th><th>系统代理</th><th>TUN 模式</th></tr></thead><tbody>
<tr><td>工作方式</td><td>把客户端登记为系统的代理服务器</td><td>创建一块虚拟网卡，在网络层接管流量</td></tr>
<tr><td>覆盖范围</td><td>只有读取系统代理设置的程序</td><td>基本所有程序</td></tr>
<tr><td>需要的权限</td><td>普通权限</td><td>管理员权限、服务模式或系统授权</td></tr>
<tr><td>支持的流量</td><td>主要是 HTTP 和 HTTPS</td><td>TCP 和 UDP</td></tr>
<tr><td>适合</td><td>只用浏览器</td><td>游戏、命令行工具、不认系统代理的软件</td></tr>
</tbody></table></div>
<p>手机上没有这个选择：Android 和 iOS 的客户端都通过系统的 VPN 接口工作，效果相当于 TUN。</p>
<h2>"浏览器能用，某个软件不能用"</h2>
<p>这是系统代理的典型现象：那个软件不读取系统代理设置，流量没有经过客户端。三种解决办法，按推荐顺序：</p>
<ol><li>开启 TUN 模式。</li><li>在那个软件自己的设置里填写代理地址，一般是 <code>127.0.0.1</code> 加客户端的本地端口。</li><li>命令行工具用环境变量指定代理，写法见各系统页面。</li></ol>
<h2>两者要不要同时开</h2>
<p>不需要。开了 TUN 之后，系统代理可以关掉。同时开启一般也能工作，但排查问题时会多一个变量。</p>
<h2>第二组：流量怎么处理</h2>
<div class="tw"><table><thead><tr><th>模式</th><th>效果</th><th>什么时候用</th></tr></thead><tbody>
<tr><td>规则（rule）</td><td>逐条匹配规则：国内直连，其余走节点</td><td>日常使用</td></tr>
<tr><td>全局（global）</td><td>全部流量走选中的节点</td><td>怀疑规则有问题时临时测试</td></tr>
<tr><td>直连（direct）</td><td>全部不走节点</td><td>临时停用，又不想退出客户端</td></tr>
</tbody></table></div>
<p>Mihomo 的默认模式是规则。Shadowrocket 里对应的选项叫"配置""代理""直连"；v2rayN 用"路由"来实现同样的事，常用的是"绕过大陆"。</p>
<h2>为什么不建议长期用全局</h2>
<ul><li>访问国内网站也要绕到境外再回来，速度变慢。</li><li>国内的视频、音乐、支付等服务检测到境外 IP 后，可能限制功能。</li><li>白白消耗套餐流量。</li></ul>
<h2>TUN 开启后的常见现象</h2>
<ul><li>系统里多出一块虚拟网卡，这是正常的。</li><li>局域网里的打印机、NAS 连不上：检查规则是否让私有地址段直连。</li><li>macOS 上 Clash Verge Rev 会临时修改系统 DNS，关闭 TUN 后恢复。</li><li>公司的 VPN 客户端可能和 TUN 冲突，两者同时使用时需要逐一尝试。</li></ul>`,
  sources: [SRC.mihomoDoc, ['Clash Verge Rev 快速上手', 'https://www.clashverge.dev/guide/quickstart.html'], ['v2rayN 系统代理与路由说明', 'https://github.com/2dust/v2rayN/wiki/Description-of-system-proxy-routing']],
  related: [['DNS 与 fake-ip', '@/dns.html'], ['Windows 上的客户端选择与设置', '@/windows.html'], ['按报错排查', '@/troubleshooting.html']],
});

const dns = guide({
  path: 'dns.html', nav: 'fix', crumbName: 'DNS 与 fake-ip',
  title: 'fake-ip 是什么｜代理客户端的 DNS 模式、解析变慢与局域网问题',
  desc: '解释代理客户端里的 DNS 处理：redir-host 与 fake-ip 两种模式的工作方式和优缺点，fake-ip 地址段 198.18.0.0/16 的含义，以及解析变慢、局域网设备连不上、私人 DNS 冲突的处理。',
  kw: 'fake-ip',
  h1: 'DNS 与 fake-ip：解析这一步出了什么问题',
  intro: '访问一个网站之前，系统要先把域名解析成 IP 地址。代理客户端需要介入这一步，才能知道每个连接要去哪个域名，再决定走不走节点。',
  body: `<h2>为什么客户端要管 DNS</h2>
<p>分流规则大多按域名写。如果客户端只看到一个 IP 地址，就不知道它对应哪个域名，规则无法匹配。所以客户端会接管 DNS 解析，记下域名和地址的对应关系。</p>
<h2>两种模式</h2>
<div class="tw"><table><thead><tr><th></th><th>redir-host</th><th>fake-ip</th></tr></thead><tbody>
<tr><td>做法</td><td>真的去解析域名，把真实 IP 返回给程序</td><td>立刻返回一个保留地址段里的假 IP，并记下它对应的域名</td></tr>
<tr><td>速度</td><td>要等解析完成</td><td>不用等，响应更快</td></tr>
<tr><td>程序看到的地址</td><td>真实 IP</td><td>198.18.x.x 这样的假 IP</td></tr>
<tr><td>可能的问题</td><td>本地解析结果可能被污染</td><td>少数程序依赖真实 IP 时会出错</td></tr>
</tbody></table></div>
<p>Mihomo 文档里 <code>enhanced-mode</code> 的默认值是 redir-host，不过许多订阅配置和图形客户端会把它设成 fake-ip。</p>
<h2>看到 198.18 开头的地址不用慌</h2>
<p>用 ping 或 nslookup 查一个境外域名，得到 198.18.0.0/16 里的地址，说明 fake-ip 在正常工作。这个地址只在你的电脑内部有意义，连接真正发出去时，客户端会按域名处理。</p>
<h2>fake-ip 带来的几个问题</h2>
<ul>
<li><b>局域网设备按名称访问失败</b>：把局域网用的域名加入 fake-ip 的排除名单（配置项 <code>fake-ip-filter</code>）。</li>
<li><b>关闭客户端后短时间内打不开网页</b>：系统还缓存着假 IP。清一次 DNS 缓存，或者等一会儿。</li>
<li><b>个别游戏和联机软件检测网络失败</b>：同样加入排除名单，或者改用 redir-host。</li>
</ul>
${code(`# Windows 清除 DNS 缓存
ipconfig /flushdns

# macOS 清除 DNS 缓存
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`)}
<h2>解析变慢</h2>
<ul><li>配置里的 DNS 服务器在你的网络里响应慢。换成国内常用的公共 DNS，例如 Mihomo 文档示例里的 doh.pub 和 dns.alidns.com。</li><li>开启了 TUN 但没有开启 DNS 劫持，解析请求绕过了客户端。</li></ul>
<h2>Android 的"私人 DNS"</h2>
<p>Mihomo 文档写明：Android 开启私人 DNS 后，TUN 的 DNS 劫持不生效。系统会直接用加密 DNS 解析，客户端拿不到域名信息，分流可能出错。到系统设置里把私人 DNS 改为关闭或自动。</p>
<h2>浏览器的"安全 DNS"</h2>
<p>浏览器自带的安全 DNS（DNS over HTTPS）会绕过系统解析。使用系统代理模式时影响不大，因为域名会直接交给代理；使用 TUN 时可能导致分流异常，可以在浏览器设置里关闭它。</p>
<h2>普通用户需要改这些吗</h2>
<p>多数情况不需要。订阅配置里通常已经带了合适的 DNS 设置。只有遇到上面这些具体现象时，再对照调整。</p>`,
  sources: [['Mihomo 文档：DNS', 'https://wiki.metacubex.one/config/dns/'], ['Mihomo 文档：TUN', 'https://wiki.metacubex.one/config/inbound/tun/']],
  related: [['Mihomo 内核配置入门', '@/mihomo.html'], ['系统代理、TUN 与出站模式', '@/proxy-modes.html'], ['Android 上的客户端选择与设置', '@/android.html']],
});

const troubleshooting = guide({
  path: 'troubleshooting.html', nav: 'fix', crumbName: '按报错排查',
  title: '梯子连不上怎么办｜节点超时、订阅导入失败、端口占用等报错排查',
  desc: '按现象和报错文字排查代理客户端问题：节点全部超时或 -1、订阅导入失败、已连接但打不开网页、端口被占用、退出后断网、界面空白、应用已损坏，每项给出检查顺序。',
  kw: '梯子连不上',
  h1: '按报错排查：从现象找到原因',
  intro: '先找到和你的情况最接近的一条，按顺序检查。每一步做完都测试一次，不要一次改很多设置。',
  body: `<h2>先做三项通用检查</h2>
<ol><li><b>本地网络</b>：退出客户端，打开一个国内网站。打不开就是本地网络的问题。</li><li><b>系统时间</b>：与标准时间相差一两分钟以上，加密连接就可能失败。打开系统的自动对时。</li><li><b>只开一个客户端</b>：两个代理或 VPN 类软件同时运行会互相冲突。</li></ol>
<h2>节点全部超时，或延迟显示 -1</h2>
<ol><li>更新订阅。本地的节点列表可能已经过期。</li><li>更新客户端。旧内核可能不支持订阅里的新协议。</li><li>换一个网络测试，例如手机热点。换了以后正常，说明原来的网络限制了这类连接，常见于公司和校园网络。</li><li>到服务商的用户中心确认套餐没有到期、流量没有用完。</li></ol>
<h2>只有个别节点超时</h2>
<p>换同一地区的其他节点。单个节点临时不可用是常有的事，不需要处理。</p>
<h2>订阅导入失败</h2>
<div class="tw"><table><thead><tr><th>提示</th><th>原因与处理</th></tr></thead><tbody>
<tr><td>格式错误、解析失败</td><td>订阅格式和客户端不匹配，见<a href="@/subscription.html">两种订阅格式</a></td></tr>
<tr><td>超时、无法连接</td><td>当前网络打不开订阅地址。先连上已有节点再更新，或换一个网络</td></tr>
<tr><td><code>client error(Connect)</code></td><td>Clash Verge Rev 的提示。官方文档的办法是勾选"允许无效证书（危险）"，只在确认来源可信时使用</td></tr>
<tr><td>内容为空</td><td>套餐到期或流量用完</td></tr>
</tbody></table></div>
<h2>显示已连接，但网页打不开</h2>
<ol><li>把出站模式临时改为全局。能打开说明规则有问题：改回规则模式，更新订阅。</li><li>用浏览器的无痕窗口测试，排除扩展的影响。装有代理类浏览器扩展的先禁用。</li><li>清除 DNS 缓存，方法见 <a href="@/dns.html">DNS 与 fake-ip</a>。</li><li>确认系统代理或 TUN 至少开了一个。两个都没开，客户端在运行也不会接管流量。</li></ol>
<h2>浏览器能用，其他软件不能用</h2>
<p>那个软件不走系统代理。开启 TUN 模式，详见<a href="@/proxy-modes.html">系统代理、TUN 与出站模式</a>。</p>
<h2>端口被占用</h2>
<p>日志里出现 <code>address already in use</code> 或"端口被占用"。原因通常是上一次的进程没有退出，或者另一款客户端占用了相同的端口。</p>
${code(`# Windows：查看谁在用 7897 端口
netstat -ano | findstr :7897

# macOS / Linux
lsof -i :7897`)}
<p>结束对应的进程，或者在客户端设置里换一个端口。</p>
<h2>退出客户端后上不了网</h2>
<p>系统代理没有恢复。Windows 到"设置 › 网络和 Internet › 代理"里关闭代理服务器；macOS 到"系统设置 › 网络 › 详细信息 › 代理"里关闭各项。</p>
<h2>TUN 模式打不开</h2>
<ul><li>权限不够。Windows 以管理员身份运行，或在 Clash Verge Rev 里安装服务模式。</li><li>杀毒软件拦截了虚拟网卡的创建。</li><li>另一款 VPN 软件正在使用虚拟网卡。</li></ul>
<h2>界面空白或打不开</h2>
<ul><li>Clash Verge Rev 在 Windows 上界面空白：缺少 WebView2，见 <a href="@/windows.html">Windows 页面</a>。</li><li>macOS 提示已损坏或无法验证开发者：见 <a href="@/macos.html">macOS 页面</a>。</li></ul>
<h2>手机上过一会儿就断</h2>
<p>系统为了省电关闭了后台应用。Android 见 <a href="@/android.html">后台保活设置</a>，iPhone 先关闭低电量模式。</p>
<h2>速度慢</h2>
<ol><li>断开代理测一次本地网速，再连上测一次，确认是不是节点的问题。可以用 ${ext('Cloudflare Speed Test', 'https://speed.cloudflare.com/')}。</li><li>换地区。离你近的地区延迟更低。</li><li>确认没有误用全局模式。</li><li>只在晚上慢：这是线路在高峰时段拥堵，属于服务质量问题，换客户端解决不了。</li></ol>
<h2>向别人求助前</h2>
<p>准备好这些信息：系统和客户端的版本、出问题的时间、日志里的报错文字、已经试过的步骤。截图时遮住订阅链接和服务器地址。</p>`,
  sources: [['Clash Verge Rev Windows FAQ', 'https://www.clashverge.dev/faq/windows.html'], ['Clash Verge Rev 订阅说明', 'https://www.clashverge.dev/guide/profile.html'], SRC.mihomoDoc],
  related: [['订阅链接的导入与更新', '@/subscription.html'], ['DNS 与 fake-ip', '@/dns.html'], ['常见问题', '@/faq.html']],
});

const safety = guide({
  path: 'download-safety.html', nav: 'fix', crumbName: '下载与校验',
  title: '代理客户端去哪里下载｜官方渠道、SHA256 校验与假冒下载站辨别',
  desc: '列出 Clash Verge Rev、FlClash、v2rayN、Shadowrocket 各自的官方下载渠道，说明怎样用 SHA256 和 GPG 校验安装包，以及假冒下载站、修改版和共享账号的常见特征。',
  kw: 'Clash 下载',
  h1: '下载来源与安装包校验',
  intro: '代理客户端会接管你设备上的全部网络流量。装到一个被改过的版本，后果比装错普通软件严重得多。',
  body: `<h2>各客户端的官方渠道</h2>
<div class="tw"><table><thead><tr><th>客户端</th><th>官方渠道</th></tr></thead><tbody>
<tr><td>Clash Verge Rev</td><td>只通过 GitHub Release 发布；WinGet、Scoop、AUR 由社区维护</td></tr>
<tr><td>FlClash</td><td>GitHub Releases、F-Droid、Homebrew</td></tr>
<tr><td>v2rayN</td><td>GitHub Releases</td></tr>
<tr><td>v2rayNG</td><td>项目的 GitHub Releases</td></tr>
<tr><td>Mihomo</td><td>GitHub Releases</td></tr>
<tr><td>Shadowrocket</td><td>App Store，开发者显示为 Shadow Launch Technology Limited</td></tr>
</tbody></table></div>
<p>各项目的地址见页面底部的资料来源。本站不提供任何安装包。</p>
<h2>怎样确认自己在官方页面</h2>
<ol><li>看浏览器地址栏的域名是不是 <code>github.com</code>，以及后面的"用户名/项目名"是否与上表对应的仓库一致。</li><li>从仓库首页点进 Releases，不要相信搜索结果里直接给出的"下载地址"。</li><li>选标注为 Latest 的稳定版本。标注 Pre-release 的是测试版。</li></ol>
<h2>假冒下载站的常见特征</h2>
<ul><li>域名里带着客户端的名字，页面上却有大量广告和机场推荐。</li><li>下载按钮指向网盘或自己的服务器，而不是 GitHub。</li><li>提供"汉化版""增强版""免费节点版""去广告版"。这些开源客户端本来就没有广告。</li><li>要求关注公众号、加群或付费后才给下载链接。</li></ul>
<h2>校验 SHA256</h2>
<p>发布页通常会给出每个文件的 SHA256 值。下载后在本机计算一次，两者完全一致才说明文件没有被改过或损坏。</p>
${code(`# Windows（PowerShell）
Get-FileHash .\\文件名 -Algorithm SHA256

# macOS
shasum -a 256 文件名

# Linux
sha256sum 文件名`)}
<h2>校验 GPG 签名</h2>
<p>v2rayN 的项目自述给出了 GPG 指纹，用来防止镜像站、运营商或 CDN 劫持。校验需要先导入项目公布的公钥，然后验证签名文件：</p>
${code('gpg --verify 文件名.sig 文件名')}
<p>输出里的指纹要与项目自述公布的一致。</p>
<h2>关于镜像和加速下载</h2>
<p>GitHub 下载慢时，有人会使用第三方的加速镜像。文件经过了别人的服务器，更需要核对 SHA256。能直接从 GitHub 下载就不要用镜像。</p>
<h2>iPhone：不要用共享 Apple ID</h2>
<p>网上出售的"已购 Shadowrocket 的共享账号"有两个风险：账号随时可能被收回；如果按对方的要求在系统设置里登录了这个账号，对方可以远程锁定你的设备。详见 <a href="@/ios.html">iPhone 与 iPad 上的设置</a>。</p>
<h2>安装之后</h2>
<ul><li>在客户端的"关于"页面核对版本号，与发布页一致。</li><li>通过客户端自带的更新功能或回到官方发布页更新，不要点陌生网站上的"新版本下载"。</li><li>杀毒软件对这类软件报毒比较常见。只有确认文件来自官方且校验值一致时才放行。</li></ul>`,
  sources: [['Clash Verge Rev 安装说明', 'https://www.clashverge.dev/install.html'], SRC.verge, SRC.flclash, SRC.v2rayn, SRC.v2rayng, SRC.mihomo, SRC.rocket],
  related: [['macOS 上的客户端选择与设置', '@/macos.html'], ['订阅链接的导入与更新', '@/subscription.html'], ['按报错排查', '@/troubleshooting.html']],
});

// ---------------- 常见问题 ----------------
const QA = [
  ['这个网站是哪个客户端或机场的官网吗？', '都不是。本站由个人站长运营，是第三方教程站，与 Clash Verge Rev、FlClash、v2rayN、Shadowrocket 等项目以及任何机场品牌都没有隶属或认证关系。'],
  ['本站提供节点或安装包下载吗？', '不提供。本站只写使用教程。安装包请到各项目的官方渠道下载，节点由你购买的服务提供。'],
  ['新手应该选哪个客户端？', '服务商有官方客户端就先用官方的。否则，电脑上用 Clash Verge Rev 或 FlClash，Android 用 FlClash，iPhone 用 Shadowrocket。前提是服务商提供对应格式的订阅。'],
  ['Clash 还能用吗？', '原版 Clash 的代码仓库已经删除，不再更新。现在说的 Clash 多指延续其配置格式的 Mihomo 内核，以及基于它的 Clash Verge Rev、FlClash 等客户端。'],
  ['为什么我的订阅导不进去？', '最常见的原因是格式不匹配：Clash 系客户端需要 Clash 配置格式，v2rayN 需要分享链接格式。其次是链接复制不完整，或者当前网络打不开订阅地址。'],
  ['系统代理和 TUN 该开哪个？', '只用浏览器的话，系统代理就够了。游戏、命令行工具或某些不认系统代理的软件需要 TUN。两个不需要同时开。'],
  ['开着代理会不会影响国内网站？', '使用规则模式时，国内网站直连，不受影响。如果国内网站变慢或提示地区异常，检查是否误选了全局模式。'],
  ['客户端是免费的吗？', 'Clash Verge Rev、FlClash、v2rayN、Mihomo 是开源免费的。Shadowrocket 是付费应用，美国区标价 2.99 美元。'],
  ['教程里的界面和我的不一样怎么办？', '客户端更新后界面可能调整。功能一般还在，只是位置或名称变了，可以在设置里搜索关键词，或者查看项目的官方文档。'],
  ['本站的推广链接是怎么回事？', '首页有一个通往灵动云注册页的推广链接，已经标明。你通过它购买时本站可能获得佣金，支付的价格不变。教程内容不依赖任何一家服务。'],
];
const faq = {
  path: 'faq.html', nav: 'fix', crumb: [['常见问题', 'faq.html']],
  title: '梯子客户端常见问题｜选哪个客户端、订阅格式、系统代理与 TUN',
  desc: '代理客户端常见问题：新手选哪个客户端、原版 Clash 还能不能用、订阅导不进去的原因、系统代理和 TUN 的选择、客户端是否收费，以及本站的性质与推广披露。',
  kw: '梯子客户端常见问题',
  ld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: QA.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
  body: `<div class="wrap prose"><h1>梯子客户端常见问题</h1><div class="meta">更新于 ${TODAY}</div>
${QA.map(([q, a], i) => `<details${i < 2 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}
<p>具体的报错请看<a href="@/troubleshooting.html">按报错排查</a>。</p></div>`,
};

// ---------------- 关于 ----------------
const about = {
  path: 'about.html', nav: 'fix', crumb: [['本站说明', 'about.html']],
  title: '本站说明与推广披露｜梯子客户端教程',
  desc: '梯子客户端教程站的说明：本站由个人站长运营，是第三方教程站；说明资料来源、与各客户端项目和机场品牌的关系、推广链接与佣金，以及教程的更新方式。',
  kw: '梯子客户端教程站说明',
  body: `<div class="wrap prose"><h1>本站说明与推广披露</h1><div class="meta">更新于 ${TODAY}</div>
<h2>本站是什么</h2><p>本站（vpn.lingdongyungw.com）由个人站长运营，是第三方教程站，也是<a href="${MAIN}/">灵动云测评</a>的姊妹站。本站只写代理客户端的使用教程，不提供节点，不提供安装包，不出售任何服务。</p>
<h2>与各项目的关系</h2><p>Clash Verge Rev、FlClash、Mihomo、v2rayN、v2rayNG、Shadowrocket 由各自的开发者提供。本站与这些项目没有任何隶属、合作或认证关系，教程不代表项目方的立场。软件名称和商标归各自的权利人所有。</p>
<h2>推广链接</h2><p>首页有一个通往灵动云注册页的推广链接，并在按钮上标明。你通过它注册并购买时，本站可能获得佣金，你支付的价格不变。本站与灵动云品牌方没有隶属关系，不是它的官方网站。教程适用于任何提供标准订阅的服务。</p>
<h2>资料来源</h2><p>支持的系统、下载渠道、安装命令和配置项的含义，来自各项目的代码仓库、官方文档和应用商店页面，查阅日期为 ${TODAY}，每篇教程底部列出了具体来源。界面上的菜单名称根据站长的使用经验整理，可能随版本变化。</p>
<h2>更新方式</h2><p>客户端更新较快。发现教程与当前版本不符时，以项目的官方文档为准。</p>
<h2>法律提示</h2><p>不同国家和地区对跨境网络服务有不同规定，请了解并遵守你所在地的法律法规，不要将这些工具用于任何违法用途。</p></div>`,
};

const notFound = {
  path: '404.html', absRoot: true, noindex: true,
  title: '页面不存在（404）｜梯子客户端教程',
  desc: '你访问的页面不存在或已经移动。',
  body: `<div class="wrap prose"><h1>页面不存在</h1><p>你访问的地址不存在，或者页面已经移动。</p>
<ul><li><a href="@/index.html">教程首页</a></li><li><a href="@/clash-verge-rev.html">Clash Verge Rev 教程</a></li><li><a href="@/flclash.html">FlClash 教程</a></li><li><a href="@/troubleshooting.html">按报错排查</a></li></ul></div>`,
};

export const HOME = home;
export const CONCEPT_PAGES = [subscription, modes, dns, troubleshooting, safety, faq, about, notFound];
