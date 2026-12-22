// Toán: g = danh sách [tên bộ sinh, tham số]. Bộ sinh nằm trong js/qgen.js, đáp án do máy tính ra.
// it = thẻ kiến thức "hình|tiêu đề|giải thích"
BHC.pack({id:'so',sub:'toan',n:'Làm quen với số',lv:1,k:'math',les:[
{n:'Số 1, 2, 3',e:'🐣',hi:'Mình cùng đếm các bạn gà con nhé!',it:`🐥|1|Một chú vịt
🐥🐥|2|Hai chú vịt
🐥🐥🐥|3|Ba chú vịt`,g:[['count',{a:1,b:3}],['group',{a:1,b:3}],['trace',{s:'123'}]]},
{n:'Số 4, 5',e:'🖐️',hi:'Bàn tay em có năm ngón. Đếm cùng mình nào!',it:`🍎🍎🍎🍎|4|Bốn quả táo
🍎🍎🍎🍎🍎|5|Năm quả táo`,g:[['count',{a:3,b:5}],['group',{a:2,b:5}],['trace',{s:'45'}],['next',{a:1,b:5}]]},
{n:'Số 6, 7, 8',e:'🐙',hi:'Bạch tuộc có tám cái chân. Mình học tới số 8 nhé!',it:`🌸🌸🌸🌸🌸🌸|6|Sáu bông hoa
🌸🌸🌸🌸🌸🌸🌸|7|Bảy bông hoa
🌸🌸🌸🌸🌸🌸🌸🌸|8|Tám bông hoa`,g:[['count',{a:5,b:8}],['group',{a:4,b:8}],['trace',{s:'678'}],['next',{a:3,b:8}]]},
{n:'Số 9, 10 và số 0',e:'🔟',hi:'Đủ mười ngón tay là số mười. Không có gì cả là số không.',it:`⭐⭐⭐⭐⭐⭐⭐⭐⭐|9|Chín ngôi sao
⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐|10|Mười ngôi sao
🧺|0|Giỏ không có gì là 0`,g:[['count',{a:7,b:10}],['group',{a:6,b:10}],['trace',{s:'90'}],['next',{a:4,b:10}]]},
{n:'Nhiều hơn, ít hơn',e:'🍓',hi:'Bên nào có nhiều hơn? Ghép từng đôi để so sánh.',it:`🍓🍓🍓|Nhiều hơn|Ba quả nhiều hơn hai quả
🍓🍓|Ít hơn|Hai quả ít hơn ba quả`,g:[['more',{a:1,b:6}],['more',{a:1,b:6,less:1}],['count',{a:1,b:6}]]},
{n:'Hình tròn, vuông, tam giác, chữ nhật',e:'🔷',hi:'Quanh em có rất nhiều hình. Mình gọi tên từng hình nhé!',it:`⚽|Hình tròn|Quả bóng, đồng hồ, bánh xe
🖼️|Hình vuông|Có 4 cạnh bằng nhau
📐|Hình tam giác|Có 3 cạnh
🚪|Hình chữ nhật|Cánh cửa, quyển sách`,g:[['shape',{}],['things',{}]]},
{n:'To – nhỏ, dài – ngắn, cao – thấp',e:'🐘',hi:'Mình so sánh hai bạn đứng cạnh nhau.',it:`🐘|To và nhỏ|Voi to, chuột nhỏ
🦒|Cao và thấp|Hươu cao cổ cao, thỏ thấp
🐍|Dài và ngắn|Rắn dài, sâu ngắn`,g:[['size',{}],['bars',{}]]}]});

