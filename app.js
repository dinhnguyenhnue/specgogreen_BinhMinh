const calmMotion = matchMedia('(prefers-reduced-motion: reduce)');

// Tet films: one tap plays with sound, native controls take over, and only one film plays at a time.
const tetVideos = [...document.querySelectorAll('.tet-video video')];
for (const video of tetVideos) {
  const button = video.parentElement.querySelector('.tet-play');
  button.addEventListener('click', () => { video.focus(); video.play(); });
  video.addEventListener('play', () => {
    button.hidden = true;
    for (const other of tetVideos) if (other !== video) other.pause();
  });
}

// Header scroll backdrop
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 36);
}, { passive: true });

const FEATURED_SLUGS = new Set([
  'SPEC GO GREEN COUNTER-UV FOR EXTERIOR',
  'SPEC GO GREEN PANO PLUS +',
  'SPEC GO GREEN BREEZY INTERIOR PAINT',
  'SPEC GO GREEN FRESHER INTERIOR PAINT',
  'SPEC GO GREEN FEXX S01',
  'SPEC GO GREEN PERFECT PRIMER FOR EXTERIOR'
]);

// First eight listings in SPEC's public catalog ordered by publication date, 2026-12-04.
const RECENT_LISTINGS = new Set([
  'spec-moss-mold-remover-paint', 'spec-grout-s09', 'spec-grout-s10',
  'spec-tile-adhesive-s33', 'spec-tile-adhesive-s44',
  'spec-cement-based-waterproofing-st20', 'spec-roofing-sr07',
  'spec-hello-alkali-block-primer-for-interior'
]);

// Color Trend Swatches
const swatchList = document.getElementById('swatchList');
const wallMain = document.getElementById('wallMain');
const wallSide = document.getElementById('wallSide');
const roomChip = document.getElementById('roomChip');
const roomCodeText = document.getElementById('roomCodeText');
const roomCanImg = document.getElementById('roomCanImg');
const roomCanName = document.getElementById('roomCanName');
const swatchHeading = document.getElementById('swatchHeading');
const byMix = id => document.getElementById(id);

let room3d;
// The mixer keeps hue separately: black, white and greys have none, and the handle must not jump back to red.
const mixed = { h: 0, s: 0, v: 0 };

