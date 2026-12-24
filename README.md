# Dán Từ

Web học từ vựng tiếng Anh theo chủ đề, dành cho người Việt. Thuộc từ nào thì dán được sticker từ đó vào album.

- 6 level (A1 đến C2), 24 chủ đề, 192 từ, mỗi từ có một ảnh minh họa
- Mỗi từ luyện 3 cách: nhìn ảnh chọn từ, nghe chọn ảnh, viết lại từ
- Tên, avatar và tiến độ lưu trong trình duyệt, không cần tài khoản

## Chạy thử

Không cần cài gói hay build:

    python -m http.server 4200

Mở http://localhost:4200. Kiểm tra dữ liệu và logic bài học: `npm test`.

## Thêm từ

Thêm dòng vào `words.js` (mỗi chủ đề 8 từ), chạy `tools/stickers.py` để tạo ảnh (cách chạy ghi ở đầu file), rồi `npm test`.

## Nguồn

- Hình: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), © Microsoft Corporation, giấy phép MIT (`img/LICENSE.txt`), đã thêm viền trắng
- Chữ: Grandstander và Nunito, giấy phép SIL OFL 1.1 (`fonts/`)
- Giọng đọc: giọng tiếng Anh có sẵn trên máy người học (Web Speech API)
