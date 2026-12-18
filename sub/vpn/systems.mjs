import { guide, code, SRC } from './lib.mjs';

export const SYSTEM_PAGES = [
guide({
  path: 'windows.html', nav: 'os', crumbName: 'Windows',
  title: 'Windows 梯子客户端怎么选｜Clash Verge Rev、FlClash、v2rayN 对比与设置',
  desc: 'Windows 上三款常用代理客户端的对比：Clash Verge Rev、FlClash、v2rayN 的系统要求、订阅格式和上手难度，以及 WebView2、管理员权限、系统代理残留、UWP 应用等 Windows 特有问题。',
  kw: 'Windows 梯子客户端',
  h1: 'Windows 上的客户端选择与设置',
  intro: 'Windows 上可选的客户端最多。先按订阅格式选客户端，再处理 Windows 特有的几个设置。',
  body: `<h2>三款客户端对比</h2>
<div class="tw"><table><thead><tr><th>客户端</th><th>系统要求</th><th>订阅格式</th><th>特点</th></tr></thead><tbody>
<tr><td><a href="@/clash-verge-rev.html">Clash Verge Rev</a></td><td>x64、x86；不支持 Windows 7</td><td>Clash 系配置</td><td>界面完整，文档齐全，有服务模式</td></tr>
<tr><td><a href="@/flclash.html">FlClash</a></td><td>Windows 10 及以上，x64、ARM64</td><td>Clash 系配置</td><td>界面简洁，和手机端操作一致</td></tr>
<tr><td><a href="@/v2rayn.html">v2rayN</a></td><td>Windows 10 及以上，x64、x86、arm64</td><td>分享链接格式</td><td>支持的协议多，选项也多</td></tr>
</tbody></table></div>
<h2>怎么选</h2>
<ul><li>服务商给的是 Clash 订阅：选 Clash Verge Rev 或 FlClash。</li><li>服务商给的是 v2ray 分享链接格式的订阅：选 v2rayN。</li><li>手机上也想用同一款：选 FlClash。</li><li>服务商有自己的官方客户端：先用官方客户端，省去导入订阅这一步。</li></ul>
<h2>Windows 特有的设置</h2>
<h3>WebView2</h3>
<p>Clash Verge Rev 的界面依赖 WebView2。Windows 11 自带；Windows 10 如果缺少，界面会是空白。重新安装 WebView2，或者下载文件名带 <code>fix_webview2</code> 的安装包。</p>
<h3>TUN 需要权限</h3>
<p>TUN 模式要创建虚拟网卡，普通权限做不到。Clash Verge Rev 可以在"设置 → 服务模式"安装服务；其他客户端需要右键"以管理员身份运行"。</p>
<h3>杀毒软件拦截</h3>
<p>安装服务或创建虚拟网卡时，杀毒软件可能弹出拦截提示。确认安装包来自官方发布页后再放行，不要因此去下载所谓的"免杀版"。</p>
<h3>退出后上不了网</h3>
<p>客户端异常退出时，系统代理设置可能没有恢复。打开"设置 › 网络和 Internet › 代理"，关闭"使用代理服务器"。也可以重新打开客户端，正常关闭系统代理后再退出。</p>
<h3>应用商店的应用不走代理</h3>
<p>UWP 应用默认不能访问本机回环地址，所以用不了系统代理。两个办法：用 Clash Verge Rev 文档里提到的"UWP 工具"为应用解除限制，或者改用 TUN 模式。</p>
<h3>命令行工具不走代理</h3>
<p>终端里的程序通常不读取系统代理。可以开启 TUN，或者为当前终端设置环境变量。端口换成你的客户端实际使用的端口。</p>
${code(`# PowerShell
$env:HTTP_PROXY = "http://127.0.0.1:7897"
$env:HTTPS_PROXY = "http://127.0.0.1:7897"`)}`,
  sources: [SRC.vergeDoc, SRC.flclash, ['v2rayN 发行文件说明', 'https://github.com/2dust/v2rayN/wiki/Release-files-introduction']],
  related: [['系统代理、TUN 与出站模式', '@/proxy-modes.html'], ['按报错排查', '@/troubleshooting.html'], ['下载来源与安装包校验', '@/download-safety.html']],
}),

guide({
  path: 'macos.html', nav: 'os', crumbName: 'macOS',
  title: 'Mac 梯子客户端怎么选｜Clash Verge Rev、FlClash、v2rayN 安装与"已损坏"提示',
  desc: 'macOS 上的代理客户端选择：三款客户端的系统版本要求、Apple 芯片与 Intel 安装包的区别、"应用已损坏"或无法验证开发者的处理命令，以及网络扩展授权和 DNS 变化。',
  kw: 'Mac 梯子客户端',
  h1: 'macOS 上的客户端选择与设置',
  intro: 'Mac 上最常卡住的地方不是设置，而是安装：这些开源客户端大多没有经过 Apple 公证，首次打开会被系统拦截。',
  body: `<h2>三款客户端的系统要求</h2>
<div class="tw"><table><thead><tr><th>客户端</th><th>macOS 版本</th><th>芯片</th></tr></thead><tbody>
<tr><td><a href="@/clash-verge-rev.html">Clash Verge Rev</a></td><td>官方文档写 macOS 12 及以上</td><td>Intel、Apple 芯片</td></tr>
<tr><td><a href="@/flclash.html">FlClash</a></td><td>macOS 12 及以上</td><td>Intel、Apple 芯片</td></tr>
<tr><td><a href="@/v2rayn.html">v2rayN</a></td><td>macOS 13.6 及以上</td><td>x64、arm64</td></tr>
</tbody></table></div>
<h2>先确认芯片类型</h2>
<p>点左上角苹果菜单里的"关于本机"。显示 Apple M 系列的是 Apple 芯片，下载 arm64 或 aarch64 版本；显示 Intel 的下载 x64 版本。装错版本会打不开或运行很慢。</p>
<h2>处理"已损坏"或"无法验证开发者"</h2>
<p>把应用拖进"应用程序"后首次打开，系统可能提示应用已损坏，或者无法验证开发者。这不代表文件真的坏了，而是因为应用没有经过公证。前提是你确认安装包来自官方发布页。</p>
<ol><li>先试系统自带的办法：打开"系统设置 › 隐私与安全性"，在页面下方找到被拦截的应用，点"仍要打开"。</li><li>不行的话，在"终端"里运行对应的命令：</li></ol>
${code(`# FlClash
xattr -dr com.apple.quarantine /Applications/FlClash*.app

# v2rayN
xattr -cr /Applications/v2rayN.app`)}
<p>Clash Verge Rev 的官方 FAQ 对"软件包损坏"给出的原因不同：旧版本还在运行时安装了新版本。它建议把旧版本彻底卸载、删除相关文件后再重新安装。</p>
<h2>首次连接的授权</h2>
<ul><li>开启系统代理时，系统会要求输入密码来修改网络设置。</li><li>开启 TUN 时，需要授权安装辅助程序或网络扩展，同样要输入密码。</li></ul>
<h2>开启 TUN 后 DNS 变了</h2>
<p>Clash Verge Rev 的文档写明：开启 Tun 模式会把系统 DNS 改成 223.6.6.6，关闭后恢复。如果关闭后 DNS 没有恢复，到"系统设置 › 网络"里手动改回自动。</p>
<h2>退出后上不了网</h2>
<p>打开"系统设置 › 网络"，进入当前网络的"详细信息 › 代理"，关闭里面打开的各项代理。</p>
<h2>用 Homebrew 安装</h2>
<p>FlClash 的项目自述给出了 Homebrew 的安装方式：</p>
${code(`brew tap chen08209/tap
brew install --cask flclash`)}
<h2>终端里的程序</h2>
${code(`export http_proxy=http://127.0.0.1:7897
export https_proxy=http://127.0.0.1:7897`)}
<p>端口换成你的客户端实际使用的端口。只对当前终端窗口有效。</p>`,
  sources: [SRC.flclash, ['Clash Verge Rev macOS FAQ', 'https://www.clashverge.dev/faq/macos.html'], ['v2rayN 发行文件说明', 'https://github.com/2dust/v2rayN/wiki/Release-files-introduction']],
  related: [['下载来源与安装包校验', '@/download-safety.html'], ['系统代理、TUN 与出站模式', '@/proxy-modes.html'], ['按报错排查', '@/troubleshooting.html']],
}),

guide({
  path: 'android.html', nav: 'os', crumbName: 'Android',
  title: '安卓梯子客户端怎么选｜FlClash、v2rayNG 安装与后台保活设置',
  desc: 'Android 上的代理客户端选择：FlClash 与 v2rayNG 的订阅格式区别、APK 架构怎么选、安装未知来源应用、VPN 授权、电池优化白名单、私人 DNS 的影响，以及分应用代理。',
  kw: '安卓梯子客户端',
  h1: 'Android 上的客户端选择与设置',
  intro: 'Android 上的问题多数和系统的省电机制有关：客户端在后台被关掉，连接就断了。装好之后，记得把保活设置做完。',
  body: `<h2>两款客户端</h2>
<div class="tw"><table><thead><tr><th>客户端</th><th>订阅格式</th><th>下载渠道</th></tr></thead><tbody>
<tr><td><a href="@/flclash.html">FlClash</a></td><td>Clash 系配置</td><td>GitHub Releases、F-Droid</td></tr>
<tr><td>v2rayNG</td><td>分享链接格式</td><td>项目的 GitHub Releases</td></tr>
</tbody></table></div>
<p>v2rayNG 是 v2rayN 作者的手机端项目。服务商有官方 Android 客户端的，优先用官方客户端。</p>
<h2>APK 架构怎么选</h2>
<p>FlClash 提供 arm64-v8a、armeabi-v7a 和 x86_64 三种 APK。近几年的手机选 arm64-v8a；很老的 32 位手机选 armeabi-v7a；x86_64 主要用于模拟器。</p>
<h2>安装</h2>
<ol><li>用浏览器从官方渠道下载 APK。</li><li>系统提示"不允许安装未知来源应用"时，只为这个浏览器或文件管理器开启允许，安装完成后可以关掉。</li><li>首次连接时，系统会询问是否允许建立 VPN 连接，选择确定。</li></ol>
<h2>防止后台被关闭</h2>
<p>各品牌的菜单名称不同，要做的事情是同样的三件：</p>
<ol><li><b>关闭电池优化</b>：在系统设置的应用详情里，把这款客户端的电池策略改成"不限制"或"无限制"。</li><li><b>允许自启动和后台运行</b>：部分国产系统有单独的自启动管理，需要手动打开。</li><li><b>在最近任务里锁定</b>：打开最近任务界面，长按或下拉客户端的卡片，选择锁定。</li></ol>
<h2>私人 DNS 会影响分流</h2>
<p>Mihomo 文档写明：Android 开启"私人 DNS"后，TUN 的 DNS 劫持不生效，可能导致分流异常或解析变慢。到"设置 › 网络 › 私人 DNS"里改成"关闭"或"自动"。</p>
<h2>同一时间只能有一个 VPN</h2>
<p>Android 只允许一个 VPN 连接。打开另一款 VPN 类应用，包括某些广告拦截和加速器，会把当前连接顶掉。</p>
<h2>分应用代理</h2>
<p>多数客户端支持只让指定的应用走代理，或者让指定的应用绕过。银行、支付类应用检测到 VPN 可能拒绝工作，把它们加入绕过名单即可。</p>
<h2>切换网络后不通</h2>
<p>从 Wi-Fi 切到移动数据后，如果连接没有自动恢复，在客户端里停止再启动一次。</p>`,
  sources: [SRC.flclash, SRC.v2rayng, ['Mihomo 文档：TUN', 'https://wiki.metacubex.one/config/inbound/tun/']],
  related: [['FlClash 使用教程', '@/flclash.html'], ['DNS 与 fake-ip', '@/dns.html'], ['按报错排查', '@/troubleshooting.html']],
}),

guide({
  path: 'ios.html', nav: 'os', crumbName: 'iPhone / iPad',
  title: 'iPhone 梯子怎么设置｜非大陆区 Apple ID、Shadowrocket 与 VPN 配置授权',
  desc: 'iPhone 和 iPad 使用代理客户端的完整流程：为什么需要其他地区的 Apple ID、切换 App Store 账号时怎样不影响 iCloud、Shadowrocket 的购买与授权，以及低电量模式和多个 VPN 配置的影响。',
  kw: 'iPhone 梯子设置',
  h1: 'iPhone 与 iPad 上的设置',
  intro: 'iOS 上的难点在客户端的获取：这类应用在中国大陆区的 App Store 没有上架，而 iOS 又不能像 Android 那样自由安装应用。',
  body: `<h2>为什么需要其他地区的 Apple ID</h2>
<p>Shadowrocket 等代理客户端只在部分国家和地区的 App Store 上架。要下载它们，需要一个注册地区不是中国大陆的 Apple ID。</p>
<h2>只切换 App Store 的账号</h2>
<p>iPhone 上有两处登录 Apple ID 的地方：系统设置顶部的 iCloud 账号，和 App Store 里的账号。下载应用只需要切换后者。</p>
<ol><li>打开 App Store，点右上角的头像。</li><li>滑到底部，退出当前账号。</li><li>登录其他地区的 Apple ID，下载应用。</li><li>下载完成后，可以换回原来的账号。已经安装的应用可以继续使用。</li></ol>
<div class="box warn"><b>不要在"设置"顶部的 iCloud 里登录别人的 Apple ID。</b>这样做会让对方能够通过"查找"功能锁定甚至抹掉你的设备。网上出售的共享账号有这种风险。使用自己注册的账号最稳妥。</div>
<h2>购买 Shadowrocket</h2>
<p>Shadowrocket 在美国区的标价是 2.99 美元。购买一次后，同一个 Apple ID 以后可以重复下载。操作步骤见 <a href="@/shadowrocket.html">Shadowrocket 使用教程</a>。</p>
<h2>服务商自己的客户端</h2>
<p>有些服务商提供自己的 iOS 客户端，获取方式由它们各自说明。优先按服务商的官方指引操作。</p>
<h2>首次连接的授权</h2>
<p>第一次打开连接开关时，系统会弹出"想要添加 VPN 配置"的提示。选择允许，并用密码、面容 ID 或触控 ID 确认。之后可以在"设置 › 通用 › VPN 与设备管理"里看到这个配置。</p>
<h2>iOS 特有的几个现象</h2>
<ul>
<li><b>同一时间只有一个 VPN 配置生效。</b>装了多个代理或 VPN 类应用时，后打开的会把先打开的顶掉。</li>
<li><b>低电量模式会限制后台。</b>连接经常自己断开时，先关闭低电量模式再观察。</li>
<li><b>切换网络后需要重连。</b>从 Wi-Fi 换到蜂窝网络后不通，把开关关掉再打开。</li>
<li><b>系统更新后配置失效。</b>到"设置 › 通用 › VPN 与设备管理"里删除旧配置，回到客户端重新连接，让它再创建一次。</li>
</ul>
<h2>应用内购买和订阅续费</h2>
<p>用其他地区的 Apple ID 购买应用，需要那个地区的支付方式或礼品卡余额。充值前确认礼品卡的地区和账号地区一致，不同地区的礼品卡不能混用。</p>`,
  sources: [SRC.rocket],
  related: [['Shadowrocket 使用教程', '@/shadowrocket.html'], ['订阅链接的导入与更新', '@/subscription.html'], ['下载来源与安装包校验', '@/download-safety.html']],
}),

guide({
  path: 'linux.html', nav: 'os', crumbName: 'Linux',
  title: 'Linux 梯子客户端安装｜Clash Verge Rev、FlClash、v2rayN 与 Mihomo 内核',
  desc: 'Linux 上的代理客户端安装：Clash Verge Rev、FlClash、v2rayN 各自的安装包格式与命令，GNOME 托盘图标的处理，终端和 apt、git、docker 的代理设置，以及无桌面环境下使用 Mihomo 内核。',
  kw: 'Linux 梯子客户端',
  h1: 'Linux 上的客户端选择与设置',
  intro: 'Linux 分两种情况：有桌面环境的用图形客户端，服务器和路由器这类没有桌面的直接跑内核。',
  body: `<h2>图形客户端</h2>
<div class="tw"><table><thead><tr><th>客户端</th><th>架构</th><th>安装包</th></tr></thead><tbody>
<tr><td><a href="@/clash-verge-rev.html">Clash Verge Rev</a></td><td>x64、arm64</td><td>deb、rpm，Arch 可用 AUR</td></tr>
<tr><td><a href="@/flclash.html">FlClash</a></td><td>x64、ARM64</td><td>.deb、.rpm、AppImage</td></tr>
<tr><td><a href="@/v2rayn.html">v2rayN</a></td><td>x64、arm64</td><td>deb、rpm、便携版 zip</td></tr>
</tbody></table></div>
<h2>安装命令</h2>
${code(`# Debian / Ubuntu：安装下载好的 deb
sudo apt install -y ./文件名.deb

# Fedora / RHEL：安装下载好的 rpm
sudo dnf install -y ./文件名.rpm

# Arch：Clash Verge Rev
yay -S clash-verge-rev-bin

# AppImage 或便携版：加上执行权限后运行
chmod +x ./文件名
./文件名`)}
<p>v2rayN 对发行版版本有要求：Debian 12、Ubuntu 24.04、Fedora 36、Red Hat 9 及以上。</p>
<h2>GNOME 上看不到托盘图标</h2>
<p>GNOME 默认不显示传统的托盘图标。FlClash 的项目自述说明，需要安装"AppIndicator and KStatusNotifierItem Support"扩展。其他客户端在 GNOME 上遇到同样的问题，也用这个扩展解决。</p>
<h2>终端里的代理</h2>
<p>图形客户端的"系统代理"只对读取桌面代理设置的程序有效。终端里需要单独设置，端口换成你的客户端实际使用的端口。</p>
${code(`export http_proxy=http://127.0.0.1:7897
export https_proxy=http://127.0.0.1:7897
export no_proxy=localhost,127.0.0.1

# git 单独设置
git config --global http.proxy http://127.0.0.1:7897

# 取消
unset http_proxy https_proxy
git config --global --unset http.proxy`)}
<p><code>sudo</code> 默认不继承这些环境变量，所以 <code>sudo apt update</code> 不会走代理。可以用 <code>sudo -E</code> 保留环境变量，或者开启 TUN 模式一次解决。</p>
<h2>Docker</h2>
<p>Docker 守护进程拉取镜像时不读取你终端里的环境变量，需要在 systemd 的配置里为 docker 服务单独设置代理，改完后重启服务。容器内部的程序则由容器自己的环境变量决定。</p>
<h2>没有桌面环境</h2>
<p>服务器和路由器上直接运行 Mihomo 内核：准备一份配置文件，用 systemd 管理进程。配置项的含义和一份最小配置见 <a href="@/mihomo.html">Mihomo 内核配置入门</a>。</p>
<h2>TUN 与权限</h2>
<p>TUN 模式要创建虚拟网卡和修改路由表，需要 root 权限或相应的 capability。图形客户端开启 TUN 时会通过系统的授权对话框请求权限。</p>`,
  sources: [SRC.vergeDoc, SRC.flclash, ['v2rayN 发行文件说明', 'https://github.com/2dust/v2rayN/wiki/Release-files-introduction'], SRC.mihomoDoc],
  related: [['Mihomo 内核配置入门', '@/mihomo.html'], ['系统代理、TUN 与出站模式', '@/proxy-modes.html'], ['按报错排查', '@/troubleshooting.html']],
}),
];
