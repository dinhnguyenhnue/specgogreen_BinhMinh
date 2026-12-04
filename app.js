const SWATCHES = [
  {
    id: 'green',
    name: 'Xanh lá thiên nhiên',
    sub: 'Sống xanh, cân bằng & thư thái',
    swatch: '#5A7D58',
    wallMain: '#5A7D58',
    wallSide: '#456243',
    can: 'assets/products/spec-go-green-breezy-interior-paint.png',
    canLabel: 'SPEC GO GREEN BREEZY INTERIOR PAINT',
    copy: 'Phù hợp phòng khách hoặc không gian mở nhiều ánh sáng tự nhiên, mang lại cảm giác dịu mắt và gần gũi thiên nhiên.'
  },
  {
    id: 'emerald',
    name: 'Xanh ngọc thanh lịch',
    sub: 'Tươi mát cho phòng ngủ & làm việc',
    swatch: '#2D8B7E',
    wallMain: '#2E867B',
    wallSide: '#226960',
    can: 'assets/products/spec-go-green-fresher-interior-paint.png',
    canLabel: 'SPEC GO GREEN FRESHER INTERIOR PAINT',
    copy: 'Tông xanh ngọc giúp mở rộng thị giác căn phòng, kết hợp dòng Fresher dễ lau chùi và nhẹ mùi an toàn cho trẻ nhỏ.'
  },
  {
    id: 'beige',
    name: 'Kem ấm kiến trúc',
    sub: 'Sang trọng & bền đẹp mặt tiền',
    swatch: '#D8C7A8',
    wallMain: '#D9CBAF',
    wallSide: '#BFB094',
    can: 'assets/products/spec-go-green-counter-uv-for-exterior.png',
    canLabel: 'SPEC GO GREEN COUNTER-UV FOR EXTERIOR',
    copy: 'Tông kem trung tính kinh điển cho nhà phố và biệt thự, kết hợp Counter-UV kháng tia cực tím gấp 2 lần để giữ bền màu dài lâu.'
  },
  {
    id: 'mint',
    name: 'Xanh bạc hà dịu nhẹ',
    sub: 'Nhẹ nhàng, sạch sẽ cho nội thất',
    swatch: '#8FBFA8',
    wallMain: '#8EBFA8',
    wallSide: '#72A28B',
    can: 'assets/products/spec-go-green-fast-finish-2-in-1-satin-for-interior.png',
    canLabel: 'SPEC GO GREEN FAST FINISH 2 IN 1 SATIN',
    copy: 'Hoàn hảo cho phòng ngủ hoặc cải tạo nhanh gọn nhờ công nghệ 2 trong 1 bám dính cao, bề mặt láng mịn.'
  },
  {
    id: 'blue',
    name: 'Xanh da trời thoáng đạt',
    sub: 'Mát mẻ & bảo vệ ngoại thất',
    swatch: '#5D9BC4',
    wallMain: '#5D9BC4',
    wallSide: '#477DA3',
    can: 'assets/products/spec-go-green-pano-plus.png',
    canLabel: 'SPEC GO GREEN PANO PLUS + EXTERIOR',
    copy: 'Sắc xanh dịu tạo cảm giác mát mẻ cho mặt tiền đón nắng, màng sơn co giãn che vết nứt nhỏ và chống thấm hiệu quả.'
  }
];

const CAT_LABEL = {
  exterior: 'Ngoại thất',
  interior: 'Nội thất',
  primer: 'Sơn lót',
  waterproof: 'Chống thấm',
  filler: 'Bột trét'
};

