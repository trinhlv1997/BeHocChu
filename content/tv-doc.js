// Chính tả, từ và câu, đọc hiểu
// q: mỗi dòng "câu hỏi~đáp án đúng~sai|sai~giải thích"
BHC.pack({id:'chinhta',sub:'tv',n:'Chính tả',lv:3,k:'cards',np:1,les:[
{n:'Viết c, k hay q',e:'✏️',hi:'Ba chữ c, k, q cùng đọc là cờ. Chữ đứng sau sẽ cho biết phải viết chữ nào.',it:`🔑|k|Viết k khi đứng trước e, ê, i: kẹo, kê, kim.
🎁|q|Chữ q luôn đi cùng u: quà, quê, quả.
🐟|c|Các trường hợp còn lại viết c: cá, cô, cũ.`,q:`Chọn từ viết đúng~cái kéo~cái céo|cái qéo~Trước e viết k.
Chọn từ viết đúng~con cua~con kua|con qua~Trước u viết c.
Chọn từ viết đúng~quả cam~cuả cam|quả kam~Chữ q đi cùng u, trước a viết c.
Chọn từ viết đúng~kì nghỉ~cì nghỉ|qì nghỉ~Trước i viết k.
Chọn từ viết đúng~cây cầu~kây cầu|cây kầu~Trước â viết c.
Điền chữ: …ể chuyện~k~c|q~Trước ê viết k: kể.
Điền chữ: …ô giáo~c~k|q~Trước ô viết c: cô.
Điền chữ: tổ …uốc~q~k|c~Quốc viết với qu.`,g:{'Viết c':'cá|cỏ|cũ|cân|cơm','Viết k':'kẹo|kim|kê|kiến|kem'}},
{n:'Viết g hay gh',e:'🪑',hi:'g và gh cùng đọc là gờ. Gặp e, ê, i thì viết gh.',it:`🪑|gh|Viết gh trước e, ê, i: ghế, ghi, ghé.
🐔|g|Viết g trước các chữ khác: gà, gỗ, gấu.`,q:`Chọn từ viết đúng~bàn ghế~bàn gế|bàn gé~Trước ê viết gh.
Chọn từ viết đúng~con gà~con ghà|con gha~Trước a viết g.
Chọn từ viết đúng~ghi nhớ~gi nhớ|gy nhớ~Trước i viết gh.
Chọn từ viết đúng~gỗ lim~ghỗ lim|gho lim~Trước ô viết g.
Điền vào chỗ trống: …é thăm bà~gh~g|ng~Trước e viết gh: ghé.
Điền vào chỗ trống: …ần nhà~g~gh|ngh~Trước â viết g: gần.
Điền vào chỗ trống: xuồng …e~gh~g|ngh~Trước e viết gh: ghe.`,g:{'Viết g':'gà|gỗ|gạo|gương|gấu','Viết gh':'ghế|ghi|ghé|ghe|ghép'}},
{n:'Viết ng hay ngh',e:'👂',hi:'ng và ngh cùng đọc là ngờ. Gặp e, ê, i thì viết ngh.',it:`👂|ngh|Viết ngh trước e, ê, i: nghe, nghề, nghỉ.
🌽|ng|Viết ng trước các chữ khác: ngô, ngủ, ngà.`,q:`Chọn từ viết đúng~nghỉ hè~ngỉ hè|nghĩ hè~Trước i viết ngh, và nghỉ có dấu hỏi.
Chọn từ viết đúng~bắp ngô~bắp nghô|bắp ngho~Trước ô viết ng.
Chọn từ viết đúng~lắng nghe~lắng nge|lắn nghe~Trước e viết ngh.
Chọn từ viết đúng~ngôi nhà~nghôi nhà|nghoi nhà~Trước ô viết ng.
Điền vào chỗ trống: củ …ệ~ngh~ng|gh~Trước ê viết ngh: nghệ.
Điền vào chỗ trống: đi …ủ~ng~ngh|g~Trước u viết ng: ngủ.
Điền vào chỗ trống: suy …ĩ~ngh~ng|gh~Trước i viết ngh: nghĩ.`,g:{'Viết ng':'ngô|ngủ|ngon|ngựa|ngày','Viết ngh':'nghe|nghỉ|nghề|nghệ|nghĩ'}},
{n:'Phân biệt s và x',e:'⭐',hi:'s và x dễ nhầm. Em nhớ theo từng từ quen thuộc.',it:`⭐|s|ngôi sao, hoa sen, buổi sáng, dòng sông
🚲|x|xe đạp, màu xanh, xinh đẹp, mùa xuân`,q:`Chọn từ viết đúng~hoa sen~hoa xen|hoa shen~Hoa sen viết s.
Chọn từ viết đúng~xe đạp~se đạp|xe đạb~Xe đạp viết x.
Chọn từ viết đúng~dòng sông~dòng xông|giòng xông~Dòng sông viết s.
Chọn từ viết đúng~mùa xuân~mùa suân|mùa xuâng~Mùa xuân viết x.
Chọn từ viết đúng~buổi sáng~buổi xáng|buổi sán~Buổi sáng viết s.
Chọn từ viết đúng~xinh xắn~sinh sắn|xinh sắn~Xinh xắn viết x cả hai tiếng.
Điền chữ: ngôi …ao~s~x|ch~Ngôi sao viết s.
Điền chữ: quả …oài~x~s|ch~Quả xoài viết x.`,g:{'Viết s':'ngôi sao|dòng sông|buổi sáng|con sóc|quyển sách','Viết x':'xe đạp|quả xoài|màu xanh|mùa xuân|xương cá'}},
{n:'Phân biệt tr và ch',e:'🥁',hi:'tr và ch dễ nhầm khi nghe. Em nhớ mặt chữ của từng từ.',it:`🥁|tr|cái trống, mặt trăng, con trâu, quả trứng
🐶|ch|con chó, quả chuối, đôi chân, chăm chỉ`,q:`Chọn từ viết đúng~mặt trăng~mặt chăng|mặt trăn~Mặt trăng viết tr.
Chọn từ viết đúng~quả chuối~quả truối|quả chúi~Quả chuối viết ch.
Chọn từ viết đúng~con trâu~con châu|con trau~Con trâu viết tr.
Chọn từ viết đúng~chăm chỉ~trăm chỉ|chăm trỉ~Chăm chỉ viết ch cả hai tiếng.
Chọn từ viết đúng~trường học~chường học|trườn học~Trường học viết tr.
Điền vào chỗ trống: bức …anh~tr~ch|th~Bức tranh viết tr.
Điền vào chỗ trống: đôi …ân~ch~tr|th~Đôi chân viết ch.`,g:{'Viết tr':'cái trống|mặt trăng|con trâu|quả trứng|bức tranh','Viết ch':'con chó|quả chuối|đôi chân|cái chăn|chim chóc'}},
{n:'Phân biệt l và n',e:'🍃',hi:'Đọc l thì lưỡi cong lên, hơi ra hai bên. Đọc n thì hơi ra mũi.',it:`🍃|l|lá cây, quả lê, lúa chín, long lanh
👒|n|cái nón, số năm, núi cao, nắng ấm`,q:`Chọn từ viết đúng~lúa chín~núa chín|lúa trín~Cây lúa viết l.
Chọn từ viết đúng~cái nón~cái lón|cái nóng~Cái nón viết n.
Chọn từ viết đúng~số năm~số lăm|số nam~Số năm đứng một mình viết n.
Chọn từ viết đúng~lá cây~ná cây|lá kây~Lá cây viết l.
Chọn từ viết đúng~ngọn núi~ngọn lúi|nghọn núi~Ngọn núi viết n.
Điền chữ: trời …ắng~n~l|r~Trời nắng viết n.
Điền chữ: quả …ê~l~n|t~Quả lê viết l.
Điền chữ: con …ợn~l~n|r~Con lợn viết l.`,g:{'Viết l':'lá cây|quả lê|con lợn|lúa chín|cái lọ','Viết n':'cái nón|trời nắng|ngọn núi|cái nơ|cái nồi'}},
{n:'Phân biệt r, d, gi',e:'🧺',hi:'Ba chữ r, d, gi dễ nhầm. Em học theo từng nhóm từ.',it:`🐢|r|con rùa, cái rổ, rau xanh, rực rỡ
🐐|d|con dê, quả dừa, dòng sông, da
👟|gi|đôi giày, tờ giấy, gió mát, cô giáo`,q:`Chọn từ viết đúng~đôi giày~đôi dày|đôi rày~Đôi giày viết gi. Dày là trái nghĩa với mỏng.
Chọn từ viết đúng~quả dừa~quả rừa|quả giừa~Quả dừa viết d.
Chọn từ viết đúng~rau xanh~dau xanh|giau xanh~Rau viết r.
Chọn từ viết đúng~cô giáo~cô dáo|cô ráo~Cô giáo viết gi.
Chọn từ viết đúng~gió mát~dó mát|ró mát~Gió viết gi.
Điền vào chỗ trống: con …ùa~r~d|gi~Con rùa viết r.
Điền vào chỗ trống: tờ …ấy~gi~d|r~Tờ giấy viết gi.`,g:{'Viết r':'con rùa|cái rổ|rau xanh|con rắn','Viết d':'con dê|quả dừa|dòng sông|cặp da','Viết gi':'đôi giày|tờ giấy|cơn gió|cô giáo'}},
{n:'Viết hoa cho đúng',e:'🔠',hi:'Viết hoa chữ đầu câu và tên riêng của người, của nơi chốn.',it:`🙋|Tên người|Viết hoa mọi chữ đầu của tên: Nguyễn Thu Hà.
🏙️|Tên địa danh|Hà Nội, Đà Nẵng, sông Hồng.
✍️|Đầu câu|Chữ đầu tiên của câu luôn viết hoa.`,q:`Tên nào viết đúng?~Lê Minh Anh~Lê minh Anh|lê Minh Anh~Tên người viết hoa chữ đầu của mọi tiếng.
Tên nào viết đúng?~Hà Nội~Hà nội|hà Nội~Tên địa danh viết hoa chữ đầu của mọi tiếng.
Câu nào viết đúng?~Em yêu trường em.~em yêu trường em.|Em Yêu Trường Em.~Chỉ viết hoa chữ đầu câu và tên riêng.
Câu nào viết đúng?~Bạn Lan rất vui.~Bạn lan rất vui.|bạn Lan rất vui.~Lan là tên riêng, Bạn đứng đầu câu.
Cách viết nào đúng?~sông Hồng~Sông hồng|sông hồng~Hồng là tên riêng của sông.
Từ nào cần viết hoa?~đà nẵng~quả cam|ngôi nhà~Đà Nẵng là tên thành phố.`}]});

