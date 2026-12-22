# Cách thêm bài học

Mỗi tệp trong thư mục này gọi `BHC.pack({...})` một hay nhiều lần. Một `pack` là một chương trên bản đồ môn học. Không cần sửa mã giao diện khi thêm bài.

```js
BHC.pack({id:'dongvat', sub:'kp', n:'Thế giới động vật', lv:1, k:'cards', les:[
 {n:'Thú rừng', e:'🦁', hi:'Trong rừng có nhiều con vật to khoẻ.',
  it:`🐘|Voi|Voi dùng vòi để hút nước.
🐯|Hổ|Hổ có bộ lông vằn.`,
  q:`Con nào có vòi dài?~🐘 Voi~🐯 Hổ|🐻 Gấu~Voi có chiếc vòi dài.`}
]});
```

| Mục | Ý nghĩa |
|---|---|
| `id` | mã chương, viết liền không dấu, không trùng |
| `sub` | môn: `tv` `toan` `anh` `kp` `lg` `kn` `tr` `st` |
| `lv` | mức: 1 (3–4 tuổi), 2 (5–6), 3 (6–7), 4 (7–8). Bài có thể ghi `lv` riêng |
| `k` | kiểu bài, xem bảng dưới |
| `np` | 1 = không tạo câu hỏi "đây là gì" từ các thẻ |
| `n`, `e`, `hi` | tên bài, hình đại diện, lời giới thiệu |
| `it` | thẻ học, mỗi dòng `hình\|tên\|điều cần nhớ` |
| `q` | câu hỏi, mỗi dòng `hỏi~đáp án đúng~sai 1\|sai 2~giải thích` |
| `g` | nhóm để xếp vào giỏ: `{'Tên nhóm':'vật 1\|vật 2\|vật 3'}` |
| `p`, `o` | truyện: các trang `nền\|hình\|lời kể` và trình tự sự việc |

Kiểu bài: `letter` chữ cái, `cluster` âm ghép, `tone` dấu thanh, `rime` vần, `cards` thẻ kiến thức, `read` đọc hiểu, `story` truyện, `en` tiếng Anh, `music` âm nhạc, `math` toán, `logic` tư duy, `paint` tô màu, `sketch` tập vẽ. Xem bài có sẵn cùng kiểu để theo mẫu.

**Không đổi `id` của chương và tên `n` của bài đã phát hành.** Tiến độ của bé lưu theo hai tên này. Muốn đổi tên hiển thị mà giữ tiến độ thì ghi thêm `id` là phần sau dấu chấm của mã cũ (ví dụ `thu-rung` trong `dongvat.thu-rung`).

Sau khi thêm bài, chạy:

```
node tools/check.js
```

Lệnh này tạo thử hàng nghìn câu hỏi và báo lỗi: thiếu dữ liệu, trùng đáp án, quá ít câu khác nhau, tính sai.

Tệp mới thì thêm vào hai chỗ: thẻ `<script>` trong `index.html` và danh sách trong `sw.js`.
