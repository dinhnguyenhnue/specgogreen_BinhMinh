(() => {
  const address = 'Số 36, ngõ 33, đường Nguyễn Thái Học, phường Thành Vinh, tỉnh Nghệ An';
  const maps = 'https://www.google.com/maps/place/B%C3%ACnh+Minh+SpecGoGreen/@18.6771626,105.6666996,19z/data=!4m6!3m5!1s0x3139cf004c2e3793:0xa4ed44bdb21aa232!8m2!3d18.6771626!4d105.6666996';
  const zalo = 'https://zalo.me/0913275122';
  const phone = 'tel:0913275122';
  const quoteButton = document.querySelector('#consult');
  const launcher = document.querySelector('.chat-launch');
  const dialog = document.createElement('dialog');
  dialog.id = 'storeChat';
  dialog.setAttribute('aria-labelledby', 'chatTitle');
  dialog.innerHTML = `
    <header class="chat-head">
      <img src="assets/tro-ly-spec.svg" alt="" width="50" height="50">
      <div><h2 id="chatTitle">Trợ lý SPEC Bình Minh</h2><span>Hỗ trợ tự động của đại lý sơn</span></div>
      <button class="chat-close" type="button" aria-label="Đóng trò chuyện">×</button>
    </header>
    <div class="chat-log" role="log" aria-label="Nội dung trò chuyện" aria-relevant="additions"></div>
    <div class="chat-topics" role="group" aria-label="Câu hỏi nhanh"></div>
    <form class="chat-form">
      <input aria-label="Nhập câu hỏi cho đại lý" placeholder="Nhập câu hỏi của bạn…" maxlength="500" autocomplete="off">
      <button type="submit" aria-label="Gửi câu hỏi"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.8"><path d="m4 4 17 8-17 8 3-8-3-8Z M7 12h14" stroke-linejoin="round"/></svg></button>
    </form>`;
  document.body.append(dialog);
  const log = dialog.querySelector('.chat-log');
  const topics = dialog.querySelector('.chat-topics');
  const input = dialog.querySelector('input');
  const close = dialog.querySelector('.chat-close');

  function bubble(text, customer = false) {
    const entry = document.createElement('div');
    entry.className = customer ? 'chat-entry customer' : 'chat-entry';
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    entry.append(paragraph);
    log.append(entry);
    return entry;
  }

  function addLink(entry, label, href) {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    if (href.startsWith('https://')) {
      link.target = '_blank';
      link.rel = 'noopener';
    }
    entry.append(link);
  }

  function sectionLink(entry, label, file, id) {
    const target = document.getElementById(id);
    if (target?.hidden && id === 'paletteSection') {
      addLink(entry, 'Xem gam màu trên trang chủ', 'index.html#phoi-mau');
      return;
    }
    addLink(entry, label, target && !target.hidden ? '#' + id : file + '#' + id);
    // Keep the current paint selection in the URL when navigating within the studio.
    if (target && !target.hidden) {
      entry.lastElementChild.addEventListener('click', event => {
        event.preventDefault();
        dialog.close();
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'start' });
      });
    }
  }

  function priceReply() {
    const selection = quoteButton?.dataset.selection;
    const entry = bubble('Bình Minh có giá ưu đãi khi anh/chị liên hệ đặt lịch tư vấn. Anh/chị có thể gọi đại lý hoặc nhắn Zalo để nhận báo giá.');
    if (selection) {
      const draft = document.createElement('textarea');
      draft.readOnly = true;
      draft.rows = 4;
      draft.setAttribute('aria-label', 'Lời nhắn đặt lịch cho lựa chọn hiện tại');
      draft.value = 'Chào Bình Minh, tôi muốn đặt lịch tư vấn và nhận giá ưu đãi cho ' + selection + '.';
      const copy = document.createElement('button');
      copy.type = 'button';
      copy.textContent = 'Sao chép lời nhắn';
      const status = document.createElement('span');
      status.setAttribute('role', 'status');
      copy.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(draft.value);
          status.textContent = 'Đã sao chép. Anh/chị có thể dán lời nhắn vào Zalo.';
        } catch {
          draft.focus();
          draft.select();
          status.textContent = 'Đã chọn lời nhắn. Anh/chị dùng lệnh Sao chép trên thiết bị.';
        }
        log.scrollTop = log.scrollHeight;
      });
      entry.append(draft, copy, status);
    }
    addLink(entry, 'Đặt lịch qua Zalo ↗', zalo);
    entry.lastElementChild.classList.add('chat-booking');
    addLink(entry, 'Gọi 0913 275 122', phone);
  }

  const destinations = {
    products: ['Danh mục sản phẩm', 'index.html', 'san-pham'],
    palette: ['Bảng màu tham khảo', 'san-pham.html', 'paletteSection'],
    trends: ['Thử phối cảnh', 'index.html', 'phoi-mau'],
    estimate: ['Dự toán lượng sơn', 'index.html', 'du-toan'],
    contact: ['Thông tin liên hệ', 'index.html', 'lien-he'],
    standards: ['Tiêu chuẩn xanh', 'index.html', 'tieu-chuan']
  };

  function answer(topic) {
    let entry;
    switch (topic) {
      case 'address':
        entry = bubble('Đại lý Bình Minh ở ' + address + '. Anh/chị mở Google Maps để xem đường đến cửa hàng nhé.');
        addLink(entry, 'Mở Google Maps ↗', maps);
        sectionLink(entry, ...destinations.contact);
        break;
      case 'contact':
        entry = bubble('Anh/chị gọi hoặc nhắn Zalo cho đại lý Bình Minh qua số 0913 275 122 nhé.');
        addLink(entry, 'Gọi 0913 275 122', phone);
        addLink(entry, 'Nhắn Zalo ↗', zalo);
        sectionLink(entry, ...destinations.contact);
        break;
      case 'price':
        priceReply();
        break;
      case 'navigate':
        entry = bubble('Anh/chị muốn xem phần nào của website?');
        for (const destination of Object.values(destinations)) sectionLink(entry, ...destination);
        break;
      case 'unknown':
        entry = bubble('Mình hỗ trợ địa chỉ, liên hệ, đặt lịch hỏi giá và tìm các mục trên website. Với câu hỏi này, anh/chị nhắn trực tiếp cho đại lý nhé.');
        addLink(entry, 'Hỏi đại lý qua Zalo ↗', zalo);
        break;
      default:
        entry = bubble('Anh/chị mở mục bên dưới để xem nhé.');
        sectionLink(entry, ...destinations[topic]);
    }
    log.scrollTop = log.scrollHeight;
  }

  // Match complete words after folding Vietnamese accents for customers typing without dấu.
  const intents = [
    ['estimate', /\b(du toan|dinh muc|dien tich|luong son|bao nhieu (lit|thung|kg))\b|\d\s*m[2²]/],
    ['price', /\b(gia|dat lich|hen|bao nhieu tien|bao nhieu mot|uu dai|chi phi|khuyen mai|bao nhieu)\b/],
    ['contact', /\b(lien he|lien lac|zalo|hotline|sdt|so dt|dien thoai|goi dien|nhan tin)\b/],
    ['trends', /\b(phoi canh|xu huong|phoi mau)\b/],
    ['palette', /\bmau\b/],
    ['products', /\b(san pham|danh muc|loai son|dong son|noi that|ngoai that|bot tret|son lot|chong tham|keo dan gach|cha ron|son tay|son du an|suporseal|taket)\b/],
    ['standards', /\b(tieu chuan|eco|tieu chi xanh)\b/],
    ['address', /\b(dia chi|o dau|ban do|maps?|chi duong|duong di|vi tri|den cua hang)\b/],
    ['navigate', /\b(chuyen muc|dieu huong|tren web|cac muc|tim muc)\b/]
  ];
  function ask(question, preset) {
    bubble(question, true);
    const simplified = question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    answer(preset || intents.find(([, pattern]) => pattern.test(simplified))?.[0] || 'unknown');
  }
  bubble('Chào anh/chị! Anh/chị muốn tìm đường đến cửa hàng, xem bảng màu hay đặt lịch hỏi giá?');
  for (const [label, topic] of [['Địa chỉ cửa hàng', 'address'], ['Liên hệ', 'contact'], ['Đặt lịch hỏi giá', 'price'], ['Tìm mục trên web', 'navigate']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => ask(label, topic));
    topics.append(button);
  }
  function open() {
    dialog.showModal();
    close.focus();
    log.scrollTop = log.scrollHeight;
  }
  launcher.addEventListener('click', open);
  quoteButton?.addEventListener('click', () => {
    open();
    ask('Hỏi giá lựa chọn này', 'price');
  });
  close.addEventListener('click', () => dialog.close());
  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const question = input.value.trim();
    if (question) ask(question);
    input.value = '';
    input.focus();
  });
})();
