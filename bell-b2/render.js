(() => {
  const B = window.BELL;
  if (!B) { console.error('BELL data is unavailable'); return; }
  const q = (s) => document.querySelector(s);
  const esc = (value='') => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const provisional = (v) => v ? '<span class="provisional">お店に確認中</span>' : '';
  const heroPhotos = B.photos?.hero || [];
  const heroSlides = [heroPhotos[0], heroPhotos[1], heroPhotos.find(x => /cream-beige\.webp/.test(x.image))].filter(Boolean);
  const slides = [...document.querySelectorAll('.hero-slide')];
  heroSlides.forEach((photo,i) => { if(slides[i]) { slides[i].src=photo.image; slides[i].alt=photo.alt || ''; } });
  const pair = [...document.querySelectorAll('.hero-pair img')];
  heroSlides.slice(0,2).forEach((photo,i) => { if(pair[i]) { pair[i].src=photo.image; pair[i].alt=photo.alt || ''; } });
  const reserve = q('.hero-book'); reserve.href = B.booking?.primary?.href || '#access';
  reserve.textContent = 'ご予約';
  const progress = [...document.querySelectorAll('.progress')];
  let heroIndex=0;
  const showHero = (i) => { heroIndex=(i+slides.length)%slides.length; slides.forEach((s,n)=>s.classList.toggle('is-active',n===heroIndex)); progress.forEach((b,n)=>b.classList.toggle('is-active',n===heroIndex)); };
  progress.forEach((button,i)=>button.addEventListener('click',()=>showHero(i)));
  q('.hero-slides').addEventListener('click',()=>showHero(heroIndex+1));
  if(slides.length>1) window.setInterval(()=>showHero(heroIndex+1),5000);

  q('#ig-handle').href=B.store.instagram.url;
  const insta=B.instagramPosts?.items || [];
  const mixed=[...(heroPhotos.slice(0,5).map((p,i)=>({image:p.image,alt:p.alt,href:B.store.instagram.url,label:i===0?'FEATURED':'WORK'}))), ...insta.map(p=>({image:p.image,alt:'BELLの仕上がり写真',href:p.href,label:p.kind==='reel'?'REEL':'POST'}))];
  q('#gallery').innerHTML=mixed.map((item,i)=>`<a class="gallery-tile" href="${esc(item.href)}" target="_blank" rel="noopener" aria-label="作品を見る"><img src="${esc(item.image)}" alt="${esc(item.alt)}" loading="${i>1?'lazy':'eager'}"><span class="tile-type">${esc(item.label)} ↗</span></a>`).join('');
  q('#gallery-update').textContent=`Instagram 投稿 ${B.instagramPosts?.fetchedAt || ''} 取得 · Instagram の新しい投稿が自動で並ぶ想定`;

  q('#stylist-list').innerHTML=(B.stylists||[]).map(s=>`<article class="stylist-card"><img class="stylist-portrait" src="${esc(s.photo)}" alt="${esc(s.name)}"><div class="stylist-info"><span class="role">${esc(s.role)}</span><h3>${esc(s.name)}</h3><p>${esc(s.oneLiner?.text)}${provisional(s.oneLiner?.provisional)}</p><div class="tag-list">${(s.tags?.items||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}${provisional(s.tags?.provisional)}</div><p>${(s.languages?.items||[]).map(esc).join(' · ')}${provisional(s.languages?.provisional)}</p></div><div class="works">${(s.works?.items||[]).slice(0,3).map((src,i)=>`<img src="${esc(src)}" alt="${esc(s.name)}のスタイル写真 ${i+1}" loading="lazy">`).join('')}${provisional(s.works?.provisional)}</div></article>`).join('');

  const fv=B.firstVisit||{};
  q('#first-visit').innerHTML=`<div class="subsection"><span class="eyebrow dark">FIRST VISIT</span><h2>${esc(fv.title||'はじめての方へ')}</h2><p class="intro">${esc(fv.lead)}</p><div class="set-list">${(fv.sets||[]).map(s=>`<article class="set-card"><img class="set-image" src="${esc(s.image)}" alt="" loading="lazy"><span class="set-tag">${esc(s.tag)}</span><h3>${esc(s.name)}</h3><div class="price"><span class="regular">${esc(s.regular)}</span><br>${esc(s.price)}</div><p class="set-items">${esc(s.items)}</p></article>`).join('')}</div><p class="menu-note">${esc(fv.note)}</p></div>`;
  const m=B.menu||{};
  q('#menu').innerHTML=`<div class="subsection"><span class="eyebrow dark">PRICE LIST</span><h2>${esc(m.title||'メニュー・料金')}</h2><p class="intro">${esc(m.lead)}</p><div class="menu-groups">${(m.groups||[]).map(g=>`<div class="menu-group"><div class="menu-group-heading"><img src="${esc(g.image)}" alt="${esc(g.imageAlt)}" loading="lazy"><h3>${esc(g.nameJa)} <span>${esc(g.name)}</span></h3></div>${(g.items||[]).map(it=>`<div class="menu-row"><span>${esc(it.name)}${it.note?`<small> · ${esc(it.note)}</small>`:''}</span><span>${esc(it.price)}</span></div>`).join('')}</div>`).join('')}</div><p class="menu-note">${esc(m.note)}</p></div>`;
  const prod=B.products||{};
  q('#products').innerHTML=`<div class="subsection"><span class="eyebrow dark">DOT. HAIR CARE</span><h3>${esc(prod.title||'オリジナル製品 dot.')}</h3><p class="intro">${esc(prod.lead)}</p><div class="products-strip">${(prod.items||[]).map(p=>`<article class="product"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"><strong>${esc(p.name)}</strong><span>${esc(p.price)}</span></article>`).join('')}</div></div>`;

  const ba=B.beforeAfter||{}, steps=ba.steps||[]; let baIndex=0, baSide=0;
  q('#before-after h2').textContent=ba.title||'ビフォー・アフター';
  q('#ba-content').innerHTML=`<p class="intro ba-lead">${esc(ba.lead)}</p><div class="ba-layout"><div class="ba-frame"><img id="ba-before" src="${esc(ba.base)}" alt="施術前のイメージ"><span>BEFORE</span></div><div class="ba-frame"><img id="ba-after" src="${esc(steps[0]?.after)}" alt="施術後のイメージ"><span>AFTER</span></div></div><div class="ba-actions"><button id="ba-toggle" type="button">タップで切り替え</button><span class="micro" id="ba-index"></span></div><p class="ba-caption" id="ba-caption"></p><p class="ba-note">${esc(ba.aiNote)}</p><div class="real-results">${(ba.real||[]).map(item=>`<article class="real-result"><img src="${esc(item.image)}" alt="${esc(ba.title)}：${esc(item.label)}" loading="lazy"><div><h3>${esc(item.label)}</h3><p>${esc(item.note)}</p><small>${esc(item.price)}</small></div></article>`).join('')}</div>`;
  const renderBA=()=>{if(!steps.length)return;const step=steps[baIndex];q('#ba-before').src=baSide?step.after:ba.base;q('#ba-after').src=baSide?ba.base:step.after;q('#ba-caption').textContent=step.label+' · '+step.text;q('#ba-index').textContent=`${baIndex+1} / ${steps.length}`};
  renderBA(); q('#ba-toggle').addEventListener('click',()=>{baSide=1-baSide;renderBA()});
  if(steps.length>1)window.setInterval(()=>{baIndex=(baIndex+1)%steps.length;baSide=0;renderBA()},6500);

  const st=B.store, booking=B.booking;
  q('#access-content').innerHTML=`<div class="access-grid"><iframe class="map" src="${esc(st.mapEmbed)}" title="BELLの所在地" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><div><p class="address">${esc(st.address)}<br>${esc(st.station||'')}</p><div class="detail-row"><span>営業時間</span><span>${esc(st.hours)}</span></div><div class="detail-row"><span>定休日</span><span>${esc(st.closed)}</span></div><div class="detail-row"><span>電話</span><span>${esc(st.phone)}</span></div><div class="booking-links"><a href="${esc(booking.primary.href)}" target="_blank" rel="noopener">${esc(booking.primary.label)}</a><a href="${esc(booking.secondary.href)}">電話で予約</a></div><p class="micro">${esc(st.note)}</p></div></div>`;
  q('#space-lead').textContent=B.space?.lead||'';
  const spacePhotos=B.space?.photos||[];
  q('#space-gallery').innerHTML=`<div class="space-track">${spacePhotos.map((p,i)=>`<figure class="space-card"><img src="${esc(p.image)}" alt="${esc(p.alt)}" loading="lazy"><figcaption>${esc(p.alt)}</figcaption></figure>`).join('')}</div><div class="space-position" aria-live="polite"></div>`;
  const spaceTrack=q('.space-track'), spaceCards=[...document.querySelectorAll('.space-card')], spacePosition=q('.space-position');
  const updateSpacePosition=()=>{const index=Math.round(spaceTrack.scrollLeft/(spaceCards[0]?.getBoundingClientRect().width+12||1));spacePosition.textContent=`${Math.min(index+1,spaceCards.length)} / ${spaceCards.length}`};
  spaceTrack.addEventListener('scroll',updateSpacePosition,{passive:true}); updateSpacePosition();
  q('#footer').innerHTML=`${esc(st.sources)} · 提案用サンプル`;
})();
