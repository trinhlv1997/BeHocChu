// Lộ trình 4–10 tuổi: 7 khối, mỗi khối 12 bài (Tiếng Việt xen Toán), cứ 4 bài có một kì thi.
// Bài: {n:tên, s:'TV'|'T', les:[trang bài giảng], q:[hàm tạo câu hỏi]}
// Câu hỏi: t='pick' chọn 1 | 'pair' ghép đôi | 'bask' xếp giỏ | 'order' xếp câu | 'num' bấm số
window.makeCourse=L=>{
let RND=Math.random;
const rnd=n=>Math.floor(RND()*n),rr=(a,b)=>a+rnd(b-a+1),any=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const txt=h=>h.replace(/<[^>]+>/g,' ').replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').replace(/…+/g,' chấm chấm ').replace(/\s+/g,' ').trim();
const fmt=n=>{const [a,b]=String(+n.toFixed(4)).split('.');return a.replace(/\B(?=(\d{3})+$)/g,'\u00a0')+(b?','+b:'')};
const pickQ=(ask,big,right,wrong,x={})=>{const o=shuf([right,...wrong]);return{t:'pick',key:ask+big+(x.k||'')+right,ask,big,opts:o,a:o.indexOf(right),say:x.say||txt(ask+'. '+big),...x}};
// ngân hàng câu: "câu hỏi~đúng~sai|sai|sai"
const C=(ask,s)=>{const b=s.trim().split('\n').map(l=>l.trim().split('~'));return Object.assign(()=>{const [q,r,w]=any(b);return pickQ(ask,/^(Bài \d|Chọn từ đúng|Tìm từ chỉ sự vật|Từ nào viết đúng)$/.test(q)?'':`<p class="rid">${q}</p>`,r,w.split('|'))},{bank:b})};
const P=(ask,s)=>{const b=s.split(';').map(x=>x.trim().split('='));return()=>{const l=shuf(b).slice(0,4);return{t:'pair',key:'p'+ask+l.map(x=>x[0]).sort(),ask,l,r:shuf(l.map(x=>x[1])),say:ask}}};
const G=(ask,o)=>{const k=Object.keys(o),v=k.map(x=>o[x].split('|'));const ks=()=>{const i=shuf(k.map((_,i)=>i)).slice(0,3).sort((a,b)=>a-b);return i};
 return()=>{const i=ks(),n=i.length===2?3:2,it=shuf(i.flatMap((g,j)=>shuf(v[g]).slice(0,n).map(w=>[w,j])));return{t:'bask',key:'b'+ask+it.map(x=>x[0]).sort(),ask,names:i.map(g=>k[g]),it,say:ask}}};
const O=s=>{const b=s.split(';').map(x=>x.trim().split('/').map(y=>y.trim()));return()=>{const w=any(b);let m;do m=shuf(w);while(m.join()===w.join());return{t:'order',key:'o'+w,ask:'Xếp các từ thành câu',w,m,say:'Xếp các từ thành câu'}}};
const LT=s=>{const c=[...s],ix=x=>L.findIndex(l=>l[0]===x);return[()=>{const r=any(c),lo=rnd(2),f=x=>lo?x.toLowerCase():x,o=shuf(L.map(l=>l[0]).filter(x=>x!==r&&!c.includes(x)));
  const w=[...shuf(c.filter(x=>x!==r)),...o].slice(0,2);return{...pickQ('Nghe rồi tìm đúng chữ','<div class="lt">?</div>',f(r),w.map(f),{k:r+lo}),clips:['p'+ix(r)],reveal:f(r)}},
 ()=>{const r=any(c),o=shuf(L.map(l=>l[0]).filter(x=>x!==r&&!c.includes(x))),w=[...shuf(c.filter(x=>x!==r)),...o].slice(0,2).map(x=>x.toLowerCase());
  return{...pickQ('Tìm chữ thường của chữ này',`<div class="lt">${r}</div>`,r.toLowerCase(),w),clips:['p'+ix(r)]}}]};

// ---- toán ----
const eq=t=>`<div class="eq">${t}</div>`,wp=t=>`<p class="rid">${t}</p>`;
const PICS=['🍎','🐥','🌸','🍓','🐟','⭐','🎈','🍄'];
const rows=(n,p,cut=0)=>`<div class="cnt">${Array.from({length:n},(_,i)=>`<span class="${i>=n-cut?'cut':''}">${p}</span>`).join('')}</div>`;
const spk=t=>txt(t).replace(/\u00a0/g,'').replace(/ \+ /g,' cộng ').replace(/ − /g,' trừ ').replace(/ × /g,' nhân ').replace(/ : (?=[\d?(])/g,' chia ').replace(/ = \?/g,' bằng mấy').replace(/ = /g,' bằng ').replace(/(^|\s)\?/g,'$1mấy').trim();
// lời đọc: hình và dãy số bé tự nhìn nên chỉ đọc câu hỏi; bài toán có lời thì chỉ đọc đề
const sayN=(ask,big)=>/class="(cnt|two|seq)"/.test(big)||!big?spk(ask):/class="rid"/.test(big)&&/\?/.test(big)?spk(big):spk(ask+'. '+big);
const wrongs=(a,n,max=1/0)=>{const s=new Set(),big=a>=100?[1,10,100,-1,-10,-100,2,-2]:[1,2,3,-1,-2,-3,10,-10,4,5];for(const d of shuf(big)){if(a+d>=0&&a+d<=max&&s.size<n)s.add(a+d)}return[...s]};
// đáp số là số: nhỏ thì chọn, lớn thì có thể bấm bàn phím số
const N=(ask,big,ans,{pad=0,unit='',n=3,max=1/0,tip}={})=>{if(RND()<pad||!Number.isInteger(ans))return{t:'num',key:ask+big,ask,big,ans:fmt(ans),unit,tip,say:sayN(ask,big)};
 return pickQ(ask,big,fmt(ans)+(unit?' '+unit:''),wrongs(ans,n,max).map(x=>fmt(x)+(unit?' '+unit:'')),{tip,say:sayN(ask,big)})};
const calc=(a,op,b,pad=.5,n=3)=>{const r={'+':a+b,'−':a-b,'×':a*b,':':a/b}[op];return N('Tính',eq(`${fmt(a)} ${op} ${fmt(b)} = ?`),+r.toFixed(4),{pad,n})};
const cmp=(a,b,A=fmt(a),B=fmt(b))=>{const r=a>b?'&gt;':a<b?'&lt;':'=';return pickQ('Chọn dấu đúng',eq(`${A} <span class="hole">?</span> ${B}`),r,['&gt;','&lt;','='].filter(x=>x!==r),{tip:'Đầu nhọn của dấu luôn chỉ vào số bé hơn, ví dụ 3 &lt; 5. Hai số bằng nhau thì dùng dấu =.',say:'Chọn dấu lớn hơn, bé hơn hay bằng'})};
const seq=(a,s,n=5,ask='Số nào còn thiếu?',max)=>{const h=rr(1,n-1),q=Array.from({length:n},(_,i)=>a+i*s);return N(ask,`<div class="seq">${q.map((x,i)=>`<span>${i===h?'?':fmt(x)}</span>`).join('')}</div>`,q[h],{n:2,max,tip:`Xem hai số đứng cạnh nhau: mỗi số hơn số đứng trước ${s} đơn vị.`})};
const svg=(b,l,v='0 0 100 100')=>`<svg class="shp" viewBox="${v}" role="img" aria-label="${l}">${b}</svg>`;
const SH={'hình tròn':'<circle cx="50" cy="50" r="38"/>','hình vuông':'<rect x="16" y="16" width="68" height="68"/>','hình tam giác':'<path d="M50 12 90 86H10Z"/>','hình chữ nhật':'<rect x="4" y="29" width="92" height="44"/>'};
const SOL={'khối cầu':'<circle cx="50" cy="50" r="38"/><ellipse cx="38" cy="34" rx="11" ry="7" fill="#fff" opacity=".6"/>','khối trụ':'<path d="M22 24V78A28 11 0 0 0 78 78V24Z"/><ellipse cx="50" cy="24" rx="28" ry="11" fill="#9fd8ff"/>','khối vuông':'<path d="M16 34H64V84H16Z"/><path d="M16 34 34 16H82L64 34Z" fill="#9fd8ff"/><path d="M64 34 82 16V66L64 84Z" fill="#1a78bd"/>','khối chữ nhật':'<path d="M4 46H76V84H4Z"/><path d="M4 46 20 30H94L76 46Z" fill="#9fd8ff"/><path d="M76 46 94 30V68L76 84Z" fill="#1a78bd"/>'};
const shapeQ=O2=>()=>{const k=Object.keys(O2),r=any(k);if(rnd(2))return pickQ('Đâu là '+r+'?','',svg(O2[r],r),k.filter(x=>x!==r).map(x=>svg(O2[x],x)),{k:r,col:0});return pickQ('Đây là hình gì?',svg(O2[r],'Hình cần gọi tên'),r,k.filter(x=>x!==r))};
const clk=(h,m)=>{const a=(h%12+m/60)*30,b=m*6;return`<svg class="clk" viewBox="0 0 200 200" role="img" aria-label="Mặt đồng hồ"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#2ea8ff" stroke-width="9"/>${[...Array(12)].map((_,i)=>{const t=(i+1)*Math.PI/6;return`<text x="${(100+72*Math.sin(t)).toFixed(1)}" y="${(107-72*Math.cos(t)).toFixed(1)}" text-anchor="middle" font-size="20" font-weight="700" fill="#26213d">${i+1}</text>`}).join('')}<path d="M100 100V56" stroke="#ff5a36" stroke-width="9" stroke-linecap="round" transform="rotate(${a} 100 100)"/><path d="M100 100V38" stroke="#26213d" stroke-width="5" stroke-linecap="round" transform="rotate(${b} 100 100)"/><circle cx="100" cy="100" r="7" fill="#26213d"/></svg>`};
const clockQ=ms=>()=>{const h=rr(1,12),m=any(ms),f=(h,m)=>`${h} giờ${m?` ${m} phút`:''}`,s=new Set();while(s.size<3){const x=f(rr(1,12),any(ms));if(x!==f(h,m))s.add(x)}return pickQ('Đồng hồ chỉ mấy giờ?',clk(h,m),f(h,m),[...s])};
const ang=(d,lb)=>{const r=d*Math.PI/180;return svg(`<path d="M${50+42*Math.cos(r)} ${70-42*Math.sin(r)} 50 70H94" fill="none" stroke="#2ea8ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="70" r="5" fill="#ff5a36"/>`,lb)};
const fr=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`,gcd=(a,b)=>b?gcd(b,a%b):a;
const frOpt=(p,q,n=3)=>{const s=[[p,q]];let g=0;while(s.length<=n&&g++<400){const a=Math.max(1,p+rr(-3,3)),b=Math.max(2,q+rr(-3,3));if(s.every(([x,y])=>x*b!==y*a))s.push([a,b])}return s.slice(1).map(x=>fr(...x))};
const pat=u=>()=>{const e=shuf(['🔴','🔵','🟡','🟢','🟣']),l=any(u),s=Array.from({length:l.length*2+rnd(l.length)},(_,i)=>e[l[i%l.length]]),r=e[l[s.length%l.length]];return pickQ('Hình tiếp theo là gì?',`<div class="ptn">${s.join('')}<b>?</b></div>`,r,e.filter(x=>x!==r&&(s.includes(x)||x===e[3]||x===e[4])).slice(0,2),{say:'Bé xem quy luật rồi chọn hình tiếp theo'})};
const DAY=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
const dayQ=()=>{const i=rnd(7),d=any([1,-1]),r=DAY[(i+d+7)%7];return pickQ(d>0?'Ngày mai là thứ mấy?':'Hôm qua là thứ mấy?',wp('Hôm nay là '+DAY[i]+'.'),r,shuf(DAY.filter(x=>x!==r&&x!==DAY[i])).slice(0,2))};
const conv=(l)=>()=>{const [a,u,b,v,m]=any(l),x=rr(2,m||9);return rnd(2)?N('Đổi đơn vị',eq(`${fmt(x*a)} ${u} = ? ${v}`),x*b,{pad:.5}):N('Đổi đơn vị',eq(`${fmt(x*b)} ${v} = ? ${u}`),x*a,{pad:.5})};
const T=(n,les,...q)=>({n,s:'T',les,q}),V=(n,les,...q)=>({n,s:'TV',les,q:q.flat()});

const GR=[
{n:'4 tuổi',sub:'Mẫu giáo',L:[
V('Con vật quanh em',['🐱 Mèo kêu meo meo, 🐶 chó kêu gâu gâu.','🐦 Chim có cánh nên biết bay. 🐟 Cá có vây nên biết bơi.'],P('Bạn nào thích ăn gì?','🐰=🥕;🐵=🍌;🐱=🐟;🐶=🦴;🐝=🌸'),C('Bé chọn nhé',`Con nào biết bay?~🐦 Chim~🐟 Cá|🐷 Heo
Con nào sống dưới nước?~🐟 Cá~🐔 Gà|🐱 Mèo
Con nào kêu “gâu gâu”?~🐶 Chó~🐱 Mèo|🐸 Ếch
Con nào đẻ trứng?~🐔 Gà~🐶 Chó|🐷 Heo
Con nào có vòi dài?~🐘 Voi~🐻 Gấu|🐴 Ngựa
Con nào có mai trên lưng?~🐢 Rùa~🐰 Thỏ|🐵 Khỉ
Con nào cho bé sữa?~🐄 Bò~🐟 Cá|🐝 Ong
Con nào nhảy và kêu “ộp ộp”?~🐸 Ếch~🐔 Gà|🐴 Ngựa`)),
T('Đếm đến 5',['Bé chỉ tay vào từng vật và đếm: một, hai, ba, bốn, năm.','🍎🍎🍎 Đếm xong, số cuối cùng cho biết có mấy quả. Có 3 quả táo.'],()=>{const n=rr(1,5);return N('Có mấy hình?',rows(n,any(PICS)),n,{n:2})},()=>seq(1,1,5)),
V('Màu sắc',['🔴 Đỏ, 🟡 vàng, 🟢 xanh lá, 🔵 xanh dương.','Mỗi vật có màu riêng: 🍌 chuối chín màu vàng, 🍓 dâu tây màu đỏ.'],C('Bé chọn màu',`🍌 Quả chuối chín màu gì?~🟡 Vàng~🔵 Xanh dương|🔴 Đỏ
🍓 Quả dâu chín màu gì?~🔴 Đỏ~🟢 Xanh lá|🔵 Xanh dương
🥦 Bông cải màu gì?~🟢 Xanh lá~🔴 Đỏ|🟡 Vàng
🍊 Quả cam chín màu gì?~🟠 Cam~🔵 Xanh dương|⚫ Đen
🍇 Chùm nho này màu gì?~🟣 Tím~🟡 Vàng|🟢 Xanh lá
🐥 Chú gà con màu gì?~🟡 Vàng~🟣 Tím|🔵 Xanh dương
☁️ Đám mây trời đẹp màu gì?~⚪ Trắng~🟢 Xanh lá|🔴 Đỏ`),P('Nối vật với màu của nó','🍌=🟡;🍓=🔴;🥦=🟢;🍇=🟣;🍊=🟠;🐳=🔵')),
T('Hình quen thuộc',['Hình tròn lăn được. Hình tam giác có 3 cạnh.','Hình vuông có 4 cạnh bằng nhau. Hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn.'],shapeQ(SH),C('Bé nhìn quanh nhà',`Bánh xe có dạng hình gì?~Hình tròn~Hình vuông|Hình tam giác
Cánh cửa ra vào có dạng hình gì?~Hình chữ nhật~Hình tròn|Hình tam giác
Hình nào có 3 cạnh?~Hình tam giác~Hình tròn|Hình vuông
Hình nào lăn được?~Hình tròn~Hình vuông|Hình tam giác`)),
V('Chữ O, Ô, Ơ',['Chữ O tròn như quả trứng gà.','Ô thì đội mũ, Ơ thì mang râu.'],LT('OÔƠ')),
T('Nhiều hơn, ít hơn',['Muốn biết bên nào nhiều hơn, bé nối mỗi vật bên này với một vật bên kia.','Bên còn thừa là bên nhiều hơn.'],()=>{const p=shuf(PICS).slice(0,2),a=rr(1,5);let b;do b=rr(1,5);while(b===a);const m=rnd(2),r=(m?a>b:a<b)?0:1;return pickQ(m?'Bên nào nhiều hơn?':'Bên nào ít hơn?',`<div class="two">${rows(a,p[0])}<b>|</b>${rows(b,p[1])}</div>`,p[r],[p[1-r]])}),
V('Chữ A, Ă, Â',['Chữ A có trong từ “cá”.','Ă đội mũ ngửa, Â đội mũ xuôi.'],LT('AĂÂ')),
T('To nhỏ, cao thấp',['🐘 Voi to, 🐭 chuột nhỏ.','🦒 Hươu cao, 🐢 rùa thấp. Bé so sánh hai vật với nhau nhé.'],C('Bé so sánh',`Con nào to nhất?~🐘 Voi~🐭 Chuột|🐱 Mèo
Con nào nhỏ nhất?~🐜 Kiến~🐶 Chó|🐴 Ngựa
Con nào cao nhất?~🦒 Hươu~🐷 Heo|🐢 Rùa
Quả nào to nhất?~🍉 Dưa hấu~🍓 Dâu|🍒 Anh đào
Quả nào nhỏ nhất?~🍒 Anh đào~🍉 Dưa hấu|🍍 Dứa
Xe nào dài nhất?~🚂 Tàu hỏa~🚲 Xe đạp|🚗 Ô tô con
Vật nào nặng nhất?~🚗 Ô tô~🎈 Bóng bay|✏️ Bút chì
Vật nào nhẹ nhất?~🪶 Lông chim~🪑 Ghế|🐘 Voi`)),
V('Đồ dùng của bé',['🥄 Thìa để xúc cơm, ☂️ ô để che mưa.','Mỗi đồ dùng giúp bé một việc. Dùng xong bé nhớ cất gọn.'],C('Bé dùng gì?',`Bé dùng gì để xúc cơm?~🥄 Thìa~✏️ Bút|👟 Giày
Trời mưa bé dùng gì?~☂️ Ô~🥄 Thìa|⚽ Bóng
Bé đi gì vào chân?~👟 Giày~🧢 Mũ|🥄 Thìa
Bé đội gì lên đầu?~🧢 Mũ~👟 Giày|📖 Sách
Bé vẽ bằng gì?~🖍️ Bút màu~🥄 Thìa|☂️ Ô
Bé đánh răng bằng gì?~🪥 Bàn chải~✂️ Kéo|🧢 Mũ
Bé ngủ ở đâu?~🛏️ Giường~🚗 Ô tô|🪑 Ghế
Bé xem mấy giờ bằng gì?~⏰ Đồng hồ~🎈 Bóng bay|🧢 Mũ`)),
T('Thêm và bớt trong 5',['🐥🐥 thêm 🐥 là 3 chú gà. Thêm vào thì nhiều lên.','Bớt đi thì ít lại. Bé đếm lại để biết còn mấy.'],()=>{const a=rr(1,4),b=rr(1,5-a),p=any(PICS);return N('Tất cả có mấy?',`<div class="two">${rows(a,p)}<b>+</b>${rows(b,p)}</div>`,a+b,{n:2})},()=>{const a=rr(2,5),b=rr(1,a-1);return N('Bớt đi, còn mấy?',rows(a,any(PICS),b),a-b,{n:2})}),
V('Chữ E, Ê',['Chữ E có trong từ “xe”.','Ê là chữ E đội mũ, có trong từ “dê”.'],LT('EÊ'),C('Từ này còn thiếu chữ gì?',`🚗 x…~e~ê|o
🐐 d…~ê~e|a`)),
T('Quy luật xen kẽ',['🔴🔵🔴🔵 Đỏ, xanh, đỏ, xanh… rồi lại đến đỏ!','Bé đọc to từng màu để tìm quy luật.'],pat(['01']),pat(['01','001']))]},

{n:'5 tuổi',sub:'Mẫu giáo lớn',L:[
V('Chữ U, Ư, I, T',['U thêm râu thành Ư.','I có dấu chấm trên đầu, T có nét ngang.'],LT('UƯIT')),
T('Đếm đến 10',['Đếm lần lượt từ 1 đến 10, mỗi vật chỉ đếm một lần.','Số đứng sau lớn hơn số đứng trước 1 đơn vị.'],()=>{const n=rr(5,10);return N('Có mấy hình?',rows(n,any(PICS)),n,{n:2,max:10})},()=>seq(rr(1,6),1,5,'Số nào còn thiếu?',10)),
V('Chữ M, N, L, H, K',['N có một lưng, M có hai lưng.','L cao thẳng. H thêm nét móc, K thêm nét thắt.'],LT('MNLHK')),
T('So sánh trong 10',['Dấu &gt; đọc là lớn hơn, dấu &lt; đọc là bé hơn.','Đầu nhọn luôn chỉ vào số bé hơn. Ví dụ 3 &lt; 5.'],()=>cmp(rr(0,10),rr(0,10)),()=>{const a=shuf([0,1,2,3,4,5,6,7,8,9,10]).slice(0,3),m=rnd(2),r=m?Math.max(...a):Math.min(...a);return pickQ(`Số nào ${m?'lớn':'bé'} nhất?`,'',String(r),a.filter(x=>x!==r).map(String),{k:a.join()})}),
V('Chữ B, D, Đ, P, Q',['B bụng quay phải, D thường bụng quay trái.','Đ là D có thêm nét ngang.'],LT('BDĐPQ')),
T('Tách và gộp',['5 gồm 2 và 3. Ta cũng nói 5 gồm 4 và 1.','Gộp 2 và 3 ta được 5.'],()=>{const n=rr(4,10),a=rr(1,n-1);return N('Số nào còn thiếu?',`<p class="rid">${n} gồm ${a} và mấy?</p>`,n-a,{n:2})},()=>{const a=rr(1,5),b=rr(1,5),p=any(PICS);return N('Gộp lại được mấy?',`<div class="two">${rows(a,p)}<b>+</b>${rows(b,p)}</div>`,a+b,{n:2})}),
V('Chữ G, S, V, X, R',['S uốn cong như con rắn.','V nhọn ở dưới, X là hai nét chéo nhau.'],LT('GSVXR')),
T('Các khối',['Khối cầu tròn như quả bóng. Khối trụ như lon sữa.','Khối vuông như viên xúc xắc. Khối chữ nhật như hộp bánh.'],shapeQ(SOL),C('Vật này giống khối gì?',`⚽ Quả bóng~khối cầu~khối trụ|khối vuông
🎲 Viên xúc xắc~khối vuông~khối cầu|khối trụ
🥫 Lon đồ hộp~khối trụ~khối cầu|khối vuông
🧱 Viên gạch~khối chữ nhật~khối cầu|khối trụ`)),
V('Từ trái ngược',['To trái ngược với nhỏ, cao trái ngược với thấp.','Bé thử nghĩ: nóng trái ngược với gì? Với lạnh!'],P('Nối hai từ trái ngược nhau','to=nhỏ;cao=thấp;nóng=lạnh;dài=ngắn;ngày=đêm;nhanh=chậm;vui=buồn'),C('Trái ngược với từ này là gì?',`Trong~Ngoài~Trên|Sau
Trên~Dưới~Trong|Trước
Trước~Sau~Trên|Ngoài
Sạch~Bẩn~Đẹp|Mới
Cũ~Mới~Bẩn|To
Đóng cửa~Mở cửa~Lau cửa|Gõ cửa`)),
T('Các ngày trong tuần',['Một tuần có 7 ngày, từ thứ Hai đến Chủ nhật.','Buổi sáng bé đi học, buổi tối bé đi ngủ.'],dayQ,C('Bé trả lời nhé',`Một tuần có mấy ngày?~7~5|6
Bé ăn sáng vào lúc nào?~Buổi sáng~Buổi trưa|Buổi tối
Mặt trời lặn vào lúc nào?~Buổi chiều tối~Buổi sáng|Buổi trưa
Ngày nào đứng sau thứ Bảy?~Chủ nhật~Thứ Hai|Thứ Sáu`)),
V('Chữ hoa, chữ thường',['Mỗi chữ có chữ in hoa và chữ in thường: A và a.','Tên của bé luôn bắt đầu bằng chữ hoa.'],()=>{const l=shuf(L.map(x=>x[0])).slice(0,4);return{t:'pair',key:'h'+l,ask:'Nối chữ hoa với chữ thường',l:l.map(x=>[x,x.toLowerCase()]),r:shuf(l.map(x=>x.toLowerCase())),say:'Nối chữ hoa với chữ thường'}},LT('ADGQRE')),
T('Quy luật khó hơn',['🔴🔵🟡🔴🔵🟡 Ba màu lặp lại.','Bé tìm nhóm hình lặp lại rồi đoán hình tiếp theo.'],pat(['012','011','001']),()=>seq(rr(0,2),2))]},

{n:'Lớp 1',sub:'6 tuổi',L:[
V('Dấu thanh',['Tiếng Việt có 6 thanh: ngang, huyền, sắc, hỏi, ngã, nặng.','Thay dấu là đổi nghĩa: ma, mà, má, mả, mã, mạ.'],G('Xếp tiếng vào đúng giỏ',{'Dấu sắc':'cá|lá|bé|khế|chó','Dấu huyền':'bà|gà|cò|dừa|nhà','Dấu hỏi':'thỏ|hổ|cỏ|tủ|sổ','Dấu ngã':'mũ|sữa|võ|đĩa|gỗ','Dấu nặng':'mẹ|vịt|chị|lọ|ngựa'}),C('Từ nào viết đúng?',`🐇~thỏ~thò|thõ|tho
🧢~mũ~mủ|mù|mú
🥛~sữa~sửa|sừa|sứa
🏠~nhà~nhá|nhả|nha
🍐 Quả này~lê~lể|lễ|lệ
🐴~ngựa~ngừa|ngứa|ngửa`)),
T('Số đến 10',['Số liền sau hơn số liền trước 1 đơn vị.','Số liền sau của 7 là 8. Số liền trước của 7 là 6.','Đầu nhọn luôn chỉ vào số bé hơn. Ví dụ 3 &lt; 5.'],()=>{const n=rr(1,9),s=rnd(2);return N(s?'Tìm số liền sau':'Tìm số liền trước',eq(n),s?n+1:n-1,{n:3,max:10,tip:s?'Số liền sau là số đứng ngay sau, hơn 1 đơn vị. Bé đếm thêm 1 nhé.':'Số liền trước là số đứng ngay trước, kém 1 đơn vị. Bé bớt đi 1 nhé.'})},()=>seq(rr(0,5),1,5,'Số nào còn thiếu?',10),()=>cmp(rr(0,10),rr(0,10))),
V('Âm ch, nh, th, ph, kh, tr',['Hai chữ ghép lại thành một âm: th trong “thỏ”, nh trong “nhà”.','Đọc âm đầu trước rồi ghép với vần: nh – a – huyền – nhà.'],C('Điền âm còn thiếu',`🏠 …à~nh~th|kh|ph
🐇 …ỏ~th~nh|ch|kh
🐶 …ó~ch~th|nh|kh
🐒 …ỉ~kh~ph|nh|ch
🍜 …ở bò~ph~th|kh|nh
🍌 …uối~ch~tr|th|nh
🌳 cây …e (măng non mọc quanh gốc)~tr~th|nh|ph
🍇 …o~nh~th|ph|kh
🚢 chiếc …uyền~th~nh|ph|kh`),G('Xếp tiếng vào đúng giỏ',{'Âm ch':'chó|chợ|chị|chim','Âm nh':'nhà|nho|nhớ|nhỏ','Âm th':'thỏ|thư|thìa|thơ','Âm kh':'khỉ|khế|khô|khăn'})),
T('Cộng trừ trong 10',['Gộp lại là phép cộng: 3 + 4 = 7.','Bớt đi là phép trừ: 7 − 4 = 3.'],()=>{const a=rr(1,8),b=rr(1,10-a);return calc(a,'+',b,.3)},()=>{const a=rr(2,10),b=rr(1,a);return calc(a,'−',b,.3)},()=>{const a=rr(3,7),b=rr(1,3);return N('Giải bài toán',wp(`Lan có ${a} quả bóng, mẹ cho thêm ${b} quả. Lan có tất cả mấy quả bóng?`),a+b)}),
V('Học vần',['Tiếng gồm âm đầu, vần và thanh. “Cam” có âm c, vần am.','Muốn tìm vần, bé bỏ âm đầu và dấu thanh.'],C('Tiếng này có vần gì?',`cam~am~an|ăm|om
bàn~an~am|ang|ăn
mèo~eo~ao|êu|eu
bóng~ong~ông|on|ang
trăng~ăng~ang|âng|ăn
hoa~oa~oe|ao|ua
chuối~uôi~ươi|ui|ôi
kiến~iên~iêng|in|ên
sách~ach~at|ac|ich
bướm~ươm~uôm|ơm|ưm`),G('Xếp tiếng vào đúng giỏ',{'Vần an':'bàn|lan|đàn|ngan','Vần ang':'vàng|làng|bảng|thang','Vần at':'hát|cát|mát|bát'})),
T('Chục và đơn vị',['10 đơn vị là 1 chục.','Số 35 gồm 3 chục và 5 đơn vị, đọc là ba mươi lăm.'],()=>{const a=rr(1,9),b=rr(0,9);return N('Số nào?',wp(`Số gồm ${a} chục và ${b} đơn vị là số nào?`),a*10+b,{pad:.4})},()=>{const n=rr(11,99),k=rnd(2);return N('Số nào?',wp(`Số ${n} có mấy ${k?'chục':'đơn vị'}?`),k?n/10|0:n%10)}),
V('Viết c/k, g/gh, ng/ngh',['Trước i, e, ê ta viết k, gh, ngh.','Trước các chữ còn lại ta viết c, g, ng. Ví dụ: kẹo, cá, ghế, gà, nghe, ngủ.'],C('Điền chữ đúng',`…ẹo ngọt~k~c
con …á~c~k
cái …ế~gh~g
con …à~g~gh
…e nhạc~ngh~ng
đi …ủ~ng~ngh
cái …éo~k~c
…i bài~gh~g
bắp …ô~ng~ngh
suy …ĩ~ngh~ng
quả …am~c~k
nhà …a~g~gh`),G('Chọn cách viết đúng',{'k':'…im|…ể chuyện|…ính|…ẻ vở','c':'…ây|…ô giáo|…ua|…ơm'})),
T('So sánh số có hai chữ số',['So sánh chữ số hàng chục trước. 52 &gt; 38 vì 5 &gt; 3.','Nếu hàng chục bằng nhau thì so sánh hàng đơn vị: 47 &lt; 49.'],()=>{const a=rr(10,99);return cmp(a,rnd(2)?rr(10,99):(a/10|0)*10+rr(0,9))},()=>{const s=new Set();while(s.size<4)s.add(rr(10,99));const a=[...s],m=rnd(2),r=m?Math.max(...a):Math.min(...a);return pickQ(`Số nào ${m?'lớn':'bé'} nhất?`,'',String(r),a.filter(x=>x!==r).map(String),{k:a.join()})}),
V('Gia đình và trường học',['Gia đình có ông, bà, bố, mẹ, anh, chị, em.','Ở trường có thầy cô, bạn bè, bảng, bàn ghế.'],G('Xếp từ vào đúng giỏ',{'Gia đình':'ông bà|bố mẹ|anh trai|em gái','Trường học':'cô giáo|lớp học|bảng đen|sân trường','Đồ dùng học tập':'bút chì|thước kẻ|cục tẩy|quyển vở'}),C('Bé nói gì?',`Khi được tặng quà, em nói gì?~Con cảm ơn ạ!~Con xin lỗi ạ!|Con chào ạ!
Khi làm bạn đau, em nói gì?~Mình xin lỗi bạn!~Mình cảm ơn bạn!|Tạm biệt bạn!
Khi đến lớp gặp cô, em nói gì?~Em chào cô ạ!~Em xin lỗi cô ạ!|Em cảm ơn cô ạ!
Mẹ của mẹ em, em gọi là gì?~Bà ngoại~Bà nội|Cô
Bố của bố em, em gọi là gì?~Ông nội~Ông ngoại|Chú
Em gái của mẹ, em gọi là gì?~Dì~Bác|Bà`)),
T('Cộng trừ trong 100',['Tính từ phải sang trái: đơn vị trước, chục sau.','34 + 25: 4 cộng 5 bằng 9, 3 cộng 2 bằng 5. Kết quả 59.'],()=>{const a=rr(1,8),b=rr(1,8),c=rr(1,9-a),d=rr(0,9-b);return calc(a*10+b,'+',c*10+d,.5)},()=>{const a=rr(2,9),b=rr(1,9),c=rr(1,a),d=rr(0,b);return calc(a*10+b,'−',c*10+d,.5)}),
V('Viết thành câu',['Câu nói trọn một ý. Chữ đầu câu viết hoa, cuối câu có dấu chấm.','Câu hỏi thì cuối câu là dấu chấm hỏi.'],O('Mẹ/nấu/cơm/cho/cả nhà.;Bé/đi học/cùng/chị Hà.;Con mèo/nằm/trên/ghế.;Bố/đọc truyện/cho/em nghe.;Đàn cá/bơi/dưới/ao.;Em/rất yêu/mái trường/của em.'),C('Cuối câu dùng dấu gì?',`Em tên là gì…~Dấu chấm hỏi (?)~Dấu chấm (.)|Dấu phẩy (,)
Em là học sinh lớp 1…~Dấu chấm (.)~Dấu chấm hỏi (?)|Dấu phẩy (,)
Bạn có thích vẽ không…~Dấu chấm hỏi (?)~Dấu chấm (.)|Dấu phẩy (,)
Mẹ em là cô giáo…~Dấu chấm (.)~Dấu chấm hỏi (?)|Dấu phẩy (,)`)),
T('Xem giờ và đo độ dài',['Kim dài chỉ số 12, kim ngắn chỉ số mấy thì là mấy giờ đúng.','Độ dài đo bằng xăng-ti-mét, viết tắt là cm.'],clockQ([0]),dayQ,()=>{const a=rr(5,15),b=rr(2,4);return N('Giải bài toán',wp(`Bút dài ${a} cm. Thước dài hơn bút ${b} cm. Thước dài bao nhiêu cm?`),a+b,{unit:'cm'})})]},

{n:'Lớp 2',sub:'7 tuổi',L:[
V('Từ chỉ sự vật',['Từ chỉ sự vật gọi tên người, con vật, đồ vật, cây cối, hiện tượng.','Ví dụ: cô giáo, con mèo, cái bàn, cây bàng, cơn mưa.'],G('Xếp từ vào đúng giỏ',{'Chỉ người':'bác sĩ|cô giáo|học sinh|nông dân','Chỉ con vật':'con trâu|con mèo|chim sẻ|cá chép','Chỉ đồ vật':'cái bàn|quyển sách|chiếc cặp|cái chổi','Chỉ cây cối':'cây bàng|hoa hồng|cây lúa|hoa sen'}),C('Từ nào chỉ sự vật?',`Tìm từ chỉ sự vật~ngôi nhà~chạy nhảy|xinh đẹp|cao lớn
Tìm từ chỉ sự vật~dòng sông~bơi lội|xanh mát|hiền hòa
Tìm từ chỉ sự vật trong câu “Chim hót líu lo.”~Chim~hót|líu lo
Từ nào không chỉ sự vật?~vui vẻ~cái ghế|bông hoa|đám mây`)),
T('Cộng trừ qua 10',['8 + 5: tách 5 thành 2 và 3. 8 + 2 = 10, 10 + 3 = 13.','13 − 5: tách 5 thành 3 và 2. 13 − 3 = 10, 10 − 2 = 8.'],()=>{const a=rr(3,9);return calc(a,'+',rr(11-a,9),.5)},()=>{const b=rr(3,9);return calc(rr(11,b+9),'−',b,.5)}),
V('Từ chỉ hoạt động, đặc điểm',['Từ chỉ hoạt động cho biết làm gì: chạy, đọc, quét nhà.','Từ chỉ đặc điểm cho biết như thế nào: đỏ, cao, chăm chỉ.'],G('Xếp từ vào đúng giỏ',{'Hoạt động':'chạy|viết|quét nhà|tưới cây|bơi|hát','Đặc điểm':'đỏ tươi|cao|chăm chỉ|mềm mại|ngoan|tròn'}),C('Chọn từ thích hợp',`Mái tóc bà … như cước.~trắng~chạy|ăn
Bạn Nam … bài rất to.~đọc~xanh|tròn
Quả ớt chín có màu …~đỏ~tím than|ngủ
Đàn chim … trên bầu trời.~bay~vàng|cao
Em … cây giúp ông.~tưới~đẹp|xanh
Con voi rất …~to lớn~bé xíu|chạy`)),
T('Cộng trừ có nhớ trong 100',['47 + 25: 7 cộng 5 bằng 12, viết 2 nhớ 1. 4 cộng 2 bằng 6, thêm 1 bằng 7. Được 72.','52 − 27: 12 trừ 7 bằng 5, nhớ 1. 2 thêm 1 bằng 3, 5 trừ 3 bằng 2. Được 25.'],()=>{const b=rr(3,9),d=rr(11-b,9),a=rr(1,7),c=rr(1,8-a);return calc(a*10+b,'+',c*10+d,.6)},()=>{const d=rr(3,9),b=rr(0,d-1),a=rr(3,9),c=rr(1,a-2);return calc(a*10+b,'−',c*10+d,.6)},()=>{const a=rr(25,60),b=rr(6,19),m=rnd(2);return N('Giải bài toán',wp(`Lớp 2A trồng được ${a} cây. Lớp 2B trồng ${m?'nhiều':'ít'} hơn lớp 2A ${b} cây. Lớp 2B trồng được bao nhiêu cây?`),m?a+b:a-b,{pad:.5,unit:'cây'})}),
V('Ba kiểu câu kể',['Câu giới thiệu: Em là học sinh lớp 2.','Câu nêu hoạt động: Em đọc sách. Câu nêu đặc điểm: Quyển sách rất hay.'],G('Xếp câu vào đúng giỏ',{'Giới thiệu':'Mẹ em là bác sĩ.|Đây là bạn Lan.|Hà Nội là Thủ đô nước ta.','Hoạt động':'Bố đang sửa xe.|Các bạn đá bóng.|Bà kể chuyện cho em.','Đặc điểm':'Bầu trời xanh trong.|Mái tóc chị rất dài.|Quả cam ngọt lịm.'}),O('Bạn Lan/là/học sinh/lớp 2.;Các bạn/đang/chơi/nhảy dây.;Bông hoa hồng/có/màu/đỏ thắm.;Bố em/là/thợ/xây.')),
T('Bảng nhân, chia 2 và 5',['2 × 3 nghĩa là 2 được lấy 3 lần: 2 + 2 + 2 = 6.','Từ 2 × 3 = 6 ta có 6 : 2 = 3 và 6 : 3 = 2.'],()=>calc(any([2,5]),'×',rr(1,10),.5),()=>{const a=any([2,5]);return calc(a*rr(1,10),':',a,.5)},()=>{const a=any([2,5]),b=rr(3,9);return N('Giải bài toán',wp(`Mỗi đĩa có ${a} quả cam. ${b} đĩa có bao nhiêu quả cam?`),a*b,{pad:.4,unit:'quả'})}),
V('Dấu câu',['Dấu chấm kết thúc câu kể, dấu chấm hỏi kết thúc câu hỏi.','Dấu chấm than bày tỏ cảm xúc. Dấu phẩy ngăn các từ cùng loại: cam, táo, nho.'],C('Điền dấu câu đúng',`Ôi, bông hoa đẹp quá…~!~?|,
Mấy giờ mẹ về…~?~.|!
Hôm nay trời nắng đẹp…~.~?|,
Em thích cam… táo và nho.~,~.|?
Trời ơi, nóng quá…~!~?|,
Bạn làm bài xong chưa…~?~!|.
Trong vườn có hoa hồng… hoa cúc và hoa lan.~,~?|!
Em là học sinh lớp 2…~.~,|?`)),
T('Số đến 1000',['10 chục là 1 trăm, 10 trăm là 1 nghìn.','Số 325 gồm 3 trăm, 2 chục và 5 đơn vị.'],()=>{const a=rr(1,9),b=rr(0,9),c=rr(0,9);return N('Số nào?',wp(`Số gồm ${a} trăm, ${b} chục và ${c} đơn vị là số nào?`),a*100+b*10+c,{pad:.6})},()=>{const a=rr(100,999);return cmp(a,rnd(2)?rr(100,999):(a/100|0)*100+rr(0,99))},()=>seq(rr(1,8)*100,any([10,20])),()=>{const n=rr(101,998);return N('Tìm số liền sau',eq(n),n+1,{pad:.5})}),
V('Chính tả',['Chú ý phân biệt ch/tr, s/x, l/n, r/d/gi.','Đọc chậm, nhớ nghĩa của từ rồi mới viết.'],C('Từ nào viết đúng?',`Chọn từ đúng~cây tre~cây che
Chọn từ đúng~quả chanh~quả tranh
Chọn từ đúng~bức tranh~bức chanh
Chọn từ đúng~hoa sen~hoa xen
Chọn từ đúng~xe đạp~se đạp
Chọn từ đúng~mặt trời~mặt chời
Chọn từ đúng~nước lũ~nước nũ
Chọn từ đúng~hạt nắng~hạt lắng
Chọn từ đúng~gia đình~da đình
Chọn từ đúng~dòng sông~dòng xông
Chọn từ đúng~chăm chỉ~trăm chỉ
Chọn từ đúng~ngôi sao~ngôi xao`)),
T('Đơn vị đo',['1 dm = 10 cm, 1 m = 10 dm = 100 cm, 1 km = 1000 m.','Cân nặng đo bằng ki-lô-gam (kg). Nước đo bằng lít (l).'],conv([[1,'dm',10,'cm'],[1,'m',10,'dm'],[1,'m',100,'cm']]),C('Chọn đơn vị thích hợp',`Bao gạo nặng 10 …~kg~l|m
Can dầu đựng 5 …~l~kg|cm
Bút chì dài 15 …~cm~km|kg
Quãng đường từ nhà về quê dài 60 …~km~cm|dm
Cột cờ cao 9 …~m~cm|kg`),()=>{const a=rr(12,40),b=rr(5,30);return N('Giải bài toán',wp(`Bao thứ nhất nặng ${a} kg, bao thứ hai nặng ${b} kg. Cả hai bao nặng bao nhiêu kg?`),a+b,{pad:.5,unit:'kg'})}),
V('Yêu thương gia đình',['Từ chỉ tình cảm: yêu thương, kính trọng, chăm sóc, nhớ mong.','Ca dao: Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra.'],C('Chọn từ thích hợp',`Công cha như núi …~Thái Sơn~Ba Vì|Bà Đen
Nghĩa mẹ như nước trong … chảy ra~nguồn~biển|ao
Con cháu cần … ông bà.~kính trọng~trêu chọc|giận dỗi
Anh em như thể …~chân tay~cỏ cây|mây gió
Chị ngã, em …~nâng~chạy|cười
Khi mẹ ốm, em … mẹ.~chăm sóc~quên|giận`),G('Xếp từ vào đúng giỏ',{'Họ nội':'ông nội|bà nội|chú|cô','Họ ngoại':'ông ngoại|bà ngoại|cậu|dì'}),O('Cả nhà/quây quần/bên/mâm cơm.;Em/chăm sóc/em bé/giúp mẹ.')),
T('Xem đồng hồ, đếm tiền',['Kim phút chỉ số 3 là 15 phút, chỉ số 6 là 30 phút.','1 giờ = 60 phút, 1 ngày = 24 giờ.'],clockQ([0,15,30]),C('Bé chọn nhé',`1 giờ bằng bao nhiêu phút?~60 phút~30 phút|100 phút
1 ngày có bao nhiêu giờ?~24 giờ~12 giờ|60 giờ
7 giờ tối còn gọi là mấy giờ?~19 giờ~17 giờ|7 giờ sáng
2 giờ chiều còn gọi là mấy giờ?~14 giờ~12 giờ|20 giờ`),()=>{const a=rr(1,4)*100,b=rr(1,5)*100;return N('Giải bài toán',wp(`Bút giá ${a} đồng, tẩy giá ${b} đồng. Mua cả hai hết bao nhiêu đồng?`),a+b,{unit:'đồng'})})]},

{n:'Lớp 3',sub:'8 tuổi',L:[
V('Từ có nghĩa giống nhau',['Nhiều từ có nghĩa giống nhau: chăm chỉ, siêng năng, cần cù.','Dùng thay cho nhau để câu văn không bị lặp từ.'],P('Nối hai từ có nghĩa giống nhau','chăm chỉ=siêng năng;to lớn=khổng lồ;đất nước=non sông;dũng cảm=gan dạ;mẹ=má;xinh=đẹp;quả=trái;lợn=heo'),C('Từ nào có nghĩa giống?',`chăm chỉ~cần cù~lười biếng|nhanh nhẹn
bao la~mênh mông~chật hẹp|cao vút
Tổ quốc~đất nước~làng xóm|gia đình
trẻ em~thiếu nhi~thanh niên|người già
yên tĩnh~lặng lẽ~ồn ào|vui vẻ
bát (ăn cơm)~chén~đĩa|đũa`)),
T('Bảng nhân, chia 3 đến 9',['Học thuộc bảng nhân thì làm được bảng chia: 7 × 8 = 56 nên 56 : 7 = 8.','Đổi chỗ hai thừa số, tích không đổi: 6 × 9 = 9 × 6.'],()=>calc(rr(3,9),'×',rr(2,9),.6),()=>{const a=rr(3,9);return calc(a*rr(2,9),':',a,.6)},()=>{const a=rr(3,9),b=rr(3,9);return N('Tìm thừa số còn thiếu',eq(`${a} × ? = ${a*b}`),b,{pad:.5})}),
V('Từ trái nghĩa',['Từ trái nghĩa có nghĩa ngược nhau: đầu – cuối, siêng năng – lười biếng.','Tục ngữ hay dùng từ trái nghĩa: Gần mực thì đen, gần đèn thì rạng.'],P('Nối hai từ trái nghĩa','siêng năng=lười biếng;rộng=hẹp;sâu=nông;thắng=thua;sáng=tối;khóc=cười;đầu=cuối;giàu=nghèo'),C('Điền từ trái nghĩa',`Đi ngược về …~xuôi~sau|trên
Trước lạ sau …~quen~xa|mới
Kính trên nhường …~dưới~trong|sau
Lá lành đùm lá …~rách~xanh|già
Gạn đục khơi …~trong~sạch|sâu
Đoàn kết là sống, chia rẽ là …~chết~vui|yếu`)),
T('Số đến 100 000',['Đọc theo hàng: chục nghìn, nghìn, trăm, chục, đơn vị.','Làm tròn đến hàng nghìn: nhìn chữ số hàng trăm, từ 5 trở lên thì làm tròn lên.'],()=>{const n=rr(10000,99999),i=rnd(5),h=['đơn vị','chục','trăm','nghìn','chục nghìn'][i];const d=+String(n)[4-i];return N(`Chữ số hàng ${h} là số nào?`,eq(fmt(n)),d)},()=>{const a=rr(1000,99999);return cmp(a,rnd(2)?rr(1000,99999):Math.max(1000,a+any([-100,-10,10,100])))},()=>{const n=rr(1001,9998),r=Math.round(n/1000)*1000;return pickQ('Làm tròn đến hàng nghìn',eq(fmt(n)),fmt(r),[r+1000,r-1000,Math.floor(n/100)*100].filter((x,i,a)=>x!==r&&a.indexOf(x)===i).map(fmt))},()=>calc(rr(10,60)*100,'+',rr(10,39)*100,.6)),
V('So sánh',['So sánh là đối chiếu hai vật có nét giống nhau, thường dùng từ “như”.','Ví dụ: Trăng tròn như quả bóng. Hai vật so sánh là trăng và quả bóng.'],C('Hoàn thành hình ảnh so sánh',`Trăng rằm tròn như …~cái đĩa~cái thước|que kem
Tóc bà trắng như …~cước~mực|than
Giọt sương long lanh như …~hạt ngọc~hòn than|chiếc lá
Trẻ em như … trên cành~búp~rễ|sỏi
Chậm như …~rùa~sóc|thỏ
Nhanh như …~cắt~rùa|sên
Đen như …~mực~bông|tuyết
Khỏe như …~voi~kiến|sên`),C('Câu nào có hình ảnh so sánh?',`Bài 1~Mặt trời đỏ như quả cầu lửa.~Mặt trời mọc ở đằng đông.|Mặt trời đã lặn.
Bài 2~Cánh diều như cánh bướm.~Em thả diều trên đê.|Cánh diều bay cao.
Bài 3~Tiếng suối trong như tiếng hát.~Con suối chảy qua làng.|Suối rất mát.`)),
T('Chu vi và diện tích',['Chu vi hình chữ nhật = (dài + rộng) × 2. Chu vi hình vuông = cạnh × 4.','Diện tích hình chữ nhật = dài × rộng. Diện tích hình vuông = cạnh × cạnh, đơn vị cm².'],()=>{const b=rr(2,6),a=b+rr(1,5),k=rnd(2);return N(k?'Tính diện tích':'Tính chu vi',wp(`Hình chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm.`),k?a*b:(a+b)*2,{pad:.5,unit:k?'cm²':'cm'})},()=>{const a=rr(2,9),k=rnd(2);return N(k?'Tính diện tích':'Tính chu vi',wp(`Hình vuông có cạnh ${a} cm.`),k?a*a:a*4,{pad:.5,unit:k?'cm²':'cm'})}),
V('Kể, hỏi, cảm, khiến',['Câu kể để kể, tả. Câu hỏi để hỏi điều chưa biết.','Câu cảm bộc lộ cảm xúc. Câu khiến để nhờ, yêu cầu, đề nghị.'],G('Xếp câu vào đúng giỏ',{'Câu kể':'Em học lớp 3.|Trời đang mưa.|Bà em trồng rau.','Câu hỏi':'Bạn tên là gì?|Mấy giờ rồi?|Vì sao trời mưa?','Câu cảm':'Ôi, đẹp quá!|A, mẹ về rồi!|Tuyệt quá!','Câu khiến':'Hãy giữ trật tự!|Đừng hái hoa nhé!|Mở cửa giúp em với!'}),C('Đây là câu gì?',`Bạn đã làm bài tập chưa?~Câu hỏi~Câu kể|Câu cảm|Câu khiến
Các em hãy mở sách ra!~Câu khiến~Câu kể|Câu hỏi|Câu cảm
Ôi, cánh đồng rộng quá!~Câu cảm~Câu hỏi|Câu khiến|Câu kể
Đàn trâu gặm cỏ ngoài đồng.~Câu kể~Câu hỏi|Câu cảm|Câu khiến`)),
T('Chia có dư',['17 : 5 = 3 dư 2, vì 5 × 3 = 15 và 17 − 15 = 2.','Số dư luôn bé hơn số chia.'],()=>{const b=rr(3,9),q=rr(2,9),r=rr(1,b-1);return N('Tìm số dư',eq(`${b*q+r} : ${b}`),r)},()=>{const b=rr(3,9),q=rr(2,9),r=rr(1,b-1),s=new Set();while(s.size<3){const x=`${q+rr(-1,1)} dư ${rr(0,b-1)}`;if(x!==`${q} dư ${r}`)s.add(x)}return pickQ('Chọn kết quả đúng',eq(`${b*q+r} : ${b} = ?`),`${q} dư ${r}`,[...s])}),
V('Hai chấm, ngoặc kép, gạch ngang',['Dấu hai chấm báo hiệu lời nói hoặc phần liệt kê.','Dấu ngoặc kép đánh dấu lời nói trực tiếp. Dấu gạch ngang đặt đầu lời đối thoại.'],C('Chọn dấu câu đúng',`Mẹ hỏi… “Con ăn cơm chưa?”~Dấu hai chấm~Dấu phẩy|Dấu chấm
Em có ba thứ… bút, thước, tẩy.~Dấu hai chấm~Dấu chấm hỏi|Dấu gạch ngang
Đầu mỗi lời đối thoại thường đặt dấu gì?~Dấu gạch ngang~Dấu phẩy|Dấu chấm than
Dấu nào đánh dấu lời nói trực tiếp?~Dấu ngoặc kép~Dấu phẩy|Dấu chấm hỏi
Dấu nào báo hiệu phần liệt kê?~Dấu hai chấm~Dấu chấm than|Dấu ngoặc kép`),P('Nối dấu với tên gọi','dấu (:)=Dấu hai chấm;dấu (“ ”)=Dấu ngoặc kép;dấu (–)=Dấu gạch ngang;dấu (,)=Dấu phẩy;dấu (!)=Dấu chấm than')),
T('Gấp, giảm, một phần mấy',['Gấp lên một số lần thì nhân, giảm đi một số lần thì chia.','Tìm một phần ba của 12 thì lấy 12 : 3 = 4.'],()=>{const a=rr(3,9),b=rr(2,7);return N('Tính',wp(`Gấp ${a} lên ${b} lần thì được bao nhiêu?`),a*b,{pad:.5})},()=>{const b=rr(2,8),q=rr(2,9);return N('Tính',wp(`Giảm ${b*q} đi ${b} lần thì được bao nhiêu?`),q,{pad:.5})},()=>{const b=rr(2,9),q=rr(2,9);return N('Tính',`<p class="rid">${fr(1,b)} của ${b*q} là bao nhiêu?</p>`,q,{pad:.5})},()=>{const a=rr(4,9),b=rr(2,5);return N('Giải bài toán',wp(`Em ${a} tuổi. Tuổi bố gấp ${b+2} lần tuổi em. Bố bao nhiêu tuổi?`),a*(b+2),{pad:.5,unit:'tuổi'})}),
V('Khi nào? Ở đâu? Bằng gì?',['“Khi nào?” hỏi thời gian. “Ở đâu?” hỏi nơi chốn.','“Bằng gì?” hỏi phương tiện, chất liệu. “Để làm gì?” hỏi mục đích.'],C('Phần trong ngoặc trả lời câu hỏi nào?',`(Buổi sáng), em tập thể dục.~Khi nào?~Ở đâu?|Bằng gì?
Chim làm tổ (trên cành cây).~Ở đâu?~Khi nào?|Để làm gì?
Em đến trường (bằng xe đạp).~Bằng gì?~Ở đâu?|Khi nào?
Em chăm học (để mẹ vui).~Để làm gì?~Khi nào?|Ở đâu?
(Mùa hè), hoa phượng nở đỏ.~Khi nào?~Bằng gì?|Ở đâu?
Các bạn chơi (ngoài sân).~Ở đâu?~Bằng gì?|Để làm gì?
Chiếc bàn làm (bằng gỗ).~Bằng gì?~Khi nào?|Ở đâu?`),G('Xếp cụm từ vào đúng giỏ',{'Khi nào?':'hôm qua|lúc 7 giờ|mùa xuân|tối nay','Ở đâu?':'trong lớp|ngoài vườn|trên đồi|dưới sông','Bằng gì?':'bằng bút chì|bằng tàu hỏa|bằng tre|bằng thìa'})),
T('Tính giá trị biểu thức',['Có ngoặc thì tính trong ngoặc trước.','Không có ngoặc: nhân, chia trước; cộng, trừ sau. 5 + 3 × 2 = 11.'],()=>{const a=rr(5,30),b=rr(2,9),c=rr(2,9);return N('Tính giá trị',eq(`${a} + ${b} × ${c} = ?`),a+b*c,{pad:.6})},()=>{const a=rr(2,9),b=rr(2,9),c=rr(2,5);return N('Tính giá trị',eq(`(${a} + ${b}) × ${c} = ?`),(a+b)*c,{pad:.6})},()=>{const c=rr(2,9),q=rr(2,9),a=q+rr(1,40);return N('Tính giá trị',eq(`${a} − ${c*q} : ${c} = ?`),a-q,{pad:.6})})]},

{n:'Lớp 4',sub:'9 tuổi',L:[
V('Danh từ chung, danh từ riêng',['Danh từ là từ chỉ sự vật: người, vật, hiện tượng, thời gian.','Danh từ riêng là tên của một sự vật cụ thể và luôn viết hoa: sông Hồng, Kim Đồng.'],G('Xếp danh từ vào đúng giỏ',{'Danh từ chung':'dòng sông|thành phố|học sinh|ngọn núi|nhà thơ','Danh từ riêng':'Hà Nội|Kim Đồng|Cửu Long|Trường Sơn|Việt Nam'}),C('Chọn đáp án đúng',`Từ nào là danh từ?~niềm vui~vui vẻ|vui chơi
Từ nào là danh từ?~cơn gió~thổi|mát mẻ
Từ nào không phải danh từ?~học tập~học sinh|quyển sách
Từ nào chỉ thời gian?~ngày mai~ngôi nhà|cây tre
Tên nào viết đúng?~Võ Thị Sáu~Võ thị Sáu|võ Thị Sáu
Tên nào viết đúng?~Đà Nẵng~Đà nẵng|đà Nẵng
Tên nào viết đúng?~Bộ Giáo dục và Đào tạo~Bộ giáo dục và đào tạo|bộ Giáo Dục Và Đào Tạo`)),
T('Số đến lớp triệu',['Lớp đơn vị, lớp nghìn, lớp triệu, mỗi lớp có 3 hàng.','Trong 5 432 100, chữ số 4 ở hàng trăm nghìn nên có giá trị 400 000.'],()=>{const n=rr(1000000,9999999),i=rr(2,6),d=+String(n)[6-i],h=['trăm','nghìn','chục nghìn','trăm nghìn','triệu'][i-2];return N(`Chữ số hàng ${h} là số nào?`,eq(fmt(n)),d)},()=>{const a=rr(1000000,9999999);return cmp(a,rnd(2)?rr(1000000,9999999):a+any([-1000,1000,-10000,10000]))},()=>{const d=rr(2,9),i=rr(2,6),v=d*10**i;return pickQ('Tính giá trị chữ số',wp(`Chữ số ${d} ở hàng ${['trăm','nghìn','chục nghìn','trăm nghìn','triệu'][i-2]} có giá trị là bao nhiêu?`),fmt(v),[v*10,v/10,d].map(fmt))}),
V('Động từ và tính từ',['Động từ chỉ hoạt động, trạng thái: chạy, ngủ, yêu, lo lắng.','Tính từ chỉ đặc điểm, tính chất: xanh, cao, dũng cảm.'],G('Xếp từ vào đúng giỏ',{'Danh từ':'mặt trời|cô giáo|con đường|bữa cơm','Động từ':'suy nghĩ|leo trèo|yêu mến|xây dựng','Tính từ':'xanh biếc|dũng cảm|thơm ngát|rộng rãi'}),C('Xác định từ loại',`Trong câu “Gió thổi mạnh.”, động từ là~thổi~Gió|mạnh
Trong câu “Bầu trời xanh ngắt.”, tính từ là~xanh ngắt~Bầu trời|trời
Từ nào là động từ chỉ trạng thái?~lo lắng~bàn ghế|đỏ rực
Từ nào là tính từ?~hiền lành~giúp đỡ|người bạn
Từ nào là động từ?~nhảy múa~vui tươi|điệu múa`)),
T('Trung bình cộng',['Trung bình cộng = tổng các số chia cho số các số hạng.','Trung bình cộng của 4, 6, 8 là (4 + 6 + 8) : 3 = 6.'],()=>{const m=rr(10,40),d=rr(1,8);return N('Tìm trung bình cộng',eq(`${m-d} và ${m+d}`),m,{pad:.6})},()=>{const m=rr(10,40),a=rr(1,6),b=rr(1,6);return N('Tìm trung bình cộng',eq(`${m-a}; ${m-b}; ${m+a+b}`),m,{pad:.6})},()=>{const m=rr(30,60),d=rr(2,9);return N('Giải bài toán',wp(`Ngày đầu cửa hàng bán ${m-d} kg gạo, ngày sau bán ${m+d} kg. Trung bình mỗi ngày bán bao nhiêu kg?`),m,{pad:.6,unit:'kg'})}),
V('Nhân hóa',['Nhân hóa là gọi hoặc tả vật như con người.','Ba cách: gọi vật bằng từ gọi người, tả vật như người, nói chuyện với vật như với người.'],C('Câu nào có hình ảnh nhân hóa?',`Bài 1~Ông mặt trời mỉm cười.~Mặt trời mọc đằng đông.|Mặt trời tỏa nắng gắt.
Bài 2~Chị gió thì thầm với lá.~Gió thổi mạnh.|Gió mùa đông bắc về.
Bài 3~Bác trống nằm nghỉ suốt mùa hè.~Cái trống làm bằng da trâu.|Tiếng trống rất to.
Bài 4~Cây dừa sải tay bơi.~Cây dừa rất cao.|Dừa có nhiều quả.
Bài 5~Trâu ơi, ta bảo trâu này.~Con trâu đang gặm cỏ.|Trâu kéo cày.`),C('Từ nào thể hiện nhân hóa?',`Hàng tre rì rào kể chuyện.~kể chuyện~Hàng tre|rì rào
Cô mây khoác áo trắng.~Cô, khoác áo~trắng|mây
Chú gà trống dõng dạc gọi mọi người.~Chú, dõng dạc gọi~gà trống|mọi người
Dòng sông mặc áo lụa đào.~mặc áo~Dòng sông|đào`)),
T('Tìm hai số: tổng và hiệu',['Số lớn = (tổng + hiệu) : 2.','Số bé = (tổng − hiệu) : 2.'],()=>{const b=rr(5,40),d=rr(2,20),k=rnd(2);return N(k?'Tìm số lớn':'Tìm số bé',wp(`Tổng hai số là ${2*b+d}, hiệu hai số là ${d}.`),k?b+d:b,{pad:.6})},()=>{const b=rr(10,18),d=rr(2,8);return N('Giải bài toán',wp(`Lớp 4A có ${2*b+d} học sinh. Số bạn nữ hơn số bạn nam ${d} bạn. Có bao nhiêu bạn nam?`),b,{pad:.6,unit:'bạn'})}),
V('Chủ ngữ, vị ngữ',['Chủ ngữ trả lời câu hỏi Ai? Cái gì? Con gì?','Vị ngữ trả lời câu hỏi làm gì? thế nào? là ai? Ví dụ: Đàn chim / bay về tổ.'],C('Tìm chủ ngữ',`Những chú công nhân đang xây nhà.~Những chú công nhân~đang xây nhà|xây nhà
Trên cành, chim hót líu lo.~chim~Trên cành|hót líu lo
Quyển sách này rất hay.~Quyển sách này~rất hay|sách này rất
Hoa phượng nở đỏ rực.~Hoa phượng~nở|đỏ rực`),C('Tìm vị ngữ',`Đàn trâu gặm cỏ trên đê.~gặm cỏ trên đê~Đàn trâu|trên đê
Bạn Minh là lớp trưởng.~là lớp trưởng~Bạn Minh|Minh là
Dòng sông uốn lượn quanh làng.~uốn lượn quanh làng~Dòng sông|quanh làng`),G('Xếp vào đúng giỏ',{'Làm chủ ngữ':'Các bạn nhỏ|Chiếc lá vàng|Bà ngoại em','Làm vị ngữ':'đang tập hát|rơi xuống mặt hồ|rất hiền từ'})),
T('Phân số',['Phân số có tử số ở trên, mẫu số ở dưới.','Nhân hoặc chia cả tử và mẫu với cùng một số thì được phân số bằng nhau.'],()=>{let a,b;do{b=rr(3,9);a=rr(1,b-1)}while(gcd(a,b)>1);const k=rr(2,5);return pickQ('Rút gọn phân số',eq(fr(a*k,b*k)+' = ?'),fr(a,b),frOpt(a,b),{say:'Rút gọn phân số'})},()=>{const b=rr(3,9);return rnd(2)?(()=>{const x=rr(1,b-1),y=rr(1,b-1);return cmp(x,y,fr(x,b),fr(y,b))})():(()=>{const a=rr(1,5),c=b+rr(1,4);return cmp(a/b,a/c,fr(a,b),fr(a,c))})()},()=>{const b=rr(4,8),a=rr(1,b-1);return pickQ('Đã tô màu bao nhiêu phần?',`<div class="frb">${Array.from({length:b},(_,i)=>`<i class="${i<a?'on':''}"></i>`).join('')}</div>`,fr(a,b),frOpt(a,b),{k:a+'/'+b})}),
V('Trạng ngữ',['Trạng ngữ bổ sung thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện cho câu.','Thường đứng đầu câu và ngăn bằng dấu phẩy: Sáng nay, em đi học.'],G('Xếp trạng ngữ vào đúng giỏ',{'Thời gian':'Sáng sớm,|Mùa thu,|Năm ngoái,','Nơi chốn':'Trong vườn,|Trên bầu trời,|Ngoài sân,','Nguyên nhân':'Vì mưa to,|Do chủ quan,|Nhờ chăm chỉ,','Mục đích':'Để khỏe mạnh,|Để đạt điểm cao,|Vì hòa bình,'}),C('Tìm trạng ngữ',`Trên cánh đồng, lúa chín vàng.~Trên cánh đồng~lúa|chín vàng
Mỗi buổi chiều, ông tưới cây.~Mỗi buổi chiều~ông|tưới cây
Vì trời mưa, trận đấu bị hoãn.~Vì trời mưa~trận đấu|bị hoãn
Bằng đôi tay khéo léo, chị đan áo.~Bằng đôi tay khéo léo~chị|đan áo`)),
T('Cộng trừ phân số',['Cùng mẫu số: cộng (trừ) tử số, giữ nguyên mẫu số.','Khác mẫu số: quy đồng mẫu số rồi mới tính.'],()=>{const b=rr(5,11),a=rr(1,b-3),c=rr(1,b-a-1);return pickQ('Tính',eq(`${fr(a,b)} + ${fr(c,b)} = ?`),fr(a+c,b),frOpt(a+c,b),{say:'Tính tổng hai phân số'})},()=>{const b=rr(5,11),a=rr(3,b-1),c=rr(1,a-1);return pickQ('Tính',eq(`${fr(a,b)} − ${fr(c,b)} = ?`),fr(a-c,b),frOpt(a-c,b),{say:'Tính hiệu hai phân số'})},()=>{const b=rr(2,4),k=rr(2,3),a=1,c=rr(1,b*k-k-1<1?1:b*k-k-1),p=a*k+c,q=b*k;return pickQ('Quy đồng rồi tính',eq(`${fr(a,b)} + ${fr(c,q)} = ?`),fr(p,q),frOpt(p,q),{say:'Quy đồng mẫu số rồi tính tổng'})}),
V('Thành ngữ, tục ngữ',['Tục ngữ đúc kết kinh nghiệm và lời khuyên của ông cha.','“Thương người như thể thương thân” khuyên ta yêu người khác như chính mình.'],C('Điền từ còn thiếu',`Thương người như thể thương …~thân~nhà|bạn
Có công mài sắt, có ngày nên …~kim~dao|vàng
Uống nước nhớ …~nguồn~giếng|sông
Ăn quả nhớ kẻ trồng …~cây~hoa|rau
Một con ngựa đau, cả tàu bỏ …~cỏ~nước|chạy
Đói cho sạch, rách cho …~thơm~lành|đẹp
Giấy rách phải giữ lấy …~lề~chữ|bìa`),P('Nối hai vế câu','Có chí=thì nên;Gần mực thì đen=gần đèn thì rạng;Bầu ơi=thương lấy bí cùng;Thua keo này=bày keo khác;Môi hở=răng lạnh')),
T('Góc và đơn vị đo',['Góc nhọn bé hơn góc vuông, góc tù lớn hơn góc vuông, góc bẹt bằng hai góc vuông.','1 yến = 10 kg, 1 tạ = 100 kg, 1 tấn = 1000 kg. 1 thế kỉ = 100 năm.'],()=>{const k=rnd(4),n=['Góc nhọn','Góc vuông','Góc tù','Góc bẹt'],d=[rr(25,65),90,rr(115,155),180][k];return pickQ('Đây là góc gì?',ang(d,'Góc cần gọi tên'),n[k],n.filter((_,i)=>i!==k),{k:d})},conv([[1,'yến',10,'kg'],[1,'tạ',100,'kg'],[1,'tấn',1000,'kg'],[1,'phút',60,'giây',6],[1,'thế kỉ',100,'năm'],[1,'m²',100,'dm²']]))]},

{n:'Lớp 5',sub:'10 tuổi',L:[
V('Từ đồng nghĩa',['Từ đồng nghĩa có nghĩa giống nhau hoàn toàn hoặc gần giống nhau.','Có từ thay được cho nhau (hổ, cọp), có từ phải chọn cho hợp: hi sinh, chết.'],G('Xếp vào nhóm đồng nghĩa',{'Rộng':'bao la|mênh mông|bát ngát|thênh thang','Vắng':'hiu quạnh|vắng vẻ|đìu hiu|vắng teo','Sáng bóng':'lấp lánh|long lanh|lấp loáng|lung linh','Nhỏ':'bé tí|tí hon|li ti|nhỏ xíu'}),C('Chọn từ thích hợp',`Từ nào đồng nghĩa với “hòa bình”?~thái bình~bình thường|bình tĩnh
Từ nào đồng nghĩa với “hạnh phúc”?~sung sướng~giàu có|bất hạnh
Từ nào đồng nghĩa với “hoàn cầu”?~thế giới~quả cầu|đất nước
Các chiến sĩ đã … vì Tổ quốc.~hi sinh~toi mạng|bỏ mạng
Từ nào không cùng nhóm nghĩa?~nhỏ hẹp~bao la|mênh mông|bát ngát`)),
T('Số thập phân',['Trong 3,75: phần nguyên là 3, phần thập phân là 75.','So sánh phần nguyên trước, rồi đến hàng phần mười, phần trăm.'],()=>{const a=rr(10,999)/100;return cmp(a,rnd(2)?rr(10,999)/100:Math.max(.01,a+any([-.1,.1,.01,-.01])))},()=>{const a=rr(1,99),k=any([10,100]);return N('Viết thành số thập phân',eq(fr(a,k)+' = ?'),a/k)},()=>{const n=rr(1,9),a=rr(1,9),b=rr(1,9),k=rnd(3);return N(`Chữ số hàng ${['đơn vị','phần mười','phần trăm'][k]} là số nào?`,eq(`${n},${a}${b}`),[n,a,b][k])},conv([[1,'m',100,'cm'],[1,'kg',1000,'g'],[1,'km',1000,'m']])),
V('Từ đa nghĩa',['Từ đa nghĩa có một nghĩa gốc và một hay nhiều nghĩa chuyển.','“Mũi” nghĩa gốc: mũi người. Nghĩa chuyển: mũi thuyền, mũi kéo.'],G('Xếp vào đúng giỏ',{'Nghĩa gốc':'đau chân|đôi mắt em|ăn cơm|cái lưỡi hồng|răng sữa của bé','Nghĩa chuyển':'chân núi|mắt na|ăn ảnh|lưỡi dao|răng lược'}),C('Từ nào mang nghĩa chuyển?',`đầu~đầu làng~đầu em bé|gội đầu
cổ~cổ chai~khăn quàng cổ|cổ hươu
miệng~miệng giếng~há miệng|miệng cười
tay~tay áo~nắm tay|bàn tay
chạy~đồng hồ chạy nhanh~bé chạy lon ton|chạy thi 100 m
ngọt~giọng nói ngọt ngào~quả cam ngọt|kẹo ngọt`)),
T('Tính với số thập phân',['Cộng, trừ: đặt các dấu phẩy thẳng cột.','Nhân với 10, 100: dời dấu phẩy sang phải 1, 2 chữ số. Chia thì dời sang trái.'],()=>calc(rr(11,99)/10,'+',rr(11,99)/10),()=>{const b=rr(11,60)/10;return calc(+(b+rr(5,50)/10).toFixed(1),'−',b)},()=>calc(rr(101,999)/100,'×',any([10,100])),()=>calc(rr(11,999)/10,':',10),()=>calc(rr(11,49)/10,'×',rr(2,9))),
V('Đại từ',['Đại từ dùng để xưng hô (tôi, chúng ta), để hỏi (ai, gì) hoặc thay thế (thế, vậy).','Ví dụ: Lan thích vẽ. Mai cũng vậy. “Vậy” thay cho “thích vẽ”.'],G('Xếp đại từ vào đúng giỏ',{'Xưng hô':'tôi|chúng tôi|chúng ta|họ','Để hỏi':'ai|gì|nào|bao nhiêu','Thay thế':'thế|vậy|này|đó'}),C('Tìm đại từ trong câu',`Chúng tôi yêu quê hương.~Chúng tôi~yêu|quê hương
Ai đang hát thế nhỉ?~Ai~đang|hát
Nam học giỏi, Hà cũng thế.~thế~học|giỏi
Hôm qua tớ đi bơi.~tớ~Hôm qua|bơi`)),
T('Tỉ số phần trăm',['Tỉ số phần trăm của 15 và 60 là 15 : 60 = 0,25 = 25%.','Tìm 20% của 50: lấy 50 × 20 : 100 = 10.'],()=>{const p=any([10,20,25,50,75]),n=rr(1,12)*20;return N(`Tính ${p}% của số này`,eq(fmt(n)),n*p/100,{pad:.7})},()=>{const b=any([20,25,40,50]),a=rr(1,b/5-1)*5;return N('Tìm tỉ số phần trăm',wp(`Tỉ số phần trăm của ${a} và ${b} là bao nhiêu?`),a/b*100,{unit:'%'})},()=>{const p=any([10,20,25,50]),g=rr(2,20)*20000;return N('Giải bài toán',wp(`Chiếc áo giá ${fmt(g)} đồng, được giảm ${p}%. Số tiền được giảm là bao nhiêu?`),g*p/100,{pad:.6,unit:'đồng'})}),
V('Kết từ',['Kết từ nối các từ ngữ hoặc các câu: và, với, hay, hoặc, nhưng, mà, thì, của, ở, tại, bằng, như, để, về.','Cặp kết từ: vì … nên …, nếu … thì …, tuy … nhưng …'],C('Điền kết từ',`Tuy nhà xa … Lan luôn đi học đúng giờ.~nhưng~nên|thì
Vì trời mưa … chúng em nghỉ lao động.~nên~nhưng|mà còn
Nếu em chăm chỉ … em sẽ tiến bộ.~thì~nhưng|mà
Bạn Hà không những học giỏi … hát hay.~mà còn~thì|nên
Quyển sách … em rất mới.~của~và|nhưng
Em thích toán … tiếng Việt.~và~nên|của`),P('Nối cặp kết từ','Vì=nên;Nếu=thì;Tuy=nhưng;Không những=mà còn'),G('Cặp từ này nói quan hệ gì?',{'Nguyên nhân – kết quả':'Vì … nên …|Do … nên …|Nhờ … mà …','Tương phản':'Tuy … nhưng …|Mặc dù … nhưng …|Dù … nhưng …','Điều kiện – kết quả':'Nếu … thì …|Hễ … thì …|Giá … thì …'})),
T('Diện tích tam giác, hình thang',['Tam giác: S = đáy × chiều cao : 2.','Hình thang: S = (đáy lớn + đáy bé) × chiều cao : 2.'],()=>{const a=rr(3,12)*2,h=rr(3,12);return N('Tính diện tích',wp(`Hình tam giác có đáy ${a} cm, chiều cao ${h} cm.`),a*h/2,{pad:.7,unit:'cm²'})},()=>{const b=rr(3,9),a=b+rr(1,4)*2,h=rr(2,8);return N('Tính diện tích',wp(`Hình thang có đáy lớn ${a} cm, đáy bé ${b} cm, chiều cao ${h} cm.`),(a+b)*h/2,{pad:.7,unit:'cm²'})}),
V('Câu đơn, câu ghép',['Câu đơn có một cụm chủ ngữ – vị ngữ.','Câu ghép có từ hai cụm trở lên: Trời mưa, / đường trơn.'],G('Xếp câu vào đúng giỏ',{'Câu đơn':'Em đang học bài.|Trên cây, chim hót.|Bố và mẹ đi làm.|Hoa mai nở vàng.','Câu ghép':'Gió thổi, lá bay.|Mẹ nấu cơm, em quét nhà.|Trời tối nhưng Lan không sợ.|Vì mưa to nên đường ngập.'}),C('Thêm vế để thành câu ghép',`Trời nắng to, …~cây cối héo rũ.~và rất gắt.|suốt cả ngày.
Vì em chăm học …~nên em đạt điểm cao.~từ sáng đến tối.|ở trường và ở nhà.
Nếu trời mưa …~thì chúng em ở nhà.~vào chiều nay.|to và lâu.
Mẹ đi chợ, …~còn bố sửa xe.~ở gần nhà.|bằng xe đạp.`)),
T('Thể tích',['Hình hộp chữ nhật: V = dài × rộng × cao.','Hình lập phương: V = cạnh × cạnh × cạnh. 1 dm³ = 1000 cm³ = 1 lít.'],()=>{const a=rr(4,10),b=rr(2,6),c=rr(2,6);return N('Tính thể tích',wp(`Hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${c} cm.`),a*b*c,{pad:.7,unit:'cm³'})},()=>{const a=rr(2,10);return N('Tính thể tích',wp(`Hình lập phương có cạnh ${a} cm.`),a**3,{pad:.7,unit:'cm³'})},conv([[1,'dm³',1000,'cm³'],[1,'m³',1000,'dm³']])),
V('Điệp từ, liên kết câu',['Điệp từ, điệp ngữ là lặp lại từ ngữ để nhấn mạnh.','Các câu liên kết bằng cách lặp từ, thay thế từ hoặc dùng từ nối: Tuy nhiên, Vì vậy, Cuối cùng.'],C('Từ nào được lặp để nhấn mạnh?',`Nhớ bản sương giăng, nhớ đèo mây phủ.~nhớ~sương|đèo
Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín.~giữ~làng|tre
Học, học nữa, học mãi.~học~nữa|mãi`),C('Chọn từ nối thích hợp',`Bạn Nam bị ốm. …, bạn vẫn làm đủ bài.~Tuy nhiên~Vì vậy|Đầu tiên
Trời mưa rất to. …, trận bóng phải hoãn.~Vì vậy~Tuy nhiên|Trái lại
Em rửa rau, thái thịt. …, em bắc nồi nấu canh.~Sau đó~Trái lại|Tuy nhiên
Lan rất thích đọc sách. … đã đọc hơn trăm cuốn.~Bạn ấy~Quyển sách|Tuy nhiên
Con mèo nằm ngủ. … cuộn tròn như cuộn len.~Nó~Họ|Chúng ta`)),
T('Vận tốc, quãng đường, thời gian',['v = s : t, s = v × t, t = s : v.','Đi 120 km trong 2 giờ thì vận tốc là 60 km/giờ.'],()=>{const v=rr(4,12)*5,t=rr(2,5);return N('Tính vận tốc',wp(`Ô tô đi ${v*t} km trong ${t} giờ. Vận tốc là bao nhiêu?`),v,{pad:.6,unit:'km/giờ'})},()=>{const v=rr(4,12)*5,t=rr(2,5);return N('Tính quãng đường',wp(`Xe máy đi với vận tốc ${v} km/giờ trong ${t} giờ. Quãng đường dài bao nhiêu?`),v*t,{pad:.6,unit:'km'})},()=>{const v=rr(4,12)*5,t=rr(2,6);return N('Tính thời gian',wp(`Quãng đường dài ${v*t} km, xe đi với vận tốc ${v} km/giờ. Đi hết bao lâu?`),t,{unit:'giờ'})})]}
];
// các dạng câu của một bài được hỏi xoay vòng, để không dạng nào lấn át
const make=(g,i,seen=[])=>{const qs=GR[g].L[i].q,c=seen.c||(seen.c={}),k0=g+'.'+i,t=c[k0]=(c[k0]??rnd(qs.length))+1;let q;for(let k=0;k<60;k++){q=(k<30?qs[t%qs.length]:any(qs))();if(!seen.includes(q.key))break}return q};
const seeded=(g,i,s)=>{let a=s>>>0;RND=()=>{a=a+0x6D2B79F5>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 try{for(let k=0;k<80;k++){const q=any(GR[g].L[i].q)();if(q.t==='pick'&&!q.clips)return q}return null}finally{RND=Math.random}};
// dùng cho phòng thi: chạy f với bộ số ngẫu nhiên cố định theo s, nên cùng một đề luôn ra cùng câu
const withSeed=(s,f)=>{const cu=RND;let a=s>>>0;RND=()=>{a=a+0x6D2B79F5>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{RND=cu}};
return{GR,make,seeded,withSeed,kit:{N,wp,pickQ,rr,any,shuf,fmt,fr},txt,EX:[['Thi Hương','Cử nhân'],['Thi Hội','Tiến sĩ'],['Thi Đình','Trạng nguyên']]};
};