const toHex = rgb => '#' + rgb.map(n => Math.round(n).toString(16).padStart(2, '0')).join('').toUpperCase();
const toRgb = hex => hex.match(/[0-9a-f]{2}/gi).map(x => parseInt(x, 16));
function hsvToRgb(h, s, v) {
  return [5, 3, 1].map(n => { const k = (n + h / 60) % 6; return 255 * v * (1 - s * Math.max(0, Math.min(k, 4 - k, 1))); });
}
function rgbToHsv([r, g, b]) {
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  const h = !d ? mixed.h : 60 * (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4);
  return { h, s: max ? d / max : mixed.s, v: max / 255 };
}
function toLab(hex) {
  const [r, g, b] = toRgb(hex).map(n => (n /= 255) > 0.04045 ? ((n + 0.055) / 1.055) ** 2.4 : n / 12.92);
  const f = n => n > 0.008856 ? Math.cbrt(n) : 7.787 * n + 16 / 116;
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
function toneName({ h, s, v }) {
  if (v < 0.13) return 'Đen';
  if (s < 0.07) return v > 0.93 ? 'Trắng' : v > 0.7 ? 'Xám nhạt' : v > 0.4 ? 'Xám' : 'Xám đậm';
  const warm = h >= 14 && h < 50;
  if (warm && v < 0.62) return v < 0.35 ? 'Nâu đậm' : 'Nâu';
  if (warm && s < 0.42) return 'Kem';
  if ((h < 14 || h >= 330) && s < 0.55 && v > 0.6) return s < 0.25 ? 'Hồng phấn' : 'Hồng đất';
  const name = [[14, 'Đỏ'], [38, 'Cam'], [66, 'Vàng'], [92, 'Xanh nõn chuối'], [150, 'Xanh lá'], [185, 'Xanh ngọc'], [205, 'Xanh da trời'], [250, 'Xanh dương'], [290, 'Tím'], [330, 'Hồng tím'], [361, 'Đỏ']].find(([to]) => h < to)[1];
  return name + (v < 0.45 ? ' đậm' : s < 0.5 && v > 0.7 ? ' nhạt' : '');
}

const cardLabs = SPEC_COLORS.map(c => [c, toLab(c.swatch)]);
const mixRows = ['Đỏ (R)', 'Lục (G)', 'Lam (B)'].map((label, i) => {
  const row = document.createElement('div');
  row.innerHTML = `<span>${label}</span><input type="range" min="0" max="255" aria-label="${label}"><input type="number" min="0" max="255" inputmode="numeric" aria-label="${label}, nhập số">`;
  byMix('mixRgb').append(row);
  const [, range, number] = row.children;
  for (const input of [range, number]) input.addEventListener('input', () => {
    if (input.value === '') return;
    const rgb = mixRows.map(r => Number(r.range.value));
    rgb[i] = Math.min(255, Math.max(0, Number(input.value) || 0));
    setMix(rgbToHsv(rgb), { typing: input });
  });
  return { range, number };
});

// `roll` plays the paint-roller sweep (one-off picks); dragging tints the wall live instead.
function setMix(hsv, { roll = false, typing, preset } = {}) {
  Object.assign(mixed, hsv);
  const rgb = hsvToRgb(mixed.h, mixed.s, mixed.v).map(Math.round), hex = preset?.swatch.toUpperCase() || toHex(rgb);
  if (roll) room3d?.paint(hex); else room3d?.tint(hex);
  wallMain.setAttribute('fill', hex);
  wallSide.setAttribute('fill', toHex(rgb.map(n => n * 0.78)));
  roomChip.style.background = byMix('mixChip').style.background = hex;
  const name = preset?.name || toneName(mixed);
  roomCodeText.textContent = `${name} · ${hex}`;
  swatchHeading.textContent = name;

  const square = byMix('mixSquare');
  square.style.setProperty('--hue', `hsl(${mixed.h} 100% 50%)`);
  square.firstElementChild.style.cssText = `left:${mixed.s * 100}%;top:${(1 - mixed.v) * 100}%;background:${hex}`;
  square.setAttribute('aria-valuenow', Math.round(mixed.v * 100));
  square.setAttribute('aria-valuetext', `Độ rực ${Math.round(mixed.s * 100)}%, độ sáng ${Math.round(mixed.v * 100)}%`);
  byMix('mixHue').value = mixed.h;
  mixRows.forEach(({ range, number }, i) => {
    range.value = rgb[i];
    if (number !== typing) number.value = rgb[i];
    const at = n => toHex(rgb.map((x, j) => j === i ? n : x));
    range.style.setProperty('--track', `linear-gradient(90deg, ${at(0)}, ${at(255)})`);
  });
  if (byMix('mixHex') !== typing) byMix('mixHex').value = hex;
  [...byMix('mixTones').children].forEach((b, i) => {
    const l = 14 + i * 9.6, sat = mixed.s < 0.04 ? 0 : 28 + mixed.s * 50;
    b.style.background = `hsl(${mixed.h} ${sat}% ${l}%)`;
  });
  for (const b of swatchList.children) b.setAttribute('aria-pressed', String(b.dataset.hex === hex));

  const lab = toLab(hex);
  const [near, gap] = cardLabs.map(([c, l]) => [c, Math.hypot(...l.map((n, i) => n - lab[i]))]).reduce((a, b) => b[1] < a[1] ? b : a);
  byMix('mixNear').innerHTML = gap < 9
    ? `<i style="background:${near.swatch}"></i><span>Gần nhất trong bảng SPEC: <b>${near.name}</b></span>`
    : `<span>Màu trên màn hình để tham khảo. Gửi mã <b>${hex}</b>, đại lý sẽ tìm mã sơn pha được gần nhất.</span>`;
  byMix('swatchProductLink').href = selectionLink(PRODUCTS.find(p => p.img === SWATCHES[0].can), 'rgb-' + hex.slice(1).toLowerCase());
}

{
  const square = byMix('mixSquare');
  const pick = e => {
    const box = square.getBoundingClientRect(), k = (n, a, len) => Math.min(1, Math.max(0, (n - a) / len));
    setMix({ s: k(e.clientX, box.left, box.width), v: 1 - k(e.clientY, box.top, box.height) });
  };
  square.addEventListener('pointerdown', e => { square.setPointerCapture(e.pointerId); pick(e); });
  square.addEventListener('pointermove', e => { if (square.hasPointerCapture(e.pointerId)) pick(e); });
  square.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-0.03, 0], ArrowRight: [0.03, 0], ArrowUp: [0, 0.03], ArrowDown: [0, -0.03] }[e.key];
    if (!d) return;
    e.preventDefault();
    setMix({ s: Math.min(1, Math.max(0, mixed.s + d[0])), v: Math.min(1, Math.max(0, mixed.v + d[1])) });
  });
  byMix('mixHue').addEventListener('input', e => setMix({ h: Number(e.target.value) }));
  byMix('mixHex').addEventListener('input', e => {
    const m = e.target.value.trim().match(/^#?([0-9a-f]{6})$/i);
    if (m) setMix(rgbToHsv(toRgb(m[1])), { roll: true, typing: e.target });
  });
  byMix('mixHex').addEventListener('blur', () => setMix({}));
  for (let i = 0; i < 9; i++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Sắc độ ${i + 1} trên 9, từ đậm đến nhạt`);
    b.addEventListener('click', () => setMix(rgbToHsv(getComputedStyle(b).backgroundColor.match(/[\d.]+/g).slice(0, 3).map(Number)), { roll: true }));
    byMix('mixTones').append(b);
  }
  for (const s of SUGGESTED_COLORS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch-dot';
    b.style.background = s.swatch;
    b.dataset.hex = s.swatch.toUpperCase();
    b.title = s.name;
    b.setAttribute('aria-label', s.name);
    b.addEventListener('click', () => setMix(rgbToHsv(toRgb(s.swatch)), { roll: true, preset: s }));
    swatchList.append(b);
  }
  roomCanImg.src = SWATCHES[0].can;
  roomCanName.textContent = SWATCHES[0].canLabel;
  setMix(rgbToHsv(toRgb(SUGGESTED_COLORS[0].swatch)), { preset: SUGGESTED_COLORS[0] });
}

// The 3D room replaces the SVG scene only once the visitor gets near it; the SVG stays as the fallback.
const roomStage = document.getElementById('roomStage');
const roomNear = new IntersectionObserver(async ([entry]) => {
  if (!entry.isIntersecting) return;
  roomNear.disconnect();
  try {
    const { mountRoom } = await import('./room3d.js');
    room3d = mountRoom(roomStage, wallMain.getAttribute('fill'));
  } catch (error) { console.warn('Phòng 3D không khả dụng', error); }
}, { rootMargin: '300px' });
roomNear.observe(roomStage);

// Product Catalog & Filtering
const productGrid = document.getElementById('productGrid');
const filterBar = document.getElementById('filterBar');
const familyFilter = document.getElementById('catalogFamily');
for (const family of PRODUCT_FAMILIES) {
  familyFilter.add(new Option(familyLabel(family), family));
}

function catalogItems(cat) {
  const family = familyFilter.value;
  return PRODUCTS.filter(p => {
    if (family && p.family !== family) return false;
    if (cat === 'featured') return FEATURED_SLUGS.has(p.title);
    if (cat === 'recent') return RECENT_LISTINGS.has(productId(p));
    return cat === 'all' || matchesCategory(p, cat);
  });
}

function buildFilters() {
  filterBar.replaceChildren();
  const labels = { featured: 'Chủ lực', all: 'Tất cả', recent: 'Mới trên spec.vn', ...CAT_LABEL };
  for (const [cat, label] of Object.entries(labels)) {
    const count = catalogItems(cat).length;
    if (!count) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-tab';
    button.dataset.cat = cat;
    button.textContent = label + ' (' + count + ')';
    filterBar.append(button);
  }
}

function renderProducts(cat) {
  for (const button of filterBar.children) {
    const active = button.dataset.cat === cat;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  const list = catalogItems(cat);
  productGrid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-media">
        <span class="product-cat-badge">${CAT_LABEL[p.cat]}</span>
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
      </div>
      <div class="product-body">
        <h3>${p.title}</h3>
        <div class="product-sub">${p.sub}</div>
        ${p.desc ? `<p class="product-desc">${p.desc}</p>` : ''}
        <div class="product-foot">
          <a href="${p.link}" target="_blank" rel="noopener" class="product-link">Thông số trên spec.vn ↗</a>
          <a href="${selectionLink(p)}" class="btn btn-lime">${offersColor(p) ? 'Chọn màu' : 'Chọn sản phẩm'} →</a>
        </div>
      </div>
    </article>
  `).join('');
}

