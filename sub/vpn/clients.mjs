import { guide, code, ext, SRC } from './lib.mjs';

const needSub = '<div class="box">教程里的"订阅链接"由你购买的服务提供。客户端本身不带任何节点。拿到链接前，先看<a href="@/subscription.html">订阅链接的导入与更新</a>。</div>';

export const CLIENT_PAGES = [
guide({
  path: 'clash-verge-rev.html', nav: 'verge', crumbName: 'Clash Verge Rev 教程',
  title: 'Clash Verge Rev 使用教程｜下载安装、导入订阅、系统代理与 TUN 模式',
  desc: 'Clash Verge Rev 桌面客户端教程：官方下载渠道、Windows / macOS / Linux 安装、导入订阅链接、开启系统代理或 Tun 模式、安装服务模式，以及 WebView2 等常见问题。',
  kw: 'Clash Verge Rev 教程',
  h1: 'Clash Verge Rev 使用教程：安装、导入订阅与 TUN 模式',
  intro: 'Clash Verge Rev 是桌面端的图形客户端，内置 Mihomo（Clash.Meta）内核，支持 Windows、macOS 和 Linux。下面按"下载 → 安装 → 导入订阅 → 打开代理"的顺序说明。',
  body: `${needSub}
<h2>支持的系统</h2>
<div class="tw"><table><thead><tr><th>系统</th><th>说明</th></tr></thead><tbody>
<tr><td>Windows</td><td>x64 和 x86；Windows 7 已不再支持</td></tr>
<tr><td>macOS</td><td>Intel 和 Apple 芯片；官方文档写的是 macOS 12 及以上</td></tr>
<tr><td>Linux</td><td>x64 和 arm64，提供 deb、rpm 安装包，Arch 可用 AUR</td></tr>
</tbody></table></div>
<h2>第一步：从官方渠道下载</h2>
<p>官方文档写明，Clash Verge Rev 目前只通过 GitHub Release 发布。打开它的代码仓库，进入 Releases，选最新的稳定版本。</p>
<ul><li><b>Windows</b>：不确定架构时下载 x64 版本。文件名带 <code>fix_webview2</code> 的安装包内置了 WebView2，系统缺少这个组件时用它。</li><li><b>macOS</b>：Apple 芯片下载 aarch64 版本，Intel 芯片下载 x64 版本。</li><li><b>Linux</b>：Debian / Ubuntu 用 deb，Fedora 等用 rpm。</li></ul>
<p>也可以用包管理器安装，它们由社区维护，项目方不为这些渠道的问题提供支持：</p>
${code(`winget install ClashVergeRev.ClashVergeRev
scoop install extras/clash-verge-rev
yay -S clash-verge-rev-bin`)}
<h2>第二步：安装并首次启动</h2>
<ol><li>运行安装包，按提示完成安装。</li><li>启动后如果界面是空白的，多半是系统缺少 WebView2：重新安装 WebView2，或者改用带 <code>fix_webview2</code> 的安装包。</li><li>国产杀毒软件可能拦截后面的服务模式安装，确认安装包来自官方 Release 后再放行。</li></ol>
<h2>第三步：导入订阅</h2>
<ol><li>在左侧进入"订阅"页面。</li><li>把订阅链接粘贴到顶部的输入框，点"导入"。这是文档里说的"订阅链接导入"。</li><li>导入成功后会出现一张订阅卡片，点一下选中它。</li></ol>
<p>如果导入时报 <code>client error(Connect)</code>，文档给出的办法是在"订阅链接配置"里勾选"允许无效证书（危险）"。这个选项会跳过证书校验，只在确认链接来源可信时临时使用。也可以把本地的配置文件拖进窗口来导入。</p>
<h2>第四步：选择节点和模式</h2>
<ol><li>进入"代理"页面，在顶部选择模式：规则、全局或直连。日常使用选"规则"。</li><li>在代理组里选一个节点。点延迟测试可以看到各节点的响应时间。</li></ol>
<h2>第五步：打开代理</h2>
<p>有两种方式，任选其一：</p>
<ul><li><b>系统代理</b>：在"设置"里打开"系统代理"开关。浏览器等遵守系统代理的程序会走代理。</li><li><b>Tun 模式</b>：在"设置"里打开"Tun 模式"。它通过虚拟网卡接管流量，能覆盖不遵守系统代理的程序。</li></ul>
<p>两者的区别见<a href="@/proxy-modes.html">系统代理、TUN 与出站模式</a>。</p>
<h2>Tun 模式需要服务模式或管理员权限</h2>
<p>官方 FAQ 说明：在 Windows 上，普通权限下无法使用 Tun。解决办法有两个：</p>
<ul><li>在"设置 → 服务模式"里安装服务，之后普通权限也能用 Tun。</li><li>或者右键选择"以管理员身份运行"。</li></ul>
<p>macOS 上开启 Tun 后，客户端会把系统 DNS 改成 223.6.6.6，关闭 Tun 时再恢复。这是文档写明的行为，不是故障。</p>
<h2>更新订阅</h2>
<p>在"订阅"页面右键订阅卡片，可以手动更新，也可以在编辑里设置自动更新间隔。节点全部超时时，先更新一次订阅。</p>
<h2>本地端口</h2>
<p>有些程序需要手动填写代理地址。官方 macOS FAQ 提到的默认代理端口是 <code>7897</code>，地址填 <code>127.0.0.1</code>。实际端口以"设置"里显示的为准。</p>
<h2>常见问题</h2>
<details><summary>macOS 提示软件包已损坏</summary><p>官方 FAQ 的说法是：旧版本还在运行时安装新版本会出现这个提示，需要把旧版本彻底卸载并删除相关文件后重新安装。</p></details>
<details><summary>浏览器能用，某个软件不能用</summary><p>那个软件没有走系统代理。改用 Tun 模式，或者在软件里手动填写本地代理地址和端口。</p></details>
<details><summary>Windows 应用商店里的应用不走代理</summary><p>UWP 应用默认不能访问本机回环地址。官方 FAQ 提到了"UWP 工具"，用它为对应的应用解除限制。</p></details>`,
  sources: [SRC.verge, SRC.vergeDoc, ['Clash Verge Rev 安装说明', 'https://www.clashverge.dev/install.html'], ['Clash Verge Rev Windows FAQ', 'https://www.clashverge.dev/faq/windows.html']],
  related: [['Windows 上的客户端选择与设置', '@/windows.html'], ['订阅链接的导入与更新', '@/subscription.html'], ['按报错排查', '@/troubleshooting.html']],
}),

guide({
  path: 'flclash.html', nav: 'flclash', crumbName: 'FlClash 教程',
  title: 'FlClash 使用教程｜Android、Windows、macOS、Linux 安装与订阅导入',
  desc: 'FlClash 多平台客户端教程：官方下载渠道与各系统安装包、macOS 未公证的处理方法、导入订阅链接、出站模式、系统代理与 TUN，以及 Android 后台保活设置。',
  kw: 'FlClash 教程',
  h1: 'FlClash 使用教程：四个平台的安装与设置',
  intro: 'FlClash 是开源、无广告的多平台代理客户端，一套界面覆盖 Android、Windows、macOS 和 Linux，适合想在手机和电脑上用同一套操作的人。',
  body: `${needSub}
<h2>支持的系统与安装包</h2>
<div class="tw"><table><thead><tr><th>系统</th><th>要求</th><th>安装包</th></tr></thead><tbody>
<tr><td>Android</td><td>—</td><td>APK：arm64-v8a、armeabi-v7a、x86_64</td></tr>
<tr><td>Windows</td><td>Windows 10 及以上</td><td>安装程序（.exe）或便携版（.zip），x64 和 ARM64</td></tr>
<tr><td>macOS</td><td>macOS 12 及以上</td><td>DMG，Apple 芯片和 Intel 各一个</td></tr>
<tr><td>Linux</td><td>—</td><td>.deb、.rpm、AppImage，x64 和 ARM64</td></tr>
</tbody></table></div>
<p>近几年的 Android 手机基本都是 arm64-v8a。不确定时，在手机的"关于本机"里查处理器型号。</p>
<h2>第一步：下载</h2>
<p>项目自述列出的渠道是：GitHub Releases、F-Droid，以及 macOS 上的 Homebrew。</p>
${code(`brew tap chen08209/tap
brew install --cask flclash`)}
<p>搜索引擎里的"FlClash 下载站"不是这些渠道之一，不要使用。</p>
<h2>第二步：安装</h2>
<ul>
<li><b>Android</b>：允许浏览器或文件管理器安装应用，然后打开 APK。</li>
<li><b>Windows</b>：运行安装程序，或解压便携版后直接运行。</li>
<li><b>macOS</b>：把应用拖进"应用程序"。应用没有经过 Apple 公证，首次打开会被拦截，两种处理方式任选其一：在"系统设置 › 隐私与安全性"里点"仍要打开"，或者在终端运行下面的命令。</li>
</ul>
${code('xattr -dr com.apple.quarantine /Applications/FlClash*.app')}
<ul><li><b>Linux</b>：GNOME 桌面需要安装"AppIndicator and KStatusNotifierItem Support"扩展，托盘图标才会显示。</li></ul>
<p>首次启动要先接受免责声明，内核才会运行。</p>
<h2>第三步：导入订阅</h2>
<ol><li>进入"配置"页面，点添加按钮。</li><li>选择 URL，粘贴订阅链接，保存。</li><li>下载完成后，点一下新出现的配置，把它设为当前使用的配置。</li></ol>
<p>FlClash 也支持通过链接一键导入，格式是 <code>clash://install-config?url=</code> 后面接经过 URL 编码的订阅链接；<code>clashmeta://</code> 和 <code>flclash://</code> 开头的链接同样有效。它还支持从本地文件导入，并带有内置的配置编辑器。</p>
<h2>第四步：启动与出站模式</h2>
<ol><li>回到首页（仪表盘），点启动按钮。</li><li>Android 上首次启动会请求建立 VPN 连接，选择允许。</li><li>出站模式保持"规则"。排查问题时可以临时改成"全局"。</li></ol>
<h2>桌面端：系统代理与 TUN</h2>
<ul><li><b>系统代理</b>：开启后，浏览器等程序走代理。</li><li><b>TUN</b>：某个程序不走系统代理时开启。通常需要管理员权限。</li></ul>
<h2>Android：防止后台被关闭</h2>
<ol><li>在系统设置里找到 FlClash，把电池优化改为"不限制"或加入白名单。</li><li>在最近任务界面锁定 FlClash。</li><li>系统同一时间只允许一个 VPN 连接，开着其他 VPN 类应用时要先断开。</li></ol>
<h2>更新订阅</h2>
<p>在"配置"页面，点配置右侧的菜单可以手动更新，编辑页里可以设置自动更新间隔。</p>
<h2>常见问题</h2>
<details><summary>导入时提示格式错误</summary><p>确认粘贴的是完整链接，前后没有空格或换行。有些服务提供多种格式的订阅，FlClash 需要 Clash 系的配置格式。</p></details>
<details><summary>节点全部超时</summary><p>更新订阅，把 FlClash 升级到最新版本，并确认手机或电脑的时间是准确的。</p></details>
<details><summary>想在无界面的环境里运行</summary><p>项目自述提到，容器环境可以设置环境变量 <code>FLCLASH_ACCEPT_DISCLAIMER=1</code> 来接受免责声明。</p></details>`,
  sources: [SRC.flclash],
  related: [['Android 上的客户端选择与设置', '@/android.html'], ['系统代理、TUN 与出站模式', '@/proxy-modes.html'], ['按报错排查', '@/troubleshooting.html']],
}),

guide({
  path: 'shadowrocket.html', nav: 'rocket', crumbName: 'Shadowrocket 教程',
  title: 'Shadowrocket 小火箭使用教程｜购买、添加订阅与全局路由设置',
  desc: 'Shadowrocket（小火箭）iPhone / iPad 教程：在 App Store 购买的前提条件、添加订阅链接、首次连接授权、全局路由四种模式的区别，以及连接中断等常见问题。',
  kw: 'Shadowrocket 教程',
  h1: 'Shadowrocket（小火箭）使用教程：iPhone 与 iPad',
  intro: 'Shadowrocket 是 iPhone 和 iPad 上的规则代理客户端，俗称小火箭。它是付费应用，本身不包含任何节点，需要你自己提供订阅或配置。',
  body: `${needSub}
<h2>购买前要知道的三件事</h2>
<ul><li><b>它是付费应用。</b>美国区 App Store 的标价是 2.99 美元，其他地区的价格和上架情况可能不同。</li><li><b>中国大陆区的 App Store 搜不到它。</b>需要使用其他地区的 Apple ID 登录 App Store 后购买。</li><li><b>只在 App Store 里购买。</b>开发者在 App Store 的显示名称是 Shadow Launch Technology Limited。网上出售的"共享账号""安装包"都有风险：共享账号可能被用来锁定你的设备。</li></ul>
<h2>第一步：添加订阅</h2>
<ol><li>打开 Shadowrocket，点首页右上角的加号。</li><li>"类型"选择 Subscribe。</li><li>在 URL 一栏粘贴订阅链接，备注可以随便填。</li><li>点右上角完成，节点列表会自动下载。</li></ol>
<p>也可以先复制订阅链接再打开应用，它通常会提示是否从剪贴板导入。</p>
<h2>第二步：连接</h2>
<ol><li>在节点列表里点选一个节点，前面出现圆点表示已选中。</li><li>打开顶部的连接开关。</li><li>首次连接时，系统会询问是否允许添加 VPN 配置，选择允许，并用密码或面容 ID 确认。</li><li>状态栏出现 VPN 图标表示已经连接。</li></ol>
<h2>第三步：设置全局路由</h2>
<p>首页的"全局路由"决定哪些流量走节点：</p>
<div class="tw"><table><thead><tr><th>选项</th><th>效果</th><th>什么时候用</th></tr></thead><tbody>
<tr><td>配置</td><td>按配置文件里的规则分流</td><td>日常使用</td></tr>
<tr><td>代理</td><td>全部流量走节点</td><td>排查规则问题时临时使用</td></tr>
<tr><td>直连</td><td>全部不走节点</td><td>临时关闭代理</td></tr>
<tr><td>场景</td><td>按网络环境自动切换</td><td>需要自动化时</td></tr>
</tbody></table></div>
<p>日常选"配置"。国内应用打不开或提示地区异常，往往是误选了"代理"。</p>
<h2>更新订阅</h2>
<p>在节点列表里向下拉，或者在订阅上左滑后选择更新。也可以在"设置 › 订阅"里打开"打开时更新"，让它每次启动自动刷新。</p>
<h2>测试延迟</h2>
<p>点"连通性测试"可以测全部节点。结果显示超时的节点当前连不上，换一个再试。</p>
<h2>常见问题</h2>
<details><summary>过一会儿就自动断开</summary><p>检查是否开启了低电量模式，它会限制后台活动。iOS 同一时间只有一个 VPN 配置生效，其他 VPN 类应用连接时会把它顶掉。</p></details>
<details><summary>切换 Wi-Fi 和蜂窝网络后不通</summary><p>关闭连接开关再打开一次。</p></details>
<details><summary>换了手机，要重新购买吗</summary><p>不需要。用购买时的那个 Apple ID 登录 App Store，在已购项目里重新下载即可。</p></details>
<details><summary>Mac 上能用吗</summary><p>App Store 页面列出的平台包含 Mac，具体的系统要求以页面显示为准。Mac 上更常用的是 <a href="@/macos.html">macOS 页面</a>里介绍的桌面客户端。</p></details>`,
  sources: [SRC.rocket],
  related: [['iPhone 与 iPad 上的设置', '@/ios.html'], ['订阅链接的导入与更新', '@/subscription.html'], ['下载来源与安装包校验', '@/download-safety.html']],
}),

guide({
  path: 'v2rayn.html', nav: 'v2rayn', crumbName: 'v2rayN 教程',
  title: 'v2rayN 使用教程｜下载安装、添加订阅、系统代理与路由设置',
  desc: 'v2rayN 教程：支持的系统与版本要求、官方下载与签名校验、macOS 和 Linux 的安装命令、添加订阅分组、四种系统代理模式和"绕过大陆"路由的设置方法。',
  kw: 'v2rayN 教程',
  h1: 'v2rayN 使用教程：订阅、系统代理与路由',
  intro: 'v2rayN 是支持 Xray、sing-box 等内核的图形客户端。它最初只有 Windows 版本，现在也提供 macOS 和 Linux 版本。手机端是另一个项目 v2rayNG。',
  body: `${needSub}
<h2>支持的系统</h2>
<div class="tw"><table><thead><tr><th>系统</th><th>架构</th><th>版本要求</th></tr></thead><tbody>
<tr><td>Windows</td><td>x64、x86、arm64</td><td>Windows 10 及以上</td></tr>
<tr><td>macOS</td><td>x64、arm64</td><td>macOS 13.6 及以上</td></tr>
<tr><td>Linux</td><td>x64、arm64</td><td>Debian 12、Ubuntu 24.04、Fedora 36、Red Hat 9 及以上</td></tr>
</tbody></table></div>
<h2>第一步：下载</h2>
<p>只从项目的 GitHub Releases 下载。发布页里 zip 是便携版，其他格式是安装包。发行包里已经带有 Xray、sing-box 和 mihomo 内核，不需要另外下载。</p>
<p>项目自述给出了 GPG 指纹，用来校验下载的文件，防止镜像站、运营商或 CDN 劫持。校验方法见<a href="@/download-safety.html">下载来源与安装包校验</a>。</p>
<h2>第二步：安装</h2>
<ul><li><b>Windows</b>：解压便携版，运行 v2rayN。</li><li><b>macOS</b>：DMG 没有签名，系统会提示应用已损坏。安装后在终端运行下面第一条命令。</li><li><b>Linux</b>：按发行版选择 deb 或 rpm；便携版解压后加上执行权限，以普通用户运行。</li></ul>
${code(`# macOS：解除"应用已损坏"的提示
xattr -cr /Applications/v2rayN.app

# Debian / Ubuntu
sudo apt install -y ./v2rayN-linux-64.deb

# Fedora / RHEL
sudo dnf install -y ./v2rayN-linux-rhel-x64.rpm

# 便携版（macOS 或 Linux）
chmod +x v2rayN
./v2rayN`)}
<h2>第三步：添加订阅</h2>
<ol><li>在菜单栏打开"订阅分组"，选择"订阅分组设置"。</li><li>点"添加"，在地址一栏粘贴订阅链接，填一个备注，确定。</li><li>回到菜单栏的"订阅分组"，选择"更新全部订阅（不通过代理）"。</li><li>节点出现在列表里之后，选中一个，按回车或右键设为活动服务器。</li></ol>
<p>订阅地址必须是能够正常访问的普通网址。v2rayN 支持的订阅协议包括 VMess、Shadowsocks、SOCKS、VLESS、Trojan、Hysteria2、TUIC、WireGuard 和 AnyTLS。它使用的是分享链接格式的订阅，与 Clash 系的配置格式不同，购买服务前请确认对方提供这种格式。</p>
<h2>第四步：设置系统代理</h2>
<p>窗口底部的"系统代理"有四个选项：</p>
<div class="tw"><table><thead><tr><th>选项</th><th>效果</th></tr></thead><tbody>
<tr><td>清除系统代理</td><td>关闭代理，系统直接联网</td></tr>
<tr><td>自动配置系统代理</td><td>把系统代理指向 v2rayN，日常用这个</td></tr>
<tr><td>不改变系统代理</td><td>v2rayN 不碰系统设置，适合只让个别程序手动使用</td></tr>
<tr><td>PAC 模式</td><td>通过 PAC 文件决定哪些地址走代理</td></tr>
</tbody></table></div>
<h2>第五步：设置路由</h2>
<p>窗口底部的"路由"决定哪些流量走节点。项目 Wiki 给出的常用组合是：系统代理选"自动配置系统代理"，路由选"绕过大陆"。这样国内网站直连，其余走节点。</p>
<h2>Tun 模式</h2>
<p>窗口底部有 Tun 模式的开关，用来覆盖不遵守系统代理的程序。开启通常需要以管理员身份运行 v2rayN。</p>
<h2>常见问题</h2>
<details><summary>更新订阅失败</summary><p>先用浏览器打开订阅地址，看能否访问。能访问的话，换用"更新全部订阅（通过代理）"或"不通过代理"的另一个选项再试。</p></details>
<details><summary>节点测试全部是 -1</summary><p>检查系统时间是否准确。VMess 等协议对时间误差很敏感，相差一两分钟就会失败。</p></details>
<details><summary>手机上用什么</summary><p>Android 使用同一作者的 v2rayNG，iPhone 请看 <a href="@/shadowrocket.html">Shadowrocket 教程</a>。</p></details>`,
  sources: [SRC.v2rayn, SRC.v2raynWiki, ['v2rayN 发行文件说明', 'https://github.com/2dust/v2rayN/wiki/Release-files-introduction'], SRC.v2rayng],
  related: [['Windows 上的客户端选择与设置', '@/windows.html'], ['系统代理、TUN 与出站模式', '@/proxy-modes.html'], ['按报错排查', '@/troubleshooting.html']],
}),

guide({
  path: 'mihomo.html', nav: 'os', crumbName: 'Mihomo 内核入门',
  title: 'Mihomo 内核配置入门｜端口、模式、DNS 与 TUN 的最小配置',
  desc: 'Mihomo（原 Clash.Meta）内核入门：它和图形客户端的关系、适合谁使用、常用配置项 mixed-port、mode、external-controller、dns 和 tun 的含义，附一份可以对照的最小配置。',
  kw: 'Mihomo 配置',
  h1: 'Mihomo 内核配置入门：读懂配置文件里的关键项',
  intro: 'Mihomo 是 Clash Verge Rev、FlClash 等客户端背后的内核。它没有图形界面，靠一份 YAML 配置文件运行。即使只用图形客户端，读懂这些配置项也有助于排查问题。',
  body: `<h2>什么时候需要直接用内核</h2>
<ul><li>在没有桌面环境的 Linux 服务器或路由器上运行。</li><li>想完全控制配置，不依赖图形客户端。</li><li>图形客户端出问题，需要看懂它生成的配置。</li></ul>
<p>普通桌面用户不需要直接操作内核，用 <a href="@/clash-verge-rev.html">Clash Verge Rev</a> 或 <a href="@/flclash.html">FlClash</a> 就可以。</p>
<h2>通用配置项</h2>
<div class="tw"><table><thead><tr><th>配置项</th><th>含义</th><th>可选值或示例</th></tr></thead><tbody>
<tr><td><code>mixed-port</code></td><td>混合端口，同时支持 HTTP(S) 和 SOCKS5</td><td>例如 7890</td></tr>
<tr><td><code>port</code></td><td>HTTP(S) 代理端口</td><td>例如 7890</td></tr>
<tr><td><code>socks-port</code></td><td>SOCKS 代理端口</td><td>例如 7891</td></tr>
<tr><td><code>allow-lan</code></td><td>是否允许局域网内其他设备使用本机的代理端口</td><td>true / false</td></tr>
<tr><td><code>mode</code></td><td>运行模式，默认是规则模式</td><td>rule / global / direct</td></tr>
<tr><td><code>log-level</code></td><td>日志级别</td><td>silent / error / warning / info / debug</td></tr>
<tr><td><code>external-controller</code></td><td>外部控制接口，供面板和图形客户端调用</td><td>例如 127.0.0.1:9090</td></tr>
</tbody></table></div>
<p>文档没有给端口规定默认值，表里的数字只是常见写法。把 <code>external-controller</code> 的地址改成 0.0.0.0 会监听所有网卡，不要在不可信的网络里这样做。</p>
<h2>DNS 配置项</h2>
<div class="tw"><table><thead><tr><th>配置项</th><th>含义</th></tr></thead><tbody>
<tr><td><code>dns.enable</code></td><td>是否启用内置 DNS。为 false 时使用系统 DNS</td></tr>
<tr><td><code>dns.enhanced-mode</code></td><td>可选 fake-ip 或 redir-host，默认 redir-host</td></tr>
<tr><td><code>dns.fake-ip-range</code></td><td>fake-ip 使用的地址段，例如 198.18.0.1/16</td></tr>
<tr><td><code>dns.nameserver</code></td><td>默认的域名解析服务器列表</td></tr>
</tbody></table></div>
<p>两种模式的区别见 <a href="@/dns.html">DNS 与 fake-ip</a>。</p>
<h2>TUN 配置项</h2>
<div class="tw"><table><thead><tr><th>配置项</th><th>含义</th></tr></thead><tbody>
<tr><td><code>tun.enable</code></td><td>启用 TUN</td></tr>
<tr><td><code>tun.stack</code></td><td>网络栈实现，可选 system、gvisor、mixed 等</td></tr>
<tr><td><code>tun.auto-route</code></td><td>自动设置全局路由，把流量导入 TUN 网卡</td></tr>
<tr><td><code>tun.auto-detect-interface</code></td><td>自动选择出口网卡。多个网卡同时联网的设备建议手动指定</td></tr>
<tr><td><code>tun.dns-hijack</code></td><td>DNS 劫持，把匹配到的 DNS 请求交给内置 DNS 处理</td></tr>
</tbody></table></div>
<p>文档提醒了两点限制：在 macOS 和 Windows 上无法劫持发往局域网的 DNS；Android 开启"私人 DNS"后劫持不生效。</p>
<h2>一份最小配置</h2>
<p>下面的例子只包含上面提到的配置项，节点和规则部分由订阅提供，这里省略。</p>
${code(`mixed-port: 7890
allow-lan: false
mode: rule
log-level: info
external-controller: 127.0.0.1:9090

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query

tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53`)}
<h2>运行</h2>
<p>把配置保存为 <code>config.yaml</code>，放进一个目录，用 <code>-d</code> 指定这个目录启动。启用 TUN 需要 root 或管理员权限。</p>
${code('mihomo -d /etc/mihomo')}
<h2>常见问题</h2>
<details><summary>端口被占用</summary><p>日志里出现 address already in use，说明端口已被其他程序使用。换一个端口，或者关闭占用它的程序。</p></details>
<details><summary>开启 TUN 后局域网设备连不上</summary><p>检查规则里是否让私有地址段直连，以及 <code>auto-detect-interface</code> 是否选对了出口网卡。</p></details>`,
  sources: [SRC.mihomo, ['Mihomo 文档：全局配置', 'https://wiki.metacubex.one/config/general/'], ['Mihomo 文档：TUN', 'https://wiki.metacubex.one/config/inbound/tun/'], ['Mihomo 文档：DNS', 'https://wiki.metacubex.one/config/dns/']],
  related: [['Linux 上的客户端选择与设置', '@/linux.html'], ['DNS 与 fake-ip', '@/dns.html'], ['系统代理、TUN 与出站模式', '@/proxy-modes.html']],
}),
];