const PRODUCTS = [
  {
    cat: 'exterior',
    title: 'SPEC GO GREEN COUNTER-UV FOR EXTERIOR',
    sub: 'Sơn ngoại thất siêu hạng & chống phai màu',
    img: 'assets/products/spec-go-green-counter-uv-for-exterior.png',
    link: 'https://spec.vn/san-pham/spec-go-green-counter-uv-for-exterior/',
    desc: 'Hàm lượng V.O.C thấp, nhẹ mùi, chống bám bụi tốt và kháng tia cực tím (UV) gấp 2 lần giúp bền màu và giảm nhiệt cho công trình.'
  },
  {
    cat: 'exterior',
    title: 'SPEC GO GREEN PANO PLUS +',
    sub: 'Sơn ngoại thất cao cấp chống thấm & chống rạn nứt',
    img: 'assets/products/spec-go-green-pano-plus.png',
    link: 'https://spec.vn/san-pham/spec-go-green-pano-plus/',
    desc: 'Công nghệ chống thấm nước xuyên qua màng sơn kết hợp màng sơn co giãn che lấp vết nứt vừa và nhỏ, hợp khí hậu ẩm mưa.'
  },
  {
    cat: 'exterior',
    title: 'SPEC GO GREEN PANO EXTERIOR PAINT',
    sub: 'Sơn ngoại thất bảo vệ tối đa',
    img: 'assets/products/spec-go-green-pano-exterior-paint.png',
    link: 'https://spec.vn/san-pham/spec-go-green-pano-exterior-paint/',
    desc: 'Cấu tạo từ keo Pure Acrylic đặc biệt với hàm lượng V.O.C thấp, nhẹ mùi và bảo vệ tối đa bề mặt tường ngoài trời.'
  },
  {
    cat: 'exterior',
    title: 'SPEC GO GREEN URBAN EXTERIOR PAINT',
    sub: 'Sơn ngoại thất siêu hạng đô thị',
    img: 'assets/products/spec-go-green-urban-exterior-paint.png',
    link: 'https://spec.vn/san-pham/spec-go-green-urban-exterior-paint/',
    desc: 'Nhẹ mùi, chống bám bẩn, chống thấm, chịu chùi rửa tối đa và chống rong rêu nấm mốc với màng sơn bóng mịn.'
  },
  {
    cat: 'interior',
    title: 'SPEC GO GREEN SEMIGLOSS EXPERT FOR INTERIOR',
    sub: 'Sơn nội thất bóng công nghệ mới',
    img: 'assets/products/spec-go-green-semigloss-expert-for-interior.png',
    link: 'https://spec.vn/san-pham/spec-go-green-semigloss-expert-for-interior/',
    desc: 'Màng sơn co giãn che lấp vết nứt nhỏ, lau chùi hiệu quả, độ bóng loáng mịn màng và độ che phủ cao.'
  },
  {
    cat: 'interior',
    title: 'SPEC GO GREEN BREEZY INTERIOR PAINT',
    sub: 'Sơn nội thất siêu hạng',
    img: 'assets/products/spec-go-green-breezy-interior-paint.png',
    link: 'https://spec.vn/san-pham/spec-go-green-breezy-interior-paint/',
    desc: 'Thân thiện môi trường với V.O.C thấp, lau chùi hiệu quả, bề mặt bóng loáng mịn màng cho công trình cao cấp.'
  },
  {
    cat: 'interior',
    title: 'SPEC GO GREEN FRESHER INTERIOR PAINT',
    sub: 'Sơn nội thất thách thức vết bẩn',
    img: 'assets/products/spec-go-green-fresher-interior-paint.png',
    link: 'https://spec.vn/san-pham/spec-go-green-fresher-interior-paint/',
    desc: 'V.O.C thấp, nhẹ mùi, chống nấm mốc hiệu quả, màng sơn bóng mịn dễ lau chùi và bền màu dài lâu.'
  },
  {
    cat: 'interior',
    title: 'SPEC GO GREEN SEMI-MATTE MASTER FOR INTERIOR',
    sub: 'Sơn nội thất bóng mờ cao cấp',
    img: 'assets/products/spec-go-green-semi-matte-master-for-interior.png',
    link: 'https://spec.vn/san-pham/spec-go-green-semi-matte-master-for-interior/',
    desc: 'Màng sơn bóng mờ sang trọng, độ phủ cao, láng mịn, chống nấm mốc và chống thấm nước ưu việt.'
  },
  {
    cat: 'interior',
    title: 'SPEC GO GREEN VIEW INTERIOR PAINT',
    sub: 'Sơn nội thất mờ cổ điển cao cấp',
    img: 'assets/products/spec-go-green-view-interior-paint.png',
    link: 'https://spec.vn/san-pham/spec-go-green-view-interior-paint/',
    desc: 'Màng sơn mờ láng mịn, hàm lượng V.O.C thấp, thân thiện môi trường cho các dự án xanh.'
  },
  {
    cat: 'interior',
    title: 'SPEC GO GREEN FAST FINISH 2 IN 1 SATIN FOR INTERIOR',
    sub: 'Sơn nội thất 2 trong 1 cao cấp bóng loáng',
    img: 'assets/products/spec-go-green-fast-finish-2-in-1-satin-for-interior.png',
    link: 'https://spec.vn/san-pham/spec-go-green-fast-finish-2-in-1-satin-for-interior/',
    desc: 'Thi công nhanh, độ che phủ và bám dính cao, kháng kiềm tốt, thích hợp cả tường mới và sơn lại tường cũ.'
  },
  {
    cat: 'interior',
    title: 'SPEC GO GREEN FAST FINISH 2 IN 1 MATTE FOR INTERIOR',
    sub: 'Sơn nội thất 2 trong 1 cao cấp láng mịn',
    img: 'assets/products/spec-go-green-fast-finish-2-in-1-matte-for-interior.png',
    link: 'https://spec.vn/san-pham/spec-go-green-fast-finish-2-in-1-matte-for-interior/',
    desc: 'Dòng sơn láng mịn thi công nhanh, che lấp màu sơn cũ dễ dàng, kháng kiềm và chống nấm mốc.'
  },
  {
    cat: 'waterproof',
    title: 'SPEC GO GREEN TOWNHOUSE TECH FOR EXTERIOR',
    sub: 'Sơn chống thấm nhà liền kề màu ghi ngoại thất',
    img: 'assets/products/spec-go-green-townhouse-tech-for-exterior.png',
    link: 'https://spec.vn/san-pham/spec-go-green-townhouse-tech-for-exterior/',
    desc: 'Đạt chuẩn xanh ECOSPEC, màng sơn co giãn cao che vết nứt nhỏ, chống thấm tối đa sân thượng, ban công và chân tường.'
  },
  {
    cat: 'waterproof',
    title: 'SPEC GO GREEN FEXX S01',
    sub: 'Sơn chống thấm chuyên dụng đa chức năng',
    img: 'assets/products/spec-go-green-fexx-s01.png',
    link: 'https://spec.vn/san-pham/spec-go-green-fexx-s01/',
    desc: 'Chống thấm hai chiều và ngăn ẩm chân tường, có thể sơn trực tiếp lên tường xi măng không cần pha loãng hay sơn lót.'
  },
  {
    cat: 'waterproof',
    title: 'SPEC GO GREEN FEXX EXTERIOR PAINT',
    sub: 'Sơn chống thấm pha màu ngoại thất cao cấp',
    img: 'assets/products/spec-go-green-fexx-exterior-paint.png',
    link: 'https://spec.vn/san-pham/spec-go-green-fexx-exterior-paint/',
    desc: 'Kết hợp công nghệ chống thấm và nhiều màu sắc trang trí, kháng kiềm cao, thi công trực tiếp không cần pha loãng.'
  },
  {
    cat: 'primer',
    title: 'SPEC GO GREEN PERFECT PRIMER FOR EXTERIOR',
    sub: 'Sơn lót ngoại thất siêu kháng kiềm & kháng muối',
    img: 'assets/products/spec-go-green-perfect-primer-for-exterior.png',
    link: 'https://spec.vn/san-pham/spec-go-green-perfect-primer-for-exterior/',
    desc: 'Thế hệ mới không APEO, nhẹ mùi, chống tụ muối can-xi trên bề mặt và bảo vệ lớp sơn phủ không bị kiềm hóa loang màu.'
  },
  {
    cat: 'primer',
    title: 'SPEC GO GREEN EXTERIOR PROOF SEAL',
    sub: 'Sơn lót chống thấm, chống kiềm chuyên dụng',
    img: 'assets/products/spec-go-green-exterior-proof-seal.png',
    link: 'https://spec.vn/san-pham/spec-go-green-exterior-proof-seal/',
    desc: 'Chống kiềm, ngăn thấm từ ngoài vào và ngăn ẩm từ trong tường thấm ra, bảo vệ tường khỏi loang ẩm và nấm mốc.'
  },
  {
    cat: 'primer',
    title: 'SPEC GO GREEN EXTERIOR PRIMER',
    sub: 'Sơn lót ngoại thất cao cấp',
    img: 'assets/products/spec-go-green-exterior-primer.png',
    link: 'https://spec.vn/san-pham/spec-go-green-exterior-primer/',
    desc: 'Gần như không mùi, V.O.C thấp, kháng kiềm cao và độ bám dính tốt giúp lớp sơn phủ ngoài trời luôn bền màu.'
  },
  {
    cat: 'primer',
    title: 'SPEC GO GREEN INTERIOR PRIMER',
    sub: 'Sơn lót nội thất cao cấp',
    img: 'assets/products/spec-go-green-interior-primer.png',
    link: 'https://spec.vn/san-pham/spec-go-green-interior-primer/',
    desc: 'Màng sơn thẩm thấu sâu, kháng kiềm và bám dính chắc để bảo vệ lớp sơn phủ nội thất bền đẹp.'
  },
  {
    cat: 'filler',
    title: 'SPEC GO GREEN FILLER FOR INTERIOR & EXTERIOR',
    sub: 'Bột trét nội & ngoại thất cao cấp',
    img: 'assets/products/spec-go-green-filler-for-interior-exterior.png',
    link: 'https://spec.vn/san-pham/spec-go-green-filler-for-interior-exterior/',
    desc: 'Làm phẳng bề mặt hồ vữa hoặc bê tông cả trong nhà và ngoài trời; bột dẻo mịn, nhẹ tay và trét được nhiều mét vuông.'
  },
  {
    cat: 'filler',
    title: 'SPEC GO GREEN FILLER FOR EXTERIOR',
    sub: 'Bột trét ngoại thất cao cấp',
    img: 'assets/products/spec-go-green-filler-for-exterior.png',
    link: 'https://spec.vn/san-pham/spec-go-green-filler-for-exterior/',
    desc: 'Lấp lỗ hổng và làm phẳng bề mặt bê tông ngoại thất giúp hệ sơn lót – sơn phủ bám chắc và bền đẹp hơn.'
  },
  {
    cat: 'filler',
    title: 'SPEC GO GREEN FILLER FOR INTERIOR',
    sub: 'Bột trét nội thất cao cấp',
    img: 'assets/products/spec-go-green-filler-for-interior.png',
    link: 'https://spec.vn/san-pham/spec-go-green-filler-for-interior/',
    desc: 'Dẻo mịn, dễ kéo nhẹ tay, tạo nền phẳng mịn cho lớp sơn lót và sơn phủ nội thất hoàn hảo.'
  }
];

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

