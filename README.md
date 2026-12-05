# BM&H Publishing — Game Studio Website

## Deploy on GitHub Pages
- Giải nén ZIP, upload các file và thư mục bên trong (không upload nguyên ZIP) vào thư mục gốc repository `tanlocle0495/tanlocle0495.github.io`.
- Nếu đã có website, thay `index.html`, `sitemap.xml`, `README.md` và thêm `assets/`, `games/`, `privacy/`, `terms/`, `.nojekyll`. Không xóa app-ads.txt thật nếu đã có.
- Settings > Pages > Deploy from a branch > main > /(root) > Save nếu chưa bật Pages.
- Kiểm tra `/`, `/games/checkers/`, `/games/zigvane/` sau khi deploy.

## Cập nhật thông tin (assets/site.js)
- `primaryEmail` là email chính. Điền `supportEmail` khi có email phụ công khai.
- Với từng game, điền `googlePlay` và `appStore` bằng link public thực tế. Link trống sẽ không tạo nút tải giả.
- Thêm ảnh thật vào `assets/screenshots/<game>/`, rồi thêm mục `{ src: '/assets/screenshots/<game>/home.webp', alt: 'Home screen' }` vào mảng `screenshots` tương ứng. Gallery tự hiện khi có ảnh.
- Sửa tính năng, hướng dẫn, mô tả trực tiếp tại `games/<game>/index.html`. Khi thêm game, cập nhật trang chủ, cấu hình và sitemap.

## Lưu ý trước khi public
- Privacy Policy ở `/privacy/`, Terms of Use ở `/terms/`, cả hai ghi AppLovin MAX và áp dụng cho Checkers và Zigvane. Khi đổi SDK hoặc thêm game, sửa hai trang này. Chính sách trong app và bản Notion vẫn ghi AdMob: sửa khi gắn AppLovin, và trên Play Console dùng `https://tanlocle0495.github.io/privacy/`.
- Kiểm tra thông tin 10 variants, 18 AI levels, daily puzzles và offline play khớp bản game phát hành.
- SVG là hình minh họa, không phải ảnh chụp màn hình game. Gallery ẩn đến khi có ảnh thực tế.
- Chưa có `app-ads.txt`: tài khoản AdMob cũ (`pub-3995162087735862`) đã bị xóa. Khi có tài khoản mạng quảng cáo mới, lấy đúng các dòng app-ads.txt từ dashboard của mạng đó và tạo file `app-ads.txt` ở thư mục gốc. Mục Website trên Play Console phải là `https://tanlocle0495.github.io`.
- Không cần backend, npm, hoặc bước build. Website sử dụng đường dẫn tuyệt đối từ gốc domain GitHub Pages đã dự kiến.
