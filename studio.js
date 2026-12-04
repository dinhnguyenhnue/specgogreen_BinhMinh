const colors = [
  ...SWATCHES.map(({ id, name, swatch }) => ({ id, name, swatch })),
  { id: 'chalk', name: 'Trắng phấn', swatch: '#EFEAE0' },
  { id: 'clay', name: 'Đất nung', swatch: '#B8785C' },
  { id: 'rose', name: 'Hồng đất', swatch: '#CE9B97' },
  { id: 'ochre', name: 'Vàng mật ong', swatch: '#D6AA61' },
  { id: 'slate', name: 'Ghi đá', swatch: '#787E80' }
];
const byId = id => document.getElementById(id);
const categorySelect = byId('category');
const productSelect = byId('product');
const inquiry = byId('inquiry');
const initial = new URLSearchParams(location.hash.startsWith('#son=') ? location.hash.slice(1) : location.search);
let product = PRODUCTS.find(p => productId(p) === initial.get('son')) || PRODUCTS.find(p => p.img === SWATCHES[0].can);
let color = colors.find(c => c.id === initial.get('mau')) || colors[0];

function shortName(p) {
  return p.title.replace('SPEC GO GREEN ', '').toLowerCase().replace(/\b\w/g, c => c.toUpperCase()).replace('Uv', 'UV');
}

for (const [id, label] of Object.entries(CAT_LABEL)) {
  categorySelect.add(new Option(label, id));
}
function showCategory() {
  categorySelect.value = product.cat;
  productSelect.replaceChildren();
  for (const p of PRODUCTS.filter(p => p.cat === product.cat)) {
    productSelect.add(new Option(shortName(p), productId(p)));
  }
  productSelect.value = productId(product);
}

function renderSelection() {
  const paint = offersColor(product);
  const shade = paint ? color.swatch : '#C6C1B2';
  byId('sample').style.setProperty('--shade', shade);
  const darkWall = paint && ['green', 'emerald'].includes(color.id);
  byId('sample').style.setProperty('--sample-ink', darkWall ? '#fff' : '#15291b');
  byId('sampleLabel').textContent = paint ? 'Mẫu màu tham khảo' : 'SPEC GO GREEN';
  byId('sampleName').textContent = paint ? color.name : CAT_LABEL[product.cat];
  byId('sampleProduct').textContent = shortName(product);
  byId('sampleCategory').textContent = CAT_LABEL[product.cat];
  byId('can').src = product.img;
  byId('can').alt = product.title;
  byId('productSub').textContent = product.sub;
  byId('productDesc').textContent = product.desc;
  byId('specLink').href = product.link;
  byId('paletteSection').hidden = !paint;
  byId('fixedNote').hidden = paint;
  byId('colorDot').style.background = shade;
  byId('chosenColor').textContent = color.name;
  for (const button of byId('palette').children) {
    button.setAttribute('aria-pressed', String(button.dataset.id === color.id));
  }
}

function updateSelection() {
  renderSelection();
  const link = selectionLink(product, color.id);
  // Local file previews allow a fragment update even when query changes are restricted.
  const target = location.protocol === 'file:' ? '#' + link.split('?')[1] : link;
  history.replaceState(null, '', target);
}

for (const c of colors) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.id = c.id;
  button.title = c.name;
  button.setAttribute('aria-label', c.name);
  button.style.setProperty('--chip', c.swatch);
  button.addEventListener('click', () => {
    color = c;
    updateSelection();
  });
  byId('palette').appendChild(button);
}
byId('colorCount').textContent = colors.length + ' gam màu';
byId('viewSample').addEventListener('click', () => {
  byId('sample').focus({ preventScroll: true });
  byId('sample').scrollIntoView({ block: 'center' });
});
categorySelect.addEventListener('change', () => {
  product = PRODUCTS.find(p => p.cat === categorySelect.value);
  showCategory();
  updateSelection();
});
productSelect.addEventListener('change', () => {
  product = PRODUCTS.find(p => productId(p) === productSelect.value);
  updateSelection();
});
byId('consult').addEventListener('click', () => {
  const selectedColor = offersColor(product) ? ', gam ' + color.name + ' (màu tham khảo)' : '';
  byId('message').value = 'Chào đại lý Bình Minh, tôi muốn hỏi giá ' + product.title + selectedColor + '. Nhờ đại lý tư vấn giúp tôi.';
  byId('copyStatus').textContent = '';
  inquiry.showModal();
});
byId('copy').addEventListener('click', async () => {
  const message = byId('message');
  try {
    await navigator.clipboard.writeText(message.value);
    byId('copyStatus').textContent = 'Đã sao chép. Bạn có thể mở Zalo và dán nội dung.';
  } catch {
    message.focus();
    message.select();
    byId('copyStatus').textContent = 'Nội dung đã được chọn. Dùng lệnh Sao chép trên thiết bị của bạn.';
  }
});
showCategory();
renderSelection();
