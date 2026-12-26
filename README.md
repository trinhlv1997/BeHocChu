# Trạng Nhí

Ứng dụng học cho bé 3–10 tuổi (tên cũ: Bé học chữ). Có 348 bài tương tác theo 8 môn (Tiếng Việt, Toán, Tiếng Anh, Khám phá, Tư duy, Kỹ năng sống, Truyện kể, Sáng tạo), mỗi bài đi qua 5 bước: làm quen, học, luyện tập, kiểm tra, phần thưởng. Ngoài ra còn lộ trình theo lớp gồm 84 bài giảng và 21 kì thi (mẫu giáo đến lớp 5), hành trình 25 màn qua 5 cảnh, bảng chữ cái có giọng đọc, tìm chữ, tập viết, ghép chữ, toán, câu đố vui phòng thi Toán, Tiếng Việt, Tiếng Anh lớp 1–5 và thi đấu qua mạng bằng mã phòng (không cần tài khoản).

- Trang tĩnh, mở `index.html` là chạy.
- Thi đấu dùng [PeerJS](https://peerjs.com/) (MIT, file `peerjs.min.js`) với máy chủ kết nối công cộng miễn phí của PeerJS.
- Giọng đọc đều do máy tạo, không phải người thật đọc. `audio/*.mp3` (chữ cái, từ mẫu) tạo bằng ElevenLabs. `audio/v/*.mp3`: phần tiếng Việt (bài học, truyện, câu hỏi) tạo bằng [VieNeu-TTS v3 Turbo](https://github.com/pnnbao97/VieNeu-TTS), giọng Ngọc Huyền (Apache 2.0); phần tiếng Anh tạo bằng [Supertonic 3](https://github.com/supertone-inc/supertonic) (mô hình theo giấy phép OpenRAIL-M). Mỗi câu được máy nhận dạng tiếng nói nghe lại, chỉ giữ bản nghe ra đúng lời.
- `content/giong.js`: danh sách câu đã có bản thu. Mã tính từ chính lời đọc, nên sửa lời thì câu đó chuyển sang giọng của máy cho tới khi thu lại. Muốn thay bản thu mà giữ nguyên lời thì đổi tên kho `giong-1` trong `sw.js`.
- `questions.js`: bộ tạo câu hỏi 5 cấp. `scenes.js`: 5 cảnh vẽ bằng SVG.
- `lessons.js`: bài giảng và câu hỏi theo từng khối, mỗi khối 12 bài.
- Trang chủ tự xếp việc mỗi ngày: ôn bài đến hạn (1, 3, 7, 14, 30 ngày), học bài mới, chơi một màn.
- `Phụ huynh`: báo cáo, đổi lớp, giới hạn giờ học, sao lưu và khôi phục. Dữ liệu chỉ nằm trong trình duyệt.
- `sw.js`, `manifest.webmanifest`: chạy ngoại tuyến và cài lên màn hình chính. Thêm tệp mới thì thêm vào danh sách trong `sw.js` và tăng số phiên bản `bhc-v…`.
- `fonts/`: phông Baloo 2 (SIL Open Font License 1.1).

## Phần học theo môn

- `content/*.js`: nội dung bài học, tách khỏi giao diện. Cách thêm bài: [content/README.md](content/README.md).
- `js/registry.js` danh sách môn và mức. `js/qgen.js` tạo câu hỏi từ nội dung. `js/logic.js` câu tư duy, tranh tô màu, tranh tập vẽ. `js/sound.js` nhạc cụ do máy tạo. `js/play.js` các khung câu hỏi. `js/games.js` tám trò chơi: cho thú ăn, đi chợ, tìm từ ẩn, robot tìm sao, nhớ nhạc, tinh mắt, cờ ca-rô, ô ăn quan. `js/world.js` bản đồ môn, bài học, ôn tập, trò chơi, thành tích, báo cáo. `css/world.css` giao diện.
- Ôn tập: câu trả lời sai được ghi theo từng kiến thức, hỏi lại từ ngày hôm sau cho tới khi trả lời đúng đủ số lần. Bài đã học được nhắc lại sau 1, 3, 7, 14, 30 ngày.
- `js/doan.js`: hai trò Đoán quốc gia và Đoán cầu thủ, mỗi trò 10 mức. Dữ liệu ở `content/nuoc.js`. `content/co.js` chứa lá cờ từ [flag-icons](https://github.com/lipis/flag-icons) (giấy phép MIT, © Panayiotis Lipiridis) và hình đất nước từ Natural Earth (phạm vi công cộng). Phần cầu thủ chỉ dùng tên và thông tin công khai; hình kiểu huy hiệu vẽ bằng mã trong `js/mat.js`, không dùng ảnh hay logo.

## Phòng thi và Tiếng Anh lớp 1–5

- `js/thi.js` ra đề, chấm, phân loại. Mỗi bài 20 câu: 10 dễ, 5 trung bình, 5 khó. `content/de-thi.js` ngân hàng Toán và Tiếng Việt.
- `content/ta-thi.js` Tiếng Anh: 40 chủ đề (mỗi lớp 8), 320 từ, 160 mẫu câu, 240 câu khó, 40 bài đọc. Từ đó sinh ra bài tập theo chủ đề (chữa ngay từng câu) và đề thi theo kì (nộp bài mới chấm).
- Sửa ngân hàng thì chạy `node tools/check-thi.js`, phải ra `0 lỗi`.

## Truyện trước khi ngủ

- `content/ngu.js` lời truyện, `audio/t/*.mp3` mỗi truyện một tệp, `content/ngu-gio.js` độ dài và mốc từng đoạn, `js/bed.js` màn hình nghe. Đổi lời thì thu lại tệp và cập nhật mốc. Thay tệp thì tăng số `?v=` trong `js/bed.js` và `sw.js`. Truyện có nhiều vai, đều là giọng VieNeu-TTS: Ngọc Linh kể, Trúc Ly làm các bé, Ngọc Huyền làm mẹ, Quỳnh Anh làm trăng, mây và bà, Thiện Minh làm các bác.

## Phát hành bản mới

1. Sửa hoặc thêm bài, chạy `node tools/check.js`, phải ra `0 lỗi`.
2. Mở `sw.js`, tăng số trong `bhc-v26` lên một đơn vị.
3. Đẩy lên nhánh `main`. GitHub Pages tự cập nhật sau một, hai phút.
4. Máy đã cài sẽ nhận bản mới ở lần mở có mạng. Tiến độ của bé nằm trong trình duyệt nên không mất.
