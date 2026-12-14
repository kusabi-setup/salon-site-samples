/* BELL 案 E 質感 × クールビューティー — bell-a の render.js を元に、AI の前後切替枠が無いページでも動くようにした。window.BELL（../_shared/bell-data.js）から各節を描く */
(function () {
  var B = window.BELL;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var ext = function (href) { return /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''; };

  /* ピクトグラム（線画） */
  var I = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    train: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" aria-hidden="true"><rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9.5" cy="14" r=".6"/><circle cx="14.5" cy="14" r=".6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14.5" rx="1"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9.5 13.5l5 4M14.5 13.5l-5 4"/></svg>',
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.2a10 10 0 0 0 6.3 6.3l1.2-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M12 4C7 4 3 7.2 3 11.2c0 2.3 1.3 4.3 3.4 5.6L5.8 20l3.6-2c.8.2 1.7.3 2.6.3 5 0 9-3.2 9-7.1S17 4 12 4z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/></svg>',
    lang: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" aria-hidden="true"><path d="M4 5h11v8H9l-3.5 3v-3H4z"/><path d="M15 9h5v8h-1.5v2.5L15.5 17H11v-4"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5"/></svg>',
    reel: '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M10 8.5v7l6-3.5z"/><rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="#fff" stroke-width="1.6"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.8 3.6-5.8 7-5.8s6.2 2 7 5.8"/></svg>'
  };

  /* 上端ナビ：最初の画面を過ぎたら背景を付ける／MENU で開閉 */
  var bar = $('bar'), drawer = $('drawer'), openBtn = $('menu-open');
  var onScroll = function () { bar.classList.toggle('solid', window.scrollY > window.innerHeight * 0.75); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var setMenu = function (open) {
    drawer.hidden = !open; openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  openBtn.addEventListener('click', function () { setMenu(true); });
  $('menu-close').addEventListener('click', function () { setMenu(false); });
  drawer.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  if (!B) return;
  var S = B.store;

  /* 1. 予約ボタン（最初の画面に 1 つだけ） */
  var book = $('book');
  book.href = B.booking.primary.href;
  book.textContent = B.booking.label;
  if (ext(B.booking.primary.href)) { book.target = '_blank'; book.rel = 'noopener'; }
  /* 浮かせた予約ボタン：最初の画面を過ぎたら出す */
  var fab = $('fab');
  fab.href = B.booking.primary.href;
  if (ext(B.booking.primary.href)) { fab.target = '_blank'; fab.rel = 'noopener'; }
  var showFab = function (on) {
    fab.classList.toggle('show', on);
    fab.setAttribute('aria-hidden', String(!on)); fab.tabIndex = on ? 0 : -1;
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { showFab(!es[0].isIntersecting); }, { threshold: 0.05 }).observe($('top'));
  } else {
    window.addEventListener('scroll', function () { showFab(window.scrollY > window.innerHeight); }, { passive: true });
  }

  /* 2. 同じ人の前後（自動切替＋タップ。スライダーは使わない） */
  var BA = B.beforeAfter;
  if ($('ba-frame')) (function () {
  var frame = $('ba-frame');
  var imgs = '<img class="on" src="' + esc(BA.base) + '" alt="ビフォー（施術前）" width="768" height="1024">';
  BA.steps.forEach(function (s, i) {
    imgs += '<img data-k="' + i + '" src="' + esc(s.after) + '" alt="' + esc(s.label) + '（アフター・AI イメージ）" width="768" height="1024" loading="lazy">';
  });
  frame.insertAdjacentHTML('afterbegin', imgs);
  $('ba-steps').innerHTML = BA.steps.map(function (s, i) {
    return '<li><button type="button" data-k="' + i + '"><i>0' + (i + 1) + '</i>' + esc(s.label) + '</button></li>';
  }).join('');
  $('ba-note').textContent = BA.aiNote;
  $('ba-title').textContent = BA.title;
  $('ba-lead').textContent = BA.lead || '';
  var baseImg = frame.querySelector('img:not([data-k])'), afterImgs = frame.querySelectorAll('img[data-k]');
  var stepBtns = document.querySelectorAll('#ba-steps button'), state = $('ba-state');
  var k = 0, after = false, auto = true, timer = null;
  var draw = function () {
    baseImg.classList.toggle('on', !after);
    afterImgs.forEach(function (im) { im.classList.toggle('on', after && +im.dataset.k === k); });
    state.textContent = after ? 'AFTER' : 'BEFORE';
    state.classList.toggle('after', after);
    stepBtns.forEach(function (b) { b.classList.toggle('on', +b.dataset.k === k); });
    $('ba-text').textContent = BA.steps[k].text;
  };
  var stop = function () { auto = false; clearInterval(timer); $('ba-hint').style.opacity = '0'; };
  var flip = function () { stop(); after = !after; draw(); };
  frame.addEventListener('click', flip);
  frame.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  stepBtns.forEach(function (b) { b.addEventListener('click', function () { stop(); k = +b.dataset.k; after = true; draw(); }); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        clearInterval(timer);
        if (e.isIntersecting && auto) timer = setInterval(function () {
          if (after) { after = false; k = (k + 1) % BA.steps.length; } else { after = true; }
          draw();
        }, 1900);
      });
    }, { threshold: 0.35 }).observe(frame);
  }
  draw();
  })();
  if ($('ba-title')) $('ba-title').textContent = BA.title;
  if ($('ba-lead')) $('ba-lead').textContent = '店で撮った、同じお客さまの施術前と施術後です（2019 年）。';
  /* 本物の前後（2019 年ブログ。1 枚の写真に前後が並んでいる） */
  $('real').innerHTML = BA.real.map(function (r) {
    return '<figure><img src="' + esc(r.image) + '" alt="' + esc(r.label) + 'の施術前と施術後" loading="lazy" width="800" height="800">' +
      '<div class="tags"><span>BEFORE</span><span>AFTER</span></div>' +
      '<figcaption><b>' + esc(r.label) + '</b>' + esc(r.price) + '<small>' + esc(r.note) + '</small></figcaption></figure>';
  }).join('');

  /* 3. はじめての方へ */
  var FV = B.firstVisit;
  $('first-lead').textContent = FV.lead;
  $('sets').innerHTML = FV.sets.map(function (s) {
    var m = String(s.price).match(/^(.*?)(B)$/);
    var price = m ? esc(m[1]) + '<small>バーツ</small>' : esc(s.price);
    return '<article class="set">' + (s.image ? '<figure class="set-img"><img src="' + esc(s.image) + '" alt="' + esc(s.name) + '" loading="lazy"></figure>' : '') +
      '<div class="set-txt"><p class="set-tag">' + esc(s.tag) + '</p><h3 class="set-name">' + esc(s.name) + '</h3>' +
      '<p class="set-items">' + esc(s.items) + '</p></div>' +
      '<p class="set-price"><del>単品合計 ' + esc(s.regular) + '</del><strong>' + price + '</strong></p></article>';
  }).join('');
  $('first-note').textContent = FV.note;

  /* メニュー・料金（表） */
  $('menu-lead').textContent = B.menu.lead;
  $('menu-tables').innerHTML = B.menu.groups.map(function (g) {
    return '<div class="mg"><div class="mg-head' + (g.image ? ' has-img' : '') + '">' + (g.image ? '<figure class="mg-img"><img src="' + esc(g.image) + '" alt="' + esc(g.imageAlt || g.nameJa) + '" loading="lazy" width="800" height="800"></figure>' : '') +
      '<h3>' + esc(g.name) + '<span>' + esc(g.nameJa) + '</span></h3></div><table><tbody>' +
      g.items.map(function (it) {
        return '<tr><th scope="row">' + esc(it.name) + (it.note ? '<small>' + esc(it.note) + '</small>' : '') + '</th><td>' + esc(it.price) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }).join('');
  $('menu-note').textContent = B.menu.note;
  $('menu-imgnote').textContent = B.menu.imageNote || '';

  /* 4. スタイリスト（個人の Instagram / X。null は出さない） */
  var social = function (s) {
    if (!s) return '';
    var a = [];
    if (s.instagram) a.push('<a href="' + esc(s.instagram.href) + '" target="_blank" rel="noopener" aria-label="Instagram ' + esc(s.instagram.handle) + '">' + I.ig + esc(s.instagram.handle) + '</a>');
    if (s.x) a.push('<a href="' + esc(s.x.href) + '" target="_blank" rel="noopener" aria-label="X ' + esc(s.x.handle) + '">' + I.x + esc(s.x.handle) + '</a>');
    return a.length ? '<p class="person-social">' + a.join('') + '</p>' : '';
  };
  $('people').innerHTML = B.stylists.map(function (p) {
    var w = p.works || { items: [] };
    return '<article class="person">' +
      '<div class="person-top"><div class="person-photo"><img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy"></div>' +
      '<div><p class="person-role">' + esc(p.role) + '</p><h3 class="person-name">' + esc(p.name) + '</h3>' +
      '<p class="person-langs">' + I.lang + esc((p.languages.items || []).join(' / ')) + '</p>' + social(p.social) + '</div></div>' +
      '<p class="person-one">' + esc(p.oneLiner.text) + '</p>' +
      '<ul class="person-tags">' + p.tags.items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<div class="person-works"><p>作品</p><ul>' +
      w.items.slice(0, 3).map(function (src) { return '<li><img src="' + esc(src) + '" alt="' + esc(p.name) + 'の作品" loading="lazy" width="480" height="480"></li>'; }).join('') +
      '</ul></div></article>';
  }).join('');

  /* 5. 製品 */
  $('prod-title').textContent = B.products.title;
  $('prod-lead').textContent = B.products.lead;
  $('prods').innerHTML = B.products.items.map(function (p) {
    return '<article class="prod"><div class="prod-img"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy"></div>' +
      '<h3>' + esc(p.name) + '</h3><p>' + esc(p.text) + '</p><strong>' + esc(p.price) + '</strong></article>';
  }).join('');

  /* 6. Instagram 最新 9 件 */
  var ig = S.instagram, posts = B.instagramPosts;
  $('ig-head').innerHTML = '<img src="' + esc(ig.avatar) + '" alt="" width="96" height="96" loading="lazy">' +
    '<div class="ig-who"><b>' + esc(ig.handle) + '</b><span>' + ig.posts.toLocaleString() + ' 投稿 · ' + ig.followers.toLocaleString() + ' フォロワー</span></div>' +
    '<a class="tlink" href="' + esc(ig.url) + '"' + ext(ig.url) + '>' + I.ig + 'Instagram</a>';
  $('ig-grid').innerHTML = posts.items.slice(0, 9).map(function (p) {
    return '<a class="ig-tile" href="' + esc(p.href) + '"' + ext(p.href) + ' aria-label="' + esc(p.date) + ' の投稿">' +
      '<img src="' + esc(p.image) + '" alt="' + esc(p.caption) + '" loading="lazy" width="480" height="480">' + (p.kind === 'reel' ? I.reel : I.tag) + '</a>';
  }).join('');
  $('ig-note').textContent = '最新 9 件（' + posts.fetchedAt.replace(/-/g, '.') + ' 時点）。タップすると Instagram の投稿が開きます。人のマークは、お客さまが BELL をタグ付けした投稿です。';

  /* 7. アクセス・ご予約 */
  $('acc-map').innerHTML = '<iframe title="' + esc(S.nameShort) + ' の地図" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + esc(S.mapEmbed) + '"></iframe>';
  var row = function (ic, dt, dd) { return '<div>' + ic + '<dt>' + dt + '</dt><dd>' + dd + '</dd></div>'; };
  $('acc-dl').innerHTML =
    row(I.pin, '住所', esc(S.address)) +
    row(I.train, '最寄駅', esc(S.station)) +
    row(I.clock, '受付時間', esc(S.hours)) +
    row(I.cal, '定休日', esc(S.closed)) +
    row(I.lang, '対応言語', esc(S.languages.join(' / ')));
  var P = B.booking.primary, T = B.booking.secondary;
  $('acc-links').innerHTML =
    '<a class="tlink" href="' + esc(P.href) + '"' + ext(P.href) + '>' + I.chat + esc(P.label) + '（' + esc(P.id) + '）' + I.arrow + '</a>' +
    '<a class="tlink" href="' + esc(T.href) + '">' + I.tel + esc(T.label) + ' ' + esc(T.display) + I.arrow + '</a>';
  $('acc-note').textContent = S.note;
  /* 店内写真は 2 枚だけ添える（ラウンジと半個室のブース） */
  var pick = B.space.photos.filter(function (p) { return /lounge|chair/.test(p.image); }).slice(0, 2);
  $('space').innerHTML = pick.map(function (p) {
    return '<figure><img src="' + esc(p.image) + '" alt="' + esc(p.alt) + '" loading="lazy"><figcaption>' + esc(p.alt) + '</figcaption></figure>';
  }).join('');

  /* フッター */
  $('foot-addr').textContent = S.name + ' · ' + S.address + ' · ' + T.display;
  $('foot-src').textContent = '提案用サンプル · ' + S.sources;
})();
