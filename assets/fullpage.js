// 首页：整屏滑动（仅桌面端）、右侧圆点导航、开场动画的跳过与"每次会话只播一次"
// 内容全部在静态 HTML 里；本脚本只改变滚动方式，不加载、不隐藏任何正文。
(function () {
  var doc = document, root = doc.documentElement;

  // ---------- 开场动画 ----------
  var intro = doc.querySelector('.intro');
  if (intro) {
    var done = function () { intro.classList.add('gone'); try { sessionStorage.setItem('ldyIntro', '1'); } catch (e) {} };
    intro.addEventListener('click', done);
    doc.addEventListener('keydown', function (e) { if (!intro.classList.contains('gone')) { done(); } }, { once: true });
    intro.addEventListener('animationend', function (e) { if (e.animationName === 'introOut') done(); });
  }

  // ---------- 整屏滑动 ----------
  var secs = [].slice.call(doc.querySelectorAll('main > section'));
  var foot = doc.querySelector('footer.foot');
  if (!secs.length) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 961px) and (min-height: 620px) and (pointer: fine)');
  var header = doc.querySelector('header.top');
  var headH = function () { return header ? header.offsetHeight : 0; };
  var enabled = function () { return wide.matches && !reduce.matches; };
  var stops = foot ? secs.concat([foot]) : secs;

  function apply() { root.classList.toggle('fp-on', enabled()); }
  apply();
  (wide.addEventListener ? wide.addEventListener.bind(wide, 'change') : wide.addListener.bind(wide))(apply);
  (reduce.addEventListener ? reduce.addEventListener.bind(reduce, 'change') : reduce.addListener.bind(reduce))(apply);

  function topOf(el) { return el.getBoundingClientRect().top + window.pageYOffset; }
  // 当前所在的分屏：顶部已经到达或越过页眉下沿的最后一个
  function current() {
    var y = window.pageYOffset + headH() + 4, idx = 0;
    for (var i = 0; i < stops.length; i++) if (topOf(stops[i]) <= y) idx = i;
    return idx;
  }
  var lock = 0;
  // 滚动方式默认平滑；测试时可在 html 上设 data-fp-behavior="instant"
  function beh() { return root.getAttribute('data-fp-behavior') || 'smooth'; }
  function go(i) {
    i = Math.max(0, Math.min(stops.length - 1, i));
    var target = stops[i] === foot ? doc.documentElement.scrollHeight - window.innerHeight : topOf(stops[i]) - (i === 0 ? 0 : headH());
    if (i === 0) target = 0;
    lock = Date.now() + 750;
    window.scrollTo({ top: Math.max(0, target), behavior: beh() });
  }
  // dir: 1 向下，-1 向上。返回 true 表示由脚本接管这次滚动
  function step(dir) {
    var i = current(), el = stops[i], r = el.getBoundingClientRect(), vh = window.innerHeight;
    if (dir > 0) {
      if (i >= stops.length - 1) return false;                 // 已到页脚，交给浏览器
      if (r.bottom > vh + 6) return false;                     // 这一屏比视口高，先让它自然滚完
      go(i + 1); return true;
    }
    if (r.top < headH() - 6 && r.height > vh - headH() + 6) return false; // 在一个高分屏的中部，自然向上滚
    if (i <= 0) return false;
    // 上一屏如果比视口高，对齐到它的底部；否则对齐到顶部
    var prev = stops[i - 1], ph = prev.getBoundingClientRect().height;
    if (ph > vh - headH() + 6) { lock = Date.now() + 750; window.scrollTo({ top: topOf(prev) + ph - vh, behavior: beh() }); }
    else go(i - 1);
    return true;
  }
  function inScrollable(t) {
    for (; t && t !== doc.body; t = t.parentNode) {
      if (t.nodeType !== 1) continue;
      var cs = getComputedStyle(t);
      if (/(auto|scroll)/.test(cs.overflowY) && t.scrollHeight > t.clientHeight + 2) return true;
      if (/(auto|scroll)/.test(cs.overflowX) && t.scrollWidth > t.clientWidth + 2 && false) return true;
    }
    return false;
  }
  window.addEventListener('wheel', function (e) {
    if (!enabled() || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX) || inScrollable(e.target)) return;
    if (Date.now() < lock) { e.preventDefault(); return; }
    if (Math.abs(e.deltaY) < 6) return;
    if (step(e.deltaY > 0 ? 1 : -1)) e.preventDefault();
  }, { passive: false });
  window.addEventListener('keydown', function (e) {
    if (!enabled() || e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'SUMMARY' || tag === 'BUTTON' || (t && t.isContentEditable)) return;
    var dir = (e.key === 'PageDown' || e.key === 'ArrowDown' || (e.key === ' ' && !e.shiftKey)) ? 1 : (e.key === 'PageUp' || e.key === 'ArrowUp' || (e.key === ' ' && e.shiftKey)) ? -1 : 0;
    if (!dir) return;
    if (Date.now() < lock) { e.preventDefault(); return; }
    if (step(dir)) e.preventDefault();
  });

  // ---------- 右侧圆点导航 ----------
  var nav = doc.createElement('nav');
  nav.className = 'fp-dots'; nav.setAttribute('aria-label', '分屏导航');
  secs.forEach(function (s, i) {
    var h = s.querySelector('h1, h2'), a = doc.createElement('a');
    if (!s.id) s.id = 'screen-' + (i + 1);
    a.href = '#' + s.id; a.title = h ? h.textContent.trim() : '第 ' + (i + 1) + ' 屏';
    a.setAttribute('aria-label', a.title);
    a.addEventListener('click', function (e) { if (enabled()) { e.preventDefault(); go(i); } });
    nav.appendChild(a);
  });
  doc.body.appendChild(nav);
  var dots = nav.children, ticking = false;
  function mark() {
    ticking = false;
    var i = Math.min(current(), secs.length - 1);
    for (var k = 0; k < dots.length; k++) dots[k].classList.toggle('on', k === i);
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();
})();