BHC.pack({id:'cong',sub:'toan',n:'Số và phép tính đến 10',lv:2,k:'math',les:[
{n:'Thứ tự các số đến 10',e:'🪜',hi:'Đếm xuôi 1, 2, 3 rồi đếm ngược 10, 9, 8.',it:`➡️|Đếm xuôi|1 2 3 4 5 6 7 8 9 10
⬅️|Đếm ngược|10 9 8 7 6 5 4 3 2 1`,g:[['seq',{max:10,s:[1,-1]}],['sort',{max:10,n:4}],['next',{a:1,b:10}]]},
{n:'Dấu lớn, dấu bé, dấu bằng',e:'🐊',hi:'Miệng cá sấu luôn há về phía số lớn hơn.',it:`🐊|5 &gt; 3|5 lớn hơn 3
🐊|2 &lt; 4|2 bé hơn 4
⚖️|3 = 3|3 bằng 3`,g:[['cmp',{max:10}],['cmppic',{max:6}],['max',{max:10}]]},
{n:'Tách số',e:'🍒',hi:'5 gồm 2 và 3. Một số có thể tách thành hai phần.',it:`🍒|5 gồm 2 và 3|Cũng có thể là 4 và 1
🍒|7 gồm 3 và 4|Cũng có thể là 5 và 2`,g:[['part',{max:6}],['part',{max:10}],['make',{t:5}]]},
{n:'Phép cộng trong phạm vi 5',e:'➕',hi:'Cộng là gộp lại. 2 quả thêm 1 quả là 3 quả.',it:`🍎🍎|2 + 1 = 3|Gộp 2 quả và 1 quả
🍎🍎🍎|3 + 2 = 5|Gộp 3 quả và 2 quả`,g:[['addpic',{max:5}],['add',{max:5}],['story',{op:'+',max:5}]]},
{n:'Phép cộng trong phạm vi 10',e:'🧮',hi:'Đếm tiếp từ số lớn: 6 + 3 là 6, rồi 7, 8, 9.',it:`🧮|6 + 3 = 9|Đếm tiếp: 7, 8, 9
🔁|2 + 7 = 7 + 2|Đổi chỗ, tổng không đổi`,g:[['addpic',{max:10}],['add',{max:10}],['miss',{max:10,op:'+'}],['story',{op:'+',max:10}]]},
{n:'Phép trừ trong phạm vi 5',e:'➖',hi:'Trừ là bớt đi. 5 quả bớt 2 quả còn 3 quả.',it:`🎈|4 − 1 = 3|Bay mất 1 quả bóng
🎈|5 − 2 = 3|Bay mất 2 quả bóng`,g:[['subpic',{max:5}],['sub',{max:5}],['story',{op:'-',max:5}]]},
{n:'Phép trừ trong phạm vi 10',e:'🎈',hi:'Đếm lùi: 9 − 2 là 9, rồi 8, 7.',it:`🎈|9 − 2 = 7|Đếm lùi: 8, 7
0️⃣|6 − 6 = 0|Bớt hết thì còn 0`,g:[['subpic',{max:10}],['sub',{max:10}],['miss',{max:10,op:'-'}],['story',{op:'-',max:10}]]},
{n:'Bạn của 10',e:'🤝',hi:'Hai số cộng lại bằng 10 là bạn của nhau: 7 và 3.',it:`🤝|9 và 1|9 + 1 = 10
🤝|8 và 2|8 + 2 = 10
🤝|7 và 3|7 + 3 = 10
🤝|6 và 4|6 + 4 = 10
🤝|5 và 5|5 + 5 = 10`,g:[['make',{t:10}],['pairten',{}],['miss',{max:10,op:'+',t:10}]]},
{n:'Các ngày trong tuần',e:'📅',hi:'Một tuần có bảy ngày, bắt đầu từ thứ Hai.',it:`📅|7 ngày|Hai, Ba, Tư, Năm, Sáu, Bảy, Chủ nhật
🏫|Đi học|Thứ Hai đến thứ Sáu`,g:[['day',{}],['dayorder',{}]]},
{n:'Trên – dưới, trái – phải',e:'🧭',hi:'Em cầm bút tay nào? Phần lớn các bạn cầm tay phải.',it:`⬆️|Trên|Chim ở trên cây
⬇️|Dưới|Mèo ở dưới bàn
👈|Trái|Bên tay trái
👉|Phải|Bên tay phải`,g:[['pos',{}]]}]});

