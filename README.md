# Dán Từ

Web học từ vựng tiếng Anh theo chủ đề, dành cho người Việt. Thuộc từ nào thì dán được sticker từ đó vào album.

- 6 level (A1 đến C2), 24 chủ đề, 2.400 từ (mỗi chủ đề 100), mỗi từ có một ảnh minh họa
- Mỗi từ luyện 3 cách: nhìn ảnh chọn từ, nghe chọn ảnh, viết lại từ
- Câu ví dụ và bài ngữ pháp (điền chỗ trống, xếp câu): ở mục riêng, lộ trình 71 bài từ A1 đến C1, dữ liệu trong `grammar.js`; câu ví dụ cho từ ở `sentences.js`
- Người học chọn level lúc đầu; level cao hơn khóa cho đến khi thuộc hết từ và học xong hết bài ngữ pháp của level đang mở (đang phát triển nên tạm mở hết: `LOCK_LEVELS` trong `app.js`)
- Mỗi ngày vào học được tặng 10 kim cương, thêm một người bạn được 25 viên (cả hai bên), học xong một bài mới tốn 1 viên, ôn lại miễn phí (số viên: `DAILY_GEMS`, `FRIEND_GEMS` trong `lesson.js`)
- Mỗi hồ sơ có mã riêng 12 ký tự để học tiếp ở máy khác và mã kết bạn 6 ký tự để đưa cho bạn bè. Tiến độ lưu trên máy và một bản ở D1 (cột `data` của bảng `users`)
- Mỗi chủ đề có một truyện ngắn 6 cảnh và 3 câu hỏi (`stories.js`), bấm vào từ gạch chân để xem thẻ từ, đọc miễn phí
- 4 giọng đọc: nam hoặc nữ, Anh Mỹ hoặc Anh Anh, phiên âm đổi theo giọng
- Không cần tài khoản hay mật khẩu: trình duyệt giữ tiến độ và gửi một bản lên máy chủ, trang quản lý chỉ thấy tên, avatar, level và số từ, số bài

## Chạy thử

Không cần cài gói hay build:

    python -m http.server 4200 --protocol HTTP/1.1

Mở http://localhost:4200. Kiểm tra dữ liệu và logic bài học: `npm test`.

## Trang quản lý

`/admin` cho biết có bao nhiêu người học, hôm nay ai học, mỗi người thuộc bao nhiêu từ. Trang này cần máy chủ Cloudflare (`worker/`, database D1), chạy bằng python thì không có.

Chạy trên máy: tạo file `.dev.vars` có dòng `ADMIN_KEY=mật-khẩu`, rồi

    npx wrangler d1 migrations apply dan-tu --local
    npx wrangler dev --port 4200 --assets .

Web học chạy trên GitHub Pages (nhánh `gh-pages`): https://nguyentuanduyntd.github.io/Practice_English_Vocabulary/. Cập nhật web: `git push origin main main:gh-pages`. Máy chủ đếm người học chạy riêng trên Cloudflare, địa chỉ ghi trong `api.js`.

Đưa máy chủ lên mạng:

    npx wrangler d1 create dan-tu        (lần đầu; chép database_id vào wrangler.toml)
    npx wrangler d1 migrations apply dan-tu --remote
    npx wrangler secret put ADMIN_KEY    (lần đầu; đặt mật khẩu dài, khó đoán)
    npx wrangler deploy

## Thêm từ

Thêm dòng vào `words.js` (mỗi chủ đề 100 từ), chạy `tools/stickers.py` để tạo ảnh và `tools/voices.py` để tạo giọng (cách chạy ghi ở đầu mỗi file), rồi `npm test`.

## Nguồn

- Hình: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), © Microsoft Corporation, giấy phép MIT (`img/LICENSE.txt`), đã thêm viền trắng
- Chữ: Grandstander và Nunito, giấy phép SIL OFL 1.1 (`fonts/`)
- Giọng đọc: tạo bằng [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), giấy phép Apache 2.0
