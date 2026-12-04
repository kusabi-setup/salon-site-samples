(function () {
  const B = window.BELL;
  if (!B) return;
  const $ = (s, root = document) => root.querySelector(s);
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const setText = (selector, value) => { const el = $(selector); if (el) el.textContent = value || ""; };
  const dataAttr = (selector, value) => { const el = $(selector); if (el && value) el.setAttribute("href", value); };
  const provisional = (obj) => obj && obj.provisional ? '<span class="provisional">仮</span>' : "";
  const store = B.store || {};

  document.querySelectorAll("[data-store]").forEach((el) => {
    const key = el.getAttribute("data-store");
    if (store[key]) el.textContent = store[key];
  });
  const booking = B.booking && B.booking.primary;
  if (booking) {
    dataAttr("[data-booking-primary]", booking.href);
    const heroBooking = $("[data-booking-primary]");
    if (heroBooking) heroBooking.setAttribute("aria-label", booking.label || "ご予約");
  }

  const space = B.space || {};
  setText("[data-space-lead]", space.lead);
  const spaceEl = $("[data-space]");
  if (spaceEl) {
    const order = ["入口", "待合のラウンジ", "半個室の施術ブース", "店内", "カウンセリング"];
    const photos = (space.photos || []).slice().sort((a, b) => order.indexOf(a.alt) - order.indexOf(b.alt));
    spaceEl.innerHTML = `<div class="space-track">${photos.map((p, i) => `<figure class="space-photo"><img src="${esc(p.image)}" alt="${esc(p.alt)}" loading="${i ? "lazy" : "eager"}"><figcaption>${esc(p.alt)}</figcaption></figure>`).join("")}</div><p class="space-position" aria-live="polite">1 / ${photos.length}</p>`;
    const track = $(".space-track", spaceEl);
    const position = $(".space-position", spaceEl);
    track.addEventListener("scroll", () => {
      const card = track.querySelector(".space-photo");
      if (!card) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const index = Math.round(track.scrollLeft / (card.getBoundingClientRect().width + gap)) + 1;
      position.textContent = `${Math.min(index, photos.length)} / ${photos.length}`;
    }, { passive: true });
  }

  const stylistEl = $("[data-stylists]");
  if (stylistEl) stylistEl.innerHTML = (B.stylists || []).map((s, i) => {
    const works = (s.works && s.works.items || []).slice(0, 3);
    const note = s.works && s.works.note;
    return `<article class="stylist-card"><div class="stylist-photo-wrap"><img class="stylist-photo" src="${esc(s.photo)}" alt="${esc(s.name)}" ${i ? 'loading="lazy"' : ''}><span class="stylist-number">0${i + 1}</span></div><div class="stylist-info"><p class="eyebrow">${esc(s.role)} ${provisional(s.oneLiner)}</p><h3>${esc(s.name)}</h3><p class="stylist-line">${esc(s.oneLiner && s.oneLiner.text)} ${provisional(s.oneLiner)}</p><div class="tag-list">${(s.tags && s.tags.items || []).map((tag) => `<span>${esc(tag)}</span>`).join("")}${provisional(s.tags)}</div><p class="language-line">話せる言葉 <span>${(s.languages && s.languages.items || []).map(esc).join(" / ")}</span> ${provisional(s.languages)}</p><div class="work-grid">${works.map((src) => `<img src="${esc(src)}" alt="スタイリスト作品（確認中）" loading="lazy">`).join("")}</div><p class="work-note">${esc(note || "")} ${provisional(s.works)}</p></div></article>`;
  }).join("");

  const first = B.firstVisit || {};
  setText("[data-first-lead]", first.lead);
  setText("[data-first-note]", first.note);
  const setsEl = $("[data-first-sets]");
  if (setsEl) setsEl.innerHTML = (first.sets || []).map((item) => `<article class="set-card"><img class="set-image" src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy"><p class="set-tag">${esc(item.tag)}</p><div class="set-name-row"><h3>${esc(item.name)}</h3><p class="set-price">${esc(item.price)}</p></div><p class="set-items">${esc(item.items)}</p><p class="set-regular">通常 ${esc(item.regular)}</p></article>`).join("");
  const menu = B.menu || {};
  setText("[data-menu-lead]", menu.lead);
  setText("[data-menu-note]", menu.note);
  const menuEl = $("[data-menu]");
  if (menuEl) menuEl.innerHTML = (menu.groups || []).map((group) => `<section class="menu-group"><div class="menu-group-heading"><img src="${esc(group.image)}" alt="${esc(group.imageAlt)}" loading="lazy"><h3>${esc(group.nameJa)} <span>${esc(group.name)}</span></h3></div><ul>${(group.items || []).map((item) => `<li><div><span class="item-name">${esc(item.name)}</span>${item.note ? `<small>${esc(item.note)}</small>` : ""}</div><strong>${esc(item.price)}</strong></li>`).join("")}</ul></section>`).join("");

  const products = B.products || {};
  setText("[data-products-title]", products.title);
  setText("[data-products-lead]", products.lead);
  const productsEl = $("[data-products]");
  if (productsEl) productsEl.innerHTML = (products.items || []).map((p) => `<article class="product"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"><div><h4>${esc(p.name)}</h4><p>${esc(p.text)}</p><strong>${esc(p.price)}</strong></div></article>`).join("");

  const before = B.beforeAfter || {};
  setText("[data-before-title]", before.title);
  setText("[data-before-lead]", before.lead);
  const beforeEl = $("[data-before-after]");
  if (beforeEl) {
    const steps = before.steps || [];
    const real = before.real || [];
    const realNote = (note) => {
      const year = String(note || "").match(/20\d{2}/);
      return year ? `店で撮った施術前と施術後（${year[0]} 年）` : note;
    };
    beforeEl.innerHTML = `<div class="ba-stage" data-ba-stage><figure><img data-ba-before src="${esc(before.base)}" alt="施術前" loading="lazy"><figcaption data-ba-left-label>BEFORE</figcaption></figure><span class="ba-divider" aria-hidden="true"></span><figure><img data-ba-after src="${esc(steps[0] && steps[0].after || before.base)}" alt="施術後" loading="lazy"><figcaption data-ba-right-label>AFTER</figcaption></figure></div><div class="ba-controls"><span class="ba-step-label" data-ba-label>${esc(steps[0] && steps[0].label || "")}</span><button type="button" class="ba-toggle" data-ba-toggle aria-label="タップで切り替え"><span>前</span><span>後</span></button></div><p class="ba-description" data-ba-description>${esc(steps[0] && steps[0].text || "")}</p><p class="ba-tap-hint">タップで切り替え</p><p class="ai-note">${esc(before.aiNote || "")}</p><div class="real-before-list">${real.map((item) => { const note = realNote(item.note); return `<figure><img src="${esc(item.image)}" alt="${esc(note)}" loading="lazy"><figcaption><strong>${esc(item.label)}</strong><span>${esc(note)}</span></figcaption></figure>`; }).join("")}</div>`;
    let current = 0;
    let showingAfter = true;
    const update = () => {
      if (!steps.length) return;
      const step = steps[current];
      const afterImg = $("[data-ba-after]", beforeEl);
      const beforeImg = $("[data-ba-before]", beforeEl);
      beforeImg.src = showingAfter ? before.base : step.after;
      afterImg.src = showingAfter ? step.after : before.base;
      beforeImg.alt = showingAfter ? "施術前" : `施術後：${step.label}`;
      afterImg.alt = showingAfter ? `施術後：${step.label}` : "施術前";
      $("[data-ba-left-label]", beforeEl).textContent = showingAfter ? "BEFORE" : "AFTER";
      $("[data-ba-right-label]", beforeEl).textContent = showingAfter ? "AFTER" : "BEFORE";
      $("[data-ba-label]", beforeEl).textContent = step.label || "";
      $("[data-ba-description]", beforeEl).textContent = step.text || "";
      const btn = $("[data-ba-toggle]", beforeEl);
      btn.setAttribute("aria-pressed", String(showingAfter));
    };
    $("[data-ba-toggle]", beforeEl).addEventListener("click", () => { showingAfter = !showingAfter; update(); });
    window.setInterval(() => { current = (current + 1) % steps.length; showingAfter = true; update(); }, 5200);
  }

  const instagram = B.instagramPosts || {};
  const igEl = $("[data-instagram]");
  if (igEl) igEl.innerHTML = (instagram.items || []).slice(0, 9).map((post) => `<a class="instagram-tile" href="${esc(post.href)}" target="_blank" rel="noopener"><img src="${esc(post.image)}" alt="BELL Instagram ${esc(post.date)}" loading="lazy"><span>${esc(post.date)}</span></a>`).join("");
  setText("[data-instagram-handle]", store.instagram && store.instagram.handle);
  dataAttr("[data-instagram-link]", store.instagram && store.instagram.url);

  setText("[data-access-name]", store.name);
  setText("[data-address]", store.address);
  setText("[data-hours]", store.hours);
  setText("[data-closed]", store.closed);
  setText("[data-store-note]", store.note);
  const phone = $("[data-phone]");
  if (phone) { phone.textContent = store.phone || ""; phone.href = store.phoneHref || "#"; }
  const map = $("[data-map]");
  if (map && store.mapEmbed) map.innerHTML = `<iframe src="${esc(store.mapEmbed)}" title="BELL の地図" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  const line = B.booking && B.booking.primary;
  const secondary = B.booking && B.booking.secondary;
  const lineLink = $("[data-line-link]");
  if (lineLink && line) { lineLink.href = line.href; lineLink.target = "_blank"; lineLink.rel = "noopener"; }
  const phoneLink = $("[data-phone-link]");
  if (phoneLink && secondary) phoneLink.href = secondary.href;
  setText("[data-sources]", store.sources || "");
})();
