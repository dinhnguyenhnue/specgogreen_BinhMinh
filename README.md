# Sơn SPEC GO GREEN — Đại lý Bình Minh

Landing page giới thiệu dòng sơn **SPEC GO GREEN** và **Trung tâm phối và pha màu sơn tự động Bình Minh** tại Nghệ An.

## Thông tin đại lý
- **Chủ hộ kinh doanh:** Minh Bình
- **SĐT / Zalo:** `0913 275 122` (`0913275122`)
- **Địa chỉ:** SN 36, Ngõ 33, Nguyễn Thái Học, Phường Thành Vinh, tỉnh Nghệ An

## Cấu trúc dự án
- `index.html` — Cấu trúc landing page chuẩn SEO & responsive
- `san-pham.html` — Trang chọn sản phẩm, thử gam màu tham khảo và sao chép yêu cầu hỏi giá qua Zalo
- `catalog.js` — Dữ liệu sản phẩm và gam màu dùng chung cho hai trang
- `studio.js`, `studio.css` — Bộ chọn sơn và giao diện trang sản phẩm
- `styles.css` — Giao diện phong cách kiến trúc xanh hiện đại (`spec.vn` eco palette + MotionSites hero)
- `app.js` — Bộ thử phối màu, bộ lọc theo dòng và hạng mục, công cụ dự toán sơn.
- `assets/` — Ảnh cửa hàng, logo và ảnh bao bì cho các sản phẩm trong danh mục.

## Phạm vi danh mục

Đối chiếu ngày 04/12/2026 với [danh mục chính thức của SPEC](https://spec.vn/san-pham/) và hai trang của API công khai `/wp-json/wc/store/v1/products?per_page=100`. Có 138 sản phẩm thuộc 8 dòng, trong đó GO GREEN có 21 sản phẩm. Danh mục gồm cả sơn, bột trét và vật liệu phụ trợ. Bình Minh xác nhận tình trạng hàng, màu pha và giá khi khách liên hệ.

## Xem trực tiếp
Mở `index.html` bằng trình duyệt hoặc chạy server tĩnh bất kỳ:
```bash
python -m http.server 8080
```
