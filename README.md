# Bé học chữ

Ứng dụng học cho bé 3–10 tuổi. Có 348 bài tương tác theo 8 môn (Tiếng Việt, Toán, Tiếng Anh, Khám phá, Tư duy, Kỹ năng sống, Truyện kể, Sáng tạo), mỗi bài đi qua 5 bước: làm quen, học, luyện tập, kiểm tra, phần thưởng. Ngoài ra còn lộ trình theo lớp gồm 84 bài giảng và 21 kì thi (mẫu giáo đến lớp 5), hành trình 25 màn qua 5 cảnh, bảng chữ cái có giọng đọc, tìm chữ, tập viết, ghép chữ, toán, câu đố vui và thi đấu qua mạng bằng mã phòng (không cần tài khoản).

- Trang tĩnh, mở `index.html` là chạy.
- Thi đấu dùng [PeerJS](https://peerjs.com/) (MIT, file `peerjs.min.js`) với máy chủ kết nối công cộng miễn phí của PeerJS.
- Giọng đọc trong thư mục `audio/` được tạo bằng giọng AI (ElevenLabs).
- `questions.js`: bộ tạo câu hỏi 5 cấp. `scenes.js`: 5 cảnh vẽ bằng SVG.
- `lessons.js`: bài giảng và câu hỏi theo từng khối, mỗi khối 12 bài.
- Trang chủ tự xếp việc mỗi ngày: ôn bài đến hạn (1, 3, 7, 14, 30 ngày), học bài mới, chơi một màn.
- `Phụ huynh`: báo cáo, đổi lớp, giới hạn giờ học, sao lưu và khôi phục. Dữ liệu chỉ nằm trong trình duyệt.
- `sw.js`, `manifest.webmanifest`: chạy ngoại tuyến và cài lên màn hình chính. Thêm tệp mới thì thêm vào danh sách trong `sw.js` và tăng số phiên bản `bhc-v…`.
- `fonts/`: phông Baloo 2 (SIL Open Font License 1.1).

## Phần học theo môn

- `content/*.js`: nội dung bài học, tách khỏi giao diện. Cách thêm bài: [content/README.md](content/README.md).
- `js/registry.js` danh sách môn và mức. `js/qgen.js` tạo câu hỏi từ nội dung. `js/logic.js` câu tư duy, tranh tô màu, tranh tập vẽ. `js/sound.js` nhạc cụ do máy tạo. `js/play.js` các khung câu hỏi. `js/world.js` bản đồ môn, bài học, ôn tập, trò chơi, thành tích, báo cáo. `css/world.css` giao diện.
- Ôn tập: câu trả lời sai được ghi theo từng kiến thức, hỏi lại từ ngày hôm sau cho tới khi trả lời đúng đủ số lần. Bài đã học được nhắc lại sau 1, 3, 7, 14, 30 ngày.

## Phát hành bản mới

1. Sửa hoặc thêm bài, chạy `node tools/check.js`, phải ra `0 lỗi`.
2. Mở `sw.js`, tăng số trong `bhc-v4` lên một đơn vị.
3. Đẩy lên nhánh `main`. GitHub Pages tự cập nhật sau một, hai phút.
4. Máy đã cài sẽ nhận bản mới ở lần mở có mạng. Tiến độ của bé nằm trong trình duyệt nên không mất.
