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
const swatchCopy = document.getElementById('swatchCopy');

function setSwatch(id) {
  const item = SWATCHES.find(s => s.id === id) || SWATCHES[0];
  wallMain.setAttribute('fill', item.wallMain);
  wallSide.setAttribute('fill', item.wallSide);
  roomChip.style.background = item.swatch;
  roomCodeText.textContent = `Gợi ý phối màu · ${item.name}`;
  roomCanImg.src = item.can;
  roomCanImg.alt = item.canLabel;
  roomCanName.textContent = item.canLabel;
  swatchHeading.textContent = `${item.name} — ${item.sub}`;
  swatchCopy.textContent = item.copy;
  const product = PRODUCTS.find(p => p.img === item.can);
  document.getElementById('swatchProductLink').href = selectionLink(product, item.id);
  document.querySelectorAll('.swatch-btn').forEach(btn => {
    const active = btn.dataset.id === item.id;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

SWATCHES.forEach((s, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'swatch-btn' + (idx === 0 ? ' active' : '');
  btn.dataset.id = s.id;
  btn.setAttribute('role', 'tab');
  btn.setAttribute('aria-selected', String(idx === 0));
  btn.innerHTML = `
    <span class="swatch-dot" style="background:${s.swatch}"></span>
    <span class="swatch-info">
      <strong>${s.name}</strong>
      <span>${s.sub}</span>
    </span>
  `;
  btn.addEventListener('click', () => setSwatch(s.id));
  swatchList.appendChild(btn);
});
setSwatch(SWATCHES[0].id);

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

function showHeroPick(i) {
  heroIndex = (i + HERO_PICKS.length) % HERO_PICKS.length;
  const p = HERO_PICKS[heroIndex];
  heroImg.classList.add('is-swapping');
  setTimeout(() => {
    const cur = HERO_PICKS[heroIndex]; // the latest pick wins after rapid taps
    heroImg.src = cur.img;
    heroImg.alt = cur.vi + ' — ' + cur.title;
    heroImg.classList.remove('is-swapping');
  }, 220);
  document.getElementById('heroFamily').textContent = 'Dòng ' + familyLabel(p.family);
  const title = document.getElementById('heroTitle');
  title.textContent = p.vi;
  title.href = selectionLink(p);
  document.getElementById('heroSub').textContent = p.title;
  [...heroDots.children].forEach((d, j) => d.setAttribute('aria-pressed', String(j === heroIndex)));
}

function startHeroRotation() {
  clearInterval(heroTimer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroTimer = setInterval(() => showHeroPick(heroIndex + 1), 4000);
  }
}

if (heroImg && HERO_PICKS.length) {
  HERO_PICKS.forEach((p, j) => {
    new Image().src = p.img;
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hero-dot';
    dot.setAttribute('aria-label', familyLabel(p.family));
    dot.setAttribute('aria-pressed', String(j === 0));
    dot.addEventListener('click', () => { showHeroPick(j); startHeroRotation(); });
    heroDots.append(dot);
  });
  const card = heroImg.closest('.hero-card');
  document.getElementById('heroPrev').addEventListener('click', () => { showHeroPick(heroIndex - 1); startHeroRotation(); });
  document.getElementById('heroNext').addEventListener('click', () => { showHeroPick(heroIndex + 1); startHeroRotation(); });
  // Horizontal swipe on the product image; vertical scrolling stays native (touch-action: pan-y).
  const swipeArea = heroImg.parentElement;
  let swipeX = null;
  swipeArea.addEventListener('pointerdown', e => { swipeX = e.clientX; });
  swipeArea.addEventListener('pointerup', e => {
    if (swipeX === null) return;
    const dx = e.clientX - swipeX;
    swipeX = null;
    if (Math.abs(dx) > 40) { showHeroPick(heroIndex + (dx < 0 ? 1 : -1)); startHeroRotation(); }
  });
  swipeArea.addEventListener('pointercancel', () => { swipeX = null; });
  card.addEventListener('mouseenter', () => clearInterval(heroTimer));
  card.addEventListener('mouseleave', startHeroRotation);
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
