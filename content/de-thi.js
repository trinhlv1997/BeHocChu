// Ngân hàng riêng cho phòng thi, lớp 1 đến lớp 5 (khóa 2..6 trùng số thứ tự lớp trong lessons.js).
// doc: 8 bài đọc, cứ 2 bài cho một kì. cau: 4 kì, mỗi kì 16 câu Tiếng Việt, dạng "câu hỏi~đúng~sai|sai".
// toan: [kì sớm nhất được ra, hàm tạo câu]. k là bộ công cụ của lessons.js.
BHC.DE={
2:{doc:[
['Bé Na','Bé Na có cá. Bà có cà. Bố có bí.','Ai có cá?~bé Na~bà|bố','Bà có gì?~cà~cá|bí','Bố có gì?~bí~bơ|cà'],
['Bờ hồ','Bờ hồ có cò. Cò mò cá. Bé vẽ cò.','Bờ hồ có con gì?~cò~gà|bò','Cò làm gì?~mò cá~vẽ cá|ca hát','Bé vẽ gì?~vẽ cò~vẽ bà|vẽ hồ'],
['Nhà bà','Nhà bà ở quê. Nhà có gà, có chó, có cả thỏ. Nghỉ hè, bé về quê chơi với bà.','Nhà bà ở đâu?~ở quê~ở phố|ở biển','Nhà bà không có con gì?~con mèo~con gà|con thỏ','Khi nào bé về quê?~nghỉ hè~đi học|đi ngủ'],
['Đi chợ','Mẹ đi chợ. Mẹ mua cam, chuối và cá. Bé chạy ra đón mẹ. Mẹ cho bé quả cam to.','Mẹ đi đâu?~đi chợ~đi học|đi biển','Mẹ không mua gì?~rau~cam|cá','Mẹ cho bé cái gì?~quả cam~quả chuối|con cá'],
['Cây bàng','Trước sân trường có cây bàng to. Mùa hè, lá bàng xanh um. Giờ ra chơi, chúng em ngồi dưới gốc cây đọc truyện.','Cây bàng ở đâu?~trước sân trường~trong vườn nhà|bên bờ sông','Mùa hè, lá bàng thế nào?~xanh um~đỏ rực|rụng hết','Giờ ra chơi, chúng em làm gì dưới gốc cây?~đọc truyện~đá bóng|ăn cơm'],
['Mưa rào','Mây đen kéo đến. Gió thổi mạnh. Mưa rơi lộp độp trên mái nhà. Mẹ vội cất quần áo. Em giúp mẹ đóng cửa sổ.','Trước khi mưa, bầu trời có gì?~mây đen~trăng sáng|cầu vồng','Mẹ vội làm gì?~cất quần áo~nấu cơm|tưới cây','Em giúp mẹ việc gì?~đóng cửa sổ~quét nhà|rửa bát'],
['Chú gà trống','Nhà em có chú gà trống. Bộ lông chú óng mượt. Mỗi sáng, chú gáy vang gọi mọi người thức dậy. Em rất quý chú.','Bộ lông gà trống thế nào?~óng mượt~xù xì|trắng muốt','Mỗi sáng, gà trống làm gì?~gáy vang~đẻ trứng|bơi lội','Em có tình cảm gì với chú gà?~rất quý chú~sợ chú|ghét chú'],
['Bạn mới','Lớp em có bạn mới tên là Lan. Lan còn nhút nhát. Giờ ra chơi, Hà rủ Lan nhảy dây. Lan cười rất tươi. Từ đó hai bạn chơi thân với nhau.','Bạn mới tên là gì?~Lan~Hà|Hoa','Hà rủ Lan làm gì?~nhảy dây~đọc sách|vẽ tranh','Bài đọc khuyên em điều gì?~Hãy thân thiện với bạn mới.~Không nên nói chuyện với ai.|Chỉ chơi một mình.']],
cau:[`Tiếng “bà” có dấu thanh gì?~dấu huyền~dấu sắc|dấu hỏi
Tiếng “cá” có dấu thanh gì?~dấu sắc~dấu huyền|dấu nặng
Tiếng nào có âm b?~bé~mẹ|cô
Tiếng nào có âm m?~mẹ~bà|cá
Tiếng nào có dấu hỏi?~cỏ~cò|cọ
Tiếng nào có dấu ngã?~võ~vỏ|vó
Tiếng nào có dấu nặng?~mạ~má|mã
Tiếng nào không có dấu thanh?~dê~dế|bé
Con vật nào bắt đầu bằng chữ g?~gà~cá|bò
Chữ nào đứng đầu tiếng “lá”?~l~n|h
Chữ nào đứng đầu tiếng “hổ”?~h~k|l
Con gì kêu “ụm bò”?~con bò~con cá|con gà
Con gì kêu “meo meo”?~con mèo~con chó|con vịt
Tiếng nào có âm o?~bò~bê|bà
Tiếng “cô” có những chữ nào?~c và ô~c và o|k và ô
Tiếng nào có âm ê?~bê~be|bơ`,
`Tiếng nào có âm ch?~chó~trà|thỏ
Tiếng nào có âm nh?~nhà~ngà|khế
Tiếng nào có âm th?~thỏ~chợ|phở
Tiếng nào có âm kh?~khỉ~nghé|nhà
Âm nào đứng đầu tiếng “phở”?~ph~th|kh
Âm nào đứng đầu tiếng “tre”?~tr~ch|t
Tiếng nào có vần ai?~tai~tay|tao
Tiếng nào có vần ao?~sao~sau|sai
Tiếng nào có vần an?~bàn~bằng|bận
Tiếng nào có vần on?~con~cơm|còng
Tiếng nào có vần am?~cam~can|cơm
Từ nào viết đúng?~cái kẹo~cái cẹo|cái qẹo
Từ nào viết đúng?~ghế gỗ~gế gỗ|ghế ghỗ
Từ nào viết đúng?~nghỉ hè~ngỉ hè|nghĩ hè
Vật nào dùng để che mưa?~cái ô~cái ca|cái ghế
Gà trống gáy thế nào?~ò ó o~meo meo|gâu gâu`,
`Tiếng nào có vần ươn?~vườn~vuông|vượt
Tiếng nào có vần iêng?~miệng~miền|mịn
Tiếng nào có vần oan?~ngoan~ngang|khoang
Tiếng nào có vần ông?~sông~song|sóng
Từ nào viết đúng?~quả chuối~quả truối|quả chuốy
Từ nào viết đúng?~con nghé~con ngé|con ngể
Từ nào viết đúng?~cái kéo~cái céo|cái quéo
Từ nào chỉ người trong gia đình?~ông bà~cô giáo|bác sĩ
Từ nào chỉ đồ dùng học tập?~bút chì~cái nồi|cái gối
Từ nào chỉ con vật?~con thỏ~hoa hồng|quả cam
Ai dạy em học ở trường?~cô giáo~bác sĩ|chú công an
Khi được cho quà, em nói gì?~Con cảm ơn ạ.~Con chào bác ạ.|Con xin lỗi ạ.
Khi lỡ làm bạn ngã, em nói gì?~Tớ xin lỗi bạn.~Tớ cảm ơn bạn.|Tớ chào bạn.
Chữ cái đầu câu phải viết thế nào?~viết hoa~viết thường|viết nhỏ
Tên người nào viết đúng?~Minh Anh~minh anh|Minh anh
Ban đêm, em thấy gì trên bầu trời?~trăng và sao~mặt trời|cầu vồng`,
`Cuối câu hỏi dùng dấu gì?~dấu chấm hỏi~dấu chấm|dấu phẩy
Cuối câu kể dùng dấu gì?~dấu chấm~dấu chấm hỏi|dấu phẩy
Câu nào viết đúng?~Bé đi học.~bé đi học.|Bé Đi học
Câu nào là câu hỏi?~Bạn tên là gì?~Bạn rất ngoan.|Em chào cô.
Em … tay trước khi ăn.~rửa~đánh|mặc
Bầu trời trong …~xanh~ngọt|thơm
Từ nào trái nghĩa với “to”?~nhỏ~lớn|cao
Từ nào trái nghĩa với “cao”?~thấp~dài|to
Từ nào chỉ màu sắc?~đỏ~tròn|ngọt
Mùa hè, trời rất …~nóng~lạnh|rét
Từ nào viết đúng?~xe đạp~se đạp|xe đạb
Từ nào viết đúng?~trường học~chường học|trường hộc
Từ nào viết đúng?~dòng sông~ròng sông|dòng xông
Nghề nào chữa bệnh cho mọi người?~bác sĩ~giáo viên|nông dân
Câu “Mẹ nấu cơm.” có mấy tiếng?~3 tiếng~2 tiếng|4 tiếng
Tiếng nào có vần uyên?~khuyên~khuyết|khuya`],
toan:k=>{const {N,wp,rr,any,pickQ,shuf}=k,nm=()=>any(['Lan','Nam','Hà','Minh','An']);return[
[0,()=>{const a=rr(2,6),b=rr(1,9-a);return N('Giải bài toán',wp(`${nm()} có ${a} quả bóng. Mẹ cho thêm ${b} quả. Hỏi có tất cả mấy quả bóng?`),a+b,{n:3})}],
[0,()=>{const a=rr(5,10),b=rr(1,a-1);return N('Giải bài toán',wp(`Trên cành có ${a} con chim. ${b} con bay đi. Hỏi còn lại mấy con chim?`),a-b,{n:3})}],
[0,()=>{const s=shuf([1,2,3,4,5,6,7,8,9]).slice(0,4),x=rr(0,1),r=x?Math.max(...s):Math.min(...s);return pickQ(x?'Số nào lớn nhất?':'Số nào bé nhất?','',String(r),s.filter(v=>v!==r).map(String),{k:s.slice().sort().join()})}],
[0,()=>{const a=rr(1,8);return N('Trả lời câu hỏi',wp(`Số liền sau của ${a} là số nào?`),a+1,{n:3})}],
[2,()=>{const a=rr(1,5),b=rr(1,4);return N('Giải bài toán',wp(`Hộp thứ nhất có ${a*10} cái bút. Hộp thứ hai có ${b*10} cái bút. Hỏi cả hai hộp có bao nhiêu cái bút?`),(a+b)*10,{n:3})}],
[2,()=>{const a=rr(2,9),b=rr(1,9);return N('Trả lời câu hỏi',wp(`Số gồm ${a} chục và ${b} đơn vị là số nào?`),a*10+b,{n:3})}],
[3,()=>{const a=rr(2,5)*10+rr(0,5),b=rr(1,4)*10+rr(0,4);return N('Giải bài toán',wp(`Lớp 1A có ${a} quyển truyện, lớp 1B có ${b} quyển truyện. Hỏi cả hai lớp có bao nhiêu quyển truyện?`),a+b,{n:3})}],
[3,()=>{const a=rr(5,9)*10+rr(5,9),b=rr(1,4)*10+rr(0,5);return N('Giải bài toán',wp(`Sợi dây dài ${a} cm. Em cắt đi ${b} cm. Hỏi sợi dây còn lại dài bao nhiêu xăng-ti-mét?`),a-b,{n:3,unit:'cm'})}]]}},

3:{doc:[
['Ngày khai trường','Sáng nay là ngày khai trường. Sân trường rực rỡ cờ hoa. Mai mặc áo trắng, đeo khăn quàng đỏ. Em nắm tay một em lớp 1 còn bỡ ngỡ, dắt em vào lớp.','Sân trường hôm nay thế nào?~rực rỡ cờ hoa~vắng vẻ|ngập nước','Mai mặc áo màu gì?~màu trắng~màu đỏ|màu xanh','Việc làm của Mai cho thấy điều gì?~Mai quan tâm tới em nhỏ.~Mai thích đi chơi.|Mai còn bỡ ngỡ.'],
['Chiếc bút mực','Trong giờ viết, Tuấn quên bút nên ngồi buồn thiu. Vy thấy vậy liền lấy chiếc bút mới trong hộp cho Tuấn mượn. Tuấn vui vẻ viết bài và cảm ơn Vy.','Vì sao Tuấn buồn?~vì quên bút~vì bị ốm|vì viết xấu','Vy đã làm gì?~cho Tuấn mượn bút~mách cô giáo|cười Tuấn','Vy là người bạn thế nào?~biết giúp đỡ bạn~hay quên|lười học'],
['Vườn rau của ông','Ông em trồng một vườn rau nhỏ sau nhà. Luống cải xanh mơn mởn. Giàn mướp nở hoa vàng tươi. Chiều chiều, em cùng ông tưới nước, bắt sâu. Bữa cơm nào nhà em cũng có rau sạch.','Vườn rau ở đâu?~sau nhà~trước sân trường|bên bờ biển','Hoa mướp có màu gì?~vàng tươi~trắng tinh|tím biếc','Em cùng ông làm việc gì?~tưới nước, bắt sâu~nấu cơm, rửa bát|đi chợ bán rau'],
['Quà của bố','Bố đi công tác về. Bố tặng chị Hoa quyển truyện, tặng em Bi con quay gỗ. Hai chị em ôm lấy bố. Bi thì thầm: “Quà con thích nhất là bố về nhà!”','Bố tặng chị Hoa cái gì?~quyển truyện~con quay|cái cặp','Bi thích món quà nào nhất?~bố về nhà~con quay gỗ|quyển truyện','Câu chuyện nói về điều gì?~tình yêu thương trong gia đình~cách làm con quay|chuyến đi biển'],
['Dòng sông quê em','Dòng sông quê em trong vắt. Buổi sáng, mặt nước lấp lánh ánh nắng. Thuyền bè qua lại nhộn nhịp. Buổi tối, trăng lên, sông như dải lụa bạc. Chúng em không bao giờ vứt rác xuống sông.','Nước sông thế nào?~trong vắt~đục ngầu|đen kịt','Buổi tối, dòng sông được so sánh với gì?~dải lụa bạc~con đường làng|tấm gương vỡ','Các bạn nhỏ giữ sông sạch bằng cách nào?~không vứt rác xuống sông~không đi thuyền|không ngắm trăng'],
['Kiến và chim bồ câu','Kiến khát nước, xuống suối uống và bị nước cuốn đi. Bồ câu thả chiếc lá xuống. Kiến bám vào lá và thoát chết. Hôm sau, thấy người thợ săn định bắn bồ câu, kiến đốt vào chân ông ta. Bồ câu nghe động, bay đi mất.','Bồ câu cứu kiến bằng gì?~chiếc lá~hòn đá|sợi dây','Kiến đã làm gì để cứu bồ câu?~đốt vào chân thợ săn~gọi bạn bè đến|thả chiếc lá','Câu chuyện khuyên em điều gì?~Hãy giúp đỡ lẫn nhau.~Không nên uống nước suối.|Kiến khoẻ hơn chim.'],
['Bác đưa thư','Bác Hải là người đưa thư. Dù trời nắng hay mưa, bác vẫn đạp xe đi khắp xóm. Nhận được thư của anh trai ở đảo xa, Minh mừng lắm. Minh chạy vào nhà rót cốc nước mát mời bác.','Bác Hải làm nghề gì?~đưa thư~dạy học|lái tàu','Ai gửi thư cho Minh?~anh trai~bố|bác Hải','Vì sao Minh mời bác cốc nước?~vì Minh biết ơn bác~vì bác xin nước|vì Minh không khát'],
['Cây dừa','Cây dừa đứng thẳng bên bờ ao. Tàu lá dừa như chiếc lược chải vào mây xanh. Quả dừa treo lủng lẳng trên cao. Nước dừa ngọt mát. Người ta dùng lá dừa lợp nhà, dùng xơ dừa bện dây.','Tàu lá dừa giống cái gì?~chiếc lược~chiếc quạt máy|cái ô','Nước dừa có vị thế nào?~ngọt mát~chua loét|đắng ngắt','Người ta dùng xơ dừa để làm gì?~bện dây~lợp nhà|nấu canh']],
cau:[`Từ nào chỉ người?~học sinh~quyển vở|con mèo
Từ nào chỉ đồ vật?~cái bàn~cô giáo|chạy nhảy
Từ nào chỉ con vật?~con trâu~cây tre|cái chổi
Từ nào chỉ cây cối?~cây xoài~chú bộ đội|cái thìa
Từ nào chỉ hoạt động?~đọc sách~quyển sách|xinh đẹp
Từ nào chỉ đặc điểm?~chăm chỉ~viết bài|cô giáo
Từ nào chỉ hoạt động của học sinh?~viết bài~cày ruộng|khám bệnh
Từ nào viết đúng?~kể chuyện~kể truyện|cể chuyện
Từ nào viết đúng?~gồ ghề~gồ gề|ghồ ghề
Từ nào viết đúng?~nghe nhạc~nge nhạc|nghe nhặc
Đàn … bơi dưới ao.~cá~gà|mèo
Từ nào tả mái tóc của mẹ?~mượt mà~ngọt lịm|ồn ào
Khi gặp thầy cô, em làm gì?~khoanh tay chào~chạy đi chỗ khác|im lặng
Dòng nào xếp đúng thứ tự bảng chữ cái?~a, b, c~b, a, c|c, b, a
Từ nào không cùng nhóm với các từ còn lại?~quả táo~cái bút|quyển vở
Con … kéo cày giúp bác nông dân.~trâu~mèo|gà`,
`Câu nào giới thiệu về người?~Mẹ em là bác sĩ.~Mẹ em nấu cơm.|Mẹ em rất hiền.
Câu nào nêu hoạt động?~Bé tưới cây.~Bé là học sinh.|Bé rất xinh.
Câu nào nêu đặc điểm?~Bầu trời xanh ngắt.~Chim bay về tổ.|Em là lớp trưởng.
Ai trong gia đình là em của bố?~cô, chú~cậu, dì|ông, bà
Ai trong gia đình là em trai của mẹ?~cậu~chú|bác gái
Từ nào nói về tình cảm gia đình?~yêu thương~giận hờn|lạnh lùng
Từ nào trái nghĩa với “chăm chỉ”?~lười biếng~siêng năng|cần cù
Từ nào trái nghĩa với “đầu tiên”?~cuối cùng~thứ hai|đứng trước
Từ nào có nghĩa giống “siêng năng”?~chăm chỉ~lười nhác|chậm chạp
Từ nào viết đúng?~con trai~con chai|con trây
Từ nào viết đúng?~chăn chiếu~trăn chiếu|chăn triếu
Từ nào viết đúng?~suy nghĩ~suy ngĩ|xuy nghĩ
Cuối câu “Bạn đang làm gì” cần dấu gì?~dấu chấm hỏi~dấu chấm|dấu chấm than
Mẹ … áo cho em.~vá~nấu|uống
Bộ phận nào trả lời câu hỏi “Ai?” trong câu “Bố đọc báo.”?~Bố~đọc|đọc báo
Bộ phận nào trả lời câu hỏi “Làm gì?” trong câu “Lan quét nhà.”?~quét nhà~Lan|nhà`,
`Câu nào dùng dấu phẩy đúng?~Em mua bút, vở và thước.~Em mua, bút vở và thước.|Em, mua bút vở và thước.
Cuối câu “Ôi, bông hoa đẹp quá” cần dấu gì?~dấu chấm than~dấu chấm hỏi|dấu phẩy
Từ nào viết đúng?~sạch sẽ~xạch sẽ|sạch xẽ
Từ nào viết đúng?~rực rỡ~dực dỡ|rực dỡ
Từ nào viết đúng?~nước chảy xiết~nước chảy siết|nước trảy xiết
Từ nào viết đúng?~lung linh~nung ninh|lung ninh
Mùa nào hoa đào nở, Tết đến?~mùa xuân~mùa hạ|mùa thu
Con vật nào sống dưới biển?~cá heo~con voi|con khỉ
Từ nào tả tiếng mưa?~rào rào~líu lo|róc rách
Từ nào tả tiếng chim hót?~líu lo~ầm ầm|lộp độp
Từ nào chỉ thời tiết?~nắng gắt~dòng suối|cánh đồng
Việc nào giúp bảo vệ cây xanh?~tưới cây~bẻ cành|khắc tên lên thân cây
Bộ phận nào trả lời câu hỏi “Ở đâu?” trong câu “Chim hót trên cành cây.”?~trên cành cây~Chim|hót
Bộ phận nào trả lời câu hỏi “Khi nào?” trong câu “Mùa hè, ve kêu râm ran.”?~Mùa hè~ve|kêu râm ran
Từ nào trái nghĩa với “nóng”?~lạnh~ấm|oi bức
Loài cây nào sống ở sa mạc?~xương rồng~hoa sen|bèo tây`,
`Thủ đô của nước ta là thành phố nào?~Hà Nội~Huế|Đà Nẵng
Tên riêng nào viết đúng?~Việt Nam~việt Nam|Việt nam
Bộ phận nào trả lời câu hỏi “Vì sao?” trong câu “Vì ốm, Lan phải nghỉ học.”?~Vì ốm~Lan|nghỉ học
Bộ phận nào trả lời câu hỏi “Để làm gì?” trong câu “Em tập thể dục để khoẻ mạnh.”?~để khoẻ mạnh~Em|tập thể dục
Từ nào chỉ nghề nghiệp?~thợ xây~ngôi nhà|xây dựng
Ai trồng ra lúa gạo?~bác nông dân~chú lái xe|cô y tá
Từ nào có nghĩa giống “đất nước”?~Tổ quốc~làng xóm|gia đình
Người Việt Nam gọi Bác Hồ bằng từ nào?~Bác~Cậu|Dì
Từ nào viết đúng?~giữ gìn~dữ gìn|giữ dìn
Từ nào viết đúng?~chiến sĩ~chiến xĩ|triến sĩ
Từ nào trái nghĩa với “dũng cảm”?~nhút nhát~gan dạ|anh hùng
Khi bạn được khen, em nói gì?~Chúc mừng bạn!~Tớ xin lỗi bạn.|Bạn đi về đi.
Câu nào là lời đề nghị lịch sự?~Bạn cho tớ mượn bút nhé!~Đưa bút đây!|Bút đâu?
Từ nào tả lá cờ Tổ quốc?~đỏ thắm~xanh biếc|trắng tinh
Công cha như núi … Sơn.~Thái~Trường|Hoàng
Từ nào không cùng nhóm với các từ còn lại?~cánh đồng~giáo viên|công nhân`],
toan:k=>{const {N,wp,rr,any}=k,nm=()=>any(['Lan','Nam','Hà','Minh','Mai']);return[
[0,()=>{const a=rr(6,9),b=rr(11-a,9);return N('Giải bài toán',wp(`${nm()} có ${a} viên bi, bạn cho thêm ${b} viên. Hỏi có tất cả bao nhiêu viên bi?`),a+b,{n:3})}],
[0,()=>{const a=rr(11,17),b=rr(a-9,9);return N('Giải bài toán',wp(`Rổ có ${a} quả trứng. Mẹ lấy ra ${b} quả. Hỏi trong rổ còn bao nhiêu quả trứng?`),a-b,{n:3})}],
[0,()=>{const a=rr(25,58),b=rr(13,38);return N('Giải bài toán',wp(`Buổi sáng cửa hàng bán ${a} kg gạo, buổi chiều bán nhiều hơn buổi sáng ${b} kg. Hỏi buổi chiều bán bao nhiêu ki-lô-gam gạo?`),a+b,{n:3,unit:'kg'})}],
[0,()=>{const a=rr(41,90),b=rr(12,38);return N('Giải bài toán',wp(`Bao ngô nặng ${a} kg. Bao thóc nhẹ hơn bao ngô ${b} kg. Hỏi bao thóc nặng bao nhiêu ki-lô-gam?`),a-b,{n:3,unit:'kg'})}],
[0,()=>{const a=rr(12,45),b=rr(11,40);return N('Tìm số còn thiếu',wp(`Số nào cộng với ${a} thì bằng ${a+b}?`),b,{pad:.5,n:3})}],
[2,()=>{const a=rr(3,9);return N('Giải bài toán',wp(`Mỗi đôi tất có 2 chiếc. Hỏi ${a} đôi tất có bao nhiêu chiếc?`),a*2,{n:3})}],
[2,()=>{const a=rr(3,9);return N('Giải bài toán',wp(`Có ${a*5} cái kẹo chia đều cho 5 bạn. Hỏi mỗi bạn được mấy cái kẹo?`),a,{n:3})}],
[3,()=>{const a=rr(120,450),b=rr(110,420);return N('Giải bài toán',wp(`Trường có ${a} bạn nam và ${b} bạn nữ. Hỏi trường có tất cả bao nhiêu bạn?`),a+b,{pad:.5,n:3})}],
[3,()=>{const a=rr(2,9),b=rr(2,9),c=rr(2,9);return N('Tính độ dài',wp(`Đường gấp khúc có ba đoạn dài ${a} cm, ${b} cm và ${c} cm. Đường gấp khúc dài bao nhiêu?`),a+b+c,{n:3,unit:'cm'})}]]}},

4:{doc:[
['Buổi sáng ở làng','Mặt trời nhô lên sau rặng tre. Làn sương mỏng tan dần. Trên đường làng, các cô bác gánh rau ra chợ. Tiếng trẻ con gọi nhau đi học ríu rít như bầy chim non. Khói bếp bay lên từ những mái nhà. Một ngày mới bắt đầu.','Mặt trời nhô lên từ đâu?~sau rặng tre~sau ngọn núi|trên mặt biển|bên kia sông','Tiếng trẻ con được so sánh với gì?~bầy chim non~làn khói bếp|dòng suối nhỏ|tiếng trống trường','Bài đọc tả cảnh vào lúc nào?~buổi sáng~buổi trưa|buổi chiều|buổi tối'],
['Con lợn đất','Tết năm ngoái, mẹ mua cho Phúc một con lợn đất. Phúc bỏ tiền mừng tuổi vào đó. Em định cuối năm mua một chiếc ô tô điều khiển. Nhưng khi nghe tin các bạn vùng lũ mất hết sách vở, Phúc đã đập lợn đất, gửi tất cả tiền tặng các bạn.','Phúc bỏ gì vào lợn đất?~tiền mừng tuổi~kẹo bánh|thư của mẹ|viên bi','Lúc đầu Phúc định mua gì?~ô tô điều khiển~sách vở|con lợn đất|quần áo mới','Phúc là cậu bé thế nào?~biết chia sẻ với người khác~thích tiêu tiền|hay giận dỗi|lười học'],
['Lớp học trên đảo','Trên hòn đảo nhỏ, lớp học của thầy Hùng chỉ có chín bạn. Mỗi khi biển động, tàu không ra được, thầy trò ăn cơm với cá khô. Tối đến, thầy dạy các bạn ngắm sao để tìm phương hướng. Bạn nào cũng ước lớn lên được lái tàu ra khơi.','Lớp của thầy Hùng có bao nhiêu bạn?~chín bạn~bảy bạn|mười chín bạn|ba bạn','Khi nào thầy trò ăn cơm với cá khô?~khi biển động~khi trời nắng|khi có khách|khi nghỉ hè','Các bạn nhỏ ước mơ điều gì?~được lái tàu ra khơi~được làm bác sĩ|được ngắm sao|được nghỉ học'],
['Cây sồi và cây sậy','Cây sồi to lớn chê cây sậy yếu ớt. Một đêm, bão nổi lên dữ dội. Sồi đứng thẳng chống lại gió nên bị bật gốc. Những cây sậy thì ngả theo chiều gió và nép vào nhau. Sáng ra, sậy vẫn xanh tươi bên bờ suối.','Cây sồi chê cây sậy điều gì?~yếu ớt~xấu xí|lười biếng|tham lam','Vì sao cây sồi bị bật gốc?~vì đứng thẳng chống lại gió~vì bị người chặt|vì thiếu nước|vì quá già','Câu chuyện khuyên ta điều gì?~Không nên coi thường người khác.~Nên sống một mình.|Nên trồng nhiều sồi.|Không nên ra ngoài buổi tối.'],
['Người thợ gốm','Ông Tư ngồi bên bàn xoay từ sáng sớm. Đôi bàn tay chai sần của ông nhẹ nhàng vuốt khối đất. Chẳng mấy chốc, một chiếc bình cổ cao hiện ra. Ông bảo: “Làm gốm phải kiên nhẫn. Vội một chút là hỏng cả bình.” Tôi nhìn ông, thấy yêu nghề của làng mình hơn.','Đôi bàn tay của ông Tư thế nào?~chai sần~trắng trẻo|nhỏ xíu|mềm mại','Theo ông Tư, làm gốm cần điều gì nhất?~kiên nhẫn~sức khoẻ|nhanh tay|nhiều tiền','Bạn nhỏ cảm thấy thế nào khi nhìn ông làm việc?~yêu nghề của làng hơn~buồn chán|sợ hãi|tức giận'],
['Chim én về','Mùa đông, đàn én bay về phương nam tránh rét. Đường xa hàng nghìn cây số, chúng thay nhau bay đầu để cản gió. Khi hoa đào hé nụ, én lại trở về. Bà bảo: “Én về là mùa xuân đến.” Nam ngước nhìn những cánh chim chao liệng trên nền trời xanh.','Vì sao mùa đông én bay về phương nam?~để tránh rét~để tìm bạn|để ngắm hoa đào|để tránh thợ săn','Đàn én vượt đường xa bằng cách nào?~thay nhau bay đầu~bay một mình|đậu trên tàu thuyền|chỉ bay ban đêm','Én về báo hiệu mùa nào?~mùa xuân~mùa hạ|mùa thu|mùa đông'],
['Giọt nước Long Lanh','Long Lanh là một giọt nước ở biển. Nắng chiếu ấm, Long Lanh biến thành hơi, bay lên cao. Gặp lạnh, vô số hạt nước nhỏ tụ lại thành mây. Mây nặng dần, Long Lanh cùng các bạn rơi xuống thành mưa, tưới mát cánh đồng rồi theo sông trở về biển.','Lúc đầu Long Lanh ở đâu?~ở biển~ở trên mây|ở cánh đồng|ở trong giếng','Long Lanh biến thành hơi nhờ đâu?~nhờ nắng ấm~nhờ gió lạnh|nhờ dòng sông|nhờ đám mây','Bài đọc giải thích điều gì?~vòng đi của nước trong tự nhiên~cách bơi ở biển|vì sao có gió|cách trồng lúa'],
['Hội đua thuyền','Mồng bốn Tết, làng tôi mở hội đua thuyền. Hai bên bờ sông, người xem đông nghịt. Tiếng trống vang lên, những con thuyền lao đi như tên bắn. Các tay chèo đồng loạt đẩy mái chèo. Thuyền xóm Đông về nhất, nhưng cả hai đội đều ôm nhau cười vang.','Hội đua thuyền diễn ra khi nào?~mồng bốn Tết~rằm tháng Tám|mồng một Tết|cuối năm học','Thuyền lao đi được so sánh với gì?~tên bắn~cá bơi|gió thổi|ngựa phi','Kết thúc cuộc đua, hai đội thế nào?~ôm nhau cười vang~cãi nhau|buồn bã ra về|đua lại lần nữa']],
cau:[`Từ nào có nghĩa giống “to”?~lớn~bé|thấp|gầy
Từ nào có nghĩa giống “chăm chỉ”?~siêng năng~lười biếng|thông minh|nhanh nhẹn
Từ nào có nghĩa giống “đất nước”?~non sông~bản làng|đồng ruộng|thành phố
Từ nào trái nghĩa với “rộng”?~hẹp~to|dài|sâu
Từ nào trái nghĩa với “sáng sủa”?~tối tăm~rực rỡ|sạch sẽ|trong trẻo
Từ nào chỉ hoạt động?~trồng cây~cây xanh|xanh tươi|vườn cây
Từ nào chỉ đặc điểm?~hiền lành~dạy học|cô giáo|bài học
Từ nào viết đúng?~xôn xao~sôn sao|xôn sao|sôn xao
Từ nào viết đúng?~nóng nực~nóng lực|lóng nực|lóng lực
Từ nào viết đúng?~truyền thống~chuyền thống|truyền thốn|chuyền thốn
Từ nào không cùng nhóm với các từ còn lại?~quyển sách~kĩ sư|bác sĩ|giáo viên
Câu nào có đủ người và việc làm?~Em tưới rau.~Vườn rau.|Rất xanh.|Bên bờ ao.
Bút, vở, thước gọi chung là gì?~đồ dùng học tập~đồ chơi|quần áo|đồ ăn
Trái nghĩa với “đoàn kết” là từ nào?~chia rẽ~gắn bó|thân thiết|hợp sức
Từ nào chỉ người lao động trí óc?~nhà khoa học~thợ nề|thợ mỏ|bác nông dân
Chọn từ điền đúng: Lên thác xuống …~ghềnh~suối|núi|biển`,
`Câu nào có hình ảnh so sánh?~Trăng tròn như quả bóng.~Trăng rất sáng.|Trăng lên cao.|Em ngắm trăng.
Trong câu “Mắt mèo sáng như đèn pha.”, từ so sánh là từ nào?~như~mắt|sáng|đèn pha
Chọn từ điền đúng: Trẻ em như … trên cành.~búp~đá|mây|sóng
Câu nào là câu hỏi?~Bao giờ bạn về quê?~Bạn về quê vui quá!|Bạn hãy về quê đi.|Bạn về quê rồi.
Câu nào là câu cảm?~Ôi, biển đẹp quá!~Biển ở đâu?|Biển có nhiều cá.|Hãy ra biển đi!
Câu nào là câu khiến?~Em hãy giữ trật tự!~Em đang học bài.|Em học bài chưa?|Lớp học yên quá!
Từ nào viết đúng?~chia sẻ~chia xẻ|tria sẻ|chia sẽ
Từ nào viết đúng?~sản xuất~xản xuất|sản suất|xản suất
Từ nào viết đúng?~dòng suối~giòng suối|dòng xuối|ròng suối
Tiếng suối chảy được tả bằng từ nào?~róc rách~ầm ầm|líu lo|lạch bạch
Từ nào nói về quê hương?~luỹ tre làng~nhà chọc trời|tàu vũ trụ|sao chổi
Từ nào có nghĩa giống “bảo vệ”?~giữ gìn~phá hoại|vứt bỏ|lãng quên
Từ nào trái nghĩa với “ồn ào”?~yên tĩnh~náo nhiệt|vui vẻ|đông đúc
Cuối câu khiến thường dùng dấu gì?~dấu chấm than~dấu chấm hỏi|dấu hai chấm|dấu phẩy
Lễ hội là dịp để làm gì?~mọi người vui chơi, tưởng nhớ người có công~mọi người ngủ cả ngày|mọi người bỏ quê đi|mọi người làm ruộng
Chọn từ điền đúng: Một con ngựa đau, cả tàu bỏ …~cỏ~cơm|nước|rơm`,
`Dấu nào báo hiệu lời nói của nhân vật đứng sau nó?~dấu hai chấm~dấu phẩy|dấu chấm hỏi|dấu chấm than
Dấu nào đặt đầu dòng khi viết lời đối thoại?~dấu gạch ngang~dấu ngoặc kép|dấu phẩy|dấu chấm
Bộ phận nào trả lời câu hỏi “Khi nào?” trong câu “Buổi tối, cả nhà xem phim.”?~Buổi tối~cả nhà|xem phim|phim
Bộ phận nào trả lời câu hỏi “Ở đâu?” trong câu “Ngoài đồng, lúa chín vàng.”?~Ngoài đồng~lúa|chín vàng|vàng
Tên riêng nào viết đúng?~Hồ Chí Minh~Hồ chí Minh|Hồ Chí minh|hồ Chí Minh
Từ nào viết đúng?~trung thành~chung thành|trung thàn|chung thàn
Từ nào viết đúng?~rung rinh~dung dinh|rung dinh|giung ginh
Từ nào chỉ môn thể thao?~bơi lội~đàn bầu|hội hoạ|ca hát
Từ nào chỉ nhạc cụ dân tộc?~đàn bầu~bóng bàn|cây cọ|cờ vua
Người sáng tác bài hát gọi là gì?~nhạc sĩ~hoạ sĩ|thi sĩ|nghệ sĩ xiếc
Người vẽ tranh gọi là gì?~hoạ sĩ~nhạc sĩ|bác sĩ|võ sĩ
Từ nào có nghĩa giống “dũng cảm”?~gan dạ~nhút nhát|hiền lành|vội vàng
Từ nào trái nghĩa với “tiết kiệm”?~lãng phí~dành dụm|chắt chiu|chăm chỉ
Việc nào bảo vệ thiên nhiên?~trồng rừng~đốt rừng|săn thú hiếm|xả rác xuống biển
Chọn từ điền đúng: Có công mài sắt, có ngày nên …~kim~dao|vàng|việc
Từ nào không cùng nhóm với các từ còn lại?~con đường~con hổ|con voi|con báo`,
`Bộ phận nào trả lời câu hỏi “Bằng gì?” trong câu “Em viết bài bằng bút máy.”?~bằng bút máy~Em|viết bài|bài
Bộ phận nào trả lời câu hỏi “Vì sao?” trong câu “Em nghỉ học vì bị sốt.”?~vì bị sốt~Em|nghỉ học|học
Bộ phận nào trả lời câu hỏi “Để làm gì?” trong câu “Chúng em trồng cây để sân trường mát hơn.”?~để sân trường mát hơn~Chúng em|trồng cây|sân trường
Câu nào dùng dấu phẩy đúng?~Mùa thu, trời trong xanh.~Mùa thu trời, trong xanh.|Mùa, thu trời trong xanh.|Mùa thu trời trong, xanh.
Từ nào viết đúng?~trái đất~chái đất|trái đấc|chái đấc
Từ nào viết đúng?~khám phá~kám phá|khám fá|khán phá
Từ nào chỉ hành tinh chúng ta đang sống?~Trái Đất~Mặt Trăng|Mặt Trời|Sao Hoả
Từ nào có nghĩa giống “hoà bình”?~yên bình~chiến tranh|ồn ào|xung đột
Ai là người nghiên cứu, tìm ra điều mới?~nhà khoa học~người bán hàng|ca sĩ|người mẫu
Chọn từ điền đúng: Uống nước nhớ …~nguồn~giếng|sông|bạn
Chọn từ điền đúng: Ăn quả nhớ kẻ trồng …~cây~hoa|lúa|rau
Câu “Bác gà trống gọi cả xóm dậy.” coi con gà như ai?~như một con người~như một đồ vật|như một cái cây|như một ngôi nhà
Từ nào trái nghĩa với “hiện đại”?~cổ xưa~mới mẻ|tiên tiến|nhanh chóng
Trong thư, phần đầu tiên thường viết gì?~nơi viết và ngày tháng~chữ kí|lời chúc cuối thư|tên người bưu tá
Từ nào nói về tình bạn?~thân thiết~thờ ơ|ghen ghét|xa lạ
Nhóm nào chỉ gồm từ chỉ sự vật?~sông, núi, biển~chạy, núi, xanh|đẹp, sông, bơi|xa, rộng, biển`],
toan:k=>{const {N,wp,rr,any}=k;return[
[0,()=>{const a=rr(3,9),b=rr(4,9);return N('Giải bài toán',wp(`Mỗi hàng có ${b} học sinh. Hỏi ${a} hàng như thế có bao nhiêu học sinh?`),a*b,{n:3})}],
[0,()=>{const a=rr(3,9),b=rr(4,9);return N('Giải bài toán',wp(`Có ${a*b} quyển vở chia đều cho ${a} bạn. Hỏi mỗi bạn được mấy quyển vở?`),b,{n:3})}],
[0,()=>{const a=rr(12,30),b=rr(2,4);return N('Giải bài toán',wp(`Con hái được ${a} quả cam. Mẹ hái được gấp ${b} lần số cam của con. Hỏi mẹ hái được bao nhiêu quả cam?`),a*b,{n:3})}],
[0,()=>{const a=rr(5,20),b=rr(2,5);return N('Giải bài toán',wp(`Bao gạo có ${a*b} kg. Đã bán ${k.fr(1,b)} số gạo đó. Hỏi đã bán bao nhiêu ki-lô-gam?`),a,{n:3,unit:'kg'})}],
[1,()=>{const a=rr(15,40),b=rr(5,14);return N('Giải bài toán',wp(`Ngăn trên có ${a} quyển sách. Ngăn dưới có nhiều hơn ngăn trên ${b} quyển. Hỏi cả hai ngăn có bao nhiêu quyển sách?`),2*a+b,{pad:.4,n:3})}],
[1,()=>{const a=rr(3,8),b=rr(4,9),c=rr(5,20);return N('Giải bài toán',wp(`Mẹ mua ${a} túi kẹo, mỗi túi ${b} cái, và ăn hết ${Math.min(c,a*b-2)} cái. Hỏi còn lại bao nhiêu cái kẹo?`),a*b-Math.min(c,a*b-2),{pad:.4,n:3})}],
[2,()=>{const a=rr(5,20),b=rr(3,a-1);return N('Tính chu vi',wp(`Mảnh vườn hình chữ nhật dài ${a} m, rộng ${b} m. Chu vi mảnh vườn là bao nhiêu?`),2*(a+b),{pad:.4,n:3,unit:'m'})}],
[2,()=>{const a=rr(12,38)*1000,b=rr(11,40)*1000;return N('Giải bài toán',wp(`Ngày đầu kho nhập ${k.fmt(a)} viên gạch, ngày sau nhập ${k.fmt(b)} viên. Hỏi cả hai ngày nhập bao nhiêu viên gạch?`),a+b,{n:3})}],
[2,()=>{const t=rr(2,6),n=rr(3,8),m=n+rr(1,4);return N('Giải bài toán',wp(`${n} hộp bút có ${n*t*2} cái bút, các hộp như nhau. Hỏi ${m} hộp như thế có bao nhiêu cái bút?`),m*t*2,{pad:.4,n:3})}]]}},

5:{doc:[
['Bưu thiếp của chị','Chị Hạnh đi học xa. Cứ đầu tháng, chị lại gửi về một tấm bưu thiếp tự vẽ. Tháng này là cầu Trường Tiền soi bóng xuống sông Hương. Mặt sau chị viết: “Em nhớ tưới cây hồng giúp chị nhé!” Sáng nào Tâm cũng ra vườn. Khi bông hồng đầu tiên nở, em chụp ảnh gửi cho chị.','Chị Hạnh gửi bưu thiếp vào lúc nào?~đầu tháng~cuối tuần|ngày Tết|cuối năm','Tấm bưu thiếp tháng này vẽ gì?~cầu Trường Tiền~cây hồng|chợ Bến Thành|Hồ Gươm','Vì sao Tâm chụp ảnh bông hồng gửi chị?~để báo tin cây chị dặn đã nở hoa~để xin tiền|để khoe máy ảnh|để đổi bưu thiếp'],
['Hạt giống trung thực','Nhà vua phát cho mỗi người một thúng thóc và hẹn ai thu hoạch nhiều nhất sẽ được nối ngôi. Đến ngày hẹn, mọi người chở thóc đầy sân. Chỉ có cậu bé Chôm lo lắng thưa: “Con không làm sao cho thóc nảy mầm được.” Vua cười: “Thóc ta phát đã luộc chín.” Rồi vua truyền ngôi cho Chôm.','Vì sao thóc của Chôm không nảy mầm?~vì thóc đã luộc chín~vì Chôm quên tưới|vì trời hạn hán|vì chuột ăn mất','Chôm khác mọi người ở điểm nào?~dám nói sự thật~nhiều thóc nhất|khoẻ nhất|đến muộn nhất','Câu chuyện ca ngợi đức tính gì?~trung thực~tiết kiệm|khéo tay|khiêm tốn'],
['Chiếc diều của Tí','Hè này, ông ngoại vót tre làm cho Tí một chiếc diều. Tí dán giấy đỏ, gắn thêm cây sáo nhỏ. Chiều đến, em chạy ngược gió trên bờ đê. Diều bay lên, chao liệng như một chú chim. Tiếng sáo vi vu vọng xuống. Tí ngước nhìn, ước một ngày được bay cao để ngắm cả làng mình.','Ai làm diều cho Tí?~ông ngoại~bố|anh trai|cô giáo','Chiếc diều được so sánh với gì?~một chú chim~một con thuyền|dải lụa|đám mây','Tí ước điều gì?~được bay cao ngắm cả làng~có nhiều diều hơn|được về thành phố|được thổi sáo'],
['Người thầy đi bộ','Thầy Bình dạy ở điểm trường trên núi. Đường dốc, xe máy không lên được, thầy đi bộ gần hai giờ mỗi sáng. Trong ba lô của thầy luôn có thuốc cảm và vài gói mì cho học trò. Có người hỏi vì sao thầy không về xuôi, thầy cười: “Các em còn chờ tôi dạy chữ.”','Vì sao thầy Bình phải đi bộ?~vì đường dốc, xe không lên được~vì thầy thích đi bộ|vì xe bị hỏng|vì nhà gần trường','Trong ba lô thầy mang gì cho học trò?~thuốc cảm và mì gói~quần áo mới|đồ chơi|bánh kẹo','Câu nói của thầy cho thấy điều gì?~thầy yêu thương học trò~thầy sợ đi xa|thầy không có nhà|thầy thích leo núi'],
['Rừng ngập mặn','Ven biển quê tôi có khu rừng ngập mặn. Rễ đước cắm xuống bùn như những chiếc nơm khổng lồ. Rừng chắn sóng, giữ đất và là nhà của tôm, cua, cá. Có thời người ta chặt đước nuôi tôm, sóng tràn vào làng. Từ đó, cả làng cùng trồng lại rừng. Giờ đây, chim cò lại rủ nhau về.','Rễ đước được so sánh với gì?~những chiếc nơm khổng lồ~những con rắn|những cây cột|những sợi dây','Điều gì xảy ra khi người ta chặt đước?~sóng tràn vào làng~tôm cua nhiều hơn|chim cò về đông|đất rộng thêm','Dân làng đã làm gì để sửa sai?~cùng trồng lại rừng~xây nhà cao tầng|chuyển đi nơi khác|đuổi chim cò'],
['Trạng nguyên nhỏ tuổi','Nguyễn Hiền sống ở thời nhà Trần. Nhà nghèo, cậu phải nghỉ học đi chăn trâu. Ban ngày, cậu đứng ngoài cửa lớp nghe thầy giảng. Ban đêm, cậu bắt đom đóm bỏ vào vỏ trứng làm đèn để đọc sách mượn của bạn. Nhờ chăm chỉ, Nguyễn Hiền đỗ Trạng nguyên khi mới mười ba tuổi.','Vì sao Nguyễn Hiền phải nghỉ học?~vì nhà nghèo~vì lười học|vì bị ốm|vì trường xa','Buổi tối, Nguyễn Hiền học bằng ánh sáng nào?~đom đóm trong vỏ trứng~đèn điện|bếp lửa|ngọn nến','Nguyễn Hiền đỗ Trạng nguyên khi mấy tuổi?~13 tuổi~12 tuổi|15 tuổi|18 tuổi'],
['Chiếc máy lọc nước','Nhà bà ngoại Khoa dùng nước giếng có mùi tanh. Khoa đọc sách rồi xếp than, cát, sỏi vào một chiếc thùng nhựa. Lần đầu, nước chảy ra vẫn đục. Khoa ghi lại, đổi thứ tự các lớp rồi thử tiếp. Đến lần thứ năm, nước trong veo. Dù vậy, Khoa vẫn nhắc bà đun sôi trước khi uống.','Khoa dùng gì để lọc nước?~than, cát, sỏi~gạch, vải, muối|lá cây|xà phòng','Khoa thành công ở lần thử thứ mấy?~lần thứ năm~lần đầu tiên|lần thứ hai|lần thứ mười','Chi tiết nào cho thấy Khoa cẩn thận?~nhắc bà đun sôi nước trước khi uống~thử một lần rồi thôi|dùng nước giếng|xếp than vào thùng'],
['Bến đò quê','Bến đò quê tôi nằm dưới gốc đa già. Ông Sáu chèo đò đã bốn mươi năm. Học sinh qua sông, ông không lấy tiền bao giờ. Năm nay, cây cầu mới xây xong. Ngày khánh thành, ông Sáu là người đầu tiên được mời bước lên cầu. Ông rưng rưng nhìn con đò nằm nghỉ bên bờ.','Ông Sáu chèo đò được bao nhiêu năm?~bốn mươi năm~bốn năm|mười bốn năm|hai mươi năm','Ông Sáu đối với học sinh thế nào?~chở qua sông không lấy tiền~không cho lên đò|lấy tiền gấp đôi|chỉ chở ngày mưa','Vì sao ông được mời bước lên cầu đầu tiên?~vì mọi người biết ơn ông~vì ông xây cầu|vì ông giàu nhất|vì ông đến sớm nhất']],
cau:[`Từ nào là danh từ?~dòng sông~chảy|trong xanh|rất rộng
Từ nào là danh từ riêng?~Hạ Long~vịnh biển|hòn đảo|con thuyền
Từ nào là động từ?~nhảy múa~vui vẻ|sân khấu|vũ công
Từ nào là tính từ?~thơm ngát~bông hoa|hái hoa|khu vườn
Tên địa danh nào viết đúng?~Đà Lạt~Đà lạt|đà Lạt|đà lạt
Tên người nào viết đúng?~Võ Thị Sáu~Võ thị Sáu|Võ Thị sáu|võ Thị Sáu
Từ nào có nghĩa giống “trung thực”?~thật thà~gian dối|khéo léo|dũng mãnh
Từ nào trái nghĩa với “trung thực”?~gian dối~ngay thẳng|thật thà|chân thành
Từ nào có nghĩa giống “nhân hậu”?~hiền từ~độc ác|thông minh|nhanh nhẹn
Từ nào viết đúng?~giúp đỡ~dúp đỡ|giúp đở|rúp đỡ
Từ nào viết đúng?~suôn sẻ~xuôn sẻ|suôn xẻ|xuôn xẻ
Từ nào viết đúng?~trăn trở~chăn trở|trăn chở|chăn chở
Trong câu “Đàn chim bay về tổ.”, từ nào là động từ?~bay~đàn chim|tổ|đàn
Trong câu “Cô giáo em rất hiền.”, từ nào là tính từ?~hiền~cô giáo|em|rất
Chọn từ điền đúng: Lá lành đùm lá …~rách~xanh|vàng|non
Danh từ chung là gì?~tên gọi chung của một loại sự vật~tên riêng của một người|từ chỉ hoạt động|từ chỉ màu sắc`,
`Câu nào có hình ảnh nhân hoá?~Chị gió đùa với lá.~Gió thổi mạnh.|Lá rơi nhiều.|Trời có gió.
Câu “Ông mặt trời thức dậy.” nhân hoá bằng cách nào?~gọi sự vật bằng từ gọi người~so sánh hai sự vật|lặp lại từ ngữ|kể về một người
Từ nào trái nghĩa với “bền bỉ”?~nản lòng~kiên trì|quyết tâm|vững vàng
Từ nào có nghĩa giống “ước mơ”?~mong ước~lo sợ|quên lãng|giận dữ
Từ nào viết đúng?~lấp lánh~nấp nánh|lấp nánh|nấp lánh
Từ nào viết đúng?~chót vót~trót vót|chót vọt|tróc vót
Từ nào viết đúng?~sáng suốt~sáng xuốt|xáng suốt|sáng suốc
Trong câu “Bầu trời cao vời vợi.”, từ nào là tính từ?~cao vời vợi~bầu trời|bầu|trời
Dòng nào chỉ gồm động từ?~đi, đứng, chạy~đi, đẹp, nhà|xanh, đỏ, vàng|bàn, ghế, tủ
Dòng nào chỉ gồm tính từ?~cao, thấp, dài~chạy, cao, núi|sông, núi, cây|ăn, ngủ, học
Chọn từ điền đúng: Có chí thì …~nên~được|xong|thắng
Chọn từ điền đúng: Thất bại là mẹ thành …~công~tích|đạt|người
Tên cơ quan nào viết đúng?~Trường Tiểu học Kim Đồng~trường tiểu học Kim Đồng|Trường tiểu Học kim đồng|Trường Tiểu Học kim Đồng
Từ nào chỉ người có nghị lực?~người vượt khó~người hay than|người bỏ cuộc|người lười nhác
Đoạn văn thường có câu nào nêu ý chính?~câu chủ đề~câu hỏi|câu cảm|câu khiến
Từ nào không phải tính từ?~nụ cười~vui tươi|rạng rỡ|hiền hậu`,
`Chủ ngữ trong câu “Mẹ em trồng hoa hồng.” là gì?~Mẹ em~trồng|hoa hồng|trồng hoa hồng
Vị ngữ trong câu “Chú mèo nằm sưởi nắng.” là gì?~nằm sưởi nắng~Chú mèo|chú|nắng
Chủ ngữ trả lời cho câu hỏi nào?~Ai? Cái gì? Con gì?~Làm gì?|Ở đâu?|Khi nào?
Vị ngữ trả lời cho câu hỏi nào?~Làm gì? Thế nào? Là gì?~Ai? Con gì?|Ở đâu?|Vì sao?
Trạng ngữ trong câu “Sáng sớm, sương phủ kín đồi.” là gì?~Sáng sớm~sương|phủ kín đồi|đồi
Trạng ngữ “Trong vườn” trong câu “Trong vườn, hoa nở rộ.” chỉ gì?~nơi chốn~thời gian|nguyên nhân|mục đích
Trạng ngữ “Vì mưa to” chỉ gì?~nguyên nhân~nơi chốn|thời gian|mục đích
Trạng ngữ “Để học giỏi” chỉ gì?~mục đích~nơi chốn|thời gian|nguyên nhân
Vị ngữ trong câu “Đà Nẵng là thành phố biển.” là gì?~là thành phố biển~Đà Nẵng|biển|thành phố
Từ nào viết đúng?~xuất sắc~suất sắc|xuất xắc|suất xắc
Từ nào viết đúng?~dũng cảm~giũng cảm|dủng cảm|rũng cảm
Từ nào có nghĩa giống “can đảm”?~gan góc~hèn nhát|yếu đuối|e thẹn
Từ nào trái nghĩa với “đoàn tụ”?~chia li~sum họp|quây quần|gặp gỡ
Trạng ngữ thường ngăn cách với phần chính bằng dấu gì?~dấu phẩy~dấu chấm|dấu hai chấm|dấu gạch ngang
Từ nào chỉ vẻ đẹp của thiên nhiên?~hùng vĩ~thật thà|chăm chỉ|lễ phép
Chọn từ điền đúng: Người ta là hoa …~đất~lá|trời|cành`,
`“Đói cho sạch, rách cho thơm” khuyên ta điều gì?~giữ phẩm giá dù nghèo khó~ăn thật no|mua quần áo mới|dùng nước hoa
“Gần mực thì đen, gần đèn thì rạng” nói về điều gì?~ảnh hưởng của người xung quanh~cách pha mực|cách thắp đèn|cách rửa tay
“Một nắng hai sương” nói về ai?~người lao động vất vả~người đi du lịch|người ngủ dậy muộn|người xem thời tiết
“Đi một ngày đàng, học một sàng khôn” khuyên ta điều gì?~đi nhiều để mở rộng hiểu biết~ở yên trong nhà|không đi xa|mang theo cái sàng
“Lá lành đùm lá rách” khuyên ta điều gì?~giúp đỡ người khó khăn~trồng nhiều cây|quét lá rụng|gói bánh cẩn thận
Dấu ngoặc kép dùng để làm gì?~đánh dấu lời nói trực tiếp~kết thúc câu hỏi|ngăn cách các từ cùng loại|bắt đầu đoạn văn
Dấu gạch ngang có thể dùng để làm gì?~đánh dấu các ý liệt kê~kết thúc câu kể|kết thúc câu cảm|viết tắt
Từ nào có nghĩa giống “khám phá”?~tìm tòi~che giấu|bỏ mặc|phá hỏng
Từ nào viết đúng?~thám hiểm~thám hiễm|thán hiểm|thám hiển
Từ nào viết đúng?~lạc quan~nạc quan|lạc quang|nạc quang
Từ nào trái nghĩa với “lạc quan”?~bi quan~yêu đời|vui vẻ|hi vọng
Trong câu “Nhờ chăm học, Nam đạt điểm cao.”, trạng ngữ là gì?~Nhờ chăm học~Nam|đạt điểm cao|điểm cao
Câu nào có đủ trạng ngữ, chủ ngữ, vị ngữ?~Chiều nay, lớp em lao động.~Lớp em lao động.|Chiều nay.|Lớp em.
Kết bài mở rộng là kết bài thế nào?~nêu kết thúc và thêm suy nghĩ của người viết~chỉ nêu một từ|chép lại mở bài|không có câu nào
Bài văn miêu tả con vật thường tả những gì?~hình dáng và hoạt động~giá tiền|chỉ tả cái tên|cách nấu ăn
Dòng nào chỉ gồm danh từ?~mây, núi, học sinh~mây, bay, trắng|núi, cao, leo|đọc, sách, hay`],
toan:k=>{const {N,wp,rr,any,fmt,pickQ}=k;return[
[0,()=>{const a=rr(12,45)*1000,b=rr(3,11)*1000;return N('Giải bài toán',wp(`Xã A có ${fmt(a)} người. Xã B ít hơn xã A ${fmt(b)} người. Hỏi xã B có bao nhiêu người?`),a-b,{n:3})}],
[0,()=>{const a=rr(12,45),b=rr(12,25);return N('Giải bài toán',wp(`Mỗi thùng có ${a} chai nước. Hỏi ${b} thùng như thế có bao nhiêu chai nước?`),a*b,{pad:.5,n:3})}],
[0,()=>{const n=rr(3,8),t=rr(4,15),m=n+rr(2,5);return N('Giải bài toán',wp(`${n} xe chở được ${n*t} tấn hàng, các xe chở như nhau. Hỏi ${m} xe như thế chở được bao nhiêu tấn hàng?`),m*t,{pad:.4,n:3})}],
[0,()=>{const x=any([2,3,4,5,6,8]),t=x*1000;return N('Đổi đơn vị',wp(`${x} tấn bằng bao nhiêu ki-lô-gam?`),t,{n:3,unit:'kg'})}],
[0,()=>{const a=rr(8,40),b=rr(5,a-1);return N('Tính diện tích',wp(`Hình chữ nhật dài ${a} m, rộng ${b} m. Diện tích là bao nhiêu?`),a*b,{pad:.5,n:3,unit:'m²'})}],
[1,()=>{const b=rr(8,40),h=rr(3,15)*2;return N('Giải bài toán',wp(`Hai lớp trồng được ${2*b+h} cây. Lớp 4A trồng nhiều hơn lớp 4B ${h} cây. Hỏi lớp 4B trồng được bao nhiêu cây?`),b,{pad:.5,n:3})}],
[2,()=>{const q=any([3,5,7]),p=rr(1,q-1),u=rr(3,7);return N('Giải bài toán',wp(`Lớp có ${q*u} học sinh, trong đó ${k.fr(p,q)} là học sinh nữ. Hỏi lớp có bao nhiêu học sinh nữ?`),p*u,{pad:.4,n:3})}],
[2,()=>{const m=rr(20,60),a=rr(1,9),b=rr(1,9);return N('Giải bài toán',wp(`Ba ngày cửa hàng bán lần lượt ${m-a} m, ${m+a+b} m và ${m-b} m vải. Trung bình mỗi ngày bán bao nhiêu mét vải?`),m,{pad:.4,n:3,unit:'m'})}],
[3,()=>{const q=rr(5,12),a=rr(1,q-3),b=rr(1,q-a-1);return pickQ('Giải bài toán',wp(`Bể có ${k.fr(a,q)} bể nước. Người ta đổ thêm ${k.fr(b,q)} bể. Hỏi bể có mấy phần nước?`),k.fr(a+b,q),[[a+b+1,q],[a+b,q*2],[a+b-1||a+b+2,q]].map(x=>k.fr(...x)))}]]}},

6:{doc:[
['Cánh cổng trường','Buổi sáng đầu năm học, cánh cổng trường như rộng vòng tay đón chúng tôi. Bác bảo vệ tóc bạc vẫn nhớ tên từng đứa. Năm nay tôi học lớp Năm, là anh chị lớn nhất trường. Nhìn các em lớp Một níu tay mẹ, tôi chợt nhớ mình ngày ấy. Tôi bước tới, chìa tay: “Vào lớp với anh nhé!”','Cánh cổng trường được tả bằng biện pháp nào?~nhân hoá và so sánh~điệp ngữ|liệt kê|đảo ngữ','Chi tiết nào cho thấy bác bảo vệ gắn bó với học trò?~nhớ tên từng đứa~tóc đã bạc|đứng ở cổng|đến trường sớm','Vì sao nhân vật “tôi” chìa tay cho em nhỏ?~vì thấy mình là anh lớn, muốn giúp em~vì được bác bảo vệ nhờ|vì muốn được khen|vì em nhỏ bị ngã'],
['Về miền đất mũi','Hè này, Khánh theo chú xuống Cà Mau, nơi tận cùng phía nam đất nước. Xuồng máy len giữa hai hàng đước. Trời đang nắng bỗng đổ mưa, rồi nắng lại ngay. Chú kể: “Mỗi năm phù sa bồi thêm, đất lại lấn ra biển. Rễ đước giữ lấy đất ấy.” Khánh chạm tay vào rễ cây, thấy đất nước mình như đang lớn lên.','Cà Mau nằm ở đâu?~tận cùng phía nam đất nước~phía bắc đất nước|trên núi cao|giữa miền Trung','Cây đước có ích gì?~giữ đất phù sa~làm mưa rơi|chỉ để ngắm|làm xuồng chạy nhanh','Vì sao Khánh thấy đất nước như đang lớn lên?~vì đất được phù sa bồi, lấn ra biển~vì cây đước rất cao|vì xuồng chạy nhanh|vì trời mưa nhiều'],
['Bữa cơm ngày bão','Bão về, điện mất, cả xóm tối om. Bố mang đèn dầu sang nhà bà Năm sống một mình, đón bà qua ăn cơm. Mẹ nấu nồi cháo đậu xanh to, chia cho mấy nhà bên cạnh. Ngoài kia gió gào rít, mà trong nhà ấm lạ thường. Tôi hiểu rằng cái ấm ấy không phải từ ngọn đèn.','Vì sao bố đón bà Năm sang?~vì bà sống một mình giữa ngày bão~vì bà nấu ăn ngon|vì bà có đèn dầu|vì bà mời cả nhà','Mẹ nấu món gì để chia cho hàng xóm?~cháo đậu xanh~cơm nắm|bánh chưng|canh cá','“Cái ấm” ở câu cuối đến từ đâu?~từ tình người~từ ngọn đèn|từ bếp lửa|từ nồi cháo'],
['Thầy thuốc như mẹ hiền','Hải Thượng Lãn Ông là thầy thuốc giàu lòng nhân ái. Có lần, con một người thuyền chài bị bệnh nặng, nhà nghèo không có tiền chữa. Ông tự tìm đến thăm. Ông ở lại chăm sóc gần một tháng, đến khi cháu bé khỏi hẳn. Ông không lấy tiền mà còn cho thêm gạo, củi. Người đời kính trọng ông vì ông không màng danh lợi.','Cháu bé được chữa bệnh là con ai?~người thuyền chài~nhà vua|người thợ rèn|quan lớn','Chữa khỏi bệnh cho cháu bé, ông làm gì?~không lấy tiền mà còn cho gạo, củi~lấy tiền rất cao|xin nhà ấy ít cá|đòi được làm quan','“Không màng danh lợi” nghĩa là gì?~không ham tiếng tăm, tiền bạc~không thích làm việc|không nhớ tên mình|không có bạn bè'],
['Người lạ trên cầu','Tan học, Quân thấy một em bé trượt chân ngã xuống kênh. Quân chưa kịp kêu thì một chú bán vé số đã nhảy xuống. Chú bơi bằng một tay, tay kia nâng em bé lên. Khi chú lên bờ, mọi người mới biết chú chỉ có một chân. Xấp vé số ướt sũng, chú chỉ cười: “Em bé không sao là được rồi.”','Ai đã cứu em bé?~chú bán vé số~Quân|chú công an|bố em bé','Điều gì làm mọi người bất ngờ?~chú chỉ có một chân~chú bơi rất chậm|chú là bác sĩ|chú quen em bé','Câu nói của chú cho thấy chú là người thế nào?~coi trọng tính mạng người khác hơn của cải~tiếc xấp vé số|muốn được thưởng tiền|sợ nước'],
['Người thầy đầu tiên','Ngày 20 tháng 11, thầy hiệu trưởng già được học trò cũ đến thăm rất đông. Thầy cười rồi bảo: “Các em đi cùng thầy một chỗ nhé!” Cả đoàn đến ngôi nhà nhỏ cuối làng. Thầy cúi đầu chào một cụ già tóc trắng: “Thưa thầy, con lại về thăm thầy ạ.” Thì ra đó là người dạy thầy những chữ đầu tiên.','Câu chuyện xảy ra vào ngày nào?~20 tháng 11~1 tháng 6|2 tháng 9|5 tháng 9','Cụ già tóc trắng là ai?~người dạy chữ đầu tiên cho thầy hiệu trưởng~bố của thầy hiệu trưởng|một học trò cũ|bác bảo vệ','Câu tục ngữ nào hợp với bài đọc?~Uống nước nhớ nguồn.~Có chí thì nên.|Đoàn kết là sức mạnh.|Thất bại là mẹ thành công.'],
['Chiếc áo dài của bà','Trong tủ của bà có chiếc áo dài màu tím than. Bà may nó từ năm hai mươi tuổi, để mặc trong ngày cưới. Vải đã phai nhưng đường kim vẫn thẳng tắp. Ngày chị Thảo tốt nghiệp, bà sửa lại áo cho chị mặc. Đứng trước gương, chị thì thầm: “Con thấy như có bà đi cùng con.”','Bà may chiếc áo dài để làm gì?~để mặc trong ngày cưới~để bán|để tặng cô giáo|để mặc đi chợ','Chi tiết nào cho thấy áo được may rất khéo?~đường kim vẫn thẳng tắp~vải đã phai|áo màu tím than|áo để trong tủ','Vì sao chị Thảo thấy như có bà đi cùng?~vì áo mang kỉ niệm và tình thương của bà~vì bà đứng sau gương|vì áo rất rộng|vì bà cũng tốt nghiệp'],
['Lớp học xanh','Lớp tôi lập nhóm “Lớp học xanh”. Mỗi tuần, chúng tôi gom giấy vụn, vỏ chai để đổi lấy cây con. Lúc đầu, vài bạn ngại bẩn. Nhưng khi chậu trầu bà đầu tiên bò kín khung cửa sổ, ai cũng muốn góp tay. Cuối năm, hành lang trường phủ một màu xanh. Cô hiệu trưởng nói: “Các em đã trồng cả thói quen tốt.”','Nhóm bạn đổi giấy vụn, vỏ chai lấy gì?~cây con~tiền|sách vở|đồ chơi','Điều gì khiến các bạn ngại bẩn đổi ý?~thấy chậu trầu bà bò kín cửa sổ~được cô thưởng quà|bị cô nhắc nhở|hết giấy vụn','Câu nói của cô hiệu trưởng có ý gì?~các em đã tạo được nếp sống tốt~cây cần tưới nhiều|cây lớn quá nhanh|các em trồng sai cây']],
cau:[`Từ nào đồng nghĩa với “hoà bình”?~thái bình~chiến tranh|bình tĩnh|bằng phẳng
Từ nào đồng nghĩa với “học tập”?~học hành~học sinh|trường học|bài tập
Từ nào đồng nghĩa với “bao la”?~mênh mông~chật hẹp|lấp lánh|cao vút
Từ nào không đồng nghĩa với các từ còn lại?~vắng vẻ~đông đúc|tấp nập|nhộn nhịp
Từ nào trái nghĩa với “hoà thuận”?~xung đột~êm ấm|thân ái|gắn kết
Từ “chân” nào dùng theo nghĩa gốc?~đau chân~chân núi|chân bàn|chân trời
Từ “mắt” nào dùng theo nghĩa chuyển?~mắt na~đau mắt|mắt em bé|nhắm mắt
Từ “ăn” nào dùng theo nghĩa gốc?~ăn cơm~ăn ảnh|ăn ý|tàu ăn than
Chọn từ điền đúng: Gạn đục khơi …~trong~sông|sâu|sáng
Chọn từ điền đúng: Lên thác xuống …~ghềnh~đèo|đồi|ruộng
Tiếng “hoà” có âm chính là gì?~a~o|h|oa
Từ nào viết đúng?~xanh biếc~xanh biết|sanh biếc|xanh piếc
Từ nào viết đúng?~sừng sững~xừng xững|sừng xững|xừng sững
Từ nào viết đúng?~kiên trì~kiên chì|ciên trì|kiên trỳ
Từ nào chỉ màu đen của con ngựa?~ngựa ô~ngựa bạch|ngựa hồng|ngựa vằn
Bài văn tả cảnh thường tả theo trình tự nào?~thời gian hoặc không gian~bảng chữ cái|từ dưới lên bất kì|không cần trình tự`,
`Từ nào là đại từ?~chúng tôi~học sinh|chăm chỉ|quyển sách
Trong câu “Nam ngã, bạn ấy khóc.”, từ “bạn ấy” thay cho từ nào?~Nam~ngã|khóc|không từ nào
Khi nói với ông bà, em xưng là gì?~cháu~tôi|tớ|mình
Từ nào nối trong câu “Trời mưa nhưng em vẫn đi học.”?~nhưng~trời|vẫn|đi
Cặp từ nào chỉ nguyên nhân, kết quả?~Vì … nên …~Tuy … nhưng …|Nếu … thì …|Không những … mà còn …
Cặp từ nào chỉ sự tương phản?~Tuy … nhưng …~Vì … nên …|Nếu … thì …|Nhờ … mà …
Chọn từ điền đúng: … trời rét, em vẫn dậy sớm.~Mặc dù~Vì|Nếu|Nhờ
Chọn từ điền đúng: … em cố gắng thì em sẽ tiến bộ.~Nếu~Tuy|Dù|Bởi
Từ nào chỉ hành động bảo vệ môi trường?~phủ xanh đồi trọc~đốt nương|săn bắn thú rừng|đánh cá bằng mìn
Từ nào đồng nghĩa với “hạnh phúc”?~sung sướng~bất hạnh|khốn khổ|cơ cực
Từ nào trái nghĩa với “hạnh phúc”?~bất hạnh~may mắn|sung sướng|vui vẻ
Từ nào viết đúng?~trồng trọt~chồng trọt|trồng chọt|chồng chọt
Từ nào viết đúng?~sâu sắc~xâu sắc|sâu xắc|xâu xắc
Từ nào viết đúng?~giản dị~dản dị|giản rị|rản dị
Trong câu “Cái bút này là của em.”, từ “của” là từ loại gì?~kết từ~danh từ|động từ|tính từ
Câu tục ngữ nào nói về quan hệ thầy trò?~Không thầy đố mày làm nên.~Chị ngã em nâng.|Nhiễu điều phủ lấy giá gương.|Một cây làm chẳng nên non.`,
`Câu nào là câu ghép?~Mây tan, trời sáng.~Trời rất sáng.|Mây trên trời.|Mây bay và trôi nhanh.
Câu nào là câu đơn?~Sáng nay, em đi học sớm.~Trời mưa, đường trơn.|Em học bài, mẹ nấu cơm.|Vì trời rét nên em mặc ấm.
Các vế của câu ghép “Trời mưa nên đường trơn.” nối bằng gì?~từ “nên”~dấu phẩy|dấu chấm|từ “trời”
Các vế của câu ghép “Gió thổi, cây nghiêng.” nối bằng gì?~dấu phẩy~từ “và”|từ “nên”|dấu hai chấm
Câu ghép có ít nhất mấy vế câu?~hai vế~một vế|ba vế|bốn vế
Thêm vế thích hợp: Tuy nhà xa …~nhưng Lan luôn đi học đúng giờ.~nên Lan đi học đúng giờ.|thì Lan đi học.|vì Lan đi học.
Thêm vế thích hợp: Nếu em lười đọc sách …~thì em sẽ kém hiểu biết.~nhưng em vui.|mà còn đọc nhiều.|nên trời mưa.
Từ nào chỉ người dân của một nước?~công dân~công viên|công trình|công cụ
Từ nào đồng nghĩa với “công dân”?~nhân dân~công an|công nghiệp|dân tộc
Từ nào chỉ tình trạng yên ổn, có trật tự?~trật tự an ninh~tai nạn|ùn tắc|hỗn loạn
Từ nào viết đúng?~rành mạch~dành mạch|giành mạch|rành mạnh
Từ nào viết đúng?~dành dụm~giành dụm|rành dụm|dành giụm
Từ nào viết đúng?~ngắn ngủi~ngắn ngũi|ngắng ngủi|ngắn nghủi
Chọn từ điền đúng: Uống nước nhớ …~nguồn~suối|người|sông
Từ nào chỉ truyền thống tốt đẹp?~hiếu học~ích kỉ|lười nhác|lãng phí
Trong câu ghép, mỗi vế câu thường có gì?~đủ chủ ngữ và vị ngữ~chỉ có chủ ngữ|chỉ có trạng ngữ|chỉ có một từ`,
`Câu nào dùng điệp từ?~Tre xanh, xanh tự bao giờ.~Tre mọc bên bờ ao.|Em rất yêu cây tre.|Bóng tre mát rượi.
Điệp từ có tác dụng gì?~nhấn mạnh ý, gợi cảm xúc~làm câu ngắn lại|thay dấu chấm|đánh dấu lời nói
Hai câu “Lan học giỏi. Bạn ấy còn hát hay.” liên kết bằng cách nào?~thay thế từ ngữ~lặp từ|dùng từ nối|không liên kết
Hai câu “Em có chú chó. Chú chó rất khôn.” liên kết bằng cách nào?~lặp từ ngữ~thay thế từ ngữ|dùng từ nối|không liên kết
Từ nào có thể nối hai câu có ý trái ngược?~Tuy nhiên~Vì vậy|Hơn nữa|Đầu tiên
Từ nào có thể nối câu chỉ kết quả?~Vì vậy~Tuy nhiên|Trái lại|Mặt khác
Dấu phẩy trong câu “Sáng nay, trời mưa.” dùng để làm gì?~ngăn cách trạng ngữ với phần chính~ngăn cách hai vế câu|kết thúc câu|dẫn lời nói
Dấu phẩy trong câu “Em mua bút, thước, tẩy.” dùng để làm gì?~ngăn cách các từ cùng loại~ngăn cách trạng ngữ|ngăn cách hai vế câu|dẫn lời nói
Dấu hai chấm dùng để làm gì?~báo hiệu lời nói hoặc phần giải thích, liệt kê~kết thúc câu hỏi|ngăn cách vế câu ghép|bộc lộ cảm xúc
Tên tổ chức nào viết đúng?~Bộ Giáo dục và Đào tạo~Bộ giáo dục và Đào tạo|bộ Giáo Dục Và Đào Tạo|Bộ Giáo dục và đào tạo
Từ nào đồng nghĩa với “trẻ em”?~thiếu nhi~thanh niên|người lớn|cụ già
Từ nào chỉ quyền của trẻ em?~được học tập~được bỏ học|được phá đồ|được nói dối
Từ nào viết đúng?~chuẩn bị~chuẫn bị|truẩn bị|chuẩn bỵ
Từ nào viết đúng?~gìn giữ~dìn giữ|gìn dữ|dìn dữ
“Trẻ em như búp trên cành” dùng biện pháp gì?~so sánh~nhân hoá|điệp từ|không có biện pháp nào
Phần nào của bài văn tả người nêu ngoại hình, tính tình?~thân bài~mở bài|kết bài|tên bài`],
toan:k=>{const {N,wp,rr,any,fmt}=k;return[
[0,()=>{const a=rr(12,60)/10,b=rr(12,60)/10;return N('Giải bài toán',wp(`Tấm vải xanh dài ${fmt(a)} m, tấm vải đỏ dài ${fmt(b)} m. Hỏi cả hai tấm dài bao nhiêu mét?`),+(a+b).toFixed(2),{pad:.5,n:3,unit:'m'})}],
[0,()=>{const a=rr(12,48)/10,n=rr(3,9);return N('Giải bài toán',wp(`Mỗi chai đựng ${fmt(a)} lít dầu. Hỏi ${n} chai như thế đựng bao nhiêu lít dầu?`),+(a*n).toFixed(2),{pad:.5,n:3,unit:'lít'})}],
[0,()=>{const n=rr(3,8),d=rr(3,9),m=any([2,3]);return N('Giải bài toán',wp(`${n*m} người làm xong một công việc trong ${d} ngày. Hỏi ${n} người làm xong việc đó trong bao nhiêu ngày? (Sức làm như nhau)`),d*m,{n:3,unit:'ngày'})}],
[0,()=>{const p=rr(1,3),q=any([p+1,2*p+1]),u=rr(4,15);return N('Giải bài toán',wp(`Hai số có tổng là ${(p+q)*u}, tỉ số của chúng là ${k.fr(p,q)}. Số bé là bao nhiêu?`),p*u,{pad:.4,n:3})}],
[0,()=>{const a=rr(2,9),b=rr(1,9);return N('Đổi đơn vị',wp(`${a} m ${b} cm bằng bao nhiêu mét? Viết bằng số thập phân.`),a+b/100,{unit:'m'})}],
[1,()=>{const b=rr(3,15)*2,h=rr(4,16);return N('Tính diện tích',wp(`Mảnh đất hình tam giác có đáy ${b} m, chiều cao ${h} m. Diện tích là bao nhiêu?`),b*h/2,{pad:.5,n:3,unit:'m²'})}],
[2,()=>{const a=any([20,30,40,50,60]),p=any([10,20,30,40,60]);return N('Giải bài toán',wp(`Trường có ${a*10} học sinh, trong đó ${p}% là học sinh nữ. Hỏi trường có bao nhiêu học sinh nữ?`),a*10*p/100,{pad:.4,n:3})}],
[2,()=>{const p=any([100,200,300,400,500]),c=any([10,20,25,30]);return N('Giải bài toán',wp(`Chiếc cặp giá ${p} nghìn đồng, được giảm ${c}%. Hỏi phải trả bao nhiêu nghìn đồng?`),p-p*c/100,{pad:.4,n:3,unit:'nghìn đồng'})}],
[2,()=>{const a=rr(4,12),b=rr(3,8),c=rr(2,6);return N('Tính thể tích',wp(`Bể cá hình hộp chữ nhật dài ${a} dm, rộng ${b} dm, cao ${c} dm. Bể chứa đầy được bao nhiêu lít nước?`),a*b*c,{pad:.5,n:3,unit:'lít'})}],
[3,()=>{const a=rr(4,7)*10,b=rr(3,5)*10,t=rr(2,4);return N('Giải bài toán',wp(`Hai xe đi ngược chiều, cùng lúc, gặp nhau sau ${t} giờ. Vận tốc hai xe là ${a} km/giờ và ${b} km/giờ. Quãng đường dài bao nhiêu?`),(a+b)*t,{pad:.4,n:3,unit:'km'})}]]}}};

