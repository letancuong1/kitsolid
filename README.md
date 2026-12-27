# KitSolid V9

KitSolid hỗ trợ lập bản vẽ từ cụm lắp SOLIDWORKS, kiểm tra hồ sơ, xếp phôi tấm và ống. Trợ lý AI hỗ trợ đọc bản vẽ và phân tích mô hình STL, OBJ.

## Tải cho Windows 64-bit

- [KitSolid Desktop 9.0.25](https://kitsyapp.com/download/KitSolid_V9_Setup.zip) đã bao gồm bộ cài Add-in 9.0.48.
- [Chỉ tải SOLIDWORKS Add-in 9.0.48](https://kitsyapp.com/download/KitSolid_V9_SOLIDWORKS_Addin_Setup.zip)
- [Xem mã SHA-256 của gói Desktop](https://github.com/letancuong1/kitsolid/releases/download/v9-desktop-9.0.25-addin-9.0.48/SHA256.txt)

Giải nén tệp ZIP và chạy bộ cài. Xem [hướng dẫn tiếng Việt](https://kitsyapp.com/huong-dan) hoặc [thực hành trên website](https://kitsyapp.com/thuc-hanh).

Kho công khai chứa website và các bản phát hành đã đóng gói. Mã nguồn ứng dụng Desktop và Add-in được quản lý riêng.

## Sửa website

- Nội dung nằm trong `site/`: hướng dẫn ở `site/content/guides.mjs`, trang chủ ở `site/pages/home.mjs`, số phiên bản và link tải ở `site/layout.mjs`.
- Sửa xong, chạy `node site/build.mjs` để tạo lại các trang HTML trong `docs/`, sitemap và danh sách trang được đếm lượt xem.
- Không sửa trực tiếp các tệp HTML trong `docs/`, vì lần dựng sau sẽ ghi đè.
- CSS, JavaScript, ảnh và giọng đọc nằm ở `docs/assets/`. Đổi các tệp này cũng cần dựng lại để trình duyệt tải bản mới.