// Mouse tilt, delegated because filtering rebuilds the product cards.
for (const grid of document.querySelectorAll('.product-grid, .pillars, .steps')) {
  let tilted;
  const settle = () => { tilted?.style.removeProperty('--rx'); tilted?.style.removeProperty('--ry'); tilted = null; };
  grid.addEventListener('pointermove', e => {
    const card = e.pointerType === 'mouse' && !calmMotion.matches ? e.target.closest('.product-card, .pillar-card') : null;
    if (card !== tilted) settle();
    if (!card) return;
    tilted = card;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--ry', ((e.clientX - box.left) / box.width - 0.5) * 12 + 'deg');
    card.style.setProperty('--rx', (0.5 - (e.clientY - box.top) / box.height) * 9 + 'deg');
  });
  grid.addEventListener('pointerleave', settle);
}

filterBar.addEventListener('click', e => {
  const btn = e.target.closest('.filter-tab');
  if (!btn) return;
  renderProducts(btn.dataset.cat);
});
familyFilter.addEventListener('change', () => {
  buildFilters();
  renderProducts('all');
});
buildFilters();
renderProducts('featured');

// Paint Estimator
const areaInput = document.getElementById('wallArea');
const zoneSelect = document.getElementById('paintZone');
const calcLabel = document.getElementById('calcLineLabel');
const calcSummary = document.getElementById('calcSummary');

