// Sổ đăng ký nội dung. Mỗi tệp trong content/ gọi BHC.pack({...}) để thêm một chương bài học.
// Cách viết dữ liệu: xem content/README.md
window.BHC={packs:[],types:{},pack(p){this.packs.push(p)},
SUBS:[
{id:'tv',n:'Tiếng Việt',e:'📖',c:'#d6401d',sc:0,d:'Chữ, vần, đọc, viết'},
{id:'toan',n:'Toán học',e:'🔢',c:'#1470b8',sc:1,d:'Số, phép tính, hình'},
{id:'anh',n:'Tiếng Anh',e:'🔤',c:'#7a3fb5',sc:2,d:'ABC, từ vựng, câu'},
{id:'kp',n:'Khám phá',e:'🌍',c:'#0d7f56',sc:3,d:'Con vật, cây, vũ trụ'},
{id:'lg',n:'Tư duy',e:'🧩',c:'#a85f00',sc:4,d:'Mê cung, ghi nhớ, xếp hình'},
{id:'kn',n:'Kỹ năng sống',e:'🤝',c:'#c93663',sc:0,d:'Lễ phép, an toàn'},
{id:'tr',n:'Truyện kể',e:'📚',c:'#2f6f8f',sc:1,d:'Nghe đọc, trả lời'},
{id:'st',n:'Sáng tạo',e:'🎨',c:'#b0308f',sc:2,d:'Nhạc, tô màu, vẽ'}],
LV:['','3–4 tuổi','5–6 tuổi','6–7 tuổi','7–8 tuổi']};
