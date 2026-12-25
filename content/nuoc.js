// Dữ liệu cho hai trò Đoán quốc gia và Đoán cầu thủ.
// BHC.NUOC[mã] = tên~châu lục~thủ đô (cách đọc)~độ quen (1 dễ, 2 vừa, 3 khó)~3 gợi ý, từ khó tới dễ, cách nhau bằng |
// Nước không có bản đồ trong content/co.js thì không ra ở dạng nhìn hình đất nước. Không dùng hình các nước có đường biên đang tranh chấp.
BHC.NUOC=Object.fromEntries(`vn~Việt Nam~châu Á~Hà Nội~1~Đất nước này có vịnh Hạ Long|Món ăn nổi tiếng là phở|Người dân đội nón lá và mặc áo dài
jp~Nhật Bản~châu Á~Tô-ki-ô~1~Đất nước này gồm nhiều đảo|Mùa xuân hoa anh đào nở rất đẹp|Ở đây có núi Phú Sĩ và món su-si
kr~Hàn Quốc~châu Á~Xê-un~1~Trang phục truyền thống tên là hanbok|Người dân hay ăn kim chi|Đây là quê hương của võ tê-cuôn-đô
cn~Trung Quốc~châu Á~Bắc Kinh~1~Đây là một trong hai nước đông dân nhất thế giới|Gấu trúc sống ở đất nước này|Ở đây có Vạn Lý Trường Thành
th~Thái Lan~châu Á~Băng Cốc~1~Tết té nước ở đây rất vui|Đất nước này có nhiều chùa vàng và voi|Món canh chua cay tên là tôm-yam
us~Mỹ~châu Mỹ~Oa-sinh-tơn~1~Trên lá cờ có năm mươi ngôi sao|Người dân mê bóng rổ và bóng bầu dục|Ở đây có tượng Nữ thần Tự do
gb~Vương quốc Anh~châu Âu~Luân Đôn~1~Đất nước này nằm trên đảo, hay có mưa và sương mù|Người dân thích uống trà chiều|Ở đây có tháp đồng hồ Big Ben
fr~Pháp~châu Âu~Pa-ri~1~Bánh mì ở đây dài như chiếc gậy|Cuộc đua xe đạp nổi tiếng nhất thế giới diễn ra ở đây|Ở đây có tháp Ép-phen
de~Đức~châu Âu~Béc-lin~1~Đất nước này nổi tiếng về làm ô tô|Người dân thích ăn xúc xích và bánh mì|Bức tường Béc-lin từng nằm ở đây
it~Ý~châu Âu~Rô-ma~1~Đất nước này có hình giống chiếc ủng|Tháp nghiêng Pi-da nằm ở đây|Đây là quê hương của món pít-da và mì Ý
br~Brazil~châu Mỹ~Bra-xi-li-a~1~Rừng A-ma-dôn rộng lớn nằm phần lớn ở đây|Lễ hội hoá trang với điệu nhảy sam-ba rất vui|Đội bóng áo vàng này từng năm lần vô địch thế giới
ca~Canada~châu Mỹ~Ốt-ta-oa~1~Đây là nước rộng thứ hai thế giới|Mùa đông rất lạnh, người dân mê khúc côn cầu trên băng|Trên lá cờ có một chiếc lá phong đỏ
au~Úc~châu Đại Dương~Can-bê-ra~1~Đất nước này rộng như cả một châu lục|Ở đây có nhà hát Con Sò|Chuột túi và gấu túi sống ở đây
ru~Nga~châu Âu~Mát-xcơ-va~2~Đây là nước rộng nhất thế giới|Hồ nước ngọt sâu nhất thế giới nằm ở đây|Búp bê gỗ lồng nhau là món quà nổi tiếng
es~Tây Ban Nha~châu Âu~Ma-đrít~1~Điệu nhảy phla-men-cô có từ đất nước này|Món cơm hải sản ở đây tên là pa-ê-da|Hai đội bóng Real Madrid và Barcelona ở nước này
pt~Bồ Đào Nha~châu Âu~Lít-xbon~2~Từ đây, nhiều nhà thám hiểm đã vượt biển đi khắp thế giới|Bánh tạc trứng ở đây rất ngon|Đây là quê hương của cầu thủ Cristiano Ronaldo
nl~Hà Lan~châu Âu~Am-xtéc-đam~2~Nhiều nơi ở đây thấp hơn mực nước biển|Người dân đi xe đạp rất nhiều|Đất nước này có cối xay gió và hoa tu-líp
ar~Argentina~châu Mỹ~Bu-ê-nốt Ai-rét~2~Điệu nhảy tăng-gô có từ đất nước này|Trên lá cờ có hình mặt trời|Đây là quê hương của cầu thủ Messi
eg~Ai Cập~châu Phi~Cai-rô~1~Sông Nin chảy qua đất nước này|Phần lớn đất đai là sa mạc|Ở đây có kim tự tháp và tượng Nhân sư
in~Ấn Độ~châu Á~Niu Đê-li~2~Người dân thích ăn cà ri|Phụ nữ mặc trang phục tên là sa-ri|Ở đây có đền Ta-giơ Ma-han màu trắng
la~Lào~châu Á~Viêng Chăn~2~Đất nước này không giáp biển|Hoa chăm-pa là loài hoa biểu tượng|Nước này nằm ngay phía tây Việt Nam
kh~Campuchia~châu Á~Phnôm Pênh~2~Biển Hồ rất nhiều cá nằm ở đây|Trên lá cờ có hình một ngôi đền|Ở đây có đền Ăng-co Vát
id~Indonesia~châu Á~Gia-các-ta~2~Đất nước này có hơn mười bảy nghìn hòn đảo|Rồng Cô-mô-đô, loài thằn lằn lớn nhất, sống ở đây|Đảo Ba-li đón rất nhiều khách du lịch
my~Malaysia~châu Á~Cu-a-la Lăm-pơ~2~Đất nước này có hai phần, cách nhau bởi biển|Món cơm nấu nước cốt dừa rất nổi tiếng|Ở đây có toà tháp đôi Pê-trô-nát
sg~Singapore~châu Á~Xinh-ga-po~2~Đây là một đảo quốc rất nhỏ và rất sạch|Tên thành phố cũng là tên đất nước|Tượng sư tử mình cá là biểu tượng ở đây
ph~Philippines~châu Á~Ma-ni-la~2~Đất nước này có hơn bảy nghìn hòn đảo|Trên lá cờ có mặt trời và ba ngôi sao|Xe buýt nhỏ sơn sặc sỡ tên là díp-ni chạy khắp phố
gr~Hy Lạp~châu Âu~A-ten~2~Các truyện thần thoại về thần Dớt có từ đây|Ở đây có những ngôi nhà trắng bên biển xanh|Thế vận hội Ô-lim-pích ra đời ở đất nước này
tr~Thổ Nhĩ Kỳ~châu Á và châu Âu~An-ca-ra~2~Đất nước này nằm trên cả hai châu lục|Khinh khí cầu bay đầy trời ở vùng Cáp-pa-đô-xi-a|Trên lá cờ đỏ có trăng lưỡi liềm và ngôi sao
mx~Mexico~châu Mỹ~Mê-hi-cô Xi-ti~2~Trên lá cờ có con đại bàng ngậm rắn|Người dân đội mũ rộng vành|Món bánh ta-cô có từ đất nước này
ch~Thuỵ Sĩ~châu Âu~Béc-nơ~2~Đất nước này có dãy núi An-pơ phủ tuyết|Đồng hồ và sô-cô-la ở đây rất nổi tiếng|Lá cờ hình vuông, nền đỏ có chữ thập trắng
se~Thuỵ Điển~châu Âu~Xtốc-khôm~2~Giải thưởng Nô-ben có từ đất nước này|Cô bé Pi-pi tất dài là nhân vật truyện ở đây|Lá cờ xanh dương có chữ thập vàng
no~Na Uy~châu Âu~Ốt-xlô~2~Bờ biển ở đây có nhiều vịnh hẹp giữa vách núi|Cá hồi của nước này bán đi khắp thế giới|Người Vi-king xưa từng sống ở đây
dk~Đan Mạch~châu Âu~Cô-pen-ha-ghen~2~Đồ chơi xếp hình Lê-gô ra đời ở đây|Tượng Nàng tiên cá ngồi bên bờ biển|Nhà văn An-đéc-xen là người nước này
fi~Phần Lan~châu Âu~Hen-xin-ki~3~Đất nước này có hàng trăm nghìn hồ nước|Người dân rất thích tắm hơi|Người ta kể ông già Nô-en sống ở vùng Láp-len
nz~New Zealand~châu Đại Dương~Oen-linh-tơn~2~Người Ma-o-ri nhảy điệu ha-ka ở đây|Đất nước này nuôi rất nhiều cừu|Chim ki-uy không biết bay sống ở đây
za~Nam Phi~châu Phi~Prê-tô-ri-a~2~Đất nước này có tới ba thủ đô|Ông Nen-xơn Man-đê-la từng là tổng thống|Nước này nằm ở cực nam châu Phi
ke~Kenya~châu Phi~Nai-rô-bi~3~Người Ma-xai nhảy cao rất giỏi sống ở đây|Các vận động viên chạy đường dài rất giỏi|Khách đến ngắm sư tử và voi trên đồng cỏ
sa~Ả Rập Xê Út~châu Á~Ri-át~3~Đất nước này có nhiều sa mạc và dầu mỏ|Thánh địa Méc-ca nằm ở đây|Trên lá cờ xanh lá có dòng chữ và thanh kiếm
pl~Ba Lan~châu Âu~Vác-sa-va~3~Nhạc sĩ Sô-panh sinh ra ở đây|Nhà bác học Ma-ri Quy-ri sinh ra ở đây|Lá cờ có hai màu: trắng trên, đỏ dưới
be~Bỉ~châu Âu~Brúc-xen~3~Truyện tranh Tin-tin có từ đất nước này|Bánh quế và sô-cô-la ở đây rất ngon|Lá cờ có ba sọc dọc đen, vàng, đỏ
hr~Croatia~châu Âu~Da-grép~3~Đất nước này có hơn một nghìn hòn đảo|Áo đội bóng có ô vuông đỏ trắng|Đây là quê hương của cầu thủ Modrić
ie~Ai-len~châu Âu~Đu-blin~3~Đất nước này được gọi là hòn đảo ngọc xanh|Cỏ ba lá là biểu tượng ở đây|Lá cờ có ba sọc dọc xanh lá, trắng, cam
ua~Ukraina~châu Âu~Ki-ép~3~Đất nước này trồng rất nhiều lúa mì|Hoa hướng dương là loài hoa biểu tượng|Lá cờ có hai màu: xanh dương trên, vàng dưới
cu~Cuba~châu Mỹ~La Ha-ba-na~2~Đất nước này trồng nhiều mía để làm đường|Người dân có điệu nhảy san-sa|Trên phố có nhiều ô tô cổ sơn màu sặc sỡ
cl~Chile~châu Mỹ~Xan-ti-a-gô~3~Đất nước này rất dài và rất hẹp|Sa mạc A-ta-ca-ma khô nhất thế giới ở đây|Đảo Phục Sinh có tượng đá khổng lồ thuộc nước này
pe~Peru~châu Mỹ~Li-ma~3~Lạc đà không bướu sống trên núi cao ở đây|Người In-ca xưa từng sống ở đây|Ở đây có thành cổ Ma-chu Pích-chu
co~Colombia~châu Mỹ~Bô-gô-ta~3~Đất nước này xuất khẩu rất nhiều hoa tươi|Cà phê ở đây rất nổi tiếng|Lá cờ có sọc vàng to, rồi tới xanh dương và đỏ
ma~Ma-rốc~châu Phi~Ra-bát~3~Thành phố Ca-xa-blan-ca ở nước này|Đội bóng nước này từng vào bán kết giải vô địch thế giới 2022|Lá cờ đỏ có một ngôi sao xanh lá
mg~Madagascar~châu Phi~An-ta-na-na-ri-vô~3~Đây là hòn đảo lớn nhất châu Phi|Cây bao báp thân to mọc nhiều ở đây|Vượn cáo chỉ sống tự nhiên ở nơi này
is~Iceland~châu Âu~Rây-ki-a-vích~3~Đất nước này có nhiều núi lửa và suối nước nóng|Mùa đông có cực quang sáng trên trời|Tên nước theo tiếng Anh nghĩa là vùng đất băng
jm~Jamaica~châu Mỹ~Kinh-xtơn~3~Nhạc ré-gây có từ đất nước này|Đây là một hòn đảo ở vùng biển Ca-ri-bê|Đây là quê hương của người chạy nhanh nhất, Usain Bolt`.split('\n').map(l=>{const [k,n,c,t,v,g]=l.split('~');return[k,{n,c,t,v:+v,g:g.split('|')}]}));
// tên thủ đô để hiện ra màn hình; nước không có ở đây thì hiện như cách đọc
for(const x of 'jp Tokyo|kr Seoul|th Bangkok|us Washington D.C.|gb London|fr Paris|de Berlin|it Roma|br Brasília|ca Ottawa|au Canberra|ru Moskva|es Madrid|pt Lisboa|nl Amsterdam|ar Buenos Aires|eg Cairo|in New Delhi|kh Phnom Penh|id Jakarta|my Kuala Lumpur|sg Singapore|ph Manila|gr Athens|tr Ankara|mx Mexico City|ch Bern|se Stockholm|no Oslo|dk Copenhagen|fi Helsinki|nz Wellington|za Pretoria|ke Nairobi|sa Riyadh|pl Warszawa|be Brussels|hr Zagreb|ie Dublin|ua Kiev|cu La Habana|cl Santiago|pe Lima|co Bogotá|ma Rabat|mg Antananarivo|is Reykjavík|jm Kingston'.split('|')){const i=x.indexOf(' '),c=BHC.NUOC[x.slice(0,i)];if(c)c.tt=x.slice(i+1)}
// Các nhóm cờ dễ nhầm
BHC.CODE='id pl sg|nl fr ru|it ie mx|de be|no is dk se fi|au nz gb|vn cn ma tr|jp kr|pl id ch|co be de|nl ru hr|se ua|fr it ie|cn vn tr sg|nz au us|in ie it|pe ca ch'.split('|').map(x=>x.split(' '));