function updateEstimate() {
  const m2 = Number(areaInput.value);
  const zone = zoneSelect.value;
  if (!(m2 > 0)) {
    calcLabel.textContent = 'Chưa có diện tích:';
    calcSummary.textContent = 'Nhập diện tích tường (m²) để tính';
    return;
  }
  if (zone === 'waterproof') {
    const kg = Math.ceil(m2 / 4.5);
    calcLabel.textContent = 'Định mức chống thấm tham khảo (2 lớp):';
    calcSummary.textContent = `~${kg} kg sơn chống thấm Fexx / Townhouse Tech`;
  } else {
    const primerL = Math.ceil(m2 / 11);
    const finishL = Math.ceil((m2 * 2) / 12);
    const lineName = zone === 'exterior' ? 'sơn phủ ngoại thất' : 'sơn phủ nội thất';
    calcLabel.textContent = 'Định mức tham khảo (1 lớp lót + 2 lớp phủ):';
    calcSummary.textContent = `~${primerL} lít sơn lót · ~${finishL} lít ${lineName}`;
  }
}

// Copy the estimate so the customer can paste it into Zalo (zalo.me links cannot prefill text).
document.getElementById('calcZalo').addEventListener('click', () => {
  const status = document.getElementById('calcStatus');
  const m2 = Number(areaInput.value);
  if (!(m2 > 0) || !navigator.clipboard) return;
  const zone = zoneSelect.options[zoneSelect.selectedIndex].text;
  const msg = `Chào Bình Minh, tôi cần báo giá ${zone} cho khoảng ${m2} m² tường. Dự toán trên web: ${calcSummary.textContent}.`;
  navigator.clipboard.writeText(msg).then(
    () => { status.textContent = 'Đã sao chép lời nhắn kèm dự toán, dán vào Zalo để gửi.'; },
    () => {}
  );
});

