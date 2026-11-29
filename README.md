# Hán Việt Truyện AI

Website dịch tiểu thuyết tiếng Trung giản thể/phồn thể sang tiếng Việt. Giao diện chạy trên Chrome; API key được giữ ở biến môi trường phía máy chủ, không đặt trong trình duyệt.

## Chức năng
- 6 phong cách: Thuần Việt, Tiên hiệp, Huyền huyễn, Anime, Cổ đại, Sát nguyên tác.
- Chia văn bản dài thành đoạn, dịch tuần tự rồi ghép kết quả.
- Từ điển thuật ngữ riêng được đưa vào yêu cầu dịch.
- Thư viện tên truyện, lịch sử, so sánh nguyên văn/bản dịch, chỉnh sửa bản dịch, sao chép và xuất TXT.
- Lưu dữ liệu cá nhân trong localStorage của trình duyệt.

## Đưa website lên mạng bằng Cloudflare Pages
1. Tải và giải nén gói này.
2. Tạo một repository GitHub mới, tải toàn bộ các tệp trong thư mục này lên (giữ nguyên thư mục `functions/api/`).
3. Trên Cloudflare, vào **Workers & Pages → Create → Pages → Connect to Git** và chọn repository.
4. Framework preset: **None**. Build command để trống. Build output directory: `/`.
5. Trong **Settings → Variables and Secrets**, thêm secret `OPENAI_API_KEY` với API key của nhà cung cấp OpenAI.
6. (Tuỳ chọn) thêm `OPENAI_MODEL` và `OPENAI_BASE_URL` nếu dùng model/đầu API tương thích khác.
7. Deploy. Cloudflare cấp cho bạn một địa chỉ dạng `https://ten-du-an.pages.dev`.

## Chạy thử giao diện
Có thể mở `index.html` để xem bố cục, nhưng chức năng dịch cần chạy trên Cloudflare Pages để endpoint `/api/translate` hoạt động. Không nhập API key vào mã HTML hoặc chia sẻ key công khai.

Lưu ý: thư viện, từ điển và lịch sử được lưu trên trình duyệt hiện tại; chúng không tự đồng bộ giữa nhiều thiết bị. Bản đầu tiên chưa có tài khoản người dùng hoặc cơ sở dữ liệu đám mây.
