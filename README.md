# Bánh chưng Mạnh Ninh

*Gói trọn hồn Việt, nâng tầm vị xưa*

Trang giới thiệu và nhận đặt bánh chưng Mạnh Ninh, làng nghề bánh chưng Bờ Đậu, Thái Nguyên.

- Điện thoại / Zalo: 0362.245.708
- Địa chỉ: JQV5+PPH, Quốc lộ 3, Vô Tranh, Thái Nguyên ([Google Maps](https://maps.app.goo.gl/gj6NJbxrLBc27ouY8))

## Cấu trúc

```
index.html      Nội dung trang (tiếng Việt)
en.html         Nội dung trang (tiếng Anh)
style.css       Giao diện
app.js          Thông tin cơ sở, sản phẩm, đặt hàng, hiệu ứng (dùng chung cho cả hai trang)
logo.svg        Logo thương hiệu
images/         Ảnh bánh, ảnh chủ cơ sở, video gói bánh
```

## Ảnh cần có trong thư mục `images/`

| Tên file | Nội dung |
|---|---|
| `IMG_8673.JPG` | Nồi bánh xếp kín |
| `IMG_8674.JPG` | Mâm bánh bên cành đào |
| `IMG_8675.JPG` | Bánh cắt 8 miếng, củ kiệu |
| `IMG_8676.JPG` | Miếng bánh thấy nhân (ảnh chính đầu trang, ảnh chia sẻ mạng xã hội) |
| `IMG_8679.JPG` | Mẹt bánh nóng hổi |
| `IMG_8680.JPG` | Bánh vừa vớt còn khói |
| `banh-nho-cat.jpg` | Bánh cỡ nhỏ cắt miếng (thẻ sản phẩm) |
| `banh-vua-cat.jpg` | Bánh cỡ vừa cắt miếng (thẻ sản phẩm) |
| `combo-5-banh.jpg` | Combo biếu 5 bánh |
| `combo-10-banh.jpg` | Combo biếu 10 bánh |
| `banh-cat-mam-tet.jpg` | Bánh cắt bày mâm Tết bên cành đào |
| `nguyen-lieu.jpg` | Nguyên liệu gói bánh |
| `goi-banh.mp4` | Video gói bánh |
| `chu-co-so.jpeg` | Ảnh chủ cơ sở |

Tên file phân biệt chữ hoa, chữ thường khi xuất bản.

## Sửa thông tin

Mở `app.js`, sửa khối `const SHOP = {` ở đầu file:

- `tetDate`: ngày mùng 1 Tết (dạng `yyyy-mm-dd`), dùng cho đếm ngược và lời nhắc ngày nhận
- `deadline` (và `en.deadline` cho trang tiếng Anh): ngày chốt đơn Tết, hiện trên dải chữ chạy đầu trang và trong mục Hỏi đáp

Mỗi năm chỉ cần sửa `tetDate` và `deadline` (cả vi và en). Khoảng ngày nhận cần gọi xác nhận trước (sau 28 Tết đến hết mùng 7, tức `tetDate` − 2 ngày đến `tetDate` + 6 ngày) được tính tự động từ `tetDate`.
- `products`: giá, trọng lượng, kích thước, số người ăn; `priceText` của hai combo
- `reviews`: dán phản hồi thật của khách theo mẫu có sẵn trong file

**Lưu ý khi đổi giá:** hai chỗ sau không lấy từ `app.js`, phải sửa tay:

- Thẻ `<meta property="og:description">` trong `index.html` và `en.html` (đang ghi "từ 50.000đ" / "from just 50,000 VND")
- `"priceRange"` trong khối `<script type="application/ld+json">` của `index.html` (đang ghi "50.000đ – 70.000đ") và `en.html` (đang ghi "50,000 – 70,000 VND")

## Xuất bản

Trang được xuất bản bằng **Cloudflare Pages** tại https://banh-chung-manh-ninh.pages.dev, lấy từ nhánh `main` của kho GitHub này. Không cần bước build (thư mục xuất bản là thư mục gốc); mỗi lần đẩy lên `main` Cloudflare tự cập nhật trang.