areaInput.addEventListener('input', updateEstimate);
zoneSelect.addEventListener('change', updateEstimate);
updateEstimate();

// Hero video (~8 MB): skip on small screens, data saver and reduced motion; the poster stays.
const heroSource = document.querySelector('.hero-video source[data-src]');
if (heroSource && innerWidth > 680 && !navigator.connection?.saveData && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroSource.src = heroSource.dataset.src;
  heroSource.parentElement.load();
}

// Hero card: one signature product per SPEC family, rotating.
const HERO_PICKS = [
  ['spec-go-green-counter-uv-for-exterior', 'Sơn ngoại thất siêu hạng chống phai màu'],
  ['spec-ceo-completely-exterior', 'Sơn ngoại thất hoàn hảo'],
  ['spec-walli-xtra-glow-for-interior', 'Sơn nội thất bóng cao cấp'],
  ['spec-hello-antihot-hot', 'Sơn ngoại thất chống nắng'],
  ['spec-eko-ngoai-that-thach-thuc-thoi-tiet', 'Sơn ngoại thất thách thức thời tiết'],
  ['spec-taket-super-wall-for-exterior', 'Sơn ngoại thất mờ sang trọng'],
  ['suporseal-roofing-rf02', 'Sơn chống thấm sân thượng'],
  ['spec-roofing-sr07', 'Sơn chống thấm sân thượng']
].map(([id, vi]) => ({ ...PRODUCTS.find(p => productId(p) === id), vi })).filter(p => p.title);
const heroImg = document.getElementById('heroCanImg');
const heroDots = document.getElementById('heroDots');
let heroIndex = 0;
let heroTimer;
// Ring position in slides. heroSpin chases heroTarget; both grow past the ends so the ring always turns the short way.
let heroSpin = 0, heroTarget = 0, heroFrame = 0, heroCans = [];

function layoutHeroRing() {
  const n = heroCans.length;
  const radius = Math.min(heroImg.parentElement.clientWidth * 0.36, 190);
  heroCans.forEach((can, j) => {
    const angle = (j - heroSpin) / n * Math.PI * 2;
    const depth = (1 - Math.cos(angle)) / 2; // 0 in front, 1 at the back
    can.style.transform = `translate3d(${Math.sin(angle) * radius}px, ${18 - depth * 34}px, ${-depth * 420}px) rotateY(${Math.sin(angle) * 28}deg)`;
    can.style.zIndex = Math.round((1 - depth) * 100);
    can.style.filter = `brightness(${1 - Math.min(depth * 1.5, 0.72)})`;
  });
}
function spinHero() {
  heroFrame = 0;
  const gap = heroTarget - heroSpin;
  heroSpin = calmMotion.matches || Math.abs(gap) < 0.002 ? heroTarget : heroSpin + gap * 0.11;
  layoutHeroRing();
  if (heroSpin !== heroTarget) heroFrame = requestAnimationFrame(spinHero);
}

function showHeroPick(i) {
  const n = HERO_PICKS.length;
  heroIndex = (i % n + n) % n;
  const turn = ((heroIndex - heroTarget) % n + n) % n;
  heroTarget += turn > n / 2 ? turn - n : turn;
  if (!heroFrame) heroFrame = requestAnimationFrame(spinHero);
  const p = HERO_PICKS[heroIndex];
  heroCans.forEach((can, j) => { can.alt = j === heroIndex ? p.vi + ' — ' + p.title : ''; });
  document.getElementById('heroFamily').textContent = 'Dòng ' + familyLabel(p.family);
  const title = document.getElementById('heroTitle');
  title.textContent = p.vi;
  title.href = selectionLink(p);
  document.getElementById('heroSub').textContent = p.title;
  [...heroDots.children].forEach((d, j) => d.setAttribute('aria-pressed', String(j === heroIndex)));
}

