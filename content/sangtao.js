// Âm nhạc và mĩ thuật. snd = tên âm thanh do máy tạo trong js/sound.js
BHC.pack({id:'nhac',sub:'st',n:'Âm nhạc',lv:1,k:'music',les:[
{n:'Nhạc cụ quen thuộc',e:'🎹',hi:'Chạm để nghe tiếng từng nhạc cụ nhé!',it:`🎹|Đàn piano|Có nhiều phím trắng và đen.|piano
🥁|Trống|Gõ bằng dùi, kêu tùng tùng.|drum
🎸|Đàn ghi ta|Có sáu dây, gảy bằng tay.|guitar
🔔|Chuông|Kêu vang và ngân dài.|bell
🪈|Sáo|Thổi hơi vào lỗ sáo.|flute`,q:`Nhạc cụ nào phải gõ?~🥁 Trống~🪈 Sáo|🎸 Đàn ghi ta~Gõ dùi lên mặt trống.
Nhạc cụ nào phải thổi?~🪈 Sáo~🎹 Đàn piano|🥁 Trống~Thổi hơi vào sáo.
Nhạc cụ nào có dây?~🎸 Đàn ghi ta~🥁 Trống|🪈 Sáo~Gảy dây đàn để phát ra tiếng.
Nhạc cụ nào có phím trắng và đen?~🎹 Đàn piano~🔔 Chuông|🎸 Đàn ghi ta~Đàn piano có 88 phím.`},
{n:'Cao – thấp, to – nhỏ',e:'🎵',hi:'Tiếng chim cao, tiếng trống thấp. Lắng nghe nhé!',it:`🐦|Âm cao|Như tiếng chim hót.|high
🐘|Âm thấp|Như tiếng voi bước.|low
📢|Âm to|Khi gõ mạnh.|loud
🤫|Âm nhỏ|Khi gõ nhẹ.|soft`,g:['hl','ls'],q:`Tiếng nào cao hơn?~🐦 Chim hót~🥁 Trống lớn|⛈️ Sấm~Vật nhỏ thường cho âm cao.
Trong thư viện, em nói thế nào?~Nhỏ nhẹ~Thật to|Hét lên~Để mọi người đọc sách.`},
{n:'Nhanh – chậm và nhịp',lv:2,e:'👏',hi:'Vỗ tay theo nhịp: một, hai, một, hai.',it:`🐇|Nhanh|Nhịp dồn dập như thỏ chạy.|fast
🐢|Chậm|Nhịp thong thả như rùa đi.|slow
👏|Nhịp hai|MẠNH nhẹ, MẠNH nhẹ.|beat2
💃|Nhịp ba|MẠNH nhẹ nhẹ, MẠNH nhẹ nhẹ.|beat3`,g:['fs','beats'],q:`Bài hát ru thường thế nào?~Chậm, êm~Nhanh, to|Không có nhịp~Để em bé dễ ngủ.
Nhạc để nhảy múa thường thế nào?~Nhanh, vui~Rất chậm|Không có tiếng~Nhịp nhanh làm ta muốn nhún nhảy.`},
{n:'Đồ Rê Mi',lv:2,e:'🎼',hi:'Bảy nốt nhạc: Đồ, Rê, Mi, Pha, Son, La, Si.',it:`🟥|Đồ|Nốt đầu tiên.|n0
🟧|Rê|Cao hơn Đồ một bậc.|n1
🟨|Mi|Cao hơn Rê.|n2
🟩|Pha|Đứng giữa.|n3
🟦|Son|Cao hơn Pha.|n4`,g:['updown','note'],np:1,q:`Sau nốt Đồ là nốt gì?~Rê~Si|La~Đồ, Rê, Mi.
Có mấy nốt nhạc cơ bản?~7~3|10~Đồ, Rê, Mi, Pha, Son, La, Si.
Nốt nào đứng giữa Rê và Pha?~Mi~Đồ|Son~Rê, Mi, Pha.`,o:'Đồ/Rê/Mi/Pha/Son'},
{n:'Nhạc cụ dân tộc',lv:3,e:'🪕',hi:'Nước ta có nhiều nhạc cụ truyền thống rất hay.',np:1,it:`🪕|Đàn bầu|Chỉ có một dây.|guitar
🎋|Đàn t’rưng|Làm từ ống tre, của Tây Nguyên.|wood
🔔|Cồng chiêng|Làm bằng đồng, tiếng ngân vang.|gong
🪈|Sáo trúc|Làm từ thân trúc.|flute
🥁|Trống cơm|Trống nhỏ đeo trước bụng.|drum`,q:`Đàn bầu có mấy dây?~1 dây~6 dây|16 dây~Vì thế còn gọi là độc huyền cầm.
Đàn t’rưng làm bằng gì?~Ống tre, nứa~Sắt|Thuỷ tinh~Gõ vào ống tre dài ngắn khác nhau.
Cồng chiêng làm bằng gì?~Đồng~Gỗ|Vải~Tiếng đồng ngân rất vang.
Sáo trúc phát ra tiếng nhờ gì?~Thổi hơi~Gảy dây|Gõ dùi~Hơi thổi làm không khí trong ống rung.`}]});

