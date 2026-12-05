const colors = [
  ...SWATCHES.map(({ id, name, swatch }) => ({ id, name, swatch })),
  { id: 'chalk', name: 'Trắng phấn', swatch: '#EFEAE0' },
  { id: 'clay', name: 'Đất nung', swatch: '#B8785C' },
  { id: 'rose', name: 'Hồng đất', swatch: '#CE9B97' },
  { id: 'ochre', name: 'Vàng mật ong', swatch: '#D6AA61' },
  { id: 'slate', name: 'Ghi đá', swatch: '#787E80' }
];
const allColors = [...colors, ...SPEC_COLORS];
const byId = id => document.getElementById(id);
const categorySelect = byId('category');
const productSelect = byId('product');
const initial = new URLSearchParams(location.hash.startsWith('#son=') ? location.hash.slice(1) : location.search);
let product = PRODUCTS.find(p => productId(p) === initial.get('son')) || PRODUCTS.find(p => p.img === SWATCHES[0].can);
let color = allColors.find(c => c.id === initial.get('mau')) || colors[0];

function shortName(p) {
  if (p.family !== 'SPEC GO GREEN') return p.title;
  return p.title.replace('SPEC GO GREEN ', '').toLowerCase().replace(/\b\w/g, c => c.toUpperCase()).replace('Uv', 'UV');
}

for (const [id, label] of Object.entries(CAT_LABEL)) {
  categorySelect.add(new Option(label, id));
}
function showCategory(category = product.cat) {
  categorySelect.value = category;
  productSelect.replaceChildren();
  const eligible = PRODUCTS.filter(p => matchesCategory(p, category));
  for (const family of PRODUCT_FAMILIES) {
    const group = document.createElement('optgroup');
    group.label = familyLabel(family);
    for (const p of eligible.filter(p => p.family === family)) {
      group.append(new Option(shortName(p), productId(p)));
    }
    if (group.children.length) productSelect.append(group);
  }
  productSelect.value = productId(product);
}

function renderSelection() {
  const paint = offersColor(product);
  const shade = paint ? color.swatch : '#C6C1B2';
  byId('sample').style.setProperty('--shade', shade);
  const [r, g, b] = shade.match(/\w\w/g).map(h => parseInt(h, 16));
  const darkWall = 0.299 * r + 0.587 * g + 0.114 * b < 140;
  byId('sample').style.setProperty('--sample-ink', darkWall ? '#fff' : '#15291b');
  byId('sampleLabel').textContent = paint ? 'Mẫu màu tham khảo' : product.family;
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
  document.title = shortName(product) + (paint ? ' · ' + color.name : '') + ' | Sơn SPEC Bình Minh';
  byId('consult').dataset.selection = product.title + (paint ? ', gam ' + color.name + ' (màu tham khảo)' : '');
  for (const button of document.querySelectorAll('.palette button')) {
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

for (const c of allColors) {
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
  byId(colors.includes(c) ? 'palette' : 'paletteSpec').appendChild(button);
}
byId('colorSearch').addEventListener('input', event => {
  const query = event.target.value.trim().toLowerCase().replace(/\s+/g, ' ');
  let shown = 0;
  for (const button of byId('paletteSpec').children) {
    const match = button.title.toLowerCase().replace(' · ', ' ').includes(query.replace(' · ', ' '));
    button.hidden = !match;
    shown += match;
  }
  byId('colorEmpty').hidden = shown > 0;
});
byId('colorCount').textContent = allColors.length + ' màu';
byId('viewSample').addEventListener('click', () => {
  byId('sample').focus({ preventScroll: true });
  byId('sample').scrollIntoView({ block: 'center' });
});
categorySelect.addEventListener('change', () => {
  product = PRODUCTS.find(p => matchesCategory(p, categorySelect.value));
  showCategory(categorySelect.value);
  updateSelection();
});
productSelect.addEventListener('change', () => {
  product = PRODUCTS.find(p => productId(p) === productSelect.value);
  updateSelection();
});
showCategory();
renderSelection();