BHC.pack({id:'so100',sub:'toan',n:'Số và phép tính đến 100',lv:3,k:'math',les:[
{n:'Các số từ 11 đến 20',e:'📏',hi:'12 gồm 1 chục và 2 đơn vị.',it:`🔟|14|1 chục và 4 đơn vị, đọc là mười bốn
🔟|15|đọc là mười lăm
🔟|20|2 chục, đọc là hai mươi`,g:[['tens',{a:11,b:20}],['seq',{max:20,s:[1,-1]}],['read',{a:11,b:20}]]},
{n:'Các số đến 100',e:'💯',hi:'35 gồm 3 chục và 5 đơn vị. Đọc là ba mươi lăm.',it:`🧱|35|3 chục và 5 đơn vị
🧱|51|Đọc là năm mươi mốt
💯|100|10 chục là một trăm`,g:[['tens',{a:21,b:99}],['read',{a:21,b:99}],['cmp',{max:100}],['seq',{max:100,s:[1,-1,10]}]]},
{n:'So sánh và sắp xếp số',e:'📊',hi:'So sánh số chục trước, rồi tới số đơn vị.',it:`📊|47 &gt; 39|4 chục lớn hơn 3 chục
📊|62 &lt; 68|Cùng 6 chục, 2 bé hơn 8`,g:[['cmp',{max:100}],['max',{max:100}],['sort',{max:100,n:4}]]},
{n:'Cộng qua 10',e:'🌉',hi:'8 + 5: lấy 2 cho đủ 10, còn 3 nữa là 13.',it:`🌉|8 + 5 = 13|8 + 2 = 10, 10 + 3 = 13
🌉|9 + 4 = 13|9 + 1 = 10, 10 + 3 = 13`,g:[['add20',{}],['miss',{max:18,op:'+',min:11}],['story',{op:'+',max:18,min:11}]]},
{n:'Trừ qua 10',e:'🪂',hi:'13 − 5: bớt 3 còn 10, bớt 2 nữa còn 8.',it:`🪂|13 − 5 = 8|13 − 3 = 10, 10 − 2 = 8
🪂|15 − 7 = 8|15 − 5 = 10, 10 − 2 = 8`,g:[['sub20',{}],['story',{op:'-',max:18,min:11}],['add20',{}]]},
{n:'Cộng, trừ các số tròn chục',e:'🔟',hi:'30 + 40 là 3 chục cộng 4 chục, bằng 7 chục.',it:`🔟|30 + 40 = 70|3 chục + 4 chục
🔟|80 − 50 = 30|8 chục − 5 chục`,g:[['round',{}],['seq',{max:100,s:[10,-10]}]]},
{n:'Cộng không nhớ',e:'➕',hi:'Cộng đơn vị với đơn vị, chục với chục.',it:`➕|24 + 13 = 37|4 + 3 = 7, 2 + 1 = 3
➕|52 + 6 = 58|2 + 6 = 8, giữ 5 chục`,g:[['two',{op:'+',c:0}],['story',{op:'+',max:90,min:20}]]},
{n:'Trừ không nhớ',e:'➖',hi:'Trừ đơn vị trước, rồi trừ chục.',it:`➖|48 − 15 = 33|8 − 5 = 3, 4 − 1 = 3
➖|67 − 4 = 63|7 − 4 = 3, giữ 6 chục`,g:[['two',{op:'-',c:0}],['two',{op:'+',c:0}],['story',{op:'-',max:90,min:20}]]},
{n:'Cộng có nhớ',lv:4,e:'🎒',hi:'Đơn vị đủ 10 thì nhớ 1 sang hàng chục.',it:`🎒|38 + 25 = 63|8 + 5 = 13, viết 3 nhớ 1. 3 + 2 + 1 = 6
🎒|47 + 36 = 83|7 + 6 = 13, viết 3 nhớ 1`,g:[['two',{op:'+',c:1}],['story',{op:'+',max:95,min:30}],['cmpsum',{}]]},
{n:'Trừ có nhớ',lv:4,e:'🧳',hi:'Đơn vị không đủ trừ thì mượn 1 chục.',it:`🧳|52 − 17 = 35|12 − 7 = 5, nhớ 1. 5 − 1 − 1 = 3
🧳|80 − 24 = 56|10 − 4 = 6, nhớ 1`,g:[['two',{op:'-',c:1}],['story',{op:'-',max:95,min:30}],['two',{op:'+',c:1}]]},
{n:'Số có ba chữ số',lv:4,e:'🏛️',hi:'247 gồm 2 trăm, 4 chục và 7 đơn vị.',it:`🏛️|247|2 trăm 4 chục 7 đơn vị
🏛️|305|Đọc là ba trăm linh năm`,g:[['hund',{}],['cmp',{max:999,min:100}],['sort',{max:999,min:100,n:4}]]}]});

