(() => {
  const B = window.BELL;
  if (!B) {
    document.querySelectorAll('main section').forEach((section) => {
      const note = document.createElement('p');
      note.className = 'render-error';
      note.textContent = '店舗情報を読み込めませんでした。';
      section.append(note);
    });
    return;
  }
  const $ = (id) => document.getElementById(id);
  const esc = (value = '') => String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const setText = (id, value) => { const node = $(id); if (node) node.textContent = value || ''; };
  const img = (src, alt = '', extra = '') => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" ${extra}>`;
  const pin = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.3"/></svg>';
  const clock = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>';

  document.querySelectorAll('[data-booking]').forEach((a) => {
    a.href = B.booking?.primary?.href || '#access';
    a.target = '_blank'; a.rel = 'noopener';
  });

  const beforeAfter = B.beforeAfter || {};
  setText('ba-title', beforeAfter.title || 'ビフォー・アフター');
  setText('ba-lead', beforeAfter.lead);
  const steps = beforeAfter.steps || [];
  const ba = $('ba-content');
  if (ba && steps.length) {
    ba.innerHTML = `<figure class="ba-card ba-visual" aria-live="polite"><img id="ba-image" src="${esc(steps[0].after)}" alt="ビフォー・アフターのイメージ"><figcaption class="ba-label" id="ba-image-label">AFTER</figcaption></figure><button class="ba-toggle" id="ba-toggle" type="button" aria-pressed="false">タップで切り替え</button><div class="ba-copy"><div><h3 id="ba-step-title"></h3><p id="ba-step-text"></p></div><span id="ba-counter" class="ba-counter"></span></div><p class="ai-note">${esc(beforeAfter.aiNote || '')}</p>`;
    let stepIndex = 0, showingAfter = true;
    const paint = () => {
      const step = steps[stepIndex];
      $('ba-image').src = showingAfter ? step.after : beforeAfter.base;
      $('ba-image').alt = showingAfter ? `ビフォー・アフター：${step.label}（施術後）` : `ビフォー・アフター：${step.label}（施術前）`;
      $('ba-image-label').textContent = showingAfter ? 'AFTER' : 'BEFORE';
      $('ba-step-title').textContent = step.label;
      $('ba-step-text').textContent = step.text || '';
      $('ba-counter').textContent = `${String(stepIndex + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`;
      $('ba-toggle').setAttribute('aria-pressed', String(showingAfter));
      $('ba-toggle').textContent = 'タップで切り替え';
    };
    $('ba-toggle').addEventListener('click', () => { showingAfter = !showingAfter; paint(); });
    $('ba-image').addEventListener('click', () => { showingAfter = !showingAfter; paint(); });
    paint();
  }
  const real = $('ba-real');
  if (real) real.innerHTML = (beforeAfter.real || []).map((item) => `<article class="real-card">${img(item.image, `ビフォー・アフター：${item.label || '施術前と施術後'}`)}<h3>${esc(item.label || '施術写真')}</h3><p>${esc(item.note || '')}<br>${esc(item.price || '')}</p></article>`).join('');

  const first = B.firstVisit || {};
  setText('first-title', first.title || 'はじめての方へ'); setText('first-lead', first.lead); setText('first-note', first.note);
  const offers = $('first-sets');
  if (offers) offers.innerHTML = (first.sets || []).map((item) => `<article class="offer-card">${img(item.image, `${item.name} セットのイメージ`, 'class="offer-image"')}<span class="offer-tag">${esc(item.tag)}</span><h3>${esc(item.name)}</h3><p>${esc(item.items)}</p><div class="offer-price"><strong>${esc(item.price)}</strong><del>${esc(item.regular)}</del></div></article>`).join('');

  const menu = B.menu || {};
  setText('menu-title', menu.title || 'メニュー・料金'); setText('menu-lead', menu.lead); setText('menu-note', menu.note);
  const groups = $('menu-groups');
  if (groups) groups.innerHTML = (menu.groups || []).map((group) => `<section class="menu-group"><div class="menu-group-head">${img(group.image, group.imageAlt || group.nameJa, 'class="menu-image"')}<h3>${esc(group.name)}<span>${esc(group.nameJa)}</span></h3></div><dl>${(group.items || []).map((item) => `<div><dt>${esc(item.name)}${item.note ? `<small>${esc(item.note)}</small>` : ''}</dt><dd>${esc(item.price)}</dd></div>`).join('')}</dl></section>`).join('');

  const stylists = $('stylist-list');
  if (stylists) stylists.innerHTML = (B.stylists || []).map((person) => {
    const provisional = (...values) => values.some(Boolean) ? '<span class="provisional">お店に確認中</span>' : '';
    const one = person.oneLiner || {}, tags = person.tags || {}, languages = person.languages || {}, works = person.works || {};
    return `<article class="stylist-card"><div>${img(person.photo, `${person.name} スタイリスト写真`)}<h3>${esc(person.name)}</h3><span class="stylist-role">${esc(person.role)}</span></div><div class="stylist-copy"><p>${esc(one.text || '')}${provisional(one.provisional)}</p><div class="tags">${(tags.items || []).map((tag) => `<span>${esc(tag)}</span>`).join('')}${provisional(tags.provisional)}</div><p>対応言語：${(languages.items || []).map(esc).join('・')}${provisional(languages.provisional)}</p><div class="stylist-works">${(works.items || []).map((src, i) => img(src, `${person.name}の作品 ${i + 1}`)).join('')}</div>${works.note ? `<p>${esc(works.note)}${provisional(works.provisional)}</p>` : ''}</div></article>`;
  }).join('');

  const products = B.products || {};
  setText('products-title', products.title || 'オリジナル製品 dot.'); setText('products-lead', products.lead);
  const productList = $('product-list');
  if (productList) productList.innerHTML = (products.items || []).map((item) => `<article class="product-card">${img(item.image, item.name)}<h3>${esc(item.name)}</h3><p>${esc(item.text)}</p><strong>${esc(item.price)}</strong></article>`).join('');

  const instagram = B.store?.instagram || {};
  const ih = $('instagram-head');
  if (ih) ih.innerHTML = `${img(instagram.avatar, `${instagram.handle || 'BELL'} プロフィール写真`)}<div><b>${esc(instagram.handle || '')}</b><span>${esc(instagram.followers ? `${instagram.followers.toLocaleString()} followers` : '')}</span></div>`;
  const ig = $('instagram-grid');
  if (ig) ig.innerHTML = (B.instagramPosts?.items || []).slice(0, 9).map((post, i) => `<a href="${esc(post.href)}" target="_blank" rel="noopener" aria-label="Instagram 投稿 ${i + 1}">${img(post.image, `Instagram 投稿 ${i + 1}`)}</a>`).join('');

  const store = B.store || {};
  setText('access-title', 'アクセス・ご予約');
  const info = $('access-info');
  if (info) info.innerHTML = `<dl><div><dt>${pin}住所</dt><dd>${esc(store.address)}</dd></div><div><dt>${clock}営業時間</dt><dd>${esc(store.hours)}</dd></div><div><dt>定休日</dt><dd>${esc(store.closed)}</dd></div><div><dt>電話</dt><dd>${esc(store.phone)}</dd></div></dl>`;
  const booking = $('booking-links');
  if (booking) booking.innerHTML = `<div class="access-links"><a href="${esc(B.booking?.primary?.href || '#')}" target="_blank" rel="noopener">${esc(B.booking?.primary?.label || '予約')}</a><a href="${esc(B.booking?.secondary?.href || '#')}">${esc(B.booking?.secondary?.label || store.phone || '電話')}</a></div>`;
  const map = $('map');
  if (map && store.mapEmbed) map.innerHTML = `<iframe src="${esc(store.mapEmbed)}" title="BELL 周辺地図" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  const photos = $('space-photos');
  const space = B.space || {};
  setText('space-title', space.title || '店内のご案内'); setText('space-lead', space.lead);
  if (photos) {
    const interior = space.photos || [];
    photos.innerHTML = interior.map((photo, i) => `<figure class="space-card">${img(photo.image, photo.alt)}<figcaption>${esc(photo.alt || '')}</figcaption></figure>`).join('');
    const position = $('space-position');
    const paintPosition = () => {
      if (!position || !interior.length) return;
      const card = photos.querySelector('.space-card');
      const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(photos).gap || 0) : 1;
      const index = Math.min(interior.length, Math.floor((photos.scrollLeft + step * .35) / step) + 1);
      position.textContent = `${index} / ${interior.length}`;
    };
    photos.addEventListener('scroll', paintPosition, { passive: true });
    paintPosition();
  }

  const hero = document.querySelector('.hero-photo img');
  const heroBanners = (B.photos?.hero || []).filter((item) => ['img/bb1.webp', 'img/bb6.webp', 'img/cream-beige.webp'].includes(item.image));
  if (hero && heroBanners.length) {
    hero.src = heroBanners[0].image;
    hero.alt = heroBanners[0].alt;
    const controls = document.createElement('div');
    controls.className = 'hero-photo-controls';
    controls.setAttribute('aria-label', 'ヘアスタイル写真');
    controls.innerHTML = heroBanners.map((item, i) => `<button type="button" aria-label="写真 ${i + 1}" aria-pressed="${i === 0}" data-hero-index="${i}"></button>`).join('');
    document.querySelector('.hero-photo')?.append(controls);
    controls.addEventListener('click', (event) => {
      const button = event.target.closest('[data-hero-index]');
      if (!button) return;
      const item = heroBanners[Number(button.dataset.heroIndex)];
      hero.src = item.image;
      hero.alt = item.alt;
      controls.querySelectorAll('button').forEach((control) => control.setAttribute('aria-pressed', String(control === button)));
    });
  }
  setText('footer-copy', `${store.sources || ''} · 提案用サンプル`);
})();
