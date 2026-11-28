# DANG HONG CARDS — Admin Dashboard

GitHub Pages chỉ host giao diện tĩnh. Trang quản trị cần Supabase để đăng nhập, lưu card và ảnh.

## Bảo mật
Chỉ dùng Project URL và anon/public key trong config.js. Không bao giờ đưa service_role key vào website. Tắt public signups và chỉ tạo tài khoản admin do bạn kiểm soát.

## Thiết lập Supabase
1. Vào https://supabase.com/dashboard và tạo project.
2. Vào Project Settings → API, lấy Project URL và anon/public key.
3. Sửa config.js trên GitHub, điền hai giá trị đó; điền username Facebook Page vào messengerPage.
4. Mở Supabase → SQL Editor → New query; copy toàn bộ supabase-schema.sql trong repository và Run.
5. Trong Authentication settings, tắt public signups.
6. Vào Authentication → Users → Add user/Create user để tạo email và mật khẩu admin riêng.

## Upload lên GitHub
Upload toàn bộ file trong gói này vào thư mục gốc repository, ghi đè file trùng tên. Bao gồm admin.html, admin.css, admin.js, supabase-schema.sql và các file storefront đã cập nhật.

## Địa chỉ
Cửa hàng: https://dangduc0925-ai.github.io/dang-hong-cards/
Quản trị: https://dangduc0925-ai.github.io/dang-hong-cards/admin.html

Trang admin cho phép đăng nhập, thêm card, upload ảnh, sửa thông tin/giá/trạng thái và xóa card. Cửa hàng đọc sản phẩm từ Supabase. Đơn hàng lưu database và thanh toán online chưa được tích hợp; quy trình đặt mua hiện chuyển sang Messenger.
