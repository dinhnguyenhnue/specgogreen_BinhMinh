// Full colour card from spec.vn/mau-son: [id, name, hex].
const SPEC_COLORS = [
  ['h70012', 'H70012 · Tablecloth', '#F0EDDC'],
  ['h70117', 'H70117 · Grass Hill', '#ECECDD'],
  ['h70199', 'H70199 · Annual Vinca', '#F5F0D4'],
  ['h70151', 'H70151 · Life Fantasy', '#F3F0DB'],
  ['h70122', 'H70122 · Lily Garden', '#EFEEDC'],
  ['h70135', 'H70135 · Gardenia Blossom', '#F0F0E3'],
  ['h70173', 'H70173 · Dutch Tulips', '#F4E9D6'],
  ['h70118', 'H70118 · Baby Primrose', '#F0F0DC'],
  ['h70141', 'H70141 · Whisper Of Flowers', '#F5EDDA'],
  ['h70130', 'H70130 · Prairie Gentian', '#F1F1E2'],
  ['h70938', 'H70938 · Pear Daiquiri', '#E5E6CD'],
  ['h70010', 'H70010 · Fleur Blanc', '#F5F3E5'],
  ['h70931', 'H70931 · Moon Pie', '#EEE8D4'],
  ['h70111', 'H70111 · Jardin Vert', '#EDF4E7'],
  ['h70217', 'H70217 · Dandelions', '#F5EFD8'],
  ['h70011', 'H70011 · White Snapdragon', '#F4F2E4'],
  ['h70056', 'H70056 · Paperwhites', '#ECEEE7'],
  ['h70025', 'H70025 · Blooming Rose', '#F1EBE4'],
  ['h70018', 'H70018 · White Dawn', '#EFEAE0'],
  ['h70005', 'H70005 · Baby’s Breath', '#F4F2EA'],
  ['h70008', 'H70008 · Trumpet Flower', '#F3F1E9'],
  ['h70032', 'H70032 · Sweet Anemone', '#F2F1EB'],
  ['h70147', 'H70147 · Yellow Star', '#F6F2DB'],
  ['h70019', 'H70019 · Winterland', '#F1ECE0'],
  ['h70097', 'H70097 · Cloud Buds', '#F7F3E9'],
  ['h70038', 'H70038 · White Hibiscus', '#F6F2E8'],
  ['h70017', 'H70017 · Rose Morning', '#F5F3EB'],
  ['h70015', 'H70015 · Wedding Organza', '#F0EBE0'],
  ['h70092', 'H70092 · Wool Thyme', '#E6E5DF'],
  ['h70166', 'H70166 · Sound Of Music', '#F9ECDC'],
  ['h70014', 'H70014 · White Taffeta', '#EFE9E0'],
  ['h70040', 'H70040 · Flower Arch', '#F0EAE1'],
  ['h70062', 'H70062 · Patience Beige', '#EEEDEA'],
  ['h70373', 'H70373 · New Dawn', '#DDD9D4'],
  ['h70045', 'H70045 · Mellow Melody', '#F3ECE3'],
  ['h70006', 'H70006 · Star Of Bethlehem', '#F5F2E8'],
  ['h70133', 'H70133 · Winter Jasmine', '#F6F5EB'],
  ['h70007', 'H70007 · Iceberg Rose', '#F4F2E8'],
  ['h70099', 'H70099 · White Field', '#EEEBE4'],
  ['h70022', 'H70022 · Beige Dahlia', '#EDE6E0'],
  ['h70021', 'H70021 · Infinity Rose', '#EFE8E5'],
  ['h70748', 'H70748 · Blush Clematis', '#F5DFE0'],
  ['h70835', 'H70835 · African Corn Lily', '#F8EAE4'],
  ['h70027', 'H70027 · Pink Bubble', '#F9EEE8'],
  ['h70065', 'H70065 · Milk Thistle', '#EAE5E2'],
  ['h70697', 'H70697 · Blossoming Oregano', '#EFDFE2'],
  ['h70739', 'H70739 · Spring Petals', '#F4E9E7'],
  ['h70028', 'H70028 · Blushing Sakura', '#F1E9E6'],
  ['h70746', 'H70746 · Sugar Tip', '#F4ECE6'],
  ['h70078', 'H70078 · Bridal Wreath', '#E5E2E7'],
  ['h70075', 'H70075 · Dream Wanderer', '#E9E7EA'],
  ['h70076', 'H70076 · Skyflower', '#E9E7EC'],
  ['h70073', 'H70073 · Moon Vine', '#ECEBF0'],
  ['h70080', 'H70080 · Wild Cotton', '#EBE8EA'],
  ['h70037', 'H70037 · Tuberose', '#F2EFE9'],
  ['h70031', 'H70031 · White Orchids', '#F0F0EF'],
  ['h70003', 'H70003 · Winter Princess', '#ECECEF'],
  ['moscato-pink', 'Moscato Pink', '#F4A59C'],
  ['strawberry-red', 'Strawberry Red', '#9A4F4E'],
  ['starlet-red', 'Starlet Red', '#FF4800']
].map(([id, name, swatch]) => ({ id, name, swatch }));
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
// Ten suggested shades, shown on both pages.
const SUGGESTED_COLORS = [
  ...SWATCHES.map(({ id, name, swatch }) => ({ id, name, swatch })),
  { id: 'chalk', name: 'Trắng phấn', swatch: '#EFEAE0' },
  { id: 'clay', name: 'Đất nung', swatch: '#B8785C' },
  { id: 'rose', name: 'Hồng đất', swatch: '#CE9B97' },
  { id: 'ochre', name: 'Vàng mật ong', swatch: '#D6AA61' },
  { id: 'slate', name: 'Ghi đá', swatch: '#787E80' }
];

const CAT_LABEL = {
  "exterior": "Sơn ngoại thất",
  "interior": "Sơn nội thất",
  "primer": "Sơn lót",
  "waterproof": "Sơn chống thấm",
  "filler": "Bột trét",
  "sealant": "Keo chống thấm & gia cố",
  "tile": "Keo dán gạch",
  "grout": "Keo chà ron",
  "remover": "Sơn tẩy rêu mốc"
};

