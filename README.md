# DANG HONG CARDS — GitHub Pages

Website trưng bày và nhận yêu cầu mua football trading cards. Giao diện minimalist trắng–đen, giá VND, liên hệ qua Facebook Messenger.

## Cấu hình trước khi đăng
Mở `config.js` và thay `messengerPage` bằng username hoặc Page ID Facebook của shop.
Ví dụ: `messengerPage: "danghongcards"` sẽ mở `https://m.me/danghongcards`.

Lưu ý: Messenger không hỗ trợ điền sẵn nội dung tin nhắn ổn định trên mọi thiết bị. Khi khách gửi đơn, website sẽ cố gắng copy nội dung đơn vào clipboard rồi mở Messenger. Khách chỉ cần dán nội dung vào cuộc trò chuyện.

## Thêm card
1. Đặt ảnh vào `assets/cards/`, ví dụ `assets/cards/hoang-duc.jpg`.
2. Mở `cards.js`, thêm object theo mẫu:

```js
{
  id: "DH007",
  name: "Hoàng Đức",
  subtitle: "Vietnam National Team · Limited",
  category: "LIMITED EDITION",
  price: 250000,
  status: "available",
  condition: "Mint",
  image: "assets/cards/hoang-duc.jpg",
  featured: true
}
```

`price` là số tiền VND. Trạng thái: `available`, `reserved`, `sold`.
Có thể thêm 100 card hoặc nhiều hơn. Nên tối ưu ảnh JPG/WebP khoảng 300–700 KB mỗi ảnh.

## Đưa lên GitHub Pages
1. Tạo repository mới trên GitHub, ví dụ `dang-hong-cards`.
2. Upload toàn bộ nội dung thư mục này lên repository, để `index.html` ở thư mục gốc.
3. Mở **Settings → Pages**.
4. Chọn **Deploy from a branch**, branch `main`, folder `/ (root)`, rồi Save.
5. Đợi GitHub deploy. Website có dạng `https://TEN-USER.github.io/dang-hong-cards/`.

## Cách hoạt động / giới hạn
- Tìm kiếm, lọc trạng thái, sắp xếp giá, giỏ hàng chạy trực tiếp trên trình duyệt.
- Đặt hàng mở Messenger shop và copy nội dung đơn (nếu trình duyệt cho phép).
- GitHub Pages là hosting tĩnh: không tự lưu đơn, không tự đồng bộ tồn kho, không xử lý thanh toán online. Cần xác nhận đơn, phí ship và thanh toán qua trao đổi với khách.
- Quản lý sản phẩm bằng cách sửa `cards.js`, thêm ảnh và commit lên GitHub.
