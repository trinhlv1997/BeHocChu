// Tư duy logic: g = [tên bộ sinh, tham số]. Bộ sinh nằm trong js/logic.js
BHC.pack({id:'quyluat',sub:'lg',n:'Tìm quy luật',lv:1,k:'logic',les:[
{n:'Lặp lại hai hình',e:'🔴',hi:'Hai hình cứ thay phiên nhau. Hình nào tới lượt?',it:`🔴|Đọc to từng hình|Đỏ, xanh, đỏ, xanh…
🔁|Tìm nhóm lặp lại|Nhóm “đỏ, xanh” cứ lặp lại mãi.
❓|Đoán hình tiếp theo|Đọc tiếp nhóm đó là ra.`,g:[['pat',{l:['AB']}],['patmid',{l:['AB']}]]},
{n:'Lặp lại ba, bốn hình',lv:2,e:'🟡',hi:'Lần này nhóm lặp dài hơn, bé nhìn kĩ nhé!',it:`🟡|Nhóm ba hình|Đỏ, vàng, xanh rồi lại đỏ, vàng, xanh.
🟢|Có hình đi đôi|Đỏ, đỏ, xanh rồi lại đỏ, đỏ, xanh.
👆|Chỉ tay và đọc|Đọc thành nhịp sẽ dễ nhận ra.`,g:[['pat',{l:['AAB','ABB','ABC']}],['patmid',{l:['ABC','AAB']}]]},
{n:'Nhiều dần, ít dần',lv:3,e:'📈',hi:'Số lượng thay đổi từng bước. Bước sau có mấy cái?',it:`⭐|Nhiều dần|1 sao, 2 sao, 3 sao rồi tới 4 sao.
📉|Ít dần|5 quả, 4 quả, 3 quả rồi tới 2 quả.
➕|Nhảy hai|1, 3, 5 rồi tới 7.`,g:[['grow',{}],['pat',{l:['AABB','ABAC']}]]},
{n:'Bảng hình bí ẩn',lv:4,e:'🔲',hi:'Mỗi hàng, mỗi cột có một quy luật riêng.',it:`↔️|Nhìn theo hàng|Cùng một hình.
↕️|Nhìn theo cột|Cùng một màu.
🔲|Ô còn thiếu|Lấy hình của hàng và màu của cột.`,g:[['matrix',{}],['grow',{}]]}]});

BHC.pack({id:'phanloai',sub:'lg',n:'Phân loại và so sánh',lv:1,k:'logic',les:[
{n:'Vật nào khác loại?',e:'🍎',hi:'Ba vật cùng một nhóm, một vật đi lạc. Tìm bạn đi lạc nhé!',it:`🍎|Gọi tên từng vật|Táo, chuối, nho, ô tô.
👨‍👩‍👧|Tìm nhóm chung|Táo, chuối, nho là quả.
🚗|Tìm bạn đi lạc|Ô tô không phải là quả.`,g:[['odd',{h:0}],['oddshape',{}]]},
{n:'Xếp vào đúng nhà',e:'🧺',hi:'Mỗi đồ vật có một ngôi nhà. Mình đưa về đúng chỗ nhé!',it:`🐶|Con vật|Biết đi, biết ăn, biết lớn.
🍌|Trái cây|Mọc trên cây, ăn được.
🚌|Xe cộ|Chở người, chở hàng.`,g:[['sort2',{n:2}],['odd',{h:0}],['sort2',{n:3}]]},
{n:'Khác loại khó hơn',lv:3,e:'🔍',hi:'Các vật khá giống nhau. Hãy nghĩ xem chúng dùng để làm gì.',it:`🧥|Cùng công dụng|Áo, mũ, tất đều để mặc.
🔥|Cùng tính chất|Lửa, mặt trời đều nóng.
🦇|Coi chừng bẫy|Dơi biết bay nhưng không phải chim.`,g:[['odd',{h:1}],['oddnum',{}]]},
{n:'Xếp theo thứ tự',lv:2,e:'📏',hi:'Từ bé đến lớn, từ trước đến sau.',it:`🐜|Bé tới lớn|Kiến, mèo, voi.
👶|Trước tới sau|Em bé, bạn nhỏ, người lớn, cụ già.
🌅|Sáng tới tối|Mặt trời mọc, buổi trưa, hoàng hôn, đêm.`,g:[['rank',{}],['steps',{}]]},
{n:'Cặp đôi có liên quan',lv:2,e:'🔑',hi:'Vật nào đi cùng vật nào?',it:`🔑|Ổ khoá và chìa khoá|Chìa mở được ổ khoá.
🌧️|Mưa và ô|Trời mưa thì che ô.
🐝|Ong và hoa|Ong hút mật hoa.`,g:[['link',{}],['linkpick',{}]]}]});