BHC.pack({id:'tucau',sub:'tv',n:'Từ và câu',lv:3,k:'cards',np:1,les:[
{n:'Từ ghép quen thuộc',lv:2,e:'🏠',hi:'Ghép hai tiếng có nghĩa lại với nhau, ta được từ ghép: xe + đạp = xe đạp.',it:`🚲|xe đạp|xe + đạp
🌸|hoa hồng|hoa + hồng
📖|sách vở|sách + vở
👕|quần áo|quần + áo`,q:`Ghép tiếng nào với “hoa” để có tên một loài hoa?~hồng~ghế|đạp~Hoa hồng.
Ghép tiếng nào với “xe” để có tên một loại xe?~máy~cây|cơm~Xe máy.
Ghép tiếng nào với “nhà” để có nơi nấu ăn?~bếp~sách|mây~Nhà bếp.
Ghép tiếng nào với “bàn”?~ghế~gió|nắng~Bàn ghế.
Từ nào là từ ghép?~bút chì~lấp lánh|rì rào~Bút và chì đều có nghĩa.
Ghép tiếng nào với “cá” để có tên một loài cá?~vàng~nhà|đất~Cá vàng.`,o:'Bố/đi/xe máy;Em/tưới/hoa hồng;Mẹ/lau/bàn ghế'},
{n:'Từ chỉ người, vật, con vật',e:'👩‍🌾',hi:'Mọi người, đồ vật, con vật, cây cối đều có tên gọi.',it:`👩‍🌾|Chỉ người|cô giáo, bác sĩ, học sinh
🐓|Chỉ con vật|con gà, con mèo, con voi
🪑|Chỉ đồ vật|cái bàn, quyển sách, cái cốc`,q:`Từ nào chỉ người?~bác sĩ~cái ghế|con mèo~Bác sĩ là người khám bệnh.
Từ nào chỉ con vật?~con trâu~cái cày|người nông dân~Trâu là con vật.
Từ nào chỉ đồ vật?~cái chổi~bà ngoại|chú thỏ~Chổi là đồ dùng để quét.
Từ nào chỉ cây cối?~cây bàng~cây bút|cây cầu~Cây bút là đồ vật, cây cầu là công trình.
Từ nào không chỉ con vật?~cái tủ~con ong|con cá~Tủ là đồ vật.`,g:{'Chỉ người':'cô giáo|bác sĩ|học sinh|ông bà','Chỉ con vật':'con gà|con mèo|con voi|con ong','Chỉ đồ vật':'cái bàn|quyển sách|cái cốc|cái đèn'}},
{n:'Từ chỉ hoạt động',e:'🏃',hi:'Từ trả lời câu hỏi “làm gì?” là từ chỉ hoạt động: chạy, đọc, nấu.',it:`🏃|chạy|Bạn Nam chạy rất nhanh.
📖|đọc|Em đọc sách.
🍳|nấu|Mẹ nấu cơm.
🧹|quét|Bé quét nhà.`,q:`Từ nào chỉ hoạt động?~bơi~xanh|bàn~Bơi trả lời câu hỏi làm gì.
Trong câu “Bé tưới cây.”, từ nào chỉ hoạt động?~tưới~Bé|cây~Bé làm gì? Bé tưới cây.
Trong câu “Chim hót líu lo.”, từ nào chỉ hoạt động?~hót~Chim|líu lo~Chim làm gì? Chim hót.
Từ nào không chỉ hoạt động?~cao~nhảy|viết~Cao chỉ đặc điểm.
Bác sĩ làm gì?~khám bệnh~cày ruộng|xây nhà~Bác sĩ khám bệnh.
Điền từ: Mèo … chuột.~bắt~đọc|hát~Mèo bắt chuột.`,o:'Bé/quét/nhà/giúp/mẹ;Chim/hót/trên/cành;Bố/đọc/báo/buổi sáng'},
{n:'Từ chỉ đặc điểm',e:'🌈',hi:'Từ tả màu sắc, hình dáng, tính nết là từ chỉ đặc điểm: đỏ, cao, ngoan.',it:`🔴|Màu sắc|đỏ, xanh, vàng, trắng
🦒|Hình dáng|cao, thấp, tròn, dài
😇|Tính nết|ngoan, chăm chỉ, hiền`,q:`Từ nào chỉ đặc điểm?~xinh đẹp~chạy nhảy|cái cặp~Xinh đẹp tả vẻ ngoài.
Quả ớt chín có màu gì?~đỏ~xanh dương|đen~Ớt chín thường có màu đỏ.
Hươu cao cổ có cổ thế nào?~dài~ngắn|tròn~Cổ hươu cao cổ rất dài.
Từ nào tả tính nết?~chăm chỉ~vàng óng|vuông vắn~Chăm chỉ nói về tính nết.
Trong câu “Bầu trời xanh ngắt.”, từ nào chỉ đặc điểm?~xanh ngắt~bầu trời|không có~Bầu trời thế nào? Xanh ngắt.`,g:{'Màu sắc':'đỏ|xanh|vàng|trắng','Hình dáng':'cao|tròn|dài|vuông','Tính nết':'ngoan|hiền|chăm chỉ|thật thà'}},
{n:'Từ trái nghĩa',e:'☯️',hi:'Hai từ có nghĩa ngược nhau là từ trái nghĩa: to – nhỏ, cao – thấp.',it:`🐘|to – nhỏ|Voi to, kiến nhỏ.
🐇|nhanh – chậm|Thỏ nhanh, rùa chậm.
🔥|nóng – lạnh|Lửa nóng, đá lạnh.
🌞|ngày – đêm|Ngày sáng, đêm tối.`,q:`Trái nghĩa với “cao” là gì?~thấp~to|dài~Cao – thấp.
Trái nghĩa với “vui” là gì?~buồn~cười|xinh~Vui – buồn.
Trái nghĩa với “trên” là gì?~dưới~trong|bên~Trên – dưới.
Trái nghĩa với “đóng” là gì?~mở~khoá|tắt~Đóng cửa – mở cửa.
Trái nghĩa với “chăm chỉ” là gì?~lười biếng~siêng năng|hiền lành~Siêng năng là từ cùng nghĩa.
Trái nghĩa với “sạch” là gì?~bẩn~thơm|mới~Sạch – bẩn.`,p:'to=nhỏ;cao=thấp;nóng=lạnh;nhanh=chậm;ngày=đêm;vui=buồn;dài=ngắn;đầy=vơi'},
{n:'Từ cùng nghĩa',e:'👯',hi:'Nhiều từ khác nhau có nghĩa giống hoặc gần giống nhau: ba – bố, heo – lợn.',it:`👨|bố – ba – cha|Cùng gọi người sinh ra em.
🐷|lợn – heo|Cùng tên một con vật.
🌽|ngô – bắp|Cùng tên một loại hạt.`,q:`Từ nào cùng nghĩa với “bố”?~ba~bác|chú~Bố, ba, cha cùng nghĩa.
Từ nào cùng nghĩa với “chăm chỉ”?~siêng năng~lười biếng|nhanh nhẹn~Chăm chỉ là siêng năng.
Từ nào cùng nghĩa với “to”?~lớn~bé|dài~To là lớn.
Từ nào cùng nghĩa với “xinh”?~đẹp~xấu|cao~Xinh là đẹp.
Từ nào cùng nghĩa với “máy bay”?~phi cơ~xe lửa|tàu thuỷ~Phi cơ là máy bay.`,p:'bố=ba;lợn=heo;ngô=bắp;to=lớn;máy bay=phi cơ;tàu hoả=xe lửa;siêng năng=chăm chỉ;hổ=cọp'},
{n:'Câu kể, câu hỏi, câu cảm',lv:4,e:'❓',hi:'Câu kể dùng dấu chấm. Câu hỏi dùng dấu chấm hỏi. Câu cảm dùng dấu chấm than.',it:`💬|Câu kể|Em đi học.
❓|Câu hỏi|Bạn tên là gì?
❗|Câu cảm|Bông hoa đẹp quá!`,q:`Câu nào là câu hỏi?~Bạn thích quả gì?~Em thích quả cam.|Quả cam ngon quá!~Câu hỏi kết thúc bằng dấu chấm hỏi.
Cuối câu “Hôm nay là thứ mấy” cần dấu gì?~dấu chấm hỏi~dấu chấm|dấu phẩy~Đây là câu hỏi.
Cuối câu “Em rửa tay trước khi ăn” cần dấu gì?~dấu chấm~dấu chấm hỏi|dấu phẩy~Đây là câu kể.
Câu nào là câu cảm?~Ôi, cầu vồng đẹp quá!~Cầu vồng có bảy màu.|Cầu vồng ở đâu?~Câu cảm bộc lộ cảm xúc.
Từ nào thường có trong câu hỏi?~vì sao~quá|và~Vì sao dùng để hỏi lí do.`,g:{'Câu kể':'Bé đi học.|Trời nắng to.|Mẹ nấu cơm.','Câu hỏi':'Ai đấy?|Mấy giờ rồi?|Bạn ở đâu?','Câu cảm':'Đẹp quá!|Ôi, thơm thế!|A, mẹ về rồi!'}},
{n:'Câu Ai làm gì? Ai thế nào?',lv:4,e:'🧒',hi:'Mỗi câu thường có hai phần: nói về ai, và người đó làm gì hoặc thế nào.',it:`🧒|Ai làm gì?|Bạn Nam / đá bóng.
😊|Ai thế nào?|Bạn Hoa / rất vui.
🧑‍🏫|Ai là gì?|Cô Lan / là giáo viên.`,q:`Trong câu “Đàn gà mổ thóc.”, phần nào trả lời câu hỏi “con gì”?~Đàn gà~mổ thóc|thóc~Con gì mổ thóc? Đàn gà.
Câu nào thuộc kiểu Ai làm gì?~Em tưới cây.~Cây rất xanh.|Đây là cây cam.~Tưới là hoạt động.
Câu nào thuộc kiểu Ai là gì?~Bố em là thợ xây.~Bố em rất khoẻ.|Bố em xây nhà.~Câu có từ “là” để giới thiệu.
Câu nào thuộc kiểu Ai thế nào?~Mái tóc bà bạc trắng.~Bà chải tóc.|Bà là giáo viên.~Bạc trắng tả đặc điểm.
Phần nào trả lời câu hỏi “làm gì” trong câu “Chị Mai giặt quần áo.”?~giặt quần áo~Chị Mai|quần áo~Chị Mai làm gì? Giặt quần áo.`,o:'Bạn Nam/đá bóng/ở sân;Bà em/kể chuyện/rất hay;Cô Lan/là/giáo viên/lớp em'}]});