const PRODUCTS = [
  {
    "cat": "exterior",
    "title": "SPEC GO GREEN COUNTER-UV FOR EXTERIOR",
    "sub": "Sơn ngoại thất siêu hạng & chống phai màu",
    "img": "assets/products/spec-go-green-counter-uv-for-exterior.png",
    "link": "https://spec.vn/san-pham/spec-go-green-counter-uv-for-exterior/",
    "desc": "Hàm lượng V.O.C thấp, nhẹ mùi, chống bám bụi tốt và kháng tia cực tím (UV) gấp 2 lần giúp bền màu và giảm nhiệt cho công trình.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "exterior",
    "title": "SPEC GO GREEN PANO PLUS +",
    "sub": "Sơn ngoại thất cao cấp chống thấm & chống rạn nứt",
    "img": "assets/products/spec-go-green-pano-plus.png",
    "link": "https://spec.vn/san-pham/spec-go-green-pano-plus/",
    "desc": "Công nghệ chống thấm nước xuyên qua màng sơn kết hợp màng sơn co giãn che lấp vết nứt vừa và nhỏ, hợp khí hậu ẩm mưa.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "exterior",
    "title": "SPEC GO GREEN PANO EXTERIOR PAINT",
    "sub": "Sơn ngoại thất bảo vệ tối đa",
    "img": "assets/products/spec-go-green-pano-exterior-paint.png",
    "link": "https://spec.vn/san-pham/spec-go-green-pano-exterior-paint/",
    "desc": "Cấu tạo từ keo Pure Acrylic đặc biệt với hàm lượng V.O.C thấp, nhẹ mùi và bảo vệ tối đa bề mặt tường ngoài trời.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "exterior",
    "title": "SPEC GO GREEN URBAN EXTERIOR PAINT",
    "sub": "Sơn ngoại thất siêu hạng đô thị",
    "img": "assets/products/spec-go-green-urban-exterior-paint.png",
    "link": "https://spec.vn/san-pham/spec-go-green-urban-exterior-paint/",
    "desc": "Nhẹ mùi, chống bám bẩn, chống thấm, chịu chùi rửa tối đa và chống rong rêu nấm mốc với màng sơn bóng mịn.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "interior",
    "title": "SPEC GO GREEN SEMIGLOSS EXPERT FOR INTERIOR",
    "sub": "Sơn nội thất bóng công nghệ mới",
    "img": "assets/products/spec-go-green-semigloss-expert-for-interior.png",
    "link": "https://spec.vn/san-pham/spec-go-green-semigloss-expert-for-interior/",
    "desc": "Màng sơn co giãn che lấp vết nứt nhỏ, lau chùi hiệu quả, độ bóng loáng mịn màng và độ che phủ cao.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "interior",
    "title": "SPEC GO GREEN BREEZY INTERIOR PAINT",
    "sub": "Sơn nội thất siêu hạng",
    "img": "assets/products/spec-go-green-breezy-interior-paint.png",
    "link": "https://spec.vn/san-pham/spec-go-green-breezy-interior-paint/",
    "desc": "Thân thiện môi trường với V.O.C thấp, lau chùi hiệu quả, bề mặt bóng loáng mịn màng cho công trình cao cấp.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "interior",
    "title": "SPEC GO GREEN FRESHER INTERIOR PAINT",
    "sub": "Sơn nội thất thách thức vết bẩn",
    "img": "assets/products/spec-go-green-fresher-interior-paint.png",
    "link": "https://spec.vn/san-pham/spec-go-green-fresher-interior-paint/",
    "desc": "V.O.C thấp, nhẹ mùi, chống nấm mốc hiệu quả, màng sơn bóng mịn dễ lau chùi và bền màu dài lâu.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "interior",
    "title": "SPEC GO GREEN SEMI-MATTE MASTER FOR INTERIOR",
    "sub": "Sơn nội thất bóng mờ cao cấp",
    "img": "assets/products/spec-go-green-semi-matte-master-for-interior.png",
    "link": "https://spec.vn/san-pham/spec-go-green-semi-matte-master-for-interior/",
    "desc": "Màng sơn bóng mờ sang trọng, độ phủ cao, láng mịn, chống nấm mốc và chống thấm nước ưu việt.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "interior",
    "title": "SPEC GO GREEN VIEW INTERIOR PAINT",
    "sub": "Sơn nội thất mờ cổ điển cao cấp",
    "img": "assets/products/spec-go-green-view-interior-paint.png",
    "link": "https://spec.vn/san-pham/spec-go-green-view-interior-paint/",
    "desc": "Màng sơn mờ láng mịn, hàm lượng V.O.C thấp, thân thiện môi trường cho các dự án xanh.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "interior",
    "title": "SPEC GO GREEN FAST FINISH 2 IN 1 SATIN FOR INTERIOR",
    "sub": "Sơn nội thất 2 trong 1 cao cấp bóng loáng",
    "img": "assets/products/spec-go-green-fast-finish-2-in-1-satin-for-interior.png",
    "link": "https://spec.vn/san-pham/spec-go-green-fast-finish-2-in-1-satin-for-interior/",
    "desc": "Thi công nhanh, độ che phủ và bám dính cao, kháng kiềm tốt, thích hợp cả tường mới và sơn lại tường cũ.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "interior",
    "title": "SPEC GO GREEN FAST FINISH 2 IN 1 MATTE FOR INTERIOR",
    "sub": "Sơn nội thất 2 trong 1 cao cấp láng mịn",
    "img": "assets/products/spec-go-green-fast-finish-2-in-1-matte-for-interior.png",
    "link": "https://spec.vn/san-pham/spec-go-green-fast-finish-2-in-1-matte-for-interior/",
    "desc": "Dòng sơn láng mịn thi công nhanh, che lấp màu sơn cũ dễ dàng, kháng kiềm và chống nấm mốc.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "waterproof",
    "title": "SPEC GO GREEN TOWNHOUSE TECH FOR EXTERIOR",
    "sub": "Sơn chống thấm nhà liền kề màu ghi ngoại thất",
    "img": "assets/products/spec-go-green-townhouse-tech-for-exterior.png",
    "link": "https://spec.vn/san-pham/spec-go-green-townhouse-tech-for-exterior/",
    "desc": "Đạt chuẩn xanh ECOSPEC, màng sơn co giãn cao che vết nứt nhỏ, chống thấm tối đa sân thượng, ban công và chân tường.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "waterproof",
    "title": "SPEC GO GREEN FEXX S01",
    "sub": "Sơn chống thấm chuyên dụng đa chức năng",
    "img": "assets/products/spec-go-green-fexx-s01.png",
    "link": "https://spec.vn/san-pham/spec-go-green-fexx-s01/",
    "desc": "Chống thấm hai chiều và ngăn ẩm chân tường, có thể sơn trực tiếp lên tường xi măng không cần pha loãng hay sơn lót.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "waterproof",
    "title": "SPEC GO GREEN FEXX EXTERIOR PAINT",
    "sub": "Sơn chống thấm pha màu ngoại thất cao cấp",
    "img": "assets/products/spec-go-green-fexx-exterior-paint.png",
    "link": "https://spec.vn/san-pham/spec-go-green-fexx-exterior-paint/",
    "desc": "Kết hợp công nghệ chống thấm và nhiều màu sắc trang trí, kháng kiềm cao, thi công trực tiếp không cần pha loãng.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "primer",
    "title": "SPEC GO GREEN PERFECT PRIMER FOR EXTERIOR",
    "sub": "Sơn lót ngoại thất siêu kháng kiềm & kháng muối",
    "img": "assets/products/spec-go-green-perfect-primer-for-exterior.png",
    "link": "https://spec.vn/san-pham/spec-go-green-perfect-primer-for-exterior/",
    "desc": "Thế hệ mới không APEO, nhẹ mùi, chống tụ muối can-xi trên bề mặt và bảo vệ lớp sơn phủ không bị kiềm hóa loang màu.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "primer",
    "title": "SPEC GO GREEN EXTERIOR PROOF SEAL",
    "sub": "Sơn lót chống thấm, chống kiềm chuyên dụng",
    "img": "assets/products/spec-go-green-exterior-proof-seal.png",
    "link": "https://spec.vn/san-pham/spec-go-green-exterior-proof-seal/",
    "desc": "Chống kiềm, ngăn thấm từ ngoài vào và ngăn ẩm từ trong tường thấm ra, bảo vệ tường khỏi loang ẩm và nấm mốc.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "primer",
    "title": "SPEC GO GREEN EXTERIOR PRIMER",
    "sub": "Sơn lót ngoại thất cao cấp",
    "img": "assets/products/spec-go-green-exterior-primer.png",
    "link": "https://spec.vn/san-pham/spec-go-green-exterior-primer/",
    "desc": "Gần như không mùi, V.O.C thấp, kháng kiềm cao và độ bám dính tốt giúp lớp sơn phủ ngoài trời luôn bền màu.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "primer",
    "title": "SPEC GO GREEN INTERIOR PRIMER",
    "sub": "Sơn lót nội thất cao cấp",
    "img": "assets/products/spec-go-green-interior-primer.png",
    "link": "https://spec.vn/san-pham/spec-go-green-interior-primer/",
    "desc": "Màng sơn thẩm thấu sâu, kháng kiềm và bám dính chắc để bảo vệ lớp sơn phủ nội thất bền đẹp.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "filler",
    "title": "SPEC GO GREEN FILLER FOR INTERIOR & EXTERIOR",
    "sub": "Bột trét nội & ngoại thất cao cấp",
    "img": "assets/products/spec-go-green-filler-for-interior-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-go-green-filler-for-interior-exterior/",
    "desc": "Làm phẳng bề mặt hồ vữa hoặc bê tông cả trong nhà và ngoài trời; bột dẻo mịn, nhẹ tay và trét được nhiều mét vuông.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "filler",
    "title": "SPEC GO GREEN FILLER FOR EXTERIOR",
    "sub": "Bột trét ngoại thất cao cấp",
    "img": "assets/products/spec-go-green-filler-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-go-green-filler-for-exterior/",
    "desc": "Lấp lỗ hổng và làm phẳng bề mặt bê tông ngoại thất giúp hệ sơn lót – sơn phủ bám chắc và bền đẹp hơn.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "filler",
    "title": "SPEC GO GREEN FILLER FOR INTERIOR",
    "sub": "Bột trét nội thất cao cấp",
    "img": "assets/products/spec-go-green-filler-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-go-green-filler-for-interior/",
    "desc": "Dẻo mịn, dễ kéo nhẹ tay, tạo nền phẳng mịn cho lớp sơn lót và sơn phủ nội thất hoàn hảo.",
    "family": "SPEC GO GREEN"
  },
  {
    "cat": "remover",
    "title": "SPEC MOSS & MOLD REMOVER PAINT",
    "sub": "Sơn tẩy rêu & nấm mốc",
    "img": "assets/products/spec-moss-mold-remover-paint.webp",
    "link": "https://spec.vn/san-pham/spec-moss-mold-remover-paint/",
    "desc": "Xử lý rêu mốc trên tường trong và ngoài nhà trước khi thi công lớp sơn trang trí.",
    "family": "SPEC"
  },
  {
    "cat": "grout",
    "title": "SPEC GROUT S09",
    "sub": "Keo chà ron chống thấm cao cấp",
    "img": "assets/products/spec-grout-s09.webp",
    "link": "https://spec.vn/san-pham/spec-grout-s09/",
    "desc": "Dùng cho mạch gạch lát nền và ốp tường trong nhà, giúp hạn chế rêu mốc ở khe gạch.",
    "family": "SPEC"
  },
  {
    "cat": "grout",
    "title": "SPEC GROUT S10",
    "sub": "Keo chà ron chống thấm chuyên dụng",
    "img": "assets/products/spec-grout-s10.webp",
    "link": "https://spec.vn/san-pham/spec-grout-s10/",
    "desc": "Phù hợp cho đường ron thường xuyên phải chà rửa ở bếp hoặc phòng tắm nhờ khả năng hạn chế hút nước.",
    "family": "SPEC"
  },
  {
    "cat": "tile",
    "title": "SPEC TILE ADHESIVE S33",
    "sub": "Keo dán gạch chống thấm cao cấp",
    "img": "assets/products/spec-tile-adhesive-s33.webp",
    "link": "https://spec.vn/san-pham/spec-tile-adhesive-s33/",
    "desc": "Dán gạch mosaic, gạch men hoặc đá granite lên sàn và vách nội thất. Có thể thi công với gạch khô.",
    "family": "SPEC"
  },
  {
    "cat": "tile",
    "title": "SPEC TILE ADHESIVE S44",
    "sub": "Keo dán gạch chống thấm chuyên dụng",
    "img": "assets/products/spec-tile-adhesive-s44.webp",
    "link": "https://spec.vn/san-pham/spec-tile-adhesive-s44/",
    "desc": "Dùng để dán vật liệu ốp lát khổ lớn ở tường, sàn trong nhà, ngoài trời hoặc hồ bơi.",
    "family": "SPEC"
  },
  {
    "cat": "sealant",
    "title": "SPEC CEMENT-BASED WATERPROOFING ST20",
    "sub": "Keo chống thấm gốc xi măng",
    "img": "assets/products/spec-cement-based-waterproofing-st20.webp",
    "link": "https://spec.vn/san-pham/spec-cement-based-waterproofing-st20/",
    "desc": "Keo hai thành phần dùng làm lớp chống thấm trước khi hoàn thiện bề mặt.",
    "family": "SPEC"
  },
  {
    "cat": "waterproof",
    "title": "SPEC ROOFING SR07",
    "sub": "Sơn chống thấm sân thượng",
    "img": "assets/products/spec-roofing-sr07.webp",
    "link": "https://spec.vn/san-pham/spec-roofing-sr07/",
    "desc": "Dùng cho sàn mái bê tông, sân thượng và chân tường ngoài.",
    "family": "SPEC"
  },
  {
    "cat": "primer",
    "title": "SPEC HELLO ALKALI BLOCK PRIMER FOR INTERIOR",
    "sub": "Sơn lót nội thất chống kiềm",
    "img": "assets/products/spec-hello-alkali-block-primer-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-alkali-block-primer-for-interior/",
    "desc": "Tạo lớp lót kháng kiềm trên tường trong nhà để lớp phủ bám chắc và giữ màu.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "interior",
    "title": "SPEC WALLI XTRA GLOW FOR INTERIOR",
    "sub": "Sơn nước bóng nội thất cao cấp",
    "img": "assets/products/spec-walli-xtra-glow-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-xtra-glow-for-interior/",
    "desc": "Màng sơn bóng co giãn, giúp che các vết nứt nhỏ và hạn chế nấm mốc trên tường trong nhà.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "interior",
    "title": "SPEC CEO MODERN GLOSS FOR INTERIOR",
    "sub": "Sơn nước nội thất bóng đặc biệt",
    "img": "assets/products/spec-ceo-modern-gloss-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-modern-gloss-for-interior/",
    "desc": "Phù hợp với tường nội thất cần lau chùi thường xuyên. Màng sơn bóng đàn hồi có thể che vết rạn nhỏ.",
    "family": "SPEC CEO"
  },
  {
    "cat": "interior",
    "title": "SPEC HELLO PERFECT SHINE FOR INTERIOR",
    "sub": "Sơn nước nội thất bóng công nghệ mới",
    "img": "assets/products/spec-hello-perfect-shine-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-perfect-shine-for-interior/",
    "desc": "Lớp phủ acrylic đàn hồi tạo mặt tường bóng, dễ lau cho phòng khách hoặc phòng ngủ.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "primer",
    "title": "SPEC HELLO ESSENTIAL PRIMER FOR INTERIOR",
    "sub": "Sơn lót nội thất chống kiềm",
    "img": "assets/products/spec-hello-essential-primer-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-essential-primer-for-interior/",
    "desc": "Lớp lót trắng xanh dễ nhận biết khi thi công, giúp giảm tác động của kiềm và cho lớp phủ đều màu.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "primer",
    "title": "SPEC WALLI PRIMER FIRST FOR INTERIOR",
    "sub": "Sơn lót nội thất chống kiềm",
    "img": "assets/products/spec-walli-primer-first-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-primer-first-for-interior/",
    "desc": "Dùng trước sơn phủ nội thất để hạn chế hiện tượng kiềm hóa và tăng độ bám trên nền tường.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "sealant",
    "title": "SUPORSEAL REFURBISHMENT RB21",
    "sub": "Keo gia cố chống co ngót",
    "img": "assets/products/suporseal-refurbishment-rb21.webp",
    "link": "https://spec.vn/san-pham/suporseal-refurbishment-rb21/",
    "desc": "Vật liệu tự san và chống co ngót, dùng để chèn hốc, cố định bu lông hoặc gia cố nền móng máy.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "sealant",
    "title": "SUPORSEAL ROOFING RF03",
    "sub": "Keo chống thấm đông kết nhanh, chức năng đôi",
    "img": "assets/products/suporseal-roofing-rf03.webp",
    "link": "https://spec.vn/san-pham/suporseal-roofing-rf03/",
    "desc": "Đông kết nhanh để chặn dòng nước rò qua vết nứt bê tông hoặc qua khe tiếp giáp giữa bê tông và thép.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "filler",
    "title": "SUPORSEAL WATERPROOFING WR01",
    "sub": "Bột trét siêu chống thấm",
    "img": "assets/products/suporseal-waterproofing-wr01.webp",
    "link": "https://spec.vn/san-pham/suporseal-waterproofing-wr01/",
    "desc": "Vừa tạo nền phẳng vừa hỗ trợ chống thấm cho vách tầng hầm hoặc chân tường ẩm trước khi sơn phủ.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "tile",
    "title": "SUPORSEAL GROUT GT12",
    "sub": "Keo dán gạch chống thấm chuyên dụng",
    "img": "assets/products/suporseal-grout-gt12.webp",
    "link": "https://spec.vn/san-pham/suporseal-grout-gt12/",
    "desc": "Dán vật liệu ốp lát khổ lớn cho hồ bơi và các bề mặt trong, ngoài nhà. Keo chịu lực theo phương đứng.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "tile",
    "title": "SUPORSEAL GROUT GT11",
    "sub": "Keo dán gạch chống thấm cao cấp",
    "img": "assets/products/suporseal-grout-gt11.webp",
    "link": "https://spec.vn/san-pham/suporseal-grout-gt11/",
    "desc": "Keo chống trượt dùng cho gạch, đá ốp tường hoặc lát sàn nội thất. Có thể dán trực tiếp khi gạch khô.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "sealant",
    "title": "SUPORSEAL REFURBISHMENT RB11",
    "sub": "Keo chống thấm và tăng cường liên kết",
    "img": "assets/products/suporseal-refurbishment-rb11.webp",
    "link": "https://spec.vn/san-pham/suporseal-refurbishment-rb11/",
    "desc": "Kết hợp với xi măng để vữa bám chắc hơn khi dặm vá bê tông, cán sàn hoặc trát chống thấm.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "waterproof",
    "title": "SUPORSEAL ROOFING RF02",
    "sub": "Sơn chống thấm sân thượng",
    "img": "assets/products/suporseal-roofing-rf02.webp",
    "link": "https://spec.vn/san-pham/suporseal-roofing-rf02/",
    "desc": "Lớp chống thấm gốc acrylic có độ đàn hồi, dùng cho mái bê tông, chân tường trên mái và tường ngoài.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "sealant",
    "title": "SUPORSEAL CONCRETE CR01",
    "sub": "Keo chống thấm trộn hồ vữa",
    "img": "assets/products/suporseal-concrete-cr01.webp",
    "link": "https://spec.vn/san-pham/suporseal-concrete-cr01/",
    "desc": "Phụ gia lỏng trộn vào vữa để hạn chế nước đi qua các mao dẫn. Có thể dùng cho vách nhà liền kề.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "sealant",
    "title": "SUPORSEAL CONCRETE CR02",
    "sub": "Keo chống thấm tác nhân đôi",
    "img": "assets/products/suporseal-concrete-cr02.webp",
    "link": "https://spec.vn/san-pham/suporseal-concrete-cr02/",
    "desc": "Phụ gia giúp giảm nước trộn, tăng độ dẻo và khả năng chống thấm cho bê tông hồ chứa, hồ bơi hoặc ống ngầm.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "sealant",
    "title": "SUPORSEAL CONCRETE CR03",
    "sub": "Keo chống thấm, giảm nước và kéo dài thời gian ninh kết bê tông",
    "img": "assets/products/suporseal-concrete-cr03.webp",
    "link": "https://spec.vn/san-pham/suporseal-concrete-cr03/",
    "desc": "Kéo dài thời gian ninh kết khi phải vận chuyển bê tông đi xa và giúp giảm lượng nước trộn.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "sealant",
    "title": "SUPORSEAL WATERPROOFING WR02",
    "sub": "Keo chống thấm gốc xi măng",
    "img": "assets/products/suporseal-waterproofing-wr02.webp",
    "link": "https://spec.vn/san-pham/suporseal-waterproofing-wr02/",
    "desc": "Màng chống thấm hai thành phần dùng cho mặt trong bể nước, ban công hoặc khu vệ sinh trước khi ốp lát.",
    "family": "SUPORSEAL"
  },
  {
    "cat": "interior",
    "title": "SPEC EKO NỘI THẤT LAU CHÙI VƯỢT TRỘI",
    "sub": "Sơn dự án",
    "img": "assets/products/spec-eko-noi-that-lau-chui-vuot-troi.webp",
    "link": "https://spec.vn/san-pham/spec-eko-noi-that-lau-chui-vuot-troi/",
    "desc": "Lớp phủ có độ bám và độ che phủ cao cho tường nội thất dự án cần lau chùi thường xuyên.",
    "family": "SPEC EKO"
  },
  {
    "cat": "interior",
    "title": "SPEC EKO NỘI THẤT LÁNG MỊN",
    "sub": "Sơn dự án",
    "img": "assets/products/spec-eko-noi-that-lang-min.webp",
    "link": "https://spec.vn/san-pham/spec-eko-noi-that-lang-min/",
    "desc": "Tạo bề mặt mịn cho tường nội thất, phù hợp với hạng mục cần sơn trang trí dễ thi công.",
    "family": "SPEC EKO"
  },
  {
    "cat": "exterior",
    "title": "SPEC EKO NGOẠI THẤT THÁCH THỨC THỜI TIẾT",
    "sub": "Sơn dự án",
    "img": "assets/products/spec-eko-ngoai-that-thach-thuc-thoi-tiet.webp",
    "link": "https://spec.vn/san-pham/spec-eko-ngoai-that-thach-thuc-thoi-tiet/",
    "desc": "Màng sơn bóng cho mặt ngoài công trình, giúp hạn chế thấm nước, bụi bẩn và rong rêu.",
    "family": "SPEC EKO"
  },
  {
    "cat": "exterior",
    "title": "SPEC EKO BẢO VỆ NGOẠI THẤT – SƠN DỰ ÁN",
    "sub": "Sơn dự án",
    "img": "assets/products/spec-eko-ngoai-that-bao-ve-hoan-hao.webp",
    "link": "https://spec.vn/san-pham/spec-eko-ngoai-that-bao-ve-hoan-hao/",
    "desc": "Tạo bề mặt bóng nhẹ, dễ chùi rửa cho tường ngoài công trình ở khu vực ẩm mưa.",
    "family": "SPEC EKO"
  },
  {
    "cat": "interior",
    "title": "SPEC EKO NỘI THẤT BÓNG NGỌC TRAI",
    "sub": "Sơn dự án",
    "img": "assets/products/spec-eko-noi-that-bong-ngoc-trai.webp",
    "link": "https://spec.vn/san-pham/spec-eko-noi-that-bong-ngoc-trai/",
    "desc": "Dùng cho tường trong nhà cần bề mặt bóng ngọc trai, độ che phủ cao và khả năng hạn chế nấm mốc.",
    "family": "SPEC EKO"
  },
  {
    "cat": "primer",
    "title": "SPEC EKO PRIMER FOR EXTERIOR",
    "sub": "Sơn lót chống kiềm ngoại thất – sơn dự án",
    "img": "assets/products/spec-eko-primer-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-eko-primer-for-exterior/",
    "desc": "Lót tường ngoại thất của dự án để kháng kiềm, tăng độ bám và giúp lớp phủ lên màu đồng đều.",
    "family": "SPEC EKO"
  },
  {
    "cat": "primer",
    "title": "SPEC EKO PRIMER FOR INTERIOR",
    "sub": "Sơn lót chống kiềm nội thất – sơn dự án",
    "img": "assets/products/spec-eko-primer-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-eko-primer-for-interior/",
    "desc": "Dùng trên tường bên trong công trình để kháng kiềm, hạn chế nấm mốc và chuẩn bị nền cho lớp phủ.",
    "family": "SPEC EKO"
  },
  {
    "cat": "filler",
    "title": "SPEC EKO PUTTY FOR INTERIOR & EXTERIOR",
    "sub": "Bột trét nội & ngoại thất chất lượng cao – sơn dự án",
    "img": "assets/products/spec-eko-putty-for-interior-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-eko-putty-for-interior-exterior/",
    "desc": "Làm phẳng vữa và bê tông cả trong lẫn ngoài nhà, thuận tiện khi dùng chung một loại bột cho hai hạng mục.",
    "family": "SPEC EKO"
  },
  {
    "cat": "filler",
    "title": "SPEC EKO PUTTY FOR INTERIOR",
    "sub": "Bột trét nội thất chất lượng cao – sơn dự án",
    "img": "assets/products/spec-eko-putty-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-eko-putty-for-interior/",
    "desc": "Bột mịn, dẻo để kéo phẳng tường vữa hoặc bê tông trong nhà trước bước sơn hoàn thiện.",
    "family": "SPEC EKO"
  },
  {
    "cat": "filler",
    "title": "SPEC EKO PUTTY FOR EXTERIOR",
    "sub": "Bột trét ngoại thất cao cấp – sơn dự án",
    "img": "assets/products/spec-eko-putty-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-eko-putty-for-exterior/",
    "desc": "Lấp lỗ hổng nhỏ, tạo nền phẳng trên tường vữa và bê tông ngoài nhà trước khi sơn.",
    "family": "SPEC EKO"
  },
  {
    "cat": "waterproof",
    "title": "SPEC TAKET EXTRA WATER PROOF",
    "sub": "Sơn chống thấm pha xi măng",
    "img": "assets/products/spec-taket-extra-water-proof.webp",
    "link": "https://spec.vn/san-pham/spec-taket-extra-water-proof/",
    "desc": "Kết hợp với xi măng để chống thấm nền bê tông hoặc vữa ở sân thượng, chân tường và khu vệ sinh.",
    "family": "TAKET"
  },
  {
    "cat": "exterior",
    "title": "SPEC TAKET SUPER WALL FOR EXTERIOR",
    "sub": "Sơn ngoại thất mờ sang trọng",
    "img": "assets/products/spec-taket-super-wall-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-taket-super-wall-for-exterior/",
    "desc": "Phủ mặt tường ngoài với hiệu ứng mờ, giúp hạn chế rong rêu và nấm mốc.",
    "family": "TAKET"
  },
  {
    "cat": "interior",
    "title": "SPEC TAKET SUPER WALL FOR INTERIOR",
    "sub": "Sơn nội thất mờ sang trọng",
    "img": "assets/products/spec-taket-super-wall-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-taket-super-wall-for-interior/",
    "desc": "Lớp phủ gốc polymer tạo bề mặt mờ mịn cho tường trang trí bên trong nhà.",
    "family": "TAKET"
  },
  {
    "cat": "primer",
    "title": "SPEC TAKET PRIMER SEAL FOR INTERIOR",
    "sub": "Sơn lót nội thất chống kiềm",
    "img": "assets/products/spec-taket-primer-seal-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-taket-primer-seal-for-interior/",
    "desc": "Dùng trước sơn phủ trong nhà để tăng độ bám của màng sơn và bảo vệ lớp phủ trước kiềm từ nền tường.",
    "family": "TAKET"
  },
  {
    "cat": "primer",
    "title": "SPEC TAKET PRIMER SEAL FOR EXTERIOR",
    "sub": "Sơn lót ngoại thất chống kiềm",
    "img": "assets/products/spec-taket-primer-seal-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-taket-primer-seal-for-exterior/",
    "desc": "Tạo lớp lót kháng kiềm, hỗ trợ chống thấm và tăng độ bám cho sơn phủ mặt ngoài công trình.",
    "family": "TAKET"
  },
  {
    "cat": "primer",
    "title": "SPEC TAKET DAMP SEALER",
    "sub": "Sơn lót gốc dầu chống thấm ngược cao cấp",
    "img": "assets/products/spec-taket-damp-sealer.webp",
    "link": "https://spec.vn/san-pham/spec-taket-damp-sealer/",
    "desc": "Dùng cho tường giáp nhà bên hoặc trần bị ẩm từ tầng trên. Lớp lót gốc dầu cũng giúp che vết ố cũ.",
    "family": "TAKET"
  },
  {
    "cat": "interior",
    "title": "SPEC WALLI SEMI-MATTE FINISH FOR INTERIOR",
    "sub": "Sơn nước bóng mờ nội thất cao cấp",
    "img": "assets/products/spec-walli-semi-matte-finish-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-semi-matte-finish-for-interior/",
    "desc": "Bề mặt bóng mờ dễ lau, phù hợp với tường trong nhà cần độ che phủ và khả năng chống mốc.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "interior",
    "title": "SPEC CEO MATTE SHEEN FOR INTERIOR",
    "sub": "Sơn nước bóng mờ nội thất đặc biệt",
    "img": "assets/products/spec-ceo-matte-sheen-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-matte-sheen-for-interior/",
    "desc": "Tạo bề mặt bóng mờ cho tường nội thất, với độ che phủ cao và khả năng kháng nấm mốc.",
    "family": "SPEC CEO"
  },
  {
    "cat": "interior",
    "title": "SPEC HELLO MATTE GLOW FOR INTERIOR",
    "sub": "Sơn nội thất cao cấp bóng mờ",
    "img": "assets/products/spec-hello-matte-glow-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-matte-glow-for-interior/",
    "desc": "Lớp phủ bóng mờ, mịn và dễ lau chùi, đồng thời giúp hạn chế nước thấm và nấm mốc trên tường.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "waterproof",
    "title": "SPEC WALLI TERRACED HOUSE SUPREME FOR EXTERIOR",
    "sub": "Sơn chống thấm nhà liền kề ngoại thất chuyên dụng màu ghi",
    "img": "assets/products/spec-walli-terraced-house-supreme-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-terraced-house-supreme-for-exterior/",
    "desc": "Sơn màu ghi cho nhà liền kề, dùng trên chân tường ngoài, ban công hoặc sân thượng cần chống thấm.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "waterproof",
    "title": "SPEC HELLO TERRACED HOUSE SELECT FOR EXTERIOR",
    "sub": "Sơn chống thấm nhà liền kề chuyên dụng ngoại thất màu ghi",
    "img": "assets/products/spec-hello-terraced-house-select-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-terraced-house-select-for-exterior/",
    "desc": "Lớp chống thấm màu ghi bám lên vữa và bê tông, dùng cho tường nhà liền kề, ban công hoặc sân thượng.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "waterproof",
    "title": "SPEC WALLI WATER STOP-ALL",
    "sub": "Sơn chống thấm, ngăn nước gốc xi măng",
    "img": "assets/products/spec-walli-water-stop-all.webp",
    "link": "https://spec.vn/san-pham/spec-walli-water-stop-all/",
    "desc": "Phối với xi măng để chống thấm bề mặt bê tông, từ sàn vệ sinh và chân tường đến sân thượng.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "interior",
    "title": "SPEC WALLI SPECIAL FOR INTERIOR",
    "sub": "Sơn nước nội thất cao cấp",
    "img": "assets/products/spec-walli-special-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-special-for-interior/",
    "desc": "Tạo bề mặt mờ, mịn cho tường trong nhà và giúp hạn chế nấm mốc.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "interior",
    "title": "SPEC WALLI MAX-GLOSS & MAX-GUARD",
    "sub": "Sơn nội thất siêu bóng & kháng khuẩn",
    "img": "assets/products/spec-walli-max-gloss-max-guard.webp",
    "link": "https://spec.vn/san-pham/spec-walli-max-gloss-max-guard/",
    "desc": "Cho bề mặt rất bóng, dễ lau chùi. Công thức có hàm lượng VOC thấp và tính năng kháng khuẩn.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "exterior",
    "title": "SPEC WALLI COOLROOF",
    "sub": "Sơn chống nóng, bảo vệ tối đa",
    "img": "assets/products/spec-walli-coolroof.webp",
    "link": "https://spec.vn/san-pham/spec-walli-coolroof/",
    "desc": "Giúp giảm nóng bề mặt tường trong thời tiết nóng ẩm, đồng thời chống thấm và tạo độ bóng nhẹ.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "interior",
    "title": "SPEC WALLI PERFECTY FOR INTERIOR",
    "sub": "Sơn nội thất hoàn hảo",
    "img": "assets/products/spec-walli-perfecty-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-perfecty-for-interior/",
    "desc": "Tường trong nhà có bề mặt mờ, có thể lau sạch bụi và vết phấn viết bảng.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "exterior",
    "title": "SPEC WALLI HYBRID",
    "sub": "Sơn ngoại thất cao cấp chống thấm & rạn nứt",
    "img": "assets/products/spec-walli-hybrid.webp",
    "link": "https://spec.vn/san-pham/spec-walli-hybrid/",
    "desc": "Màng sơn co giãn giúp che vết rạn nhỏ ở lớp vữa ngoài nhà, phù hợp nơi mưa nhiều.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "interior",
    "title": "SPEC WALLI ACTIVE COAT 2 IN 1 SATIN FOR INTERIOR",
    "sub": "Sơn nội thất 2 trong 1 cao cấp bóng loáng",
    "img": "assets/products/spec-walli-active-coat-2-in-1-satin-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-active-coat-2-in-1-satin-for-interior/",
    "desc": "Kết hợp lót và phủ trong một sản phẩm. Bề mặt bóng dễ chùi rửa, có khả năng kháng kiềm.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "interior",
    "title": "SPEC WALLI ACTIVE COAT 2 IN 1 MATTE FOR INTERIOR",
    "sub": "Sơn nội thất 2 trong 1 cao cấp láng mịn",
    "img": "assets/products/spec-walli-active-coat-2-in-1-matte-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-active-coat-2-in-1-matte-for-interior/",
    "desc": "Sơn tường trong nhà với bề mặt mịn, độ che phủ cao và khả năng kháng kiềm mà không cần lớp lót riêng.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "waterproof",
    "title": "SPEC WALLI WATER BORN",
    "sub": "Sơn chống thấm cao cấp",
    "img": "assets/products/spec-walli-water-born.webp",
    "link": "https://spec.vn/san-pham/spec-walli-water-born/",
    "desc": "Kết hợp trang trí nhiều màu với chống thấm. Màng sơn đàn hồi giúp che vết nứt vừa và nhỏ.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "exterior",
    "title": "SPEC WALLI PERFECTY",
    "sub": "Sơn ngoại thất đẹp bền lâu",
    "img": "assets/products/spec-walli-perfecty.webp",
    "link": "https://spec.vn/san-pham/spec-walli-perfecty/",
    "desc": "Tạo lớp phủ bóng nhẹ, dễ chùi rửa cho mặt ngoài nhà và hạn chế rong rêu khi gặp ẩm.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "exterior",
    "title": "SPEC WALLI UV FENCE FOR EXTERIOR",
    "sub": "Sơn ngoại thất cao cấp thách thức thời tiết & bảo vệ tối đa",
    "img": "assets/products/spec-walli-uv-fence-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-uv-fence-for-exterior/",
    "desc": "Giúp tường ngoài hấp thụ ít nhiệt hơn và giữ màu trước tia UV. Bề mặt sơn bóng, ít bám bụi.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "exterior",
    "title": "SPEC WALLI HI-TECH SOLUTION PAINT",
    "sub": "Sơn ngoại thất công nghệ mới-thách thức thời tiết",
    "img": "assets/products/spec-walli-hi-tech-solution-paint.webp",
    "link": "https://spec.vn/san-pham/spec-walli-hi-tech-solution-paint/",
    "desc": "Bề mặt có độ bóng cao, dễ vệ sinh và chống thấm. Công thức nhẹ mùi, phù hợp khí hậu nóng ẩm.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "interior",
    "title": "SPEC WALLI SPARKIE FOR INTERIOR",
    "sub": "Sơn nội thất bóng cao cấp",
    "img": "assets/products/spec-walli-sparkie-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-sparkie-for-interior/",
    "desc": "Sơn nhẹ mùi, tạo bề mặt bóng và mịn cho tường trong nhà, đồng thời hạn chế nấm mốc.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "exterior",
    "title": "SPEC WALLI GUARD SUPERIOR",
    "sub": "Sơn ngoại thất bảo vệ vượt trội",
    "img": "assets/products/spec-walli-guard-superior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-guard-superior/",
    "desc": "Thích hợp bảo vệ tường ngoài nơi ẩm, mưa nhiều nhờ khả năng chống thấm và hạn chế rêu mốc.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "waterproof",
    "title": "SPEC WALLI WATER BORNE W01",
    "sub": "Sơn chống thấm cao cấp, đa chức năng",
    "img": "assets/products/spec-walli-water-borne-w01.webp",
    "link": "https://spec.vn/san-pham/spec-walli-water-borne-w01/",
    "desc": "Dùng trực tiếp trên tường trần hoặc đã trét bột để chống thấm hai chiều và ngăn ẩm ở chân tường.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "interior",
    "title": "SPEC WALLI PURE MATT",
    "sub": "Sơn nội thất mờ cao cấp",
    "img": "assets/products/spec-walli-pure-matt.webp",
    "link": "https://spec.vn/san-pham/spec-walli-pure-matt/",
    "desc": "Cho tường trong nhà bề mặt mờ mịn và nhiều lựa chọn màu trang trí.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "primer",
    "title": "SPEC WALLI TOP PRIMER FOR EXTERIOR",
    "sub": "Sơn lót ngoại thất siêu kháng kiềm và kháng muối",
    "img": "assets/products/spec-walli-top-primer-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-top-primer-for-exterior/",
    "desc": "Lót cho tường ngoài để hạn chế kiềm hóa và tích tụ muối canxi, giúp lớp phủ bám chắc.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "primer",
    "title": "SPEC WALLI SEALER FOR EXTERIOR",
    "sub": "Sơn lót chống kiềm ngoại thất cao cấp",
    "img": "assets/products/spec-walli-sealer-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-sealer-for-exterior/",
    "desc": "Lớp lót trắng ánh xanh dễ phân biệt với bột trét, giúp sơn phủ ngoài nhà lên màu đồng đều.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "primer",
    "title": "SPEC WALLI SEALER FOR INTERIOR",
    "sub": "Sơn lót chống kiềm nội thất cao cấp",
    "img": "assets/products/spec-walli-sealer-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-sealer-for-interior/",
    "desc": "Chuẩn bị tường trong nhà trước khi sơn phủ, tăng độ bám và hạn chế ảnh hưởng của kiềm, nấm mốc.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "primer",
    "title": "SPEC WALLI ALKALI PROOF SEALER FOR EXTERIOR",
    "sub": "Sơn lót chống thấm, chống kiềm chuyên dụng",
    "img": "assets/products/spec-walli-alkali-proof-sealer-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-alkali-proof-sealer-for-exterior/",
    "desc": "Lớp lót thẩm thấu cho tường thường xuyên tiếp xúc nước hoặc độ ẩm cao, có khả năng chống thấm hai chiều.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "primer",
    "title": "SPEC WALLI DAMP SEALER",
    "sub": "Sơn lót gốc dầu chống thấm ngược đặc biệt",
    "img": "assets/products/spec-walli-damp-sealer.webp",
    "link": "https://spec.vn/san-pham/spec-walli-damp-sealer/",
    "desc": "Dùng cho tường sát nhà bên, chân tường hoặc trần bị thấm ngược. Lớp lót gốc dầu còn giúp che vệt ố.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "filler",
    "title": "SPEC WALLI PUTTY FOR EXTERIOR",
    "sub": "Bột trét tường ngoại thất chất lượng cao",
    "img": "assets/products/spec-walli-putty-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-putty-for-exterior/",
    "desc": "Lấp các lỗ nhỏ trên vữa và bê tông ngoài trời, tạo nền phẳng trước khi hoàn thiện bằng sơn.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "filler",
    "title": "SPEC WALLI POWDER PUTTY FOR INTERIOR",
    "sub": "Bột trét tường nội thất",
    "img": "assets/products/spec-walli-powder-putty-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-walli-powder-putty-for-interior/",
    "desc": "Tạo nền phẳng trên xi măng trước lớp lót. Bột dễ thi công cho các dự án cần tiến độ nhanh.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "filler",
    "title": "BỘT TRÉT NỘI THẤT SPEC WALLI PUTTY FOR INTERIOR",
    "sub": "Bột trét tường nội thất chất lượng cao",
    "img": "assets/products/bot-tret-noi-that-spec-walli-putty-for-interior.webp",
    "link": "https://spec.vn/san-pham/bot-tret-noi-that-spec-walli-putty-for-interior/",
    "desc": "Bột dẻo, mịn dùng để lấp lỗ và làm phẳng tường vữa hoặc bê tông bên trong nhà.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "filler",
    "title": "BỘT TRÉT NỘI & NGOẠI THẤT SPEC WALLI PUTTY FOR INTERIOR & EXTERIOR",
    "sub": "Bột trét nội & ngoại thất chất lượng cao",
    "img": "assets/products/bot-tret-noi-ngoai-that-spec-walli-putty-for-interior-exterior.webp",
    "link": "https://spec.vn/san-pham/bot-tret-noi-ngoai-that-spec-walli-putty-for-interior-exterior/",
    "desc": "Dùng chung cho tường trong nhà và ngoài trời, giúp xử lý lỗ nhỏ và làm phẳng nền vữa, bê tông.",
    "family": "SPEC WALLI"
  },
  {
    "cat": "waterproof",
    "title": "SPEC CEO SMART WATERPROOF",
    "sub": "Sơn chống thấm siêu bền gốc xi măng cao cấp",
    "img": "assets/products/spec-ceo-smart-waterproof-2.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-smart-waterproof-2/",
    "desc": "Dùng cùng xi măng để chống thấm bề mặt đứng và ngang như chân tường, sàn vệ sinh hoặc sân thượng.",
    "family": "SPEC CEO"
  },
  {
    "cat": "interior",
    "title": "SPEC HELLO INNOVATION FOR INTERIOR",
    "sub": "Sơn nội thất tiêu chuẩn mới",
    "img": "assets/products/spec-hello-innovation-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-innovation-for-interior/",
    "desc": "Cho bề mặt tường trong nhà láng mịn, có độ bám cao và nhiều lựa chọn màu trang trí.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "exterior",
    "title": "SPEC HELLO ANTIHOT-HOT",
    "sub": "Sơn nước chống nắng ngoại thất",
    "img": "assets/products/spec-hello-antihot-hot.webp",
    "link": "https://spec.vn/san-pham/spec-hello-antihot-hot/",
    "desc": "Giúp giảm nhiệt trên tường ngoài đón nắng. Màng sơn có độ che phủ cao và hạn chế rêu mốc.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "interior",
    "title": "SPEC HELLO SATIN KOTE FOR INTERIOR",
    "sub": "Sơn nước nội thất satin",
    "img": "assets/products/spec-hello-satin-kote-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-satin-kote-for-interior/",
    "desc": "Lớp phủ bóng cho tường trong nhà, bám tốt và có thể chùi rửa bụi bẩn trên bề mặt.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "exterior",
    "title": "SPEC HELLO FAST EXTERIOR",
    "sub": "Sơn nước ngoại thất láng mờ",
    "img": "assets/products/spec-hello-fast-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-fast-exterior/",
    "desc": "Phủ mờ cho tường ngoài với độ che phủ cao, đồng thời hạn chế rong rêu và nấm mốc.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "interior",
    "title": "SPEC HELLO EASY WASH",
    "sub": "Sơn nước nội thất dễ lau chùi",
    "img": "assets/products/spec-hello-easy-wash.webp",
    "link": "https://spec.vn/san-pham/spec-hello-easy-wash/",
    "desc": "Phù hợp tường trong nhà thường dính bụi hoặc phấn viết bảng, nhờ bề mặt mịn dễ lau.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "exterior",
    "title": "SPEC HELLO UV SHIELD FOR EXTERIOR",
    "sub": "Sơn ngoại thất cao cấp chống bám bẩn, công nghệ chống phai màu",
    "img": "assets/products/spec-hello-uv-shield-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-uv-shield-for-exterior/",
    "desc": "Giúp mặt ngoài nhà giữ màu khi chịu nắng, tạo bề mặt bóng dễ làm sạch bụi bẩn.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "exterior",
    "title": "SPEC HELLO HI-ANTISTAIN",
    "sub": "Sơn nước ngoại thất chống bám bẩn",
    "img": "assets/products/spec-hello-hi-antistain.webp",
    "link": "https://spec.vn/san-pham/spec-hello-hi-antistain/",
    "desc": "Lớp phủ bóng cho tường ngoài thường bám bụi. Bề mặt có thể chùi rửa và chống thấm nước.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "exterior",
    "title": "SPEC HELLO TECHNO",
    "sub": "Sơn ngoại thất cao cấp chống thấm & rạn nứt",
    "img": "assets/products/spec-hello-techno.webp",
    "link": "https://spec.vn/san-pham/spec-hello-techno/",
    "desc": "Màng sơn đàn hồi giúp che vết rạn nhỏ trên tường ngoài và hạn chế nước mưa thấm vào.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "interior",
    "title": "SPEC HELLO COAT PLUS 2 IN 1 SATIN FOR INTERIOR",
    "sub": "Sơn nội thất 2 trong 1 cao cấp bóng loáng",
    "img": "assets/products/spec-hello-coat-plus-2-in-1-satin-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-coat-plus-2-in-1-satin-for-interior/",
    "desc": "Sơn phủ trực tiếp để rút gọn bước lót, cho bề mặt trong nhà bóng và có thể chùi rửa.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "interior",
    "title": "SPEC HELLO COAT PLUS 2 IN 1 MATTE FOR INTERIOR",
    "sub": "Sơn nội thất 2 trong 1 cao cấp láng mịn",
    "img": "assets/products/spec-hello-coat-plus-2-in-1-matte-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-coat-plus-2-in-1-matte-for-interior/",
    "desc": "Giúp rút ngắn thi công nhờ kết hợp lót và phủ, tạo bề mặt mịn và kháng kiềm cho tường trong nhà.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "waterproof",
    "title": "SPEC HELLO SUPERFIX H20",
    "sub": "Sơn chống thấm công nghệ mới",
    "img": "assets/products/spec-hello-superfix-h20.webp",
    "link": "https://spec.vn/san-pham/spec-hello-superfix-h20/",
    "desc": "Có thể sơn lên tường đã tô vữa mà không cần trét bột. Màng đàn hồi giúp che các vết rạn nhỏ.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "waterproof",
    "title": "SPEC HELLO SUPER WATERPROOF",
    "sub": "Sơn chống thấm công nghệ mới",
    "img": "assets/products/spec-hello-super-waterproof.webp",
    "link": "https://spec.vn/san-pham/spec-hello-super-waterproof/",
    "desc": "Vừa làm lớp phủ vừa thay thế bước lót trên tường đã tô vữa, giúp chống thấm tại các vết rạn nhỏ.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "interior",
    "title": "SPEC HELLO ODORLESSKOT",
    "sub": "Sơn nội thất bóng ngọc trai",
    "img": "assets/products/spec-hello-odorlesskot.webp",
    "link": "https://spec.vn/san-pham/spec-hello-odorlesskot/",
    "desc": "Hàm lượng VOC thấp, gần như không mùi. Bề mặt bóng ngọc trai có thể chùi rửa sau khi hoàn thiện.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "exterior",
    "title": "SPEC HELLO ALL EXTERIOR",
    "sub": "Sơn nước ngoại thất bóng nhẹ",
    "img": "assets/products/spec-hello-all-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-all-exterior/",
    "desc": "Tạo bề mặt bóng nhẹ và có thể chùi rửa, đồng thời hạn chế rêu mốc trên tường ngoài.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "exterior",
    "title": "SPEC HELLO SATIN-KOTE",
    "sub": "Sơn nước ngoại thất satin",
    "img": "assets/products/spec-hello-satin-kote.webp",
    "link": "https://spec.vn/san-pham/spec-hello-satin-kote/",
    "desc": "Lớp phủ satin bóng dành cho tường ngoài vùng mưa ẩm, có khả năng chống nước và hạn chế rong rêu.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "waterproof",
    "title": "SPEC HELLO SUPERFIX H10",
    "sub": "Sơn chống thấm trực tiếp tường, chức năng đôi",
    "img": "assets/products/spec-hello-superfix-h10.webp",
    "link": "https://spec.vn/san-pham/spec-hello-superfix-h10/",
    "desc": "Chống thấm hai chiều và hạn chế ẩm từ chân tường, với lớp hoàn thiện bóng và nhiều màu trang trí.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "interior",
    "title": "SPEC HELLO FAST INTERIOR",
    "sub": "Sơn nước nội thất",
    "img": "assets/products/spec-hello-fast-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-fast-interior/",
    "desc": "Sơn nước trang trí cho tường trong nhà, tạo bề mặt mịn với nhiều lựa chọn sắc màu.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "primer",
    "title": "SPEC HELLO PRIMER PLUS FOR EXTERIOR",
    "sub": "Sơn lót ngoại thất kháng kiềm và kháng muối",
    "img": "assets/products/spec-hello-primer-plus-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-primer-plus-for-exterior/",
    "desc": "Lớp lót kháng muối và kiềm cho tường ngoài nhà. Có thể dùng trên nền xi măng mới, bột trét hoặc lớp sơn cũ.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "primer",
    "title": "SPEC HELLO DOUBLE SEAL FOR EXTERIOR & INTERIOR",
    "sub": "Sơn lót chống thấm, chống kiềm chuyên dụng",
    "img": "assets/products/spec-hello-double-seal-for-exterior-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-double-seal-for-exterior-interior/",
    "desc": "Hỗ trợ ngăn ẩm từ hai phía của tường, phù hợp cho tường trong và ngoài nhà ở nơi thường có mưa phùn.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "primer",
    "title": "SPEC HELLO DAMP SEALER",
    "sub": "Sơn lót gốc dầu chống thấm ngược chuyên dụng",
    "img": "assets/products/spec-hello-damp-sealer.webp",
    "link": "https://spec.vn/san-pham/spec-hello-damp-sealer/",
    "desc": "Lót gốc dầu dùng khi hơi ẩm thấm ngược qua chân tường, trần hoặc vách giáp nhà bên cạnh.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "filler",
    "title": "SPEC HELLO PUTTY FOR INTERIOR",
    "sub": "Bột trét tường nội thất",
    "img": "assets/products/spec-hello-putty-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-hello-putty-for-interior/",
    "desc": "Trám các chỗ rỗ trên nền vữa hoặc bê tông trong nhà để tạo mặt phẳng cho hệ sơn HELLO.",
    "family": "SPEC HELLO"
  },
  {
    "cat": "interior",
    "title": "SPEC CEO SUPER COAT 2 IN 1 MATTE FOR INTERIOR",
    "sub": "Sơn nội thất 2 trong 1 cao cấp láng mịn",
    "img": "assets/products/spec-ceo-super-coat-2-in-1-matte-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-super-coat-2-in-1-matte-for-interior/",
    "desc": "Hoàn thiện mờ cho tường trong nhà mới hoặc sơn lại. Hệ 2 trong 1 cho phép thi công trực tiếp, bỏ qua bước lót riêng.",
    "family": "SPEC CEO"
  },
  {
    "cat": "waterproof",
    "title": "SPEC CEO TOWNHOUSE PROFESSIONAL FOR EXTERIOR",
    "sub": "Sơn chống thấm nhà liền kề màu ghi chuyên dụng ngoại thất",
    "img": "assets/products/spec-ceo-townhouse-professional-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-townhouse-professional-for-exterior/",
    "desc": "Sơn màu ghi tạo lớp đàn hồi trên nền bê tông hoặc vữa. Phù hợp cho ban công, mái bê tông và chân tường ngoài nhà.",
    "family": "SPEC CEO"
  },
  {
    "cat": "exterior",
    "title": "SPEC CEO COMPLETELY EXTERIOR",
    "sub": "Sơn nước ceo hoàn hảo ngoài nhà",
    "img": "assets/products/spec-ceo-completely-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-completely-exterior/",
    "desc": "Tạo bề mặt bóng nhẹ trên tường ngoài nhà. Màng sơn hạn chế thấm nước và rêu mốc ở vùng khí hậu ẩm.",
    "family": "SPEC CEO"
  },
  {
    "cat": "interior",
    "title": "SPEC CEO FLASH INTERIOR",
    "sub": "Sơn nước ceo tia chớp trong nhà",
    "img": "assets/products/spec-ceo-flash-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-flash-interior/",
    "desc": "Sơn nước tạo lớp phủ mịn cho tường trong nhà, có nhiều lựa chọn màu trang trí.",
    "family": "SPEC CEO"
  },
  {
    "cat": "interior",
    "title": "SPEC CEO FRESHNESS FOR INTERIOR",
    "sub": "Sơn nội thất cho sự tươi mới",
    "img": "assets/products/spec-ceo-freshness-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-freshness-for-interior/",
    "desc": "Dùng cho tường trong nhà ở và các công trình dân dụng cần bề mặt mịn, có nhiều tông màu để chọn.",
    "family": "SPEC CEO"
  },
  {
    "cat": "interior",
    "title": "SPEC CEO PREMIER PERFORMANCE FOR INTERIOR",
    "sub": "Sơn nội thất bóng, bảo vệ tối đa",
    "img": "assets/products/spec-ceo-premier-performance-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-premier-performance-for-interior/",
    "desc": "Màng sơn bóng có độ che phủ cao và dễ lau chùi. Công thức có hàm lượng hợp chất hữu cơ bay hơi (VOC) thấp.",
    "family": "SPEC CEO"
  },
  {
    "cat": "interior",
    "title": "SPEC CEO PREMIER KOTE FOR INTERIOR",
    "sub": "Sơn nội thất cao cấp, đẹp hoàn hảo",
    "img": "assets/products/spec-ceo-premier-kote-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-premier-kote-for-interior/",
    "desc": "Sơn khô nhanh, tạo lớp phủ mịn có thể lau được bụi hoặc vết phấn nhẹ trên tường.",
    "family": "SPEC CEO"
  },
  {
    "cat": "exterior",
    "title": "SPEC CEO HI FLEX",
    "sub": "Sơn ngoại thất cao cấp chống thấm & chống rạn nứt",
    "img": "assets/products/spec-ceo-hi-flex.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-hi-flex/",
    "desc": "Giúp hạn chế nước mưa thấm qua các vết nứt chân chim trên tường ngoài nhà. Sản phẩm có hàm lượng VOC thấp.",
    "family": "SPEC CEO"
  },
  {
    "cat": "interior",
    "title": "SPEC CEO SUPER COAT 2 IN 1 SATIN FOR INTERIOR",
    "sub": "Sơn nội thất 2 trong 1 cao cấp bóng loáng",
    "img": "assets/products/spec-ceo-super-coat-2-in-1-satin-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-super-coat-2-in-1-satin-for-interior/",
    "desc": "Tạo bề mặt bóng có thể lau rửa trên tường mới hoặc cũ. Sản phẩm tích hợp chức năng lót và phủ.",
    "family": "SPEC CEO"
  },
  {
    "cat": "waterproof",
    "title": "SPEC CEO SMART WATER-LOCK C02",
    "sub": "Sơn chống thấm đa sắc, trực tiếp tường",
    "img": "assets/products/spec-ceo-smart-water-lock-c02.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-smart-water-lock-c02/",
    "desc": "Có thể sơn lên tường đã tô vữa khi chưa trét bột, hoặc dùng làm lớp lót chống thấm trước lớp phủ.",
    "family": "SPEC CEO"
  },
  {
    "cat": "interior",
    "title": "SPEC CEO PERFECT FOR INTERIOR",
    "sub": "Sơn nội thất bóng sang trọng cao cấp",
    "img": "assets/products/spec-ceo-perfect-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-perfect-for-interior/",
    "desc": "Màng sơn bóng dễ lau bụi bẩn, phù hợp cho tường phòng khách và phòng ngủ. Công thức nhẹ mùi.",
    "family": "SPEC CEO"
  },
  {
    "cat": "exterior",
    "title": "SPEC CEO PREMIER KOTE FOR EXTERIOR",
    "sub": "Sơn nước cao cấp cho ngoại thất",
    "img": "assets/products/spec-ceo-premier-kote-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-premier-kote-for-exterior/",
    "desc": "Dùng cho bề mặt cần lớp phủ có độ che phủ cao, chống nước và hạn chế rêu mốc.",
    "family": "SPEC CEO"
  },
  {
    "cat": "exterior",
    "title": "SPEC CEO UV EDGE FOR EXTERIOR",
    "sub": "Sơn ngoại thất cao cấp kháng tia uv",
    "img": "assets/products/spec-ceo-uv-edge-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-uv-edge-for-exterior/",
    "desc": "Kháng tia cực tím để hạn chế phai màu ở tường ngoài trời. Lớp phủ cũng chống bám bẩn và có thể lau rửa.",
    "family": "SPEC CEO"
  },
  {
    "cat": "exterior",
    "title": "SPEC CEO PREMIER PERFORMANCE FOR EXTERIOR",
    "sub": "Sơn ngoại thất chống thấm, chống bám bẩn",
    "img": "assets/products/spec-ceo-premier-performance-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-premier-performance-for-exterior/",
    "desc": "Dùng cho bề mặt tường ngoài trời cần chống thấm và thường xuyên lau vết bẩn. Sơn có hàm lượng VOC thấp.",
    "family": "SPEC CEO"
  },
  {
    "cat": "exterior",
    "title": "SPEC CEO PERFECT KOTE FOR EXTERIOR",
    "sub": "Sơn ngoại thất chống thấm, bóng cao cấp",
    "img": "assets/products/spec-ceo-perfect-kote-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-perfect-kote-for-exterior/",
    "desc": "Lớp phủ bóng chống thấm, nhẹ mùi. Hãng gợi ý dùng cho nhà phố, biệt thự và các công trình công cộng.",
    "family": "SPEC CEO"
  },
  {
    "cat": "waterproof",
    "title": "SPEC CEO WATER-LOCK C01",
    "sub": "Sơn chống thấm cao cấp chuyên dụng",
    "img": "assets/products/spec-ceo-water-lock-c01.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-water-lock-c01/",
    "desc": "Lớp chống thấm có màu cho tường đã trét bột hoặc tường chưa trét. Có thể thi công trực tiếp, kể cả ở chân tường chịu ẩm.",
    "family": "SPEC CEO"
  },
  {
    "cat": "interior",
    "title": "SPEC CEO MATT KOTE FOR INTERIOR",
    "sub": "Sơn nội thất láng mịn cao cấp",
    "img": "assets/products/spec-ceo-matt-kote-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-matt-kote-for-interior/",
    "desc": "Độ che phủ cao, tạo bề mặt mịn cho tường trong nhà và có nhiều màu trang trí.",
    "family": "SPEC CEO"
  },
  {
    "cat": "primer",
    "title": "SPEC CEO PRIMER LIFT FOR EXTERIOR",
    "sub": "Sơn lót ngoại thất siêu kháng kiềm và kháng muối",
    "img": "assets/products/spec-ceo-primer-lift-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-primer-lift-for-exterior/",
    "desc": "Kháng muối và kiềm cho tường ngoài nhà gần biển, giúp lớp phủ bám đều và hạn chế rêu mốc.",
    "family": "SPEC CEO"
  },
  {
    "cat": "primer",
    "title": "SPEC CEO ALKALI SEAL FOR INTERIOR",
    "sub": "Sơn lót nội thất chống kiềm cao cấp",
    "img": "assets/products/spec-ceo-alkali-seal-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-alkali-seal-for-interior/",
    "desc": "Dùng trước lớp phủ nội thất để tăng độ bám, hạn chế tác động của kiềm và nấm mốc trên tường.",
    "family": "SPEC CEO"
  },
  {
    "cat": "primer",
    "title": "SPEC CEO ALKALI SEAL FOR EXTERIOR",
    "sub": "Sơn lót ngoại thất chống kiềm cao cấp",
    "img": "assets/products/spec-ceo-alkali-seal-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-alkali-seal-for-exterior/",
    "desc": "Lót kháng kiềm cho tường ngoài, giúp lớp sơn hoàn thiện bám tốt, lên màu đều và hạn chế rêu mốc.",
    "family": "SPEC CEO"
  },
  {
    "cat": "filler",
    "title": "SPEC CEO HI-FILLER FOR EXTERIOR",
    "sub": "Bột trét ngoại thất cao cấp",
    "img": "assets/products/spec-ceo-hi-filler-for-exterior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-hi-filler-for-exterior/",
    "desc": "Lấp các hốc nhỏ trên mặt vữa hoặc bê tông ngoài trời để tạo nền phẳng, mịn trước khi sơn.",
    "family": "SPEC CEO"
  },
  {
    "cat": "filler",
    "title": "SPEC CEO PUTTY FOR INTERIOR",
    "sub": "Bột trét nội thất",
    "img": "assets/products/spec-ceo-putty-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-putty-for-interior/",
    "desc": "Bột dẻo, dễ miết trên tường trong nhà để làm phẳng nền bê tông hoặc vữa trước lớp sơn hoàn thiện.",
    "family": "SPEC CEO"
  },
  {
    "cat": "filler",
    "title": "SPEC CEO HI-FILLER FOR INTERIOR",
    "sub": "Bột trét nội thất cao cấp",
    "img": "assets/products/spec-ceo-hi-filler-for-interior.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-hi-filler-for-interior/",
    "desc": "Trám các chỗ rỗ và làm phẳng mặt tường nội thất. Bột dễ kéo khi thi công bằng tay.",
    "family": "SPEC CEO"
  },
  {
    "cat": "filler",
    "title": "SPEC CEO FILLER FOR INTERIOR & EXTERIOR",
    "sub": "Bột trét nội và ngoại thất",
    "img": "assets/products/spec-ceo-filler-for-interior-exterior-bot-tret-su-dung-cho-noi-va-ngoai-that.webp",
    "link": "https://spec.vn/san-pham/spec-ceo-filler-for-interior-exterior-bot-tret-su-dung-cho-noi-va-ngoai-that/",
    "desc": "Một loại bột dùng được cho cả tường trong lẫn ngoài nhà, để trám rỗ và làm phẳng nền vữa hoặc bê tông.",
    "family": "SPEC CEO"
  },
  {
    "cat": "sealant",
    "title": "SUPORSEAL WATERPROOFING WR04",
    "sub": "Keo chống thấm co giãn cao",
    "img": "assets/products/suporseal-waterproofing-wr04.webp",
    "link": "https://spec.vn/san-pham/suporseal-waterproofing-wr04/",
    "desc": "Keo hai thành phần tạo lớp chống thấm co giãn trên bê tông và xi măng. Dùng cho sàn nhà vệ sinh, sân thượng hoặc khe nối.",
    "family": "SUPORSEAL"
  }
];

function productId(product) {
  return product.link.split('/').filter(Boolean).pop();
}

const MULTICOLOR_WATERPROOF = new Set([
  'spec-go-green-fexx-exterior-paint', 'spec-go-green-fexx-s01',
  'spec-ceo-smart-water-lock-c02', 'spec-ceo-water-lock-c01',
  'spec-walli-water-born', 'spec-hello-superfix-h10'
]);

function offersColor(product) {
  return product.cat === 'interior' || product.cat === 'exterior' || MULTICOLOR_WATERPROOF.has(productId(product));
}

function matchesCategory(product, category) {
  return product.cat === category ||
    (category === 'exterior' && productId(product) === 'spec-go-green-fexx-exterior-paint');
}

const PRODUCT_FAMILIES = [...new Set(PRODUCTS.map(p => p.family))].sort();
function familyLabel(family) {
  return family === 'SPEC EKO' ? 'SPEC EKO · Sơn dự án' : family;
}

function selectionLink(product, colorId) {
  const params = new URLSearchParams({ son: productId(product) });
  if (colorId && offersColor(product)) params.set('mau', colorId);
  return 'san-pham.html?' + params.toString();
}