BHC.pack({id:'ghinho',sub:'lg',n:'Rèn trí nhớ',lv:1,k:'logic',les:[
{n:'Lật thẻ 3 cặp',e:'🃏',hi:'Lật hai thẻ giống nhau để ăn điểm.',it:`🃏|Lật một thẻ|Nhớ hình và chỗ của nó.
🃏🃏|Lật thẻ thứ hai|Giống nhau thì giữ lại.
🧠|Nhớ vị trí|Lần sau lật đúng ngay.`,g:[['mem',{n:3}],['gone',{n:3}]]},
{n:'Vật nào biến mất?',lv:2,e:'🎩',hi:'Nhìn thật kĩ, nhắm mắt lại, một vật sẽ biến mất!',it:`👀|Nhìn kĩ|Đọc tên từng vật.
🎩|Phù phép|Một vật biến mất.
💡|Nhớ lại|Vật nào không còn ở đó?`,g:[['gone',{n:4}],['mem',{n:4}]]},
{n:'Lật thẻ 6 cặp',lv:3,e:'🎴',hi:'Nhiều thẻ hơn rồi! Bé thử nhớ theo hàng nhé.',it:`↔️|Chia theo hàng|Nhớ từng hàng một.
🗣️|Đọc thầm|“Mèo ở góc trái.”
🐢|Không cần vội|Chậm mà chắc.`,g:[['mem',{n:6}],['gone',{n:5}]]},
{n:'Nhớ thứ tự',lv:3,e:'🔢',hi:'Các hình hiện ra rồi ẩn đi. Hãy xếp lại đúng thứ tự.',it:`1️⃣|Nhìn từ trái sang|Đọc tên lần lượt.
📖|Kể thành chuyện|Mèo ăn cá, cá đội mũ.
🔁|Xếp lại|Theo câu chuyện của em.`,g:[['recall',{n:3}],['recall',{n:4}],['gone',{n:5}]]},
{n:'Siêu trí nhớ',lv:4,e:'🧠',hi:'Thử thách khó nhất cho trí nhớ của em!',it:`🧩|Chia nhỏ|Nhớ từng nhóm hai hình.
📖|Kể chuyện|Nối các hình thành câu chuyện.
💪|Luyện mỗi ngày|Trí nhớ sẽ khoẻ dần.`,g:[['mem',{n:8}],['recall',{n:5}],['gone',{n:6}]]}]});

BHC.pack({id:'mecung',sub:'lg',n:'Mê cung',lv:1,k:'logic',np:1,les:[
{n:'Mê cung khu vườn',e:'🌻',hi:'Giúp bạn nhỏ đi tới lá cờ nhé!',it:`👆|Cách đi|Kéo ngón tay theo lối đi, hoặc bấm các mũi tên.
🧱|Gặp tường|Quay lại tìm lối khác.
🏁|Về đích|Chạm được lá cờ là thắng.`,g:[['maze',{s:4}]]},
{n:'Mê cung bãi biển',e:'🏖️',hi:'Đường dài hơn một chút. Bé nhìn trước rồi hãy đi.',it:`👀|Nhìn trước|Tìm lá cờ ở đâu.
👆|Dò bằng mắt|Dò đường rồi mới đi.
↩️|Đường cụt|Quay lại ngã rẽ gần nhất.`,g:[['maze',{s:5}]]},
{n:'Mê cung rừng già',lv:2,e:'🌲',hi:'Rừng nhiều lối rẽ. Đi chậm và quan sát.',it:`🔀|Nhiều ngã rẽ|Thử từng lối một.
🧠|Nhớ lối đã đi|Đừng vào lại đường cụt.
🔙|Đi ngược|Dò từ lá cờ về cũng được.`,g:[['maze',{s:6}]]},
{n:'Mê cung băng giá',lv:3,e:'❄️',hi:'Lối đi hẹp và dài. Em làm được mà!',it:`🗺️|Nhìn toàn cảnh|Tìm đường lớn trước.
✂️|Bỏ đường cụt|Lối nào cụt thì bỏ qua.
🏁|Tới đích|Kiên nhẫn là thắng.`,g:[['maze',{s:8}]]},
{n:'Mê cung vũ trụ',lv:4,e:'🚀',hi:'Mê cung lớn nhất! Phi hành gia đã sẵn sàng chưa?',it:`🚀|Chuẩn bị|Nhìn kĩ cả mê cung.
🔙|Mẹo của phi công|Dò từ đích ngược về.
🌟|Kiên trì|Sai thì quay lại, không sao cả.`,g:[['maze',{s:10}]]}]});

