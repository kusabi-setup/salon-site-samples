/* BELL 案 B — 節はすべて window.BELL（../_shared/bell-data.js）から描く */
(function () {
  'use strict';
  var B = window.BELL;
  if (!B) return;
  var S = B.store;
  var $ = function (id) { return document.getElementById(id); };
  if (S && S.area && document.getElementById('fv-tag')) document.getElementById('fv-tag').textContent = 'ヘアサロン ― バンコク・' + S.area;
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var svg = function (d, size) {
    size = size || 16;
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  };
  var IC = {
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" stroke="none"/>',
    person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',
    camera: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    train: '<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9 20l1.5-3.5M15 20l-1.5-3.5"/><circle cx="9.5" cy="14" r=".6" fill="currentColor"/><circle cx="14.5" cy="14" r=".6" fill="currentColor"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    cal: '<rect x="4" y="5.5" width="16" height="14" rx="1.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9 14l6 3M15 14l-6 3"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 005.5 5.5l1.5-2 4 1.5v3a2 2 0 01-2 2A15.5 15.5 0 014.5 5.5a2 2 0 012-2z"/>',
    chat: '<path d="M4 6.5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H10l-4 3.5V16.5H6a2 2 0 01-2-2z"/>',
    lang: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5M12 3.5C9.5 6 8.5 9 8.5 12s1 6 3.5 8.5"/>',
    x: '<path d="M4 4l16 16M20 4L4 20" stroke-width="1.8"/>',
    arrow: '<path d="M5 12h13M13 6l6 6-6 6"/>',
    swipe: '<path d="M4 12h16M16 8l4 4-4 4M8 8l-4 4 4 4"/>',
    tap: '<path d="M9 11V5.5a1.5 1.5 0 013 0V11m0-1.5a1.5 1.5 0 013 0V11m0-.5a1.5 1.5 0 013 0V15a6 6 0 01-6 6h-.5a6 6 0 01-5-2.7L5 15.5a1.5 1.5 0 012.4-1.8L9 15"/>'
  };

  /* ---------- 1. 最初の画面 ---------- */
  var book = $('book');
  book.href = B.booking.primary.href;
  book.setAttribute('aria-label', B.booking.label + '（' + B.booking.primary.label + '）');
  if (/^https?:/.test(book.href)) { book.target = '_blank'; book.rel = 'noopener'; }

  (function hero() {
    var slides = [].slice.call(document.querySelectorAll('#fv-slides .slide'));
    var lines = [].slice.call(document.querySelectorAll('#fv-lines i'));
    var i = 0, timer;
    function show(n) {
      slides[i].classList.remove('on');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('on');
      lines.forEach(function (l, k) {
        l.classList.remove('on', 'done');
        void l.offsetWidth; // 線の伸びを最初から
        if (k < i) l.classList.add('done');
        if (k === i) l.classList.add('on');
      });
    }
    function start() { clearInterval(timer); timer = setInterval(function () { show(i + 1); }, 5000); }
    var box = $('fv-slides');
    box.addEventListener('click', function () { show(i + 1); start(); });
    box.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i + 1); start(); } });
    start();
  })();

  /* メニュー */
  (function nav() {
    var nav = $('nav'), open = $('menu-open');
    function set(v) { nav.hidden = !v; open.setAttribute('aria-expanded', v); document.body.style.overflow = v ? 'hidden' : ''; }
    open.addEventListener('click', function () { set(true); });
    $('menu-close').addEventListener('click', function () { set(false); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  })();

  /* ---------- 2. 作品集（Instagram 9 件 ＋ 最初の画面に使っていない仕上がり写真） ---------- */
  (function lookbook() {
    // 作品集は Instagram 9 件。photos.hero に高解像度版がある投稿はそちらで描く（Story の画面写しと顔にロゴが重なる写真は使わない）
    // ig-7＝bb6（1 枚目に全幅で）、ig-3＝bb5（途中に全幅）、ig-8＝bb7（最後に全幅）、ig-5＝bb3
    var byImg = {};
    B.photos.hero.forEach(function (p) { byImg[p.image] = p; });
    var hiRes = { 'img/ig-7.webp': 'img/bb6.webp', 'img/ig-3.webp': 'img/bb5.webp', 'img/ig-8.webp': 'img/bb7.webp', 'img/ig-5.webp': 'img/bb3.webp' };
    var wide = { 'img/ig-7.webp': 'lead', 'img/ig-3.webp': 1, 'img/ig-8.webp': 1 };
    var ig = B.instagramPosts.items.slice(0, 9);
    var seq = ig.map(function (p) {
      return { post: p, hi: byImg[hiRes[p.image]] || null, wide: !!wide[p.image], lead: wide[p.image] === 'lead' };
    });
    // 1 枚目（窓辺の女性）を先頭に、最後の全幅（フェザーパーマ）を末尾に回す。ほかは新しい順
    var first = seq.filter(function (t) { return t.lead; });
    var last = seq.filter(function (t) { return t.post.image === 'img/ig-8.webp'; });
    seq = first.concat(seq.filter(function (t) { return first.indexOf(t) < 0 && last.indexOf(t) < 0; }), last);
    $('lb-grid').innerHTML = seq.map(function (t) {
      if (t.photo) {
        return '<a class="tile' + (t.wide ? ' wide' : '') + '" href="' + esc(S.instagram.url) + '" target="_blank" rel="noopener">' +
          '<img src="' + esc(t.photo.image) + '" alt="' + esc(t.photo.alt) + '" loading="lazy" width="' + t.photo.w + '" height="' + t.photo.h + '">' +
          '<span class="t-ico">' + svg(IC.camera, 18) + '</span></a>';
      }
      var p = t.post, im = t.hi ? t.hi : { image: p.image, w: 480, h: 480 };
      return '<a class="tile' + (t.wide ? ' wide' : '') + (t.lead ? ' tl-lead' : '') + '" href="' + esc(p.href) + '" target="_blank" rel="noopener" aria-label="Instagram の投稿（' + esc(p.date) + '）を開く">' +
        '<img src="' + esc(im.image) + '" alt="Instagram の投稿 ' + esc(p.date) + '" loading="lazy" width="' + im.w + '" height="' + im.h + '">' +
        '<span class="t-ico">' + svg(p.kind === 'reel' ? IC.play : IC.person, 18) + '</span>' +
        '<span class="t-date">' + esc(p.date) + '</span></a>';
    }).join('');
    var ins = S.instagram;
    $('lb-meta').innerHTML =
      '<span>Instagram（' + esc(ins.handle) + '）の ' + esc(B.instagramPosts.fetchedAt) + ' 時点の投稿です。公開後は新しい投稿が自動で並ぶ想定です。</span>' +
      '<a href="' + esc(ins.url) + '" target="_blank" rel="noopener">' + svg(IC.camera, 14) + 'Instagram で見る（' + ins.posts.toLocaleString() + ' 件）</a>';
  })();

  /* ---------- 3. スタイリスト ---------- */
  function socialLinks(so) {
    if (!so) return '';
    var out = [];
    if (so.instagram) out.push('<a href="' + esc(so.instagram.href) + '" target="_blank" rel="noopener" aria-label="Instagram ' + esc(so.instagram.handle) + '">' + svg(IC.camera, 15) + esc(so.instagram.handle) + '</a>');
    if (so.x) out.push('<a href="' + esc(so.x.href) + '" target="_blank" rel="noopener" aria-label="X ' + esc(so.x.handle) + '">' + svg(IC.x, 13) + esc(so.x.handle) + '</a>');
    return out.length ? '<p class="st-social">' + out.join('') + '</p>' : '';
  }
  $('st-list').innerHTML = B.stylists.map(function (s) {
    return '<article class="st">' +
      '<figure class="st-photo"><img src="' + esc(s.photo) + '" alt="' + esc(s.name) + '" loading="lazy"></figure>' +
      '<div class="st-body">' +
        '<p class="st-role">' + esc(s.role) + '</p>' +
        '<h3 class="st-name">' + esc(s.name) + '</h3>' +
        '<p class="st-one">' + esc(s.oneLiner.text) + '</p>' +
        '<ul class="st-tags">' + s.tags.items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<p class="st-lang">話せる言葉：' + esc(s.languages.items.join(' / ')) + '</p>' + socialLinks(s.social) +
        '<div class="st-works">' + s.works.items.map(function (w) { return '<img src="' + esc(w) + '" alt="' + esc(s.name) + ' の作品" loading="lazy">'; }).join('') + '</div>' +
      '</div></article>';
  }).join('');
  $('st-hint').innerHTML = svg(IC.swipe, 16) + '横にスワイプすると ' + B.stylists.length + ' 名とも見られます';

  /* ---------- 4. はじめての方へ ---------- */
  var F = B.firstVisit;
  $('first-lead').textContent = F.lead;
  $('sets').innerHTML = F.sets.map(function (s) {
    return '<div class="set">' + (s.image ? '<img class="set-img" src="' + esc(s.image) + '" alt="' + esc(s.name) + '" loading="lazy">' : '') + '<div class="set-body"><p class="set-tag">' + esc(s.tag) + '</p>' +
      '<p class="set-name">' + esc(s.name) + '</p>' +
      '<p class="set-items">' + esc(s.items) + '</p>' +
      '<p class="set-price"><s>' + esc(s.regular) + '</s><b>' + esc(s.price) + '</b><em>初回の料金</em></p></div></div>';
  }).join('');
  $('first-note').textContent = F.note;

  /* メニュー・料金 */
  var M = B.menu;
  $('menu-lead').textContent = M.lead;
  $('menu-groups').innerHTML = M.groups.map(function (g) {
    return '<div class="mg">' + (g.image ? '<figure class="mg-band"><img src="' + esc(g.image) + '" alt="' + esc(g.imageAlt || g.nameJa) + '" loading="lazy" width="800" height="800"></figure>' : '') + '<div class="mg-body"><h3>' + esc(g.nameJa) + '<small>' + esc(g.name.toUpperCase()) + '</small></h3>' +
      g.items.map(function (it) {
        return '<div class="mi"><span class="mi-name">' + esc(it.name) + (it.note ? '<small>' + esc(it.note) + '</small>' : '') + '</span>' +
          '<span class="mi-price">' + esc(it.price) + '</span></div>';
      }).join('') + '</div></div>';
  }).join('');
  $('menu-note').textContent = M.note;
  $('menu-imgnote').textContent = M.imageNote || '';

  /* 製品（横スクロールはこの行の中だけ） */
  var P = B.products;
  $('pd-title').textContent = P.title;
  $('pd-lead').textContent = P.lead;
  $('pd-row').innerHTML = P.items.map(function (p) {
    return '<div class="pd"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' +
      '<p class="pd-name">' + esc(p.name) + '</p><p class="pd-text">' + esc(p.text) + '</p><p class="pd-price">' + esc(p.price) + '</p></div>';
  }).join('');

  /* ---------- 5. ビフォー・アフター（自動切替＋タップ。スライダーは使わない） ---------- */
  (function change() {
    var A = B.beforeAfter;
    var frame = $('ba-frame');
    $('ba-title').textContent = A.title;
    $('ba-lead').textContent = A.lead || '';
    frame.innerHTML = '<img class="on" src="' + esc(A.base) + '" alt="施術前" loading="lazy">' +
      A.steps.map(function (s, k) { return '<img src="' + esc(s.after) + '" alt="' + esc(s.label) + 'にしたイメージ（生成 AI）" loading="lazy" data-k="' + k + '">'; }).join('') +
      '<span class="ba-badge">生成 AI のイメージ</span>' +
      '<span class="ba-label" id="ba-label">BEFORE</span>' +
      '<span class="ba-tap">' + svg(IC.tap, 14) + 'タップで切り替え</span>';
    var imgs = frame.querySelectorAll('img');
    var label = $('ba-label');
    var stepBox = $('ba-steps');
    stepBox.innerHTML = A.steps.map(function (s, k) { return '<button type="button" data-k="' + k + '">' + esc(s.label) + '</button>'; }).join('');
    var btns = stepBox.querySelectorAll('button');
    var k = 0, after = false, timer = null;
    function render() {
      imgs[0].classList.toggle('on', !after);
      for (var j = 0; j < A.steps.length; j++) imgs[j + 1].classList.toggle('on', after && j === k);
      label.textContent = after ? 'AFTER' : 'BEFORE';
      label.classList.toggle('after', after);
      [].forEach.call(btns, function (b, j) { b.classList.toggle('on', j === k); });
      $('ba-text').textContent = A.steps[k].text;
    }
    function tick() { if (!after) { after = true; } else { after = false; k = (k + 1) % A.steps.length; } render(); }
    function stop() { clearInterval(timer); timer = null; }
    function toggle() { stop(); after = !after; render(); }
    frame.addEventListener('click', toggle);
    frame.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    stepBox.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      stop(); k = +b.dataset.k; after = true; render();
    });
    render();
    // 画面に入ってから自動で切り替え始める
    var started = false;
    var go = function () { if (!started) { started = true; timer = setInterval(tick, 2600); } };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { go(); ob.disconnect(); } }, { threshold: 0.4 }).observe(frame);
    } else { go(); }

    $('ba-note').textContent = A.aiNote;
    $('ba-real').innerHTML = (A.real || []).map(function (r) {
      return '<figure><img src="' + esc(r.image) + '" alt="' + esc(r.label) + 'の施術前と施術後" loading="lazy">' +
        '<figcaption>' + esc(r.label) + '<small>' + esc(r.note) + '</small></figcaption></figure>';
    }).join('');
  })();

  /* ---------- 6. アクセス・ご予約 ---------- */
  var SP = B.space;
  $('space').innerHTML = SP.photos.slice(0, 3).map(function (p) {
    return '<figure><img src="' + esc(p.image) + '" alt="' + esc(p.alt) + '" loading="lazy"></figure>';
  }).join('') + '<p class="space-cap"><b>' + esc(SP.title) + '</b>' + esc(SP.lead) + '</p>';

  $('map').src = S.mapEmbed;
  var row = function (ic, dt, dd) { return '<div>' + svg(ic, 16) + '<dt>' + dt + '</dt><dd>' + dd + '</dd></div>'; };
  $('info').innerHTML =
    row(IC.pin, '住所', esc(S.address)) +
    row(IC.train, '最寄り', esc(S.station)) +
    row(IC.clock, '営業時間', esc(S.hours)) +
    row(IC.cal, '定休日', esc(S.closed)) +
    row(IC.lang, '言葉', esc(S.languages.join(' / '))) ;

  var p1 = B.booking.primary, p2 = B.booking.secondary;
  $('contact').innerHTML =
    '<a href="' + esc(p1.href) + '" target="_blank" rel="noopener"><span>' + svg(IC.chat, 18) + esc(p1.label) + ' <small>' + esc(p1.id) + '</small></span>' + svg(IC.arrow, 16) + '</a>' +
    '<a href="' + esc(p2.href) + '"><span>' + svg(IC.phone, 18) + esc(p2.label) + ' <small>' + esc(p2.display) + '</small></span>' + svg(IC.arrow, 16) + '</a>' +
    '<p>' + esc(S.note) + '</p>';

  /* ---------- フッター ---------- */
  $('foot').innerHTML =
    '<a class="brand" href="#top"><b>' + esc(S.nameShort) + '</b> otonagami salon</a>' +
    '<p class="f-en">' + esc(S.areaEn) + ' · BANGKOK</p>' +
    '<a class="f-ig" href="' + esc(S.instagram.url) + '" target="_blank" rel="noopener">' + svg(IC.camera, 14) + esc(S.instagram.handle) + '</a>' +
    '<p class="f-src">' + esc(S.sources) + '。提案用サンプル</p>';
})();
