// 清楓習字教室 — 共通スクリプト
(function () {
  // スマホのメニュー開閉
  var btn = document.querySelector('.menu-btn');
  var langPick = document.querySelector('.lang-pick');
  var langBtn = langPick && langPick.querySelector('.lang-btn');
  var langMenu = langPick && langPick.querySelector('.lang-menu');
  function setLang(open) {
    if (!langBtn) return;
    langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    langMenu.hidden = !open;
  }
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (btn) {
    btn.addEventListener('click', function () {
      var open = !document.body.classList.contains('nav-open');
      setNav(open);
      if (open) setLang(false);
    });
    document.querySelectorAll('.gnav a').forEach(function (a) {
      a.addEventListener('click', function () { setNav(false); });
    });
  }
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var open = langBtn.getAttribute('aria-expanded') !== 'true';
      setLang(open);
      if (open) setNav(false);
    });
    document.addEventListener('click', function (e) {
      if (!langPick.contains(e.target)) setLang(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setLang(false);
    });
  }

  // スクロールでふわっと表示
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // スマホ下部の固定ボタン（少しスクロールしてから出す）
  var fixed = document.querySelector('.fixed-cta');
  if (fixed) {
    document.body.classList.add('has-fixed-cta');
    var busy = new Set(); // 大きなボタンや注文欄が見えているあいだは隠す
    var onScroll = function () { fixed.classList.toggle('show', window.scrollY > 480 && !busy.size); };
    if ('IntersectionObserver' in window) {
      var hide = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) busy.add(e.target); else busy.delete(e.target); });
        onScroll();
      }, { rootMargin: '0px 0px -20% 0px' });
      document.querySelectorAll('.cta-band, .lp-cta, .msg-box, #make, #pick, #try, .site-footer').forEach(function (el) { hide.observe(el); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 見出しのひと筆と花まる：見えたときに一度だけ描く
  var draw = document.querySelectorAll('.h-sec em, .maru[data-auto]');
  var paint = function (el) { el.classList.add(el.matches('em') ? 'drawn' : 'go'); };
  if ('IntersectionObserver' in window) {
    var pen = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { paint(e.target); pen.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -15% 0px' });
    draw.forEach(function (el) { pen.observe(el); });
  } else draw.forEach(paint);

  // 一字ずつ書く（ほかのページの処理からも使う）
  // 9文字以上は、右から左へ列を分ける。1〜3文字も、枠の中央に置く
  window.sayakaInk = function (el, word) {
    el.textContent = '';
    el.classList.remove('ink-cols');
    el.style.fontSize = '';
    var chars = Array.from(word), n = chars.length, i = 0;
    var cols = n > 16 ? 3 : n > 8 ? 2 : 1;
    function add(parent, ch) {
      var s = document.createElement('span'); s.textContent = ch; s.style.setProperty('--i', i++); parent.appendChild(s);
    }
    if (cols === 1) chars.forEach(function (ch) { add(el, ch); });
    else {
      el.classList.add('ink-cols');
      var per = Math.ceil(n / cols);
      for (var c = 0; c < cols; c++) {
        var col = document.createElement('span'); col.className = 'ink-col';
        chars.slice(c * per, (c + 1) * per).forEach(function (ch) { add(col, ch); });
        el.appendChild(col);
      }
    }
  };
  window.sayakaFitInk = function (el, box) {
    box = box || el.parentElement;
    if (!box) return;
    el.style.fontSize = '';
    var maxH = box.clientHeight * 0.78, maxW = box.clientWidth * 0.74;
    var fs = parseFloat(getComputedStyle(el).fontSize) || 16;
    for (var k = 0; k < 14; k++) {
      var r = el.getBoundingClientRect();
      if (r.height <= maxH && r.width <= maxW) break;
      fs *= 0.9;
      el.style.fontSize = fs + 'px';
    }
  };

  // お知らせ
  var toast;
  function say(t) {
    if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast); }
    toast.textContent = t; toast.classList.add('on');
    clearTimeout(toast._t); toast._t = setTimeout(function () { toast.classList.remove('on'); }, 5000);
  }
  // どのページで押されたかだけを数える（入力した内容は送らない）
  function track(name) { if (window.sayakaTrack) window.sayakaTrack(name, { page: location.pathname }); }
  function copy(text, ok, ng) { try { navigator.clipboard.writeText(text).then(ok, ng); } catch (e) { ng(); } }
  // コピーできたら、手順の①を済みにして②を目立たせる（LINEから戻ってきたときも、次にすることが分かる）
  function stepped(el) { var ol = el.closest('.msg-box, #try, #pick'); ol = ol && ol.querySelector('.line-steps'); if (ol) ol.classList.add('copied'); }

  // LINEで送る文：［コピーしてLINEを開く］は、ひと押しで両方できる
  document.querySelectorAll('.msg-box').forEach(function (box) {
    var text = box.querySelector('.bubble'), done = box.querySelector('.done');
    var ok = function () { stepped(box); done.textContent = 'コピーしました。LINEのトーク画面に貼り付けて送ってください。'; };
    var ng = function () {
      var r = document.createRange(); r.selectNodeContents(text);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      done.textContent = '文を選択しました。長押し、または Ctrl+C（Macは⌘+C）でコピーしてください。';
    };
    box.querySelectorAll('[data-copy], a[data-copy-open]').forEach(function (b) {
      b.addEventListener('click', function () { copy(text.innerText, ok, ng); track(b.matches('a') ? 'copy_open_line' : 'copy_only'); });
    });
  });
  // data-line-text を持つLINEボタン：その文をコピーしてから開く
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-line-text]');
    if (a) track('copy_open_line');
    if (a) copy(a.dataset.lineText, function () { stepped(a); }, function () { say('コピーできませんでした。LINEで、ご希望をそのまま送ってください。'); });
  });

  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