BHC.pack({id:'mau',sub:'st',n:'Màu sắc và hình khối',lv:1,k:'cards',les:[
{n:'Gọi tên màu sắc',e:'🌈',hi:'Quanh em có bao nhiêu là màu!',it:`🔴|Màu đỏ|Quả ớt, lá cờ.
🟡|Màu vàng|Quả chuối, hoa mai.
🔵|Màu xanh dương|Bầu trời, mặt biển.
🟢|Màu xanh lá|Lá cây, bãi cỏ.
🟣|Màu tím|Hoa cà, quả nho.
🟠|Màu cam|Quả cam, củ cà rốt.`,q:`Lá cây thường có màu gì?~🟢 Xanh lá~🔴 Đỏ|🟣 Tím~Chất diệp lục làm lá xanh.
Quả chuối chín màu gì?~🟡 Vàng~🔵 Xanh dương|🟣 Tím~Chuối chín vỏ vàng.
Củ cà rốt màu gì?~🟠 Cam~🟢 Xanh lá|🔵 Xanh dương~Cà rốt màu cam.
Bầu trời quang mây màu gì?~🔵 Xanh dương~🟠 Cam|🟡 Vàng~Ban ngày trời xanh.`,g:{'Màu đỏ':'🍎 Táo|🍓 Dâu|🌶️ Ớt|🍒 Anh đào','Màu vàng':'🍌 Chuối|🍋 Chanh vàng|🐥 Vịt con|🌻 Hướng dương'}},
{n:'Pha màu kì diệu',lv:2,e:'🎨',np:1,hi:'Trộn hai màu, em được một màu mới!',it:`🟢|Vàng + xanh dương|Ra màu xanh lá.
🟠|Đỏ + vàng|Ra màu cam.
🟣|Đỏ + xanh dương|Ra màu tím.
🌸|Đỏ + trắng|Ra màu hồng.`,q:`🔴 + 🟡 = ?~🟠 Cam~🟢 Xanh lá|🟣 Tím~Đỏ trộn vàng ra cam.
🔵 + 🟡 = ?~🟢 Xanh lá~🟠 Cam|🟣 Tím~Xanh dương trộn vàng ra xanh lá.
🔴 + 🔵 = ?~🟣 Tím~🟢 Xanh lá|🟠 Cam~Đỏ trộn xanh dương ra tím.
🔴 + ⚪ = ?~🌸 Hồng~⚫ Đen|🟡 Vàng~Thêm trắng thì màu nhạt đi.
Ba màu cơ bản để pha là gì?~Đỏ, vàng, xanh dương~Đen, trắng, xám|Cam, tím, hồng~Từ ba màu này pha ra nhiều màu khác.`,p:'🔴 + 🟡=🟠;🔵 + 🟡=🟢;🔴 + 🔵=🟣;🔴 + ⚪=🌸'},
{n:'Màu nóng, màu lạnh',lv:3,e:'🔥',np:1,hi:'Màu nóng gợi cảm giác ấm, màu lạnh gợi cảm giác mát.',it:`🔥|Màu nóng|Đỏ, cam, vàng như lửa, như nắng.
🧊|Màu lạnh|Xanh dương, xanh lá, tím như nước, như rừng.
🌅|Cảnh hoàng hôn|Dùng nhiều đỏ, cam, vàng cho rực rỡ.
🌊|Cảnh biển|Dùng nhiều xanh dương cho mát mắt.`,q:`Màu nào là màu nóng?~🔴 Đỏ~🔵 Xanh dương|🟢 Xanh lá~Đỏ gợi nhớ lửa.
Vẽ cảnh biển mát, em dùng nhiều màu nào?~🔵 Xanh dương~🔴 Đỏ|🟠 Cam~Màu lạnh gợi cảm giác mát.
Vẽ hoàng hôn rực rỡ, em dùng màu nào?~🟠 Cam~🔵 Xanh dương|⚪ Trắng~Hoàng hôn có đỏ, cam, vàng.`,g:{'Màu nóng':'🔴 Đỏ|🟠 Cam|🟡 Vàng','Màu lạnh':'🔵 Xanh dương|🟢 Xanh lá|🟣 Tím'}},
{n:'Vẽ từ những hình đơn giản',lv:2,e:'✏️',np:1,hi:'Hình tròn, hình vuông ghép lại thành bức tranh.',it:`🏠|Ngôi nhà|Hình vuông và hình tam giác.
🚗|Ô tô|Hình chữ nhật và hai hình tròn.
⛄|Người tuyết|Hai, ba hình tròn chồng lên nhau.
🌞|Mặt trời|Hình tròn và các tia thẳng.`,q:`Vẽ mái nhà bằng hình gì?~Hình tam giác~Hình tròn|Hình bầu dục~Mái nhà nhọn.
Vẽ bánh xe bằng hình gì?~Hình tròn~Hình vuông|Hình tam giác~Bánh xe tròn mới lăn được.
Vẽ người tuyết bằng hình gì?~Các hình tròn~Các hình vuông|Các tam giác~Hình tròn chồng lên nhau.
Vẽ cánh cửa bằng hình gì?~Hình chữ nhật~Hình tròn|Hình tam giác~Cửa cao và hẹp.`}]});