BHC.pack({id:'nhan',sub:'toan',n:'Bảng nhân',lv:4,k:'math',les:[
{n:'Phép nhân là gì?',e:'✖️',hi:'2 được lấy 3 lần: 2 + 2 + 2 = 2 × 3 = 6.',it:`🍒|2 × 3 = 6|3 đĩa, mỗi đĩa 2 quả
🔁|2 × 3 = 3 × 2|Đổi chỗ, tích không đổi`,g:[['mulpic',{}],['muladd',{}]]},
...[2,3,4,5,6,7,8,9].map(t=>({n:'Bảng nhân '+t,e:'✖️',t,hi:[,,'Tích của bảng nhân 2 luôn là số chẵn.','Mỗi lần thêm 1, tích tăng 3.','Nhân 4 là nhân 2 rồi nhân 2 lần nữa.','Tích của bảng nhân 5 tận cùng là 0 hoặc 5.','Nhân 6 với số chẵn: 6 × 2 = 12, 6 × 4 = 24, 6 × 6 = 36, 6 × 8 = 48.','Mẹo nhớ: 5, 6, 7, 8 thì 56 = 7 × 8.','Nhân 8 là gấp đôi ba lần.','Bảng nhân 9: hai chữ số của tích cộng lại bằng 9.'][t],g:[['mul',{t}],['mulmiss',{t}],['mulstory',{t}],['mulpair',{t}]]}))]});

BHC.pack({id:'chia',sub:'toan',n:'Bảng chia',lv:4,k:'math',les:[
{n:'Phép chia là gì?',e:'➗',hi:'Có 6 cái kẹo, chia đều cho 2 bạn, mỗi bạn được 3 cái.',it:`🍬|6 : 2 = 3|Chia đều 6 cái cho 2 bạn
🔁|2 × 3 = 6|Vậy 6 : 2 = 3`,g:[['divpic',{}],['divstory',{t:2}]]},
...[2,3,4,5,6,7,8,9].map(t=>({n:'Bảng chia '+t,e:'➗',t,hi:`Muốn chia cho ${t}, em nhớ lại bảng nhân ${t}.`,div:1,g:[['div',{t}],['divmiss',{t}],['divstory',{t}],['mul',{t}]]}))]});

BHC.pack({id:'hinh',sub:'toan',n:'Hình học và đo lường',lv:3,k:'math',les:[
{n:'Khối cầu, khối trụ, khối hộp',lv:2,e:'📦',hi:'Quả bóng là khối cầu. Hộp quà là khối hộp.',it:`⚽|Khối cầu|Lăn được mọi phía
🥫|Khối trụ|Hai đáy tròn, lăn được
📦|Khối hộp|Các mặt phẳng, không lăn`,g:[['solid',{}],['solidthing',{}]]},
{n:'Đếm hình',e:'🔺',hi:'Nhìn kĩ rồi đếm từng loại hình.',it:`🔺|Tam giác|3 cạnh, 3 đỉnh
🟦|Hình vuông|4 cạnh bằng nhau
⭕|Hình tròn|Không có cạnh`,g:[['cntshape',{}],['shape',{}],['sides',{}]]},
{n:'Đo độ dài bằng xăng-ti-mét',e:'📏',hi:'Đặt vạch 0 của thước trùng một đầu vật cần đo.',it:`📏|cm|Xăng-ti-mét dùng đo vật ngắn
🚪|m|1 m = 100 cm`,g:[['ruler',{}],['unitlen',{}]]},
{n:'Mét, đề-xi-mét, ki-lô-mét',lv:4,e:'🛣️',hi:'1 m = 10 dm, 1 dm = 10 cm, 1 km = 1000 m.',it:`🚪|m|Chiều cao cánh cửa khoảng 2 m
🛣️|km|Quãng đường giữa hai thành phố`,g:[['convlen',{}],['unitlen',{}]]},
{n:'Nặng, nhẹ và ki-lô-gam',e:'⚖️',hi:'Bên nào nặng hơn thì đĩa cân hạ xuống.',it:`⚖️|kg|Ki-lô-gam dùng đo cân nặng
🍉|Quả dưa hấu|Nặng khoảng 3 kg`,g:[['scale',{}],['kg',{}]]},
{n:'Xem giờ đúng',lv:2,e:'🕒',hi:'Kim ngắn chỉ giờ, kim dài chỉ phút. Kim dài chỉ số 12 là giờ đúng.',it:`🕒|3 giờ|Kim ngắn chỉ 3, kim dài chỉ 12
🕗|8 giờ|Kim ngắn chỉ 8, kim dài chỉ 12`,g:[['clock',{m:[0]}],['daytime',{}]]},
{n:'Xem giờ rưỡi',e:'🕝',hi:'Kim dài chỉ số 6 là 30 phút, còn gọi là rưỡi.',it:`🕝|2 giờ 30 phút|Còn gọi là 2 giờ rưỡi
🕐|1 giờ|60 phút là 1 giờ`,g:[['clock',{m:[0,30]}],['daytime',{}]]},
{n:'Giờ và phút',lv:4,e:'⏱️',hi:'Mỗi số trên mặt đồng hồ cách nhau 5 phút.',it:`⏱️|15 phút|Kim dài chỉ số 3
⏱️|45 phút|Kim dài chỉ số 9`,g:[['clock',{m:[0,15,30,45]}],['addtime',{}]]},
{n:'Chu vi',lv:4,e:'🏃',hi:'Chu vi là độ dài đi hết một vòng quanh hình.',it:`🟦|Hình vuông|Cạnh × 4
🟥|Hình chữ nhật|(dài + rộng) × 2
🔺|Tam giác|Cộng ba cạnh`,g:[['peri',{}]]}]});

