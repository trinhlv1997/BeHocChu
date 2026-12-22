# Bé học chữ

Ứng dụng học Tiếng Việt và Toán cho bé 4–10 tuổi: lộ trình 84 bài giảng và 21 kì thi (mẫu giáo đến lớp 5), hành trình 25 màn qua 5 cảnh, bảng chữ cái có giọng đọc, tìm chữ, tập viết, ghép chữ, toán, câu đố vui và thi đấu qua mạng bằng mã phòng (không cần tài khoản).

- Trang tĩnh, mở `index.html` là chạy.
- Thi đấu dùng [PeerJS](https://peerjs.com/) (MIT, file `peerjs.min.js`) với máy chủ kết nối công cộng miễn phí của PeerJS.
- Giọng đọc trong thư mục `audio/` được tạo bằng giọng AI (ElevenLabs).
- `questions.js`: bộ tạo câu hỏi 5 cấp. `scenes.js`: 5 cảnh vẽ bằng SVG.
- `lessons.js`: bài giảng và câu hỏi theo từng khối, mỗi khối 12 bài.
- Trang `Hôm nay` tự xếp việc mỗi ngày: ôn bài đến hạn (1, 3, 7, 14, 30 ngày), học bài mới, chơi một màn.
- `Phụ huynh`: báo cáo, đổi lớp, giới hạn giờ học, sao lưu và khôi phục. Dữ liệu chỉ nằm trong trình duyệt.
- `sw.js`, `manifest.webmanifest`: chạy ngoại tuyến và cài lên màn hình chính. Thêm tệp mới thì thêm vào danh sách trong `sw.js` và tăng số phiên bản `bhc-v…`.
- `fonts/`: phông Baloo 2 (SIL Open Font License 1.1).