BHC.pack({id:'ghephinh',sub:'lg',n:'Ghép tranh và xếp hình',lv:1,k:'logic',np:1,les:[
{n:'Ghép tranh 4 mảnh',e:'🧩',hi:'Bức tranh bị xáo trộn. Mình ghép lại nhé!',it:`👆|Chạm hai mảnh|Hai mảnh sẽ đổi chỗ cho nhau.
🖼️|Nhìn tranh mẫu|Tranh nhỏ ở bên trên.
📐|Bắt đầu từ góc|Góc trời, góc đất dễ nhận ra.`,g:[['jig',{r:2,c:2}]]},
{n:'Ghép tranh 6 mảnh',lv:2,e:'🖼️',hi:'Sáu mảnh ghép, bé thử xem!',it:`☁️|Tìm bầu trời|Các mảnh trời nằm ở trên.
🌱|Tìm mặt đất|Các mảnh đất nằm ở dưới.
🧩|Nối đường nét|Các nét phải liền nhau.`,g:[['jig',{r:2,c:3}]]},
{n:'Xếp theo mẫu',lv:2,e:'🟦',hi:'Nhìn bức mẫu rồi đặt các ô màu cho giống.',it:`👀|Nhìn mẫu|Xem từng hàng một.
🎨|Chọn màu|Chạm vào màu em cần.
👆|Đặt vào ô|Chạm vào ô trống để đặt.`,g:[['copy',{s:3,k:2}],['copy',{s:3,k:3}]]},
{n:'Ghép tranh 9 mảnh',lv:3,e:'🏞️',hi:'Chín mảnh cơ đấy! Làm từng góc một nhé.',it:`📐|Bốn góc trước|Góc dễ nhận ra nhất.
🧩|Rồi tới viền|Nối các cạnh lại.
🎯|Cuối cùng là giữa|Còn ít mảnh thì rất dễ.`,g:[['jig',{r:3,c:3}],['copy',{s:4,k:3}]]},
{n:'Soi gương',lv:3,e:'🪞',hi:'Nửa bên phải là hình soi gương của nửa bên trái.',it:`🪞|Hình soi gương|Ô sát gương ở bên này thì bên kia cũng sát gương.
↔️|Đếm từ gương|Đếm số ô từ gương ra hai phía.
🦋|Ví dụ|Hai cánh bướm giống nhau qua thân.`,g:[['mirror',{r:3,c:2}],['mirror',{r:4,c:2}]]},
{n:'Ghép tranh 12 mảnh',lv:4,e:'🏰',hi:'Thử thách của thợ ghép tranh tài ba!',it:`📐|Góc và viền|Luôn làm trước.
🎨|Theo màu|Gom các mảnh cùng màu.
👀|Đối chiếu mẫu|Nhìn mẫu sau mỗi lần đổi.`,g:[['jig',{r:3,c:4}],['mirror',{r:4,c:3}]]}]});