// đọc hiểu: d = đoạn văn, q hỏi về đoạn văn
BHC.pack({id:'doc',sub:'tv',n:'Đọc hiểu',lv:3,k:'read',les:[
{n:'Con mèo Mun',e:'🐈‍⬛',d:'Nhà Lan có con mèo Mun. Lông nó đen như than. Ban ngày Mun nằm sưởi nắng. Ban đêm Mun đi bắt chuột.',q:`Mèo Mun có lông màu gì?~đen~trắng|vàng~Lông nó đen như than.
Ban đêm Mun làm gì?~bắt chuột~sưởi nắng|ăn cỏ~Ban đêm Mun đi bắt chuột.
Mèo Mun là mèo của ai?~nhà Lan~nhà Nam|bà ngoại~Nhà Lan có con mèo Mun.
Mun nằm sưởi nắng lúc nào?~ban ngày~ban đêm|lúc trời mưa~Ban ngày Mun nằm sưởi nắng.`,o:'Ban đêm/Mun/đi/bắt chuột'},
{n:'Đi chợ với bà',e:'🧺',d:'Sáng chủ nhật, Bi đi chợ với bà. Bà mua rau và cá. Bi xách giúp bà túi rau. Bà khen Bi ngoan.',q:`Bi đi chợ với ai?~với bà~với mẹ|với cô~Bi đi chợ với bà.
Bà mua những gì?~rau và cá~thịt và trứng|bánh và kẹo~Bà mua rau và cá.
Bi đã làm gì giúp bà?~xách túi rau~nấu cơm|rửa rau~Bi xách giúp bà túi rau.
Bi đi chợ vào ngày nào?~chủ nhật~thứ hai|thứ sáu~Sáng chủ nhật, Bi đi chợ.`,o:'Bi/xách/túi rau/giúp bà'},
{n:'Cơn mưa rào',e:'⛈️',d:'Trời đang nắng bỗng tối sầm lại. Gió thổi mạnh, lá bay khắp sân. Rồi mưa ào xuống. Một lúc sau, mưa tạnh, cầu vồng hiện ra.',q:`Trước khi mưa, trời thế nào?~tối sầm, gió mạnh~nắng gắt cả ngày|có tuyết~Trời tối sầm, gió thổi mạnh.
Sau cơn mưa có gì hiện ra?~cầu vồng~mặt trăng|ngôi sao~Mưa tạnh, cầu vồng hiện ra.
Cái gì bay khắp sân?~lá~diều|chim~Gió thổi mạnh, lá bay khắp sân.
Việc nào xảy ra đầu tiên?~trời tối sầm lại~mưa tạnh|cầu vồng hiện ra~Trời tối trước, rồi mưa, rồi mới có cầu vồng.`,o:'Mưa tạnh/cầu vồng/hiện ra'},
{n:'Vườn rau của ông',e:'🥬',d:'Sau nhà có vườn rau của ông. Ông trồng cải, cà rốt và bầu. Chiều nào ông cũng tưới nước, nhổ cỏ. Nhờ ông chăm sóc, rau lúc nào cũng xanh tốt.',q:`Vườn rau ở đâu?~sau nhà~trước cổng|trên núi~Sau nhà có vườn rau.
Ông không trồng cây gì?~dưa hấu~cải|cà rốt~Ông trồng cải, cà rốt và bầu.
Chiều chiều ông làm gì?~tưới nước, nhổ cỏ~câu cá|đọc báo~Chiều nào ông cũng tưới nước, nhổ cỏ.
Vì sao rau xanh tốt?~vì ông chăm sóc~vì trời lạnh|vì có nhiều cỏ~Nhờ ông chăm sóc.`,o:'Ông/tưới nước/cho/vườn rau'},
{n:'Chú ong chăm chỉ',e:'🐝',d:'Trời vừa sáng, ong đã bay ra vườn. Ong đậu trên hoa bưởi, hoa nhãn để hút mật. Bướm rủ ong đi chơi. Ong bảo: “Mình làm xong việc đã nhé!”',q:`Ong ra vườn để làm gì?~hút mật~đi ngủ|bắt sâu~Ong đậu trên hoa để hút mật.
Ai rủ ong đi chơi?~bướm~chim|kiến~Bướm rủ ong đi chơi.
Ong trả lời thế nào?~làm xong việc mới chơi~đi chơi ngay|không thích bướm~Ong muốn làm xong việc đã.
Qua bài, em thấy ong thế nào?~chăm chỉ~lười biếng|nhút nhát~Ong làm việc từ sáng sớm.`,o:'Ong/hút mật/trên/hoa bưởi'},
{n:'Ngày đầu đi học',e:'🎒',d:'Hôm nay Na vào lớp Một. Na đeo cặp mới, tay nắm chặt tay mẹ. Cô giáo mỉm cười đón Na ở cửa lớp. Na chào mẹ rồi theo cô vào lớp. Lớp học thật vui.',q:`Na vào lớp mấy?~lớp Một~lớp Hai|lớp Ba~Hôm nay Na vào lớp Một.
Ai đón Na ở cửa lớp?~cô giáo~bác bảo vệ|bà ngoại~Cô giáo mỉm cười đón Na.
Lúc đầu, vì sao Na nắm chặt tay mẹ?~vì còn lo lắng~vì muốn mua kẹo|vì trời mưa~Ngày đầu đi học, bạn nhỏ thường hồi hộp.
Cuối bài, Na thấy lớp học thế nào?~thật vui~thật buồn|thật xa~Lớp học thật vui.`,o:'Cô giáo/mỉm cười/đón/Na'},
{n:'Chiếc cặp tóc',lv:4,e:'🎀',d:'Trên đường về, Hà nhặt được chiếc cặp tóc rất đẹp. Hà thích lắm nhưng nghĩ chắc có bạn đang đi tìm. Hôm sau, Hà đưa cặp tóc cho cô giáo. Hoá ra đó là cặp tóc của bạn Mai. Mai ôm Hà cảm ơn.',q:`Hà nhặt được gì?~chiếc cặp tóc~chiếc cặp sách|cây bút~Hà nhặt được chiếc cặp tóc.
Vì sao Hà không giữ cặp tóc?~vì nghĩ có bạn đang tìm~vì cặp tóc xấu|vì cô giáo bắt trả~Hà nghĩ chắc có bạn đang đi tìm.
Chiếc cặp tóc là của ai?~bạn Mai~cô giáo|chị của Hà~Đó là cặp tóc của bạn Mai.
Hà là cô bé thế nào?~thật thà~tham lam|nghịch ngợm~Hà trả lại của rơi cho bạn.`,o:'Hà/đưa/cặp tóc/cho/cô giáo'},
{n:'Cây bàng trước lớp',lv:4,e:'🌳',d:'Trước cửa lớp em có cây bàng già. Mùa xuân, cành cây đầy lộc non xanh mướt. Mùa hè, tán lá rộng như chiếc ô che mát sân trường. Mùa thu, lá chuyển sang màu đỏ. Mùa đông, cây rụng hết lá, chỉ còn cành khẳng khiu.',q:`Mùa hè, tán bàng được so sánh với gì?~chiếc ô~chiếc thuyền|quả bóng~Tán lá rộng như chiếc ô.
Lá bàng đỏ vào mùa nào?~mùa thu~mùa xuân|mùa hè~Mùa thu, lá chuyển sang màu đỏ.
Mùa đông cây bàng thế nào?~rụng hết lá~đầy lộc non|có nhiều quả~Mùa đông, cây rụng hết lá.
Bài văn tả cây bàng theo thứ tự nào?~bốn mùa trong năm~từ gốc đến ngọn|sáng, trưa, chiều~Bài tả lần lượt xuân, hè, thu, đông.`,o:'Mùa hè/tán bàng/che mát/sân trường'},
{n:'Bức thư gửi bà',lv:4,e:'💌',d:'Bà kính yêu! Cháu là Minh đây ạ. Cháu vẫn khoẻ và học ngoan. Tuần trước cháu được cô khen vì viết chữ đẹp. Tết này cả nhà cháu sẽ về quê thăm bà. Cháu nhớ bà nhiều lắm!',q:`Ai viết bức thư?~Minh~bà|cô giáo~Cháu là Minh đây ạ.
Vì sao Minh được cô khen?~vì viết chữ đẹp~vì hát hay|vì chạy nhanh~Cháu được cô khen vì viết chữ đẹp.
Khi nào cả nhà về thăm bà?~Tết~mùa hè|cuối tuần~Tết này cả nhà cháu sẽ về quê.
Minh viết thư để làm gì?~hỏi thăm và kể chuyện cho bà~xin tiền bà|mời bà đi du lịch~Minh kể chuyện của mình và nói nhớ bà.`,o:'Tết này/cả nhà/về quê/thăm bà'},
{n:'Giọt nước tí xíu',lv:4,e:'💧',d:'Tí Xíu là một giọt nước ở biển. Mặt trời chiếu nóng, Tí Xíu bốc hơi bay lên cao. Trên trời lạnh, Tí Xíu cùng các bạn tụ lại thành mây. Mây nặng dần rồi rơi xuống thành mưa. Tí Xíu theo dòng sông trở về với biển.',q:`Tí Xíu là gì?~một giọt nước~một con cá|một hạt cát~Tí Xíu là một giọt nước ở biển.
Vì sao Tí Xíu bay lên trời?~vì mặt trời làm nước bốc hơi~vì gió thổi|vì chim mang đi~Nước nóng lên thì bốc hơi.
Các giọt nước tụ lại thành gì?~mây~sao|cầu vồng~Hơi nước gặp lạnh, tụ thành mây.
Cuối cùng Tí Xíu về đâu?~biển~sa mạc|mặt trăng~Tí Xíu theo dòng sông về biển.`,o:'Mây/rơi xuống/thành/mưa'},
{n:'Hai chú dê con',lv:4,e:'🐐',d:'Dê Đen và Dê Trắng gặp nhau giữa chiếc cầu hẹp. Chú nào cũng muốn sang trước. Dê Đen định húc thì Dê Trắng nói: “Cầu hẹp lắm, cãi nhau thì cả hai cùng ngã. Mình lùi lại cho cậu qua nhé!” Dê Đen xấu hổ và cảm ơn bạn.',q:`Hai chú dê gặp nhau ở đâu?~giữa cầu~trong rừng|bên bờ biển~Hai chú gặp nhau giữa chiếc cầu hẹp.
Ai đã nhường đường?~Dê Trắng~Dê Đen|không ai cả~Dê Trắng lùi lại cho bạn qua.
Nếu cãi nhau trên cầu thì sao?~cả hai cùng ngã~cầu rộng ra|có thêm bạn~Cầu hẹp nên dễ ngã.
Câu chuyện khuyên em điều gì?~biết nhường nhịn~phải luôn đi trước|không nên qua cầu~Nhường nhịn thì ai cũng qua được.`,o:'Dê Trắng/nhường/bạn/qua cầu/trước'},
{n:'Bữa sáng của Nam',e:'🍳',d:'Sáu giờ, Nam thức dậy. Em gấp chăn, đánh răng rồi rửa mặt. Mẹ nấu cho Nam bát phở nóng. Ăn xong, Nam uống một cốc sữa rồi đi học.',q:`Nam dậy lúc mấy giờ?~sáu giờ~bảy giờ|tám giờ~Sáu giờ, Nam thức dậy.
Bữa sáng Nam ăn gì?~phở~bánh mì|xôi~Mẹ nấu cho Nam bát phở nóng.
Nam làm gì ngay sau khi dậy?~gấp chăn~đi học|uống sữa~Em gấp chăn, đánh răng rồi rửa mặt.
Trước khi đi học, Nam uống gì?~sữa~nước cam|trà~Nam uống một cốc sữa rồi đi học.`,o:'Mẹ/nấu/phở/cho/Nam'}]});