// BHC.CT: mã nước~tên~vị trí~số áo ở đội tuyển (trống nếu có nhiều số)~độ quen~3 gợi ý, từ khó tới dễ.
// Chỉ dùng thông tin đã ổn định, không ghi câu lạc bộ hiện tại vì cầu thủ hay chuyển đội. Hình hoạt hình vẽ trong js/mat.js, thêm cầu thủ thì thêm một dòng ở đó.
BHC.DTQ={'gb-eng':'Anh','gb-wls':'Xứ Wales',uy:'Uruguay',sn:'Senegal',ci:'Bờ Biển Ngà',cm:'Cameroon',cr:'Costa Rica'};
BHC.CT=`vn~Nguyễn Quang Hải~tiền vệ~19~1~Anh có cái chân trái rất khéo|Anh đoạt Quả bóng vàng Việt Nam năm 2018|Anh sút phạt ghi bàn trên sân đầy tuyết ở Thường Châu
vn~Nguyễn Công Phượng~tiền đạo~10~1~Anh quê ở Nghệ An|Anh lớn lên từ học viện bóng đá Hoàng Anh Gia Lai|Anh nổi tiếng với những pha rê bóng từ thời đội U19
vn~Đặng Văn Lâm~thủ môn~~1~Anh sinh ra ở nước Nga|Bố anh là người Việt, mẹ anh là người Nga|Anh là thủ môn cao to của đội tuyển
vn~Nguyễn Tiến Linh~tiền đạo~22~2~Anh quê ở Hải Dương|Anh đá cho đội Bình Dương nhiều năm|Anh là tiền đạo mang áo số 22 của đội tuyển
vn~Nguyễn Xuân Son~tiền đạo~12~1~Anh sinh ra ở Brazil|Anh là vua phá lưới giải Đông Nam Á năm 2024|Tên cũ của anh là Rafaelson
vn~Quế Ngọc Hải~hậu vệ~3~2~Anh quê ở Nghệ An|Anh đá ở giữa hàng phòng ngự|Anh mang băng đội trưởng đội tuyển trong nhiều năm
vn~Đoàn Văn Hậu~hậu vệ~5~2~Anh quê ở Thái Bình|Anh đá bên cánh trái và rất cao khoẻ|Anh từng sang Hà Lan đá cho đội Heerenveen
vn~Huỳnh Như~tiền đạo~9~1~Chị quê ở Trà Vinh|Chị từng sang Bồ Đào Nha đá bóng|Chị là đội trưởng đội nữ ở giải vô địch thế giới 2023
vn~Lê Công Vinh~tiền đạo~9~2~Anh quê ở Nghệ An|Anh ghi hơn năm mươi bàn cho đội tuyển|Anh đánh đầu giúp đội tuyển vô địch Đông Nam Á năm 2008
vn~Nguyễn Hồng Sơn~tiền vệ~~3~Anh đá cho đội Thể Công|Anh là ngôi sao những năm 1990|Người hâm mộ gọi anh là Sơn "công chúa"
ar~Lionel Messi~tiền đạo~10~1~Anh rê bóng rất khéo bằng chân trái|Anh gắn bó nhiều năm với đội Barcelona|Anh là đội trưởng đội vô địch thế giới năm 2022
pt~Cristiano Ronaldo~tiền đạo~7~1~Anh sinh ra trên đảo Madeira|Anh cùng đội tuyển vô địch châu Âu năm 2016|Khi ghi bàn, anh nhảy lên và hô to "Siu"
br~Neymar~tiền đạo~10~1~Anh lớn lên từ đội Santos|Anh từng đá cùng Messi ở Barcelona|Anh rê bóng điệu nghệ và giành huy chương vàng Olympic 2016
fr~Kylian Mbappé~tiền đạo~10~1~Anh chạy rất nhanh|Anh vô địch thế giới khi mới 19 tuổi|Anh ghi ba bàn trong trận chung kết thế giới năm 2022
kr~Son Heung-min~tiền đạo~7~1~Anh sút tốt cả hai chân|Anh đá cho đội Tottenham ở Anh nhiều năm|Khi ghi bàn, anh làm động tác chụp ảnh
no~Erling Haaland~tiền đạo~9~1~Anh rất cao, tóc vàng dài|Anh ghi rất nhiều bàn cho Manchester City|Khi ghi bàn, anh hay ngồi như đang thiền
eg~Mohamed Salah~tiền đạo~10~1~Anh đá bên cánh phải, thuận chân trái|Anh là ngôi sao của Liverpool nhiều năm|Người hâm mộ gọi anh là vua Ai Cập
hr~Luka Modrić~tiền vệ~10~2~Anh hay chuyền bóng bằng má ngoài bàn chân|Anh đá cho Real Madrid nhiều năm|Anh đoạt Quả bóng vàng thế giới năm 2018
gb-eng~Harry Kane~tiền đạo~9~2~Anh là đội trưởng đội tuyển|Anh từ đội Tottenham chuyển sang Bayern Munich|Anh là vua phá lưới giải vô địch thế giới 2018
gb-eng~Jude Bellingham~tiền vệ~10~2~Anh từng đá cho đội Dortmund ở Đức|Năm 2023 anh đến Real Madrid|Khi ghi bàn, anh dang rộng hai tay đứng yên
es~Lamine Yamal~tiền đạo~~1~Anh lớn lên từ lò đào tạo của Barcelona|Anh đá bên cánh phải, thuận chân trái|Anh vô địch châu Âu khi vừa tròn 17 tuổi
be~Kevin De Bruyne~tiền vệ~7~2~Anh có mái tóc màu vàng đỏ|Anh chuyền bóng rất chính xác|Anh cùng Manchester City vô địch nước Anh nhiều lần
pl~Robert Lewandowski~tiền đạo~9~2~Anh là đội trưởng đội tuyển nhiều năm|Anh từng đá cho Bayern Munich rồi Barcelona|Anh từng ghi năm bàn chỉ trong chín phút
nl~Virgil van Dijk~hậu vệ~4~2~Anh rất cao và khoẻ|Anh đá ở giữa hàng phòng ngự|Anh từng là đội trưởng của Liverpool
de~Manuel Neuer~thủ môn~1~2~Anh đá cho Bayern Munich nhiều năm|Anh vô địch thế giới năm 2014|Anh là thủ môn hay chạy ra ngoài như một hậu vệ
be~Thibaut Courtois~thủ môn~1~2~Anh cao khoảng hai mét|Anh từng bắt cho Chelsea|Anh bắt cho Real Madrid và vô địch châu Âu năm 2022
it~Gianluigi Buffon~thủ môn~1~2~Anh thi đấu tới tận 45 tuổi|Anh bắt cho Juventus nhiều năm|Anh vô địch thế giới năm 2006 cùng đội áo xanh
br~Vinícius Júnior~tiền đạo~7~2~Anh lớn lên từ đội Flamengo|Anh chạy rất nhanh bên cánh trái|Anh hay nhảy sam-ba khi ghi bàn cho Real Madrid
fr~Antoine Griezmann~tiền đạo~7~2~Anh đá cho Atletico Madrid nhiều năm|Anh hay ăn mừng bằng điệu nhảy vui|Anh ghi bàn trong trận chung kết thế giới năm 2018
fr~N'Golo Kanté~tiền vệ~13~2~Anh nhỏ người nhưng chạy không biết mệt|Anh vô địch nước Anh cùng Leicester rồi Chelsea|Anh nổi tiếng hiền lành với nụ cười tươi
uy~Luis Suárez~tiền đạo~9~2~Anh từng đá cho Ajax và Liverpool|Anh ghi rất nhiều bàn cho đội tuyển|Anh từng đá cùng Messi và Neymar ở Barcelona
sn~Sadio Mané~tiền đạo~10~2~Anh từng đá cho Liverpool cùng Salah|Anh đá quả luân lưu quyết định giúp đội vô địch châu Phi|Anh góp tiền xây trường học và bệnh viện cho quê mình
th~Chanathip Songkrasin~tiền vệ~18~2~Anh nhỏ người nhưng rê bóng rất hay|Anh từng sang Nhật Bản đá bóng|Người hâm mộ gọi anh là Messi của nước mình
jp~Mitoma Kaoru~tiền đạo~~2~Anh đá bên cánh trái|Anh đá cho đội Brighton ở Anh|Ở đại học, anh viết bài nghiên cứu về rê bóng
ma~Achraf Hakimi~hậu vệ~2~2~Anh sinh ra ở Madrid|Anh là hậu vệ cánh phải chạy rất nhanh|Anh cùng đội tuyển châu Phi vào bán kết thế giới 2022
us~Alex Morgan~tiền đạo~13~2~Chị hay buộc dải băng hồng trên tóc|Chị là tiền đạo mang áo số 13|Chị hai lần vô địch bóng đá nữ thế giới, năm 2015 và 2019
br~Marta~tiền đạo~10~2~Chị thuận chân trái và rê bóng rất hay|Chị là huyền thoại bóng đá nữ|Chị sáu lần được chọn là cầu thủ nữ hay nhất thế giới
br~Pelé~tiền đạo~10~2~Ông gắn bó với đội Santos|Ông ba lần vô địch thế giới|Ông được gọi là Vua bóng đá
ar~Diego Maradona~tiền vệ~10~2~Ông giúp đội Napoli vô địch nước Ý|Ông vô địch thế giới năm 1986|Ông rê bóng qua gần hết đội Anh rồi ghi bàn
fr~Zinédine Zidane~tiền vệ~10~2~Ông từng đá cho Juventus và Real Madrid|Ông làm huấn luyện viên và ba lần vô địch châu Âu cùng Real Madrid|Ông đánh đầu hai bàn trong trận chung kết thế giới 1998
gb-eng~David Beckham~tiền vệ~7~2~Anh lớn lên từ đội Manchester United|Anh tạt bóng từ cánh phải rất chuẩn|Anh nổi tiếng với những cú đá phạt vòng cung
br~Ronaldinho~tiền đạo~~2~Anh vô địch thế giới năm 2002|Anh làm xiếc với bóng rất tài|Anh luôn cười tươi khi đá cho Barcelona
br~Ronaldo Nazário~tiền đạo~9~3~Anh có biệt danh là Hiện tượng|Anh từng đá cho cả Barcelona, Inter và Real Madrid|Anh ghi hai bàn trong trận chung kết thế giới 2002
nl~Johan Cruyff~tiền đạo~14~3~Ông đá cho Ajax và Barcelona|Ông hay mang áo số 14|Có một động tác xoay người đánh lừa mang tên ông
de~Franz Beckenbauer~hậu vệ~5~3~Ông là đội trưởng đội vô địch thế giới 1974|Ông làm huấn luyện viên và vô địch thế giới 1990|Ông được gọi là Hoàng đế
de~Miroslav Klose~tiền đạo~11~3~Anh đánh đầu rất giỏi|Anh hay lộn nhào khi ghi bàn|Anh ghi tới 16 bàn ở các giải vô địch thế giới
es~Andrés Iniesta~tiền vệ~6~3~Anh đá cho Barcelona nhiều năm|Anh giữ bóng rất khéo cùng đồng đội Xavi|Anh ghi bàn duy nhất trong trận chung kết thế giới 2010
es~Iker Casillas~thủ môn~1~3~Anh bắt cho Real Madrid nhiều năm|Người hâm mộ gọi anh là Thánh Iker|Anh là đội trưởng nâng cúp vô địch thế giới 2010
ci~Didier Drogba~tiền đạo~11~3~Anh rất khoẻ và đánh đầu giỏi|Anh là huyền thoại của Chelsea|Anh đánh đầu gỡ hoà trong trận chung kết cúp châu Âu 2012
cm~Samuel Eto'o~tiền đạo~9~3~Anh chạy rất nhanh và dứt điểm giỏi|Anh từng đá cho Barcelona và Inter|Anh hai lần vô địch châu Phi cùng đội tuyển áo xanh lá
se~Zlatan Ibrahimović~tiền đạo~~3~Anh rất cao và từng học võ tê-cuôn-đô|Anh từng đá cho Milan, Paris và Manchester United|Anh từng ghi bàn vào lưới đội Anh bằng cú móc bóng từ rất xa
it~Roberto Baggio~tiền đạo~10~3~Anh đoạt Quả bóng vàng năm 1993|Anh đá hỏng quả phạt đền ở chung kết thế giới 1994|Anh nổi tiếng với mái tóc đuôi ngựa
it~Paolo Maldini~hậu vệ~3~3~Bố anh cũng là cầu thủ nổi tiếng|Anh là hậu vệ trái rất hay|Cả đời cầu thủ, anh chỉ đá cho AC Milan
pt~Eusébio~tiền đạo~13~3~Ông sinh ra ở Mozambique|Ông là huyền thoại của đội Benfica|Ông là vua phá lưới giải vô địch thế giới 1966
au~Tim Cahill~tiền vệ~4~3~Anh từng đá cho Everton ở Anh|Anh bật nhảy đánh đầu rất giỏi|Khi ghi bàn, anh ra đấm vào cờ góc sân
gb-wls~Gareth Bale~tiền đạo~11~3~Anh chạy rất nhanh và thuận chân trái|Anh từng đá cho Tottenham và Real Madrid|Anh ngả người móc bóng ghi bàn ở chung kết cúp châu Âu 2018
kr~Park Ji-sung~tiền vệ~7~3~Anh từng đá cho PSV ở Hà Lan|Anh cùng Manchester United vô địch nước Anh|Anh chạy khoẻ tới mức được gọi là người ba phổi
cr~Keylor Navas~thủ môn~1~3~Anh bắt rất hay ở giải vô địch thế giới 2014|Anh ba lần liền vô địch châu Âu cùng Real Madrid|Anh là thủ môn nổi tiếng nhất vùng Trung Mỹ
co~James Rodríguez~tiền vệ~10~2~Anh thuận chân trái|Anh từng đá cho Real Madrid và Bayern Munich|Anh là vua phá lưới giải vô địch thế giới 2014
mx~Guillermo Ochoa~thủ môn~13~3~Anh có mái tóc xoăn bồng|Anh dự nhiều giải vô địch thế giới|Anh cản phá xuất sắc trước đội Brazil năm 2014`.split('\n').map((l,i)=>{const [q,n,p,s,v,g]=l.split('~');return{i,q,n,p,s,v:+v,g:g.split('|')}});
// Màu áo: nền, màu số, và kiểu áo (s sọc dọc, o ô vuông)
BHC.AO={vn:'#da251d #ffde00',ar:'#ffffff #23395b s#7cc4ee',pt:'#b3142c #ffd34d',br:'#ffdc1f #14713a',fr:'#1f3a8a #ffffff',kr:'#d9203a #ffffff',no:'#c8202f #ffffff',eg:'#c81d2b #ffffff',hr:'#ffffff #1b3f94 o#e03a3e','gb-eng':'#ffffff #1b2a5b',es:'#c60b1e #ffd21f',be:'#c4122f #ffd34d',pl:'#ffffff #d4213d',nl:'#f36c21 #ffffff',de:'#ffffff #111111',it:'#1766b5 #ffffff',uy:'#6db9e8 #10243f',sn:'#ffffff #0b7a3e',th:'#1f3f93 #ffffff',jp:'#1b3c9c #ffffff',ma:'#b5122b #ffffff',us:'#ffffff #1c2f5e',ci:'#f58220 #ffffff',cm:'#107a40 #ffe14a',se:'#ffd21f #1a5aa5',au:'#ffc72c #14532d','gb-wls':'#c8102e #ffffff',cr:'#ce1126 #ffffff',co:'#fcd116 #1a3f94',mx:'#0a6b47 #ffffff'};