// Product Catalog & Filtering
const productGrid = document.getElementById('productGrid');
const filterBar = document.getElementById('filterBar');

function renderProducts(cat = 'featured') {
  const list = cat === 'all'
    ? PRODUCTS
    : cat === 'featured'
      ? PRODUCTS.filter(p => FEATURED_SLUGS.has(p.title))
      : PRODUCTS.filter(p => p.cat === cat);
  productGrid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-media">
        <span class="product-cat-badge">${CAT_LABEL[p.cat]}</span>
        <img src="${p.img}" alt="${p.title}" />
      </div>
      <div class="product-body">
        <h3>${p.title}</h3>
        <div class="product-sub">${p.sub}</div>
        <p class="product-desc">${p.desc}</p>
        <div class="product-foot">
          <a href="${p.link}" target="_blank" rel="noopener" class="product-link">Thông số trên spec.vn ↗</a>
          <a href="https://zalo.me/0913275122" target="_blank" rel="noopener" class="btn btn-lime" style="min-height:36px;padding:6px 14px;font-size:12.5px;">Hỏi giá Zalo</a>
        </div>
      </div>
    </article>
  `).join('');
}

filterBar.addEventListener('click', e => {
  const btn = e.target.closest('.filter-tab');
  if (!btn) return;
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(btn.dataset.cat);
});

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
