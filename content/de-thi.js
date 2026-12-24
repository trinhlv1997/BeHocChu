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
