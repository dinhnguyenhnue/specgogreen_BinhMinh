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
  const labels = { featured: 'Chủ lực', all: 'Tất cả', recent: 'Hãng đăng gần đây', ...CAT_LABEL };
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
  const m2 = Math.max(1, Number(areaInput.value) || 0);
  const zone = zoneSelect.value;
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

areaInput.addEventListener('input', updateEstimate);
zoneSelect.addEventListener('change', updateEstimate);
updateEstimate();