function startHeroRotation() {
  clearInterval(heroTimer);
  if (!calmMotion.matches) {
    heroTimer = setInterval(() => showHeroPick(heroIndex + 1), 4000);
  }
}

if (heroImg && HERO_PICKS.length) {
  const ring = heroImg.parentElement;
  HERO_PICKS.forEach((p, j) => {
    const can = j ? new Image() : heroImg;
    if (j) {
      can.src = p.img;
      can.alt = '';
      can.className = 'hero-can-img';
      can.draggable = false;
      ring.append(can);
    }
    heroCans.push(can);
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hero-dot';
    dot.setAttribute('aria-label', familyLabel(p.family));
    dot.setAttribute('aria-pressed', String(j === 0));
    dot.addEventListener('click', () => { showHeroPick(j); startHeroRotation(); });
    heroDots.append(dot);
  });
  new ResizeObserver(layoutHeroRing).observe(ring);
  const card = heroImg.closest('.hero-card');
  document.getElementById('heroPrev').addEventListener('click', () => { showHeroPick(heroIndex - 1); startHeroRotation(); });
  document.getElementById('heroNext').addEventListener('click', () => { showHeroPick(heroIndex + 1); startHeroRotation(); });
  // Drag turns the ring under the finger; vertical scrolling stays native (touch-action: pan-y).
  let drag = null;
  ring.addEventListener('pointerdown', e => {
    drag = { x: e.clientX, from: heroTarget, can: heroCans.indexOf(e.target) };
    ring.setPointerCapture(e.pointerId);
    clearInterval(heroTimer);
  });
  ring.addEventListener('pointermove', e => {
    if (!drag) return;
    heroTarget = drag.from - (e.clientX - drag.x) / 110;
    if (!heroFrame) heroFrame = requestAnimationFrame(spinHero);
  });
  const release = e => {
    if (!drag) return;
    const { x, from, can } = drag;
    drag = null;
    const dx = e.clientX - x;
    const moved = e.type === 'pointercancel' ? 0 : Math.abs(dx) > 40 ? Math.round(-dx / 110) || -Math.sign(dx) : 0;
    heroTarget = Math.round(heroTarget);
    showHeroPick(Math.abs(dx) < 6 && can >= 0 ? can : from + moved); // a tap on a side can brings it forward
    startHeroRotation();
  };
  ring.addEventListener('pointerup', release);
  ring.addEventListener('pointercancel', release);
  // Mouse-only tilt of the whole card.
  card.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || calmMotion.matches) return;
    const box = card.parentElement.getBoundingClientRect();
    card.style.setProperty('--ry', ((e.clientX - box.left) / box.width - 0.5) * 9 + 'deg');
    card.style.setProperty('--rx', (0.5 - (e.clientY - box.top) / box.height) * 7 + 'deg');
  });
  card.addEventListener('mouseenter', () => clearInterval(heroTimer));
  card.addEventListener('mouseleave', () => {
    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
    startHeroRotation();
  });
  card.addEventListener('focusin', () => clearInterval(heroTimer));
  card.addEventListener('focusout', startHeroRotation);
  startHeroRotation();
}

// News track arrows: scroll by one card.
const newsTrack = document.getElementById('newsTrack');
document.querySelectorAll('.news-arrow').forEach(btn => btn.addEventListener('click', () => {
  const card = newsTrack.querySelector('.news-card');
  newsTrack.scrollBy({ left: Number(btn.dataset.dir) * (card.offsetWidth + 24), behavior: 'smooth' });
}));
