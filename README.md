# Bánh chưng Mạnh Ninh

*Gói trọn hồn Việt, nâng tầm vị xưa*

Trang giới thiệu và nhận đặt bánh chưng Mạnh Ninh, làng nghề bánh chưng Bờ Đậu, Thái Nguyên.

- Điện thoại / Zalo: 0362.245.708
- Địa chỉ: JQV5+PPH, Quốc lộ 3, Vô Tranh, Thái Nguyên ([Google Maps](https://maps.app.goo.gl/gj6NJbxrLBc27ouY8))

## Cấu trúc

```
index.html      Nội dung trang
style.css       Giao diện
app.js          Thông tin cơ sở, sản phẩm, đặt hàng, hiệu ứng
logo.svg        Logo thương hiệu
.nojekyll       Để GitHub Pages phục vụ file nguyên trạng
images/         Ảnh bánh và ảnh chủ cơ sở
```

## Ảnh cần có trong thư mục `images/`

| Tên file | Nội dung |
|---|---|
| `IMG_8673.JPG` | Nồi bánh xếp kín |
| `IMG_8674.JPG` | Mâm bánh bên cành đào |
| `IMG_8675.JPG` | Bánh cắt 8 miếng, củ kiệu |
| `IMG_8676.JPG` | Miếng bánh thấy nhân |
| `IMG_8677.JPG` | Mẹt bánh (ảnh chính đầu trang) |
| `IMG_8678.JPG` | Bánh vuông xanh tươi |
| `IMG_8679.JPG` | Mẹt bánh nóng hổi |
| `IMG_8680.JPG` | Bánh vừa vớt còn khói |
| `chu-co-so.jpeg` | Ảnh chủ cơ sở |

Tên file phân biệt chữ hoa, chữ thường trên GitHub Pages.

## Sửa thông tin

Mở `app.js`, sửa khối `const SHOP = {` ở đầu file:

- `deadline`: ngày chốt đơn Tết (hiện trên dải đầu trang)
- `products`: giá, trọng lượng, kích thước, số người ăn; `priceText` của hai combo
- `reviews`: dán phản hồi thật của khách theo mẫu có sẵn trong file

## Xuất bản bằng GitHub Pages

Vào **Settings → Pages**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, rồi bấm **Save**.