BHC.pack({id:'tuduy',sub:'toan',n:'Toán tư duy',lv:3,k:'math',les:[
{n:'Quy luật hình',lv:1,e:'🔴',hi:'Nhìn xem các hình lặp lại thế nào nhé!',it:`🔴🔵|Lặp hai|Đỏ, xanh, đỏ, xanh
🔴🔴🔵|Lặp ba|Đỏ, đỏ, xanh`,g:[['pat',{}]]},
{n:'Quy luật số',e:'📈',hi:'Xem mỗi bước tăng hay giảm bao nhiêu.',it:`📈|2, 4, 6, 8|Mỗi bước tăng 2
📉|20, 15, 10|Mỗi bước giảm 5`,g:[['seq',{max:60,s:[2,3,5,-2,-5]}],['pat',{}]]},
{n:'Quả bí ẩn',e:'🍎',hi:'Mỗi loại quả thay cho một số. Tìm số đó nhé!',it:`🍎|🍎 + 🍎 = 6|Vậy 🍎 = 3
🍌|🍌 + 3 = 8|Vậy 🍌 = 5`,g:[['fruit',{l:1}],['fruit',{l:2}]]},
{n:'Bài toán có lời văn',e:'📝',hi:'Đọc kĩ: thêm vào thì cộng, bớt đi thì trừ.',it:`📝|Có 5, thêm 3|5 + 3 = 8
📝|Có 9, cho 4|9 − 4 = 5
📝|Hơn nhau bao nhiêu?|Lấy số lớn trừ số bé`,g:[['story',{op:'+',max:30}],['story',{op:'-',max:30}],['story',{op:'d',max:30}]]},
{n:'Bài toán hai bước',lv:4,e:'🧠',hi:'Có bài phải làm hai phép tính mới ra đáp số.',it:`🧠|Bước 1|Tìm cái chưa biết đầu tiên
🧠|Bước 2|Dùng kết quả đó để tính tiếp`,g:[['story2',{}]]},
{n:'Cân thăng bằng',lv:4,e:'⚖️',hi:'Hai bên cân bằng nhau thì tổng hai bên bằng nhau.',it:`⚖️|4 + 5 = 3 + ?|Hai bên đều bằng 9, vậy ? = 6`,g:[['bal',{}],['fruit',{l:3}]]},
{n:'Gấp đôi và một nửa',lv:3,e:'🍕',hi:'Gấp đôi là lấy hai lần. Một nửa là chia làm hai phần bằng nhau.',it:`👯|Gấp đôi 4|4 + 4 = 8
🍕|Một nửa của 8|8 = 4 + 4, một nửa là 4`,g:[['dbl',{}]]}]});