// Ba mức khó: câu 1–10 dễ, 11–15 trung bình, 16–20 khó.
// tb: số thứ tự (từ 1) các câu mức trung bình trong từng kì của cau, còn lại là dễ. kho: 4 kì, mỗi kì 8 câu Tiếng Việt khó. toanK: các bài toán khó, thường phải làm hai bước.
{const M=(g,tb,kho,toanK)=>Object.assign(BHC.DE[g],{tb,kho,toanK});
M(2,[[5,6,7,8,9,14,15,16],[5,6,7,8,10,12,13,14],[1,2,3,5,6,7,14,15],[3,4,5,8,13,14,15,16]],[`Ghép chữ c, chữ a và dấu sắc được tiếng nào?~cá~cà|cạ
Thêm dấu hỏi vào “co” được tiếng nào?~cỏ~cò|cọ
Bỏ dấu thanh của “bé” được tiếng nào?~be~bê|bè
Tiếng nào có dấu thanh khác hai tiếng còn lại?~cò~cá|bé
Đổi chữ b trong “bò” thành chữ c được tiếng nào?~cò~co|có
“bờ hồ” có mấy dấu huyền?~2~1|3
Từ nào có hai tiếng cùng âm đầu?~be bé~bờ hồ|ca nô
Câu “Bé có cá.” có mấy tiếng mang dấu sắc?~3~2|1`,
`Ghép âm nh với “ỏ” được tiếng nào?~nhỏ~ngỏ|thỏ
Tiếng nào không có vần ai?~tay~tai|mai
Điền vào chỗ trống: con …é~ngh~ng|g
Điền vào chỗ trống: cái …ìm~k~c|q
Câu đố: Con gì tai dài, thích ăn cà rốt?~con thỏ~con khỉ|con chó
Đổi vần an của “bàn” thành vần ai được tiếng nào?~bài~bày|bào
Từ nào không chỉ con vật?~cái chổi~con khỉ|con nghé
Xếp “chợ, đi, mẹ” thành câu nào?~Mẹ đi chợ.~Chợ đi mẹ.|Đi mẹ chợ.`,
`Câu đố: Cây gì thân có nhiều đốt, lá nhọn, dùng làm đũa?~cây tre~cây chuối|cây bàng
Từ nào khác nhóm với hai từ còn lại?~quả cam~cái bút|quyển vở
Điền vào chỗ trống: …ường học~tr~ch|t
Trong câu “Vườn nhà bà có chuối chín.”, tiếng nào có vần uôi?~chuối~vườn|chín
Xếp “đang, bé, ngủ” thành câu nào?~Bé đang ngủ.~Ngủ đang bé.|Đang ngủ bé.
Điền vào chỗ trống: quyển …ách~s~x|ch
Vì sao cần che ô khi trời mưa?~để không bị ướt~để cao hơn|để chạy nhanh
Bạn đánh rơi bút. Em nên làm gì?~nhặt trả bạn~cất làm của mình|đi chỗ khác`,
`Xếp “trường, đến, em” thành câu nào?~Em đến trường.~Trường đến em.|Đến em trường.
Câu nào dùng dấu câu đúng?~Mấy giờ rồi?~Mấy giờ rồi.|Bạn tên là gì.
Câu đố: Con gì chăm chỉ, hút nhuỵ hoa làm mật ngọt?~con ong~con kiến|con ruồi
Cặp từ nào trái nghĩa?~ngày – đêm~to – lớn|vui – mừng
Câu “Hoa hồng thơm ngát.” nói về điều gì của hoa?~mùi hương~màu sắc|hình dáng
Quên bút, em nói với bạn thế nào cho lịch sự?~Bạn cho tớ mượn bút nhé.~Đưa bút đây.|Bút của tớ.
Vì sao nên trồng nhiều cây?~để có bóng mát, không khí trong lành~để đường chật hơn|để có thêm rác
Từ nào viết sai?~con châu~con trâu|con chim`],
k=>{const {N,wp,rr,any,pickQ,shuf}=k;return[
[0,()=>{const a=rr(2,5),b=rr(1,4),c=rr(1,a+b-1);return N('Giải bài toán',wp(`Lan có ${a} cái kẹo, Hà có ${b} cái kẹo. Hai bạn cho em bé ${c} cái. Hỏi hai bạn còn lại mấy cái kẹo?`),a+b-c,{n:3})}],
[0,()=>{const a=rr(1,6),b=rr(1,9-a);return N('Tìm số bí mật',wp(`Số nào cộng với ${a} thì bằng ${a+b}?`),b,{n:3})}],
[0,()=>{const s=rr(0,4);return N('Tìm số tiếp theo',wp(`${s}, ${s+2}, ${s+4}, … Số tiếp theo là số nào?`),s+6,{n:3})}],
[0,()=>{const a=rr(1,4),b=a+rr(3,6);return N('Trả lời câu hỏi',wp(`Có mấy số lớn hơn ${a} và bé hơn ${b}?`),b-a-1,{n:3})}],
[0,()=>{const a=rr(2,4),b=rr(2,5);return N('Giải bài toán',wp(`Nam cho bạn ${a} viên bi thì còn ${b} viên bi. Hỏi lúc đầu Nam có mấy viên bi?`),a+b,{n:3})}],
[0,()=>{const a=rr(2,4),b=rr(2,5);return N('Giải bài toán',wp(`An đứng trong hàng. Trước An có ${a} bạn, sau An có ${b} bạn. Hỏi cả hàng có mấy bạn?`),a+b+1,{n:3})}],
[2,()=>{const a=rr(2,5),b=rr(1,4),c=rr(1,a+b-1);return N('Tính',wp(`${a*10} + ${b*10} − ${c*10} bằng bao nhiêu?`),(a+b-c)*10,{n:3})}],
[2,()=>{const a=rr(1,5),b=rr(1,4);return N('Tìm số bí mật',wp(`Số có hai chữ số, chữ số hàng chục là ${a}, chữ số hàng đơn vị lớn hơn chữ số hàng chục ${b} đơn vị. Đó là số nào?`),a*10+a+b,{n:3})}],
[2,()=>{const [t,r]=any([['lớn nhất có hai chữ số khác nhau',98],['bé nhất có hai chữ số giống nhau',11],['lớn nhất có hai chữ số',99],['bé nhất có hai chữ số',10]]);return N('Trả lời câu hỏi',wp(`Số ${t} là số nào?`),r,{n:3})}],
[3,()=>{const a=rr(2,4)*10+rr(1,4),b=rr(1,3)*10+rr(1,4),c=rr(1,2)*10;return N('Giải bài toán',wp(`Vườn có ${a} cây cam và ${b} cây bưởi. Bố bán đi ${c} cây. Hỏi trong vườn còn lại bao nhiêu cây?`),a+b-c,{n:3})}]]});
M(3,[[5,6,8,9,11,12,14,15],[1,2,3,9,12,13,15,16],[1,2,4,5,6,9,13,14],[3,4,9,10,11,13,15,16]],[`Dòng nào chỉ gồm từ chỉ hoạt động?~chạy, hát, vẽ~chạy, bút, vở|xinh, cao, hát
Câu “Cô giáo dạy chúng em tập viết.” có từ nào chỉ người?~cô giáo~dạy|tập viết
Câu “Chú mèo lông trắng đang ngủ.” có từ nào chỉ đặc điểm?~trắng~mèo|ngủ
Từ nào thay được từ “chăm chỉ” trong câu “Lan học chăm chỉ.”?~siêng năng~xinh đẹp|cao lớn
Tên nào đứng đầu theo thứ tự bảng chữ cái?~An~Bình|Chi
Dòng nào xếp tên đúng thứ tự bảng chữ cái?~Dũng, Hà, Lan~Lan, Dũng, Hà|Hà, Dũng, Lan
Từ nào có tiếng “học” và chỉ người?~học sinh~học bài|lớp học
Câu đố: Cái gì có kim mà chẳng khâu bao giờ?~đồng hồ~cái kéo|máy khâu`,
`Câu nào theo mẫu “Ai là gì?”?~Bố em là thợ xây.~Bố em xây nhà.|Bố em rất khoẻ.
Câu “Bà kể chuyện.” trả lời cho câu hỏi nào?~Bà làm gì?~Bà là ai?|Bà thế nào?
Cặp từ nào trái nghĩa?~dày – mỏng~dày – cao|nhanh – chạy
Cặp từ nào có nghĩa giống nhau?~chăm sóc – chăm lo~vui – buồn|xa – gần
Trong câu “Bé Hà hiền như cô Tấm.”, bé Hà được so với ai?~cô Tấm~bà|mẹ
Anh trai của bố, em gọi là gì?~bác~cậu|dì
Câu nào tả đặc điểm của đồ vật?~Chiếc cặp màu xanh.~Em đeo cặp.|Đây là cặp của em.
Điền vào chỗ trống: …a đình~gi~d|r`,
`Câu nào có từ ngữ trả lời câu hỏi “Khi nào?”?~Tối nay, nhà em xem phim.~Nhà em ở Huế.|Em thích xem phim.
“Mặt trăng tròn như chiếc đĩa bạc.” Mặt trăng được so với gì?~chiếc đĩa bạc~mặt trời|bầu trời
Cần thêm mấy dấu phẩy vào câu “Vườn có cam chuối bưởi và xoài.”?~2~1|3
Dòng nào chỉ gồm từ chỉ thời tiết?~nắng, mưa, bão~nắng, sông, núi|mưa, cây, bão
Câu đố: Mùa gì lá vàng rơi, em tới trường khai giảng?~mùa thu~mùa hạ|mùa xuân
Từ nào viết sai?~xuy nghĩ~suối chảy|xe máy
Từ nào tả âm thanh?~rì rào~xanh ngắt|mênh mông
Vì sao không nên hái hoa ở công viên?~để giữ cảnh đẹp chung~vì hoa rất nặng|vì cây rất cao`,
`Trong câu “Em rửa tay để giữ vệ sinh.”, phần “để giữ vệ sinh” trả lời câu hỏi nào?~Để làm gì?~Khi nào?|Ở đâu?
Trong câu “Vì mưa to, đường bị ngập.”, phần “Vì mưa to” trả lời câu hỏi nào?~Vì sao?~Ở đâu?|Để làm gì?
“Chậm như rùa” nói về người thế nào?~rất chậm chạp~rất khoẻ|rất nhanh
“Nhanh như sóc” nói về người thế nào?~rất nhanh nhẹn~rất hiền|rất lười
“Công cha như núi Thái Sơn” nói điều gì?~công lao của cha rất lớn~cha sống trên núi|núi rất đẹp
Dòng nào chỉ gồm từ chỉ nghề nghiệp?~bác sĩ, thợ may, giáo viên~bác sĩ, bệnh viện, thuốc|thợ may, áo, kim
Từ nào khác nhóm với hai từ còn lại?~xe đạp~sông|núi
Câu nào viết đúng?~Hè này, em ra Hà Nội.~Hè này, em ra hà nội.|hè này, em ra Hà Nội.`],
k=>{const {N,wp,rr,any,shuf}=k;return[
[0,()=>{const a=rr(12,30),b=rr(5,20);return N('Giải bài toán',wp(`Lan hái được ${a} bông hoa. Mai hái được nhiều hơn Lan ${b} bông. Hỏi cả hai bạn hái được bao nhiêu bông hoa?`),2*a+b,{pad:1})}],
[0,()=>{const a=rr(12,40),b=rr(11,45);return N('Tìm số bí mật',wp(`Một số trừ đi ${a} thì bằng ${b}. Số đó là số nào?`),a+b,{pad:1})}],
[0,()=>{const a=rr(2,20),d=any([3,4]);return N('Tìm số tiếp theo',wp(`${[0,1,2,3].map(i=>a+i*d).join(', ')}, … Số tiếp theo là số nào?`),a+4*d,{n:3})}],
[0,()=>{const b=rr(6,9),a=b+rr(24,31),c=rr(2,9);return N('Giải bài toán',wp(`Năm nay mẹ ${a} tuổi, con ${b} tuổi. Hỏi ${c} năm nữa mẹ hơn con bao nhiêu tuổi?`),a-b,{n:3})}],
[0,()=>{const a=rr(5,30),b=a+rr(6,18);return N('Trả lời câu hỏi',wp(`Từ ${a} đến ${b} có tất cả bao nhiêu số?`),b-a+1,{n:3})}],
[0,()=>{const a=rr(40,60),b=rr(10,18),c=rr(8,20);return N('Giải bài toán',wp(`Thùng có ${a} lít dầu. Lần đầu lấy ra ${b} lít, lần sau lấy ra ${c} lít. Hỏi thùng còn lại bao nhiêu lít dầu?`),a-b-c,{pad:1,unit:'lít'})}],
[2,()=>{const a=rr(4,9),b=rr(3,12);return N('Giải bài toán',wp(`Có ${a} bàn, mỗi bàn 5 bạn ngồi, và ${b} bạn đứng. Hỏi có tất cả bao nhiêu bạn?`),a*5+b,{pad:1})}],
[2,()=>{const a=rr(4,9),b=rr(1,6);return N('Giải bài toán',wp(`Mẹ có ${a*2} quả cam, chia đều vào 2 đĩa. Bé lấy thêm ${b} quả bỏ vào đĩa thứ nhất. Hỏi đĩa thứ nhất có mấy quả cam?`),a+b,{n:3})}],
[2,()=>{const d=shuf([1,2,3,4,5,6,7,8,9]).slice(0,3),x=rr(0,1),s=d.slice().sort((a,b)=>x?b-a:a-b);return N('Lập số',wp(`Dùng cả ba chữ số ${d.join(', ')} để viết số ${x?'lớn':'bé'} nhất có ba chữ số. Đó là số nào?`),+s.join(''),{pad:1})}],
[3,()=>{const a=rr(150,350),b=rr(20,90),c=rr(10,60);return N('Giải bài toán',wp(`Kho có ${a} bao gạo. Người ta nhập thêm ${b} bao rồi bán đi ${c} bao. Hỏi kho còn bao nhiêu bao gạo?`),a+b-c,{pad:1})}]]});
M(4,[[3,5,6,8,9,12,14,15],[2,3,5,6,7,8,13,16],[1,2,3,4,6,13,15,16],[1,2,3,4,6,12,14,16]],[`Dòng nào chỉ gồm các từ có nghĩa giống nhau?~chăm chỉ, siêng năng, cần cù~chăm chỉ, lười biếng, cần cù|siêng năng, thông minh, cao lớn|cần cù, vui vẻ, hiền lành
Cặp từ nào trái nghĩa?~khó khăn – thuận lợi~khó khăn – vất vả|to – lớn|vui – cười
“Trẻ cậy cha, già cậy con.” có cặp từ trái nghĩa nào?~trẻ – già~cha – cậy|cậy – con|trẻ – cha
“Lên thác xuống ghềnh” có cặp từ trái nghĩa nào?~lên – xuống~thác – ghềnh|lên – thác|xuống – ghềnh
Từ nào thay được từ “nhìn” trong câu “Bé nhìn mẹ nấu cơm.”?~xem~nghe|ăn|gọi
Trong câu “Đàn bò gặm cỏ trên đồi xanh.”, từ nào chỉ đặc điểm?~xanh~gặm|đồi|cỏ
“Học, học nữa, học mãi” nghĩa là gì?~học suốt đời~chỉ học ở trường|học một lần rồi thôi|học thật nhanh
“Một con ngựa đau, cả tàu bỏ cỏ” nói về điều gì?~tình đoàn kết, thương nhau~cách nuôi ngựa|ngựa lười ăn|cỏ không ngon`,
`“Những giọt sương long lanh như hạt ngọc.” Sương giống hạt ngọc ở điểm nào?~long lanh~màu xanh|rất to|rất nặng
Chọn hình ảnh hợp nhất: Tiếng suối trong như …~tiếng hát~tảng đá|ngọn núi|đám mây
Câu nào là câu khiến?~Nam hãy học bài đi!~Nam học bài chưa?|Nam đang học bài.|Nam không học bài.
Câu “Bạn giúp tớ một tay được không?” dùng để làm gì?~nhờ giúp đỡ~kể chuyện|khen ngợi|chê trách
“Cảnh vật nơi đây mới đẹp làm sao!” là kiểu câu gì?~câu cảm~câu hỏi|câu khiến|câu kể
Từ nào viết sai?~suất sắc~sung sướng|xinh xắn|sôi nổi
Quê hương được ví như “chùm khế ngọt” vì sao?~vì quê hương gần gũi, ngọt ngào~vì quê hương xa lạ|vì quê nào cũng trồng khế|vì khế rất chua
Dòng nào chỉ gồm cảnh vật làng quê?~cây đa, bến nước, sân đình~tàu vũ trụ, mặt trăng, vì sao|bàn, ghế, bảng đen|nhà cao tầng, đèn đỏ, xe buýt`,
`Điền dấu nào vào chỗ trống: Mẹ dặn … “Con nhớ ăn sáng nhé!”~dấu hai chấm~dấu chấm|dấu phẩy|dấu chấm hỏi
Câu nào có cả từ ngữ chỉ thời gian và nơi chốn?~Sáng nay, ngoài vườn, hoa nở.~Hoa nở rất đẹp.|Sáng nay, hoa nở.|Ngoài vườn, hoa nở.
Câu nào tả sự vật như con người?~Cô mây khoác áo hồng đi chơi.~Mây có màu hồng.|Mây trôi trên trời.|Trời nhiều mây.
“Có công mài sắt, có ngày nên kim” khuyên ta điều gì?~kiên trì sẽ thành công~mài thật nhiều sắt|mua kim mới|làm nghề thợ rèn
Dòng nào viết đúng tên riêng?~Nguyễn Du, Hà Nội, sông Hồng~Nguyễn du, Hà Nội, sông Hồng|nguyễn Du, Hà nội, sông Hồng|Nguyễn Du, hà Nội, sông hồng
Trong câu “Để khoẻ mạnh, em chạy bộ mỗi sáng.”, phần “Để khoẻ mạnh” trả lời câu hỏi nào?~Để làm gì?~Khi nào?|Ở đâu?|Bằng gì?
Từ nào không chỉ người hoạt động nghệ thuật?~bác sĩ~ca sĩ|hoạ sĩ|nhạc sĩ
“Góp gió thành bão” nghĩa là gì?~nhiều việc nhỏ góp lại thành việc lớn~gió thổi rất mạnh|trời sắp có bão|nên tránh gió`,
`Câu hỏi nào hợp với phần “bằng sự kiên trì” trong câu “Nam thắng bằng sự kiên trì.”?~Nam thắng bằng gì?~Nam thắng khi nào?|Nam thắng ở đâu?|Ai thắng?
“Uống nước nhớ nguồn” khuyên ta điều gì?~biết ơn người đã giúp mình~uống nhiều nước|đi tìm con suối|không uống nước lã
Câu nào còn thiếu dấu phẩy?~Chiều về đàn trâu đủng đỉnh qua đê.~Em thích đọc sách.|Mẹ là cô giáo.|Nam đá bóng rất giỏi.
“Cánh đồng lúa như tấm thảm vàng.” so sánh hai sự vật nào?~cánh đồng lúa và tấm thảm~lúa và cánh đồng|tấm thảm và màu vàng|cánh đồng và ngôi nhà
Dòng nào chỉ gồm từ có nghĩa giống “đẹp”?~xinh, tươi đẹp, lộng lẫy~xinh, xấu, tươi đẹp|to, cao, lớn|vui, xinh, hiền
Trong câu “Bác gió gõ cửa gọi bé dậy.”, từ nào cho thấy gió được tả như người?~gõ cửa, gọi~bé|cánh cửa|dậy
Từ nào viết sai?~chông nom~trông chờ|chăm chú|trò chơi
“Đi một ngày đàng, học một sàng khôn” nghĩa là gì?~đi nhiều thì hiểu biết nhiều~đi xa thì mệt|nên mua cái sàng|chỉ nên ở nhà`],
k=>{const {N,wp,rr,any}=k;return[
[0,()=>{const a=rr(12,25),b=rr(2,4);return N('Giải bài toán',wp(`Bút chì có ${a} cái. Bút màu nhiều gấp ${b} lần bút chì. Hỏi cả hai loại có bao nhiêu cái?`),a*(b+1),{pad:1})}],
[0,()=>{const n=rr(3,6),t=rr(4,9),m=n+rr(1,3);return N('Giải bài toán',wp(`${n} hộp như nhau đựng ${n*t} cái bánh. Hỏi ${m} hộp như thế đựng bao nhiêu cái bánh?`),m*t,{pad:1})}],
[0,()=>{const x=rr(4,9),a=rr(3,8),b=rr(5,20);return N('Tìm số bí mật',wp(`Lấy một số nhân với ${a}, rồi cộng thêm ${b} thì được ${x*a+b}. Số đó là số nào?`),x,{pad:1})}],
[0,()=>{const t=rr(3,8),n=rr(5,9);return N('Giải bài toán',wp(`Đoạn đường dài ${t*n} m. Người ta trồng cây ở cả hai đầu đường, cây nọ cách cây kia ${t} m. Hỏi trồng được bao nhiêu cây?`),n+1,{n:3})}],
[0,()=>{const a=rr(6,9),b=rr(4,5),c=rr(3,9);return N('Giải bài toán',wp(`Năm nay con ${a} tuổi, tuổi bố gấp ${b} lần tuổi con. Hỏi ${c} năm nữa bố bao nhiêu tuổi?`),a*b+c,{pad:1})}],
[0,()=>{const a=rr(4,9),b=rr(5,9),c=rr(2,4);return N('Giải bài toán',wp(`Có ${a*b*c} quyển vở xếp đều vào ${a} chồng. Mỗi chồng lại chia đều cho ${c} bạn. Hỏi mỗi bạn được bao nhiêu quyển vở?`),b,{pad:1})}],
[1,()=>{const x=rr(4,8),n=rr(5,9),r=rr(1,x-1);return N('Giải bài toán',wp(`Có ${n*x+r} người qua sông, mỗi thuyền chở được nhiều nhất ${x} người. Hỏi cần ít nhất mấy thuyền?`),n+1,{n:3})}],
[1,()=>{const a=rr(5,9),b=rr(6,15),r=rr(1,a-1);return N('Tìm số bí mật',wp(`Một số chia cho ${a} được ${b}, dư ${r}. Số đó là số nào?`),a*b+r,{pad:1})}],
[2,()=>{const a=rr(4,9);return N('Tính diện tích',wp(`Hình vuông có chu vi ${a*4} cm. Diện tích hình vuông là bao nhiêu?`),a*a,{pad:1,unit:'cm²'})}],
[2,()=>{const a=rr(5,15),b=rr(2,4);return N('Tính chu vi',wp(`Hình chữ nhật rộng ${a} m, chiều dài gấp ${b} lần chiều rộng. Chu vi là bao nhiêu?`),2*a*(b+1),{pad:1,unit:'m'})}]]});
M(5,[[5,8,9,11,13,14,15,16],[1,2,3,8,10,11,13,15],[1,2,5,6,7,8,9,14],[2,3,4,5,6,7,12,13]],[`Trong câu “Những cánh buồm trắng lướt nhẹ trên sông.”, dòng nào chỉ gồm danh từ?~cánh buồm, sông~trắng, nhẹ|lướt, sông|cánh buồm, lướt
Câu nào có danh từ riêng?~Em yêu sông Hương.~Em yêu dòng sông.|Dòng sông rất rộng.|Sông chảy ra biển.
Từ “suy nghĩ” trong câu “Những suy nghĩ của em rất hay.” là từ loại gì?~danh từ~động từ|tính từ|danh từ riêng
Từ nào là động từ chỉ tình cảm?~yêu~chạy|đá|viết
“Thương người như thể thương thân” khuyên ta điều gì?~yêu người khác như yêu chính mình~chỉ thương bản thân|không giúp ai cả|chỉ thương người nhà
Dòng nào viết đúng cả hai tên riêng?~sông Cửu Long, núi Bà Đen~sông cửu long, núi Bà Đen|sông Cửu long, núi Bà đen|sông cửu Long, núi bà Đen
Từ nào trái nghĩa với “nhân hậu”?~tàn ác~hiền lành|phúc hậu|nhân từ
“Cây ngay không sợ chết đứng” nói về ai?~người sống ngay thẳng~người trồng cây|người nhút nhát|người khoẻ mạnh`,
`“Bụi tre nghiêng mình soi bóng xuống ao.” Từ ngữ nào cho thấy tre được nhân hoá?~nghiêng mình soi bóng~bụi tre|xuống ao|bụi tre xuống ao
“Lửa thử vàng, gian nan thử sức” ý nói gì?~khó khăn rèn luyện con người~vàng rất quý|lửa rất nóng|nên tránh việc khó
Dòng nào có đủ danh từ, động từ, tính từ?~học sinh, viết, chăm chỉ~học sinh, bàn, ghế|viết, đọc, chạy|xanh, cao, đẹp
Từ nào chỉ màu trắng ở mức độ cao nhất?~trắng tinh~hơi trắng|trăng trắng|trắng
Câu nào nhân hoá bằng cách trò chuyện với sự vật?~Trâu ơi, ra đồng cày với ta nhé!~Con trâu gặm cỏ.|Con trâu đen như than.|Trâu rất khoẻ.
“Chớ thấy sóng cả mà rã tay chèo” khuyên ta điều gì?~không nản chí trước khó khăn~không đi thuyền|tránh xa biển|chèo thật nhanh
Từ nào viết sai?~xẵn sàng~xúc động|sáng sủa|sum họp
Trong câu “Nam chạy rất nhanh.”, từ nào là tính từ?~nhanh~Nam|chạy|rất`,
`Chủ ngữ của câu “Trên cành cao, những chú chim non ríu rít gọi nhau.” là gì?~những chú chim non~trên cành cao|ríu rít gọi nhau|cành cao
Vị ngữ của câu “Cả đàn ong đang cần mẫn hút mật.” là gì?~đang cần mẫn hút mật~cả đàn ong|mật|đàn ong đang
Trong câu “Nhờ bạn giúp đỡ, Hùng tiến bộ.”, trạng ngữ chỉ gì?~nguyên nhân~thời gian|nơi chốn|mục đích
Thêm trạng ngữ chỉ nơi chốn: …, trẻ em thả diều.~Trên bờ đê~Chiều nay|Vì có gió|Để vui chơi
Câu nào có hai trạng ngữ?~Sáng nay, trên sân trường, chúng em múa hát.~Sáng nay, chúng em múa hát.|Chúng em múa hát.|Trên sân trường, các bạn nhảy dây.
Câu “Hà Nội là thủ đô của nước ta.” dùng để làm gì?~giới thiệu~hỏi|yêu cầu|bộc lộ cảm xúc
“Gan vàng dạ sắt” nói về phẩm chất gì?~dũng cảm, kiên định~giàu có|tham lam|khéo tay
Từ nào không cùng nghĩa với “dũng cảm”?~cẩn thận~gan dạ|can trường|quả cảm`,
`“Tốt gỗ hơn tốt nước sơn” khuyên ta điều gì?~coi trọng phẩm chất hơn vẻ ngoài~mua gỗ tốt|sơn nhà cho đẹp|không dùng đồ gỗ
Thành ngữ nào nói về sự chia sẻ, giúp đỡ?~Nhường cơm sẻ áo~Ăn không ngồi rồi|Nước đổ lá khoai|Đứng núi này trông núi nọ
Trong câu “Bằng đôi tay khéo léo, bà đan chiếc giỏ.”, trạng ngữ chỉ gì?~phương tiện~nơi chốn|thời gian|mục đích
Chủ ngữ của câu “Dưới ánh trăng, dòng sông lấp lánh.” là gì?~dòng sông~ánh trăng|dưới ánh trăng|lấp lánh
Dấu gạch ngang trong câu “Cầu Long Biên – cây cầu trăm tuổi – nằm ở Hà Nội.” dùng để làm gì?~đánh dấu phần chú thích~đánh dấu lời đối thoại|đánh dấu các ý liệt kê|kết thúc câu
“Sông có khúc, người có lúc” khuyên ta điều gì?~không nản lòng khi gặp khó~không nên đi sông|sông rất dài|nên hay thay đổi
Câu nào sai vì thiếu chủ ngữ?~Qua câu chuyện khuyên em chăm học.~Câu chuyện khuyên em chăm học.|Em thích câu chuyện này.|Câu chuyện rất hay.
Câu nào tả con mèo sinh động nhất?~Đôi mắt mèo tròn xoe như hai hòn bi ve.~Con mèo có mắt.|Mèo là con vật.|Nhà em có mèo.`],
k=>{const {N,wp,rr,any,fmt,pickQ,fr}=k;return[
[0,()=>{const a=rr(3,6),x=rr(6,9),b=rr(2,4),y=rr(3,5);return N('Giải bài toán',wp(`Lan mua ${a} quyển vở, mỗi quyển ${fmt(x*1000)} đồng, và ${b} cái bút, mỗi cái ${fmt(y*1000)} đồng. Lan đưa cô bán hàng ${fmt(100000)} đồng. Hỏi cô trả lại bao nhiêu đồng?`),100000-(a*x+b*y)*1000,{pad:1,unit:'đồng'})}],
[0,()=>{const [t,r]=any([['lớn nhất có năm chữ số khác nhau',98765],['bé nhất có năm chữ số khác nhau',10234],['lớn nhất có sáu chữ số khác nhau',987654],['chẵn lớn nhất có năm chữ số khác nhau',98764],['lẻ bé nhất có năm chữ số khác nhau',10235]]);return N('Lập số',wp(`Số ${t} là số nào?`),r,{pad:1})}],
[0,()=>{const a=rr(2,8),b=rr(1,9),c=rr(1,9);return N('Đổi đơn vị',wp(`${a} tấn ${b} tạ ${c} yến bằng bao nhiêu ki-lô-gam?`),a*1000+b*100+c*10,{pad:1,unit:'kg'})}],
[0,()=>{const w=rr(6,20),m=rr(2,4);return N('Tính diện tích',wp(`Thửa ruộng hình chữ nhật có chiều rộng ${w} m, chiều dài gấp ${m} lần chiều rộng. Diện tích thửa ruộng là bao nhiêu?`),w*w*m,{pad:1,unit:'m²'})}],
[0,()=>{const t=rr(4,9),n=rr(20,45);return N('Giải bài toán',wp(`Quanh hồ có đường đi dài ${t*n} m. Người ta trồng cây kín một vòng, cây nọ cách cây kia ${t} m. Hỏi trồng được bao nhiêu cây?`),n,{pad:1})}],
[0,()=>{const n=rr(3,6),t=rr(12,30),x=rr(2,4);return N('Giải bài toán',wp(`Cứ ${n} thùng như nhau đựng ${n*t} kg táo. Đã bán ${x} thùng ở quầy một và ${x+1} thùng ở quầy hai. Hỏi đã bán bao nhiêu ki-lô-gam táo?`),(2*x+1)*t,{pad:1,unit:'kg'})}],
[1,()=>{const w=rr(5,18),h=rr(2,8);return N('Tính diện tích',wp(`Hình chữ nhật có chu vi ${2*(2*w+h)} m, chiều dài hơn chiều rộng ${h} m. Diện tích là bao nhiêu?`),w*(w+h),{pad:1,unit:'m²'})}],
[1,()=>{const c=rr(6,12),h=rr(24,30),n=rr(2,5);return N('Giải bài toán',wp(`Hiện nay tổng số tuổi của hai mẹ con là ${2*c+h}, mẹ hơn con ${h} tuổi. Hỏi ${n} năm nữa con bao nhiêu tuổi?`),c+n,{n:3})}],
[2,()=>{const m=rr(20,60),a=rr(1,9),b=rr(1,9);return N('Tìm số bí mật',wp(`Trung bình cộng của ba số là ${m}. Hai số trong đó là ${m-a} và ${m-b}. Số còn lại là số nào?`),m+a+b,{pad:1})}],
[2,()=>{const q=any([3,5,7]),p=rr(1,q-1),u=rr(6,15);return N('Giải bài toán',wp(`Tấm vải dài ${q*u} m. Đã may hết ${fr(p,q)} tấm vải. Hỏi còn lại bao nhiêu mét vải?`),(q-p)*u,{pad:1,unit:'m'})}],
[3,()=>{const [a,b]=any([[2,3],[2,5],[3,4],[2,7],[4,5]]),r=[a*b-a-b,a*b];return pickQ('Giải bài toán',wp(`Hà đọc một quyển truyện. Ngày đầu đọc ${fr(1,a)} quyển, ngày sau đọc ${fr(1,b)} quyển. Hỏi còn mấy phần quyển truyện chưa đọc?`),fr(...r),[fr(a+b,a*b),fr(2,a+b),fr(r[0]+1,a*b)])}]]});
M(6,[[4,6,7,8,9,11,15,16],[2,3,4,5,6,7,8,15],[1,2,3,4,5,6,7,16],[1,2,3,4,5,6,7,15]],[`Từ nào thay được từ “chết” khi nói trang trọng về một anh hùng?~hi sinh~toi mạng|bỏ mạng|tiêu đời
Câu nào có từ “chạy” dùng theo nghĩa gốc?~Bé chạy trên sân.~Đồng hồ chạy nhanh.|Tàu chạy trên đường ray.|Mẹ chạy ăn từng bữa.
Từ “đậu” trong “hạt đậu” và “chim đậu trên cành” có quan hệ gì?~đồng âm nhưng khác nghĩa~đồng nghĩa|trái nghĩa|một từ có nhiều nghĩa
Dòng nào gồm các từ đồng nghĩa?~mẹ, má, u~ăn, xơi, nhà|to, nhỏ, lớn|chạy, xanh, đi
“Cày sâu cuốc bẫm” chỉ điều gì?~chăm chỉ làm ruộng~lười biếng|đi chơi xa|học giỏi
“Chết vinh còn hơn sống nhục” có những cặp từ trái nghĩa nào?~chết – sống, vinh – nhục~chết – vinh, sống – nhục|còn – hơn, chết – sống|vinh – sống, chết – nhục
Từ “xuân” trong câu “Bà đã bảy mươi xuân.” nghĩa là gì?~tuổi~mùa xuân|tươi trẻ|hoa đào
Tiếng “hữu” trong từ nào có nghĩa là bạn?~hữu nghị~hữu ích|hữu hiệu|hữu dụng`,
`Câu “Tuy ốm nhưng Mai vẫn đi học vì nhớ lớp.” có mấy kết từ?~3~1|2|4
“Mèo con ngã. Mẹ liếm lông cho nó.” Từ “nó” thay cho từ ngữ nào?~mèo con~mẹ|lông|liếm
Cách viết nào tránh được lặp từ?~Lan về quê. Bạn ấy rất vui.~Lan về quê. Lan rất vui.|Lan về quê. Lan vui lắm.|Lan về quê, Lan vui.
Chọn cặp từ nối: … nhà nghèo … bạn ấy học rất giỏi.~Tuy … nhưng …~Vì … nên …|Nếu … thì …|Nhờ … mà …
Chọn cặp từ nối: … bạn ấy hát hay … bạn ấy còn múa đẹp.~Không những … mà …~Vì … nên …|Nếu … thì …|Tuy … nhưng …
Từ “hay” trong câu “Em học bài hay đọc truyện?” là từ loại gì?~kết từ~tính từ|động từ|danh từ
“Rừng vàng biển bạc” nói về điều gì?~tài nguyên quý giá, phong phú~rừng toàn vàng thật|biển có màu trắng|đất nước nghèo khó
Dòng nào gồm các đại từ dùng để hỏi?~ai, gì, nào~tôi, ta, tớ|nó, họ, hắn|đẹp, cao, xanh`,
`Câu “Vì trời mưa to nên trận đấu bị hoãn.” thuộc loại nào?~câu ghép chỉ nguyên nhân – kết quả~câu ghép chỉ tương phản|câu đơn|câu ghép chỉ điều kiện
Câu nào không phải câu ghép?~Trên trời, mây trắng bay và tan dần.~Gió thổi, lá rơi.|Em học bài còn anh đọc báo.|Trời tối nên em bật đèn.
Câu “Nắng lên, sương tan, chim hót vang.” có mấy vế câu?~3 vế~1 vế|2 vế|4 vế
Ghép “Trời rét. Em vẫn đi học đều.” thành câu nào hợp lí nhất?~Tuy trời rét nhưng em vẫn đi học đều.~Vì trời rét nên em vẫn đi học đều.|Nếu trời rét em đi học đều.|Nhờ trời rét mà em đi học đều.
Chọn cặp từ: Trời … mưa to, đường … ngập sâu.~càng … càng …~vì … nên …|nếu … thì …|tuy … nhưng …
Tiếng “công” trong “công bằng” có nghĩa là gì?~không thiên vị~thuộc nhà nước|khéo tay|sức lao động
Trong câu “Mặt trời mọc, sương tan dần.”, chủ ngữ của vế thứ hai là gì?~sương~mặt trời|mọc|tan dần
“Ăn quả nhớ kẻ trồng cây” nói về truyền thống nào?~biết ơn~hiếu học|tiết kiệm|dũng cảm`,
`Câu “Nắng ghé vào cửa lớp xem chúng em học bài.” dùng biện pháp gì?~nhân hoá~so sánh|điệp từ|không có biện pháp nào
“Nhớ sông, nhớ núi, nhớ người làng xưa.” Lặp từ “nhớ” để làm gì?~nhấn mạnh nỗi nhớ quê~cho câu dài hơn|kể tên sông núi|hỏi đường về làng
Chọn từ nối: Nam bị đau chân. …, bạn vẫn về tới đích.~Thế nhưng~Vì thế|Nhờ vậy|Ngoài ra
“Cô vào lớp. Cả lớp đứng dậy chào cô.” Hai câu liên kết bằng cách nào?~lặp từ ngữ~thay thế từ ngữ|dùng từ nối|dùng dấu hai chấm
Dấu phẩy trong câu “Gió thổi, cây nghiêng.” có tác dụng gì?~ngăn cách hai vế câu ghép~ngăn cách trạng ngữ|ngăn cách các từ cùng loại|kết thúc câu
Câu “Bạn có thể nói nhỏ hơn không?” dùng với mục đích gì?~yêu cầu một cách lịch sự~hỏi về giọng nói|khen bạn|kể chuyện
Điền dấu nào vào chỗ trống: Em cần mang … bút, vở và thước.~dấu hai chấm~dấu chấm|dấu chấm hỏi|dấu ngoặc kép
“Tre già măng mọc” có ý gì?~lớp sau tiếp nối lớp trước~tre rất mau chết|măng ăn rất ngon|nên trồng nhiều tre`],
k=>{const {N,wp,rr,any,fmt}=k;return[
[0,()=>{const w=rr(12,45)/10,h=rr(2,5);return N('Tính diện tích',wp(`Hình chữ nhật có chiều rộng ${fmt(w)} m, chiều dài hơn chiều rộng ${h} m. Diện tích là bao nhiêu?`),+(w*(w+h)).toFixed(2),{unit:'m²'})}],
[0,()=>{const p=rr(1,3),q=any([p+1,2*p+1]),u=rr(5,15);return N('Tìm số bí mật',wp(`Hai số có hiệu là ${(q-p)*u}, số bé bằng ${k.fr(p,q)} số lớn. Số lớn là số nào?`),q*u,{pad:1})}],
[0,()=>{const n=rr(3,6),d=any([4,6,8]),t=n*d;return N('Giải bài toán',wp(`${n} người đào xong con mương trong ${d} ngày. Nếu có thêm ${n} người nữa cùng làm thì xong trong mấy ngày? (Sức làm như nhau)`),t/(2*n),{n:3,unit:'ngày'})}],
[0,()=>{const x=rr(12,60)/10,a=rr(2,6),b=rr(11,50)/10;return N('Tìm số bí mật',wp(`Lấy một số nhân với ${a} rồi cộng ${fmt(b)} thì được ${fmt(+(x*a+b).toFixed(2))}. Số đó là số nào?`),x,{pad:1})}],
[0,()=>{const a=rr(3,9),b=rr(2,a-1);return N('Giải bài toán',wp(`Trên bản đồ tỉ lệ 1 : 1000, mảnh vườn hình chữ nhật dài ${a} cm, rộng ${b} cm. Chu vi thật của mảnh vườn là bao nhiêu mét?`),2*(a+b)*10,{pad:1,unit:'m'})}],
[0,()=>{const a=rr(15,45)/10,u=rr(5,14)/10;return N('Giải bài toán',wp(`Ngày đầu cửa hàng bán ${fmt(a)} tạ gạo, mỗi ngày sau bán hơn ngày trước đó ${fmt(u)} tạ. Hỏi cả ba ngày đầu bán bao nhiêu tạ gạo?`),+(3*a+3*u).toFixed(2),{pad:1,unit:'tạ'})}],
[1,()=>{const b=rr(4,12),m=any([2,3]),h=rr(2,6)*2;return N('Tính diện tích',wp(`Thửa ruộng hình thang có đáy bé ${b} m, đáy lớn gấp ${m} lần đáy bé, chiều cao ${h} m. Diện tích là bao nhiêu?`),b*(m+1)*h/2,{pad:1,unit:'m²'})}],
[1,()=>{const b=rr(4,15),h=rr(3,12);return N('Tính chiều cao',wp(`Hình tam giác có diện tích ${fmt(b*h)} cm², đáy dài ${b*2} cm. Chiều cao là bao nhiêu?`),h,{pad:1,unit:'cm'})}],
[2,()=>{const c=any([10,20,25]),u=rr(2,9)*20;return N('Giải bài toán',wp(`Sau khi giảm giá ${c}%, chiếc áo còn ${u*(100-c)/20} nghìn đồng. Hỏi lúc đầu chiếc áo giá bao nhiêu nghìn đồng?`),u*5,{pad:1,unit:'nghìn đồng'})}],
[2,()=>{const a=rr(4,10),b=rr(3,8),c=rr(2,4)*2;return N('Tính thể tích',wp(`Bể hình hộp chữ nhật dài ${a} dm, rộng ${b} dm, cao ${c} dm. Nước trong bể cao bằng ${k.fr(1,2)} chiều cao bể. Hỏi trong bể có bao nhiêu lít nước?`),a*b*c/2,{pad:1,unit:'lít'})}],
[3,()=>{const v=rr(3,5)*10,w=rr(1,2)*10+v,t=rr(2,4);return N('Giải bài toán',wp(`Xe máy đi trước ô tô ${(w-v)*t} km, vận tốc ${v} km/giờ. Ô tô đuổi theo với vận tốc ${w} km/giờ. Hỏi sau mấy giờ ô tô đuổi kịp xe máy?`),t,{n:3,unit:'giờ'})}],
[3,()=>{const h=rr(6,8),d=rr(2,4),v=rr(4,6)*10,m=any([15,30]);return N('Giải bài toán',wp(`Ô tô đi từ ${h} giờ đến ${h+d} giờ ${m} phút, giữa đường nghỉ ${m} phút. Vận tốc ô tô là ${v} km/giờ. Quãng đường ô tô đi dài bao nhiêu?`),v*d,{pad:1,unit:'km'})}]]});
}