BHC.pack({id:'suyluan',sub:'lg',n:'Suy luận',lv:2,k:'logic',les:[
{n:'Ai cao, ai thấp?',np:1,e:'🦒',hi:'Đọc từng câu rồi tưởng tượng các bạn đứng cạnh nhau.',it:`👂|Nghe từng câu|“An cao hơn Bình.”
✏️|Vẽ ra giấy|Vẽ cột cao, cột thấp.
💡|Kết luận|Ai không thấp hơn ai là cao nhất.`,g:[['tall',{}],['rank',{}]]},
{n:'Ai đứng ở đâu?',np:1,lv:3,e:'🚶',hi:'Dùng các gợi ý để biết ai đứng trước, giữa, sau.',it:`🔎|Gợi ý chắc chắn|Tìm câu nói rõ chỗ đứng.
❌|Loại trừ|Chỗ có người rồi thì bỏ qua.
✅|Chỗ còn lại|Dành cho bạn cuối cùng.`,g:[['queue',{}],['tall',{}]]},
{n:'Ai thích quả gì?',np:1,lv:3,e:'🍇',hi:'Mỗi bạn thích một loại quả khác nhau. Em là thám tử!',it:`📝|Ghi lại|Bạn nào chắc chắn thích quả gì.
❌|Gạch bỏ|Quả đã có người thích.
🕵️|Suy ra|Quả còn lại là của bạn còn lại.`,g:[['who',{}],['queue',{}]]},
{n:'Ô hình 4 × 4 dễ',lv:3,np:1,e:'🟨',hi:'Mỗi hàng, mỗi cột, mỗi khối nhỏ đều có đủ bốn hình.',it:`↔️|Mỗi hàng|Đủ bốn hình khác nhau.
↕️|Mỗi cột|Đủ bốn hình khác nhau.
🔲|Mỗi khối 2 × 2|Đủ bốn hình khác nhau.`,g:[['sudo',{b:4}],['sudo',{b:5}]]},
{n:'Ô hình 4 × 4 khó',lv:4,np:1,e:'🏆',hi:'Nhiều ô trống hơn. Tìm hàng gần đầy trước nhé.',it:`🔎|Hàng gần đầy|Còn một ô trống thì điền ngay.
❌|Loại trừ|Hình đã có thì không dùng lại.
🔁|Kiểm tra|Nhìn lại hàng, cột và khối.`,g:[['sudo',{b:7}],['sudo',{b:8}]]},
{n:'Nếu… thì…',np:1,lv:4,e:'🤔',hi:'Biết một điều, em suy ra được điều khác.',it:`🌧️|Nếu trời mưa thì đường ướt|Trời đang mưa. Vậy đường ướt.
🐦|Mọi con chim đều có lông vũ|Vẹt là chim. Vậy vẹt có lông vũ.
⚠️|Cẩn thận|Đường ướt chưa chắc là do mưa.`,g:[['ifthen',{}],['who',{}],['tall',{}]]}]});

// Tô màu và vẽ
BHC.pack({id:'tomau',sub:'st',n:'Tô màu theo số',lv:1,k:'paint',np:1,les:[
{n:'Ngôi nhà',e:'🏠',pic:'nha'},{n:'Chú cá',e:'🐠',pic:'ca'},{n:'Bông hoa',e:'🌸',pic:'hoa'},{n:'Ô tô',e:'🚗',pic:'oto',lv:2},{n:'Con bướm',e:'🦋',pic:'buom',lv:2},{n:'Thuyền buồm',e:'⛵',pic:'thuyen',lv:2},{n:'Tên lửa',e:'🚀',pic:'tenlua',lv:3},{n:'Lâu đài',e:'🏰',pic:'laudai',lv:3}]});
BHC.pack({id:'tapve',sub:'st',n:'Tập vẽ từng bước',lv:2,k:'sketch',np:1,les:[
{n:'Vẽ ông mặt trời',e:'🌞',pic:'mattroi'},{n:'Vẽ con cá',e:'🐟',pic:'ca'},{n:'Vẽ ngôi nhà',e:'🏡',pic:'nha'},{n:'Vẽ bông hoa',e:'🌼',pic:'hoa'},{n:'Vẽ con mèo',e:'🐱',pic:'meo',lv:3},{n:'Vẽ ô tô',e:'🚙',pic:'oto',lv:3}]});
