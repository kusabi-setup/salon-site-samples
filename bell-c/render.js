/* 案 C「静かな店内」— 節はすべて window.BELL から描く */
(function () {
  var B = window.BELL;
  if (!B) return;
  var S = B.store;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ピクトグラム（インライン SVG） */
  var ICON = {
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11.2A6.5 6.5 0 0 1 18.5 9.8C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/></svg>',
    train: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9 20l-1.5 1.5M15 20l1.5 1.5M9.5 14h.01M14.5 14h.01"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14" rx="1.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>',
    tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.8l2.6.3 1.3 3.8-1.9 1.3a11 11 0 0 0 6.2 6.2l1.3-1.9 3.8 1.3.3 2.6c-.2 1.5-1.5 2.6-3 2.6C10 19.9 4.1 14 4 6.8c0-1.5 1.1-2.8 2.6-3z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V16A2.5 2.5 0 0 1 4 13.5z"/></svg>',
    lang: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.3 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.3-3.5-8.5S9.6 5.9 12 3.5z"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8h.01"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5"/></svg>',
    reel: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M10 9.2v5.6l4.6-2.8z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M17.8 3.5h3l-6.6 7.5 7.8 9.5h-6.1l-4.8-5.9-5.4 5.9h-3l7-7.9L2.2 3.5h6.2l4.3 5.4zm-1 15.3h1.7L7.3 5.1H5.5z"/></svg>'
  };

  /* 単純な差し込み */
  var bind = {
    areaEn: S.areaEn, nameShort: S.nameShort, nameEn: S.nameEn,
    spaceLead: B.space.lead,
    firstLead: B.firstVisit.lead, firstNote: B.firstVisit.note,
    menuLead: B.menu.lead, menuNote: B.menu.note, menuImageNote: B.menu.imageNote,
    productsTitle: B.products.title, productsLead: B.products.lead,
    aiNote: B.beforeAfter.aiNote, baTitle: B.beforeAfter.title, baLead: B.beforeAfter.lead, sources: S.sources
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-bind]'), function (el) {
    var k = el.getAttribute('data-bind');
    if (bind[k] != null) el.textContent = bind[k];
  });

  /* 予約ボタン（最初の画面に 1 つだけ） */
  var rv = $('reserve');
  rv.href = B.booking.primary.href;
  rv.target = '_blank'; rv.rel = 'noopener';
  rv.setAttribute('aria-label', B.booking.label + '（' + B.booking.primary.label + '）');

  /* 2. 店内のご案内 — 入口 → ラウンジ → 半個室 → 店内 → カウンセリング（案 C の並べ方） */
  var ORDER = ['入口', '待合のラウンジ', '半個室の施術ブース', '店内', 'カウンセリング'];
  var LINE = { /* 写真ごとの短い説明（alt を元に、案 C で書いた 1 行） */
    '入口': 'コンクリートの壁にある BELL の看板が目印です。',
    '待合のラウンジ': 'お呼びするまで、このソファでお待ちください。',
    '半個室の施術ブース': '席ごとに仕切りがあるので、周りの目が気になりません。',
    '店内': '壁の棚に BELL のロゴがあります。',
    'カウンセリング': 'ご希望を伺いながら施術を進めます。'
  };
  var photos = B.space.photos.slice().sort(function (a, b) { return ORDER.indexOf(a.alt) - ORDER.indexOf(b.alt); });
  $('space-list').innerHTML = photos.map(function (p, i) {
    var n = ('0' + (i + 1)).slice(-2);
    return '<figure class="space-item">' +
      '<div class="space-img"><img src="' + esc(p.image) + '" alt="' + esc(p.alt) + '" loading="lazy"></div>' +
      '<figcaption><span class="num">' + n + ' / ' + ('0' + photos.length).slice(-2) + '</span>' +
      '<span class="cap-title">' + esc(p.alt) + '</span>' +
      '<span class="cap-line">' + esc(LINE[p.alt] || '') + '</span></figcaption></figure>';
  }).join('');
  /* 横カルーセル（scroll-snap）。位置の表示と前後ボタン */
  (function () {
    var tr = $('space-list'), items = tr.querySelectorAll('.space-item'), dots = $('space-dots');
    $('space-total').textContent = items.length;
    dots.innerHTML = Array.prototype.map.call(items, function () { return '<li></li>'; }).join('');
    var ds = dots.querySelectorAll('li');
    function idx() {
      var best = 0, min = Infinity, x = tr.getBoundingClientRect().left;
      Array.prototype.forEach.call(items, function (it, k) {
        var d = Math.abs(it.getBoundingClientRect().left - x - parseFloat(getComputedStyle(tr).scrollPaddingLeft || 0));
        if (d < min) { min = d; best = k; }
      });
      if (tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4) best = Math.max(best, items.length - Math.max(1, Math.round(tr.clientWidth / items[0].offsetWidth)));
      return best;
    }
    function upd() {
      var k = idx();
      $('space-cur').textContent = k + 1;
      Array.prototype.forEach.call(ds, function (d, j) { d.classList.toggle('on', j === k); });
    }
    function go(step) {
      var k = Math.min(items.length - 1, Math.max(0, idx() + step));
      tr.scrollTo({ left: items[k].offsetLeft - items[0].offsetLeft, behavior: 'smooth' });
    }
    $('space-prev').addEventListener('click', function () { go(-1); });
    $('space-next').addEventListener('click', function () { go(1); });
    var t; tr.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(upd, 60); }, { passive: true });
    upd();
  })();

  /* 3. スタイリスト — social の Instagram / X（null は出さない） */
  function social(so) {
    if (!so) return '';
    var a = [];
    if (so.instagram) a.push('<a href="' + esc(so.instagram.href) + '" target="_blank" rel="noopener" aria-label="Instagram ' + esc(so.instagram.handle) + '">' + ICON.ig + '<span>' + esc(so.instagram.handle) + '</span></a>');
    if (so.x) a.push('<a href="' + esc(so.x.href) + '" target="_blank" rel="noopener" aria-label="X ' + esc(so.x.handle) + '">' + ICON.x + '<span>' + esc(so.x.handle) + '</span></a>');
    return a.length ? '<p class="st-social">' + a.join('') + '</p>' : '';
  }
  $('stylist-list').innerHTML = B.stylists.map(function (s, i) {
    return '<article class="stylist reveal' + (i % 2 ? ' rev' : '') + '">' +
      '<div class="st-photo"><img src="' + esc(s.photo) + '" alt="' + esc(s.name) + '" loading="lazy"></div>' +
      '<div class="st-body">' +
        '<p class="st-role">' + esc(s.role) + '</p>' +
        '<h3 class="st-name">' + esc(s.name) + '</h3>' +
        '<p class="st-one">' + esc(s.oneLiner.text) + '</p>' +
        social(s.social) +
        '<dl class="st-dl">' +
          '<dt>得意</dt><dd>' + s.tags.items.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</dd>' +
          '<dt>話せる言葉</dt><dd>' + esc(s.languages.items.join(' / ')) + '</dd>' +
        '</dl>' +
        '<p class="st-works-h">作品</p>' +
        '<div class="st-works">' + s.works.items.map(function (w) { return '<img src="' + esc(w) + '" alt="' + esc(s.name) + ' の作品" loading="lazy">'; }).join('') + '</div>' +
      '</div></article>';
  }).join('');

  /* 4. はじめての方へ */
  $('sets').innerHTML = B.firstVisit.sets.map(function (x) {
    return '<div class="set reveal">' + (x.image ? '<img class="set-img" src="' + esc(x.image) + '" alt="' + esc(x.name) + '" loading="lazy">' : '') + '<div class="set-body"><p class="set-tag">' + esc(x.tag) + '</p>' +
      '<h3 class="set-name">' + esc(x.name) + '</h3>' +
      '<p class="set-items">' + esc(x.items) + '</p>' +
      '<p class="set-price"><s>' + esc(x.regular) + '</s><span class="arrow">' + ICON.arrow + '</span><strong>' + esc(x.price) + '</strong></p></div></div>';
  }).join('');

  /* メニュー・料金（罫線の細い表） */
  $('menu-groups').innerHTML = B.menu.groups.map(function (g) {
    return '<div class="menu-g reveal">' + (g.image ? '<img class="menu-img" src="' + esc(g.image) + '" alt="' + esc(g.imageAlt || g.nameJa) + '" loading="lazy">' : '') + '<table class="menu-t"><caption><span class="en">' + esc(g.name) + '</span><span class="ja">' + esc(g.nameJa) + '</span></caption><tbody>' +
      g.items.map(function (it) {
        return '<tr><th scope="row">' + esc(it.name) + (it.note ? '<small>' + esc(it.note) + '</small>' : '') + '</th><td>' + esc(it.price) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }).join('');

  /* 製品 dot.（小さな一覧） */
  $('products').innerHTML = B.products.items.map(function (p) {
    return '<li><img src="' + esc(p.image) + '" alt="" loading="lazy"><div><p class="p-name">' + esc(p.name) + '</p><p class="p-text">' + esc(p.text) + '</p></div><p class="p-price">' + esc(p.price) + '</p></li>';
  }).join('');

  /* 5. ビフォー・アフター — 自動切替＋タップ（スライダーなし） */
  var BA = B.beforeAfter, frame = $('ba-frame'), base = $('ba-base'), label = $('ba-label'), text = $('ba-text');
  base.src = BA.base;
  BA.steps.forEach(function (st, k) {
    var im = document.createElement('img');
    im.src = st.after; im.alt = st.label + '（AI イメージ）'; im.width = 768; im.height = 1024; im.loading = 'lazy';
    im.className = 'ba-after'; im.dataset.k = k;
    frame.insertBefore(im, label);
  });
  $('ba-steps').innerHTML = BA.steps.map(function (st, k) {
    return '<li><button type="button" data-k="' + k + '"><span class="n">' + (k + 1) + '</span>' + esc(st.label) + '</button></li>';
  }).join('');
  var cur = 0, after = false, auto = true, timer = null;
  var afters = frame.querySelectorAll('.ba-after'), chips = document.querySelectorAll('#ba-steps button');
  function draw() {
    Array.prototype.forEach.call(afters, function (im, k) { im.classList.toggle('on', after && k === cur); });
    Array.prototype.forEach.call(chips, function (c, k) { c.classList.toggle('on', k === cur); c.setAttribute('aria-pressed', k === cur); });
    label.textContent = after ? 'AFTER' : 'BEFORE';
    label.classList.toggle('after', after);
    text.textContent = BA.steps[cur].text;
  }
  function stop() { auto = false; clearInterval(timer); }
  frame.addEventListener('click', function () { stop(); after = !after; draw(); });
  Array.prototype.forEach.call(chips, function (c) {
    c.addEventListener('click', function () { stop(); cur = +c.dataset.k; after = true; draw(); });
  });
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        clearInterval(timer);
        if (e.isIntersecting && auto) timer = setInterval(function () {
          if (after) { after = false; cur = (cur + 1) % BA.steps.length; } else { after = true; }
          draw();
        }, 2200);
      });
    }, { threshold: 0.4 }).observe(frame);
  }
  draw();

  /* 店で撮ったビフォー・アフター（2019 年ブログ） */
  if (BA.real && BA.real.length) {
    $('ba-real').innerHTML = '<p class="ba-real-h">店で撮った施術前と施術後（2019 年）</p><div class="ba-real-row">' +
      BA.real.map(function (r) {
        return '<figure><img src="' + esc(r.image) + '" alt="' + esc(r.label) + 'の施術前と施術後" loading="lazy"><figcaption><strong>' + esc(r.label) + '</strong><span>' + esc(r.note) + '</span><span>' + esc(r.price) + '</span></figcaption></figure>';
      }).join('') + '</div>';
  }

  /* 6. Instagram 最新 9 件 */
  var IG = S.instagram;
  var head = $('ig-head');
  head.href = IG.url;
  head.innerHTML = '<img src="' + esc(IG.avatar) + '" alt="" width="40" height="40"><span class="ig-handle">' + esc(IG.handle) + '</span>' +
    '<span class="ig-stat">' + IG.posts.toLocaleString() + ' 投稿 · ' + IG.followers.toLocaleString() + ' フォロワー</span>' + ICON.ig;
  $('ig-grid').innerHTML = B.instagramPosts.items.slice(0, 9).map(function (p) {
    return '<a href="' + esc(p.href) + '" target="_blank" rel="noopener" title="' + esc(p.date) + '">' +
      '<img src="' + esc(p.image) + '" alt="Instagram 投稿 ' + esc(p.date) + '" loading="lazy">' +
      (p.kind === 'reel' ? '<span class="ig-reel">' + ICON.reel + '</span>' : '') + '</a>';
  }).join('');

  /* 7. アクセス・ご予約 */
  $('map').src = S.mapEmbed;
  var rows = [
    ['pin', '住所', esc(S.address)],
    ['train', '最寄り駅', esc(S.station) + '（' + esc(S.area) + '）'],
    ['clock', '営業時間', esc(S.hours)],
    ['cal', '定休日', esc(S.closed)],
    ['lang', '対応言語', esc(S.languages.join(' / '))],
    ['info', 'ご注意', esc(S.note)]
  ];
  $('info').innerHTML = rows.map(function (r) {
    return '<div><dt>' + ICON[r[0]] + r[1] + '</dt><dd>' + r[2] + '</dd></div>';
  }).join('');
  var P = B.booking.primary, T = B.booking.secondary;
  $('contact').innerHTML =
    '<li><a href="' + esc(P.href) + '" target="_blank" rel="noopener">' + ICON.chat + '<span><b>' + esc(P.label) + '</b><small>LINE ID ' + esc(P.id) + '</small></span>' + ICON.arrow + '</a></li>' +
    '<li><a href="' + esc(T.href) + '">' + ICON.tel + '<span><b>' + esc(T.label) + '</b><small>' + esc(T.display) + '</small></span>' + ICON.arrow + '</a></li>';

  /* 浮かせた予約ボタン — 最初の画面が見えている間は隠す */
  var fb = $('float-reserve');
  fb.href = B.booking.primary.href; fb.target = '_blank'; fb.rel = 'noopener';
  fb.setAttribute('aria-label', B.booking.label + '（' + B.booking.primary.label + '）');
  function showFloat(on) {
    fb.classList.toggle('show', on);
    fb.setAttribute('aria-hidden', on ? 'false' : 'true');
    fb.tabIndex = on ? 0 : -1;
  }
  var fv = document.querySelector('.fv');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { showFloat(!es[0].isIntersecting); }, { threshold: 0 }).observe(fv);
  } else {
    var onS = function () { showFloat(window.scrollY > fv.offsetHeight); };
    window.addEventListener('scroll', onS, { passive: true }); onS();
  }

  /* ふわっと出す（動きを減らす設定では出さない） */
  var rs = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(rs, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(rs, function (el) { el.classList.add('in'); });
  }
})();
