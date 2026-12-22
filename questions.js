// Bộ tạo câu hỏi, 5 cấp từ dễ tới khó. Mỗi câu: {key, ask, big, opts:[html], a:vị trí đúng, clips:[âm thu sẵn], say:lời cho giọng máy, lite}
window.makeQuestions=L=>{
const rnd=n=>Math.floor(Math.random()*n),rr=(a,b)=>a+rnd(b-a+1),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const mk=(right,wrong,q)=>{const o=shuf([right,...wrong]);return{...q,opts:o,a:o.indexOf(right)}};
const idx=c=>L.findIndex(l=>l[0]===c);

// ---- chữ cái ----
const LOOK=['AĂÂ','OÔƠQC','EÊ','UƯVY','DĐBP','MNH','ILT','KXH','GCQ','RPB','SXC'];
const like=c=>[...new Set(LOOK.filter(g=>g.includes(c)).join(''))].filter(x=>x!==c);
const letter=lv=>{const t=rnd(L.length),c=L[t][0],n=[3,4,4,6,6][lv-1];
 const rest=L.map(l=>l[0]).filter(x=>x!==c),near=lv===1||lv===3?[]:shuf(like(c));
 const wrong=[...new Set([...near,...shuf(rest)])].slice(0,n-1),lo=lv>=3,f=x=>lo?x.toLowerCase():x;
 return mk(f(c),wrong.map(f),{key:'l'+c,clips:['p'+t],
  ask:lv<3?'Tìm chữ giống chữ to':lv<5?'Tìm chữ thường của chữ hoa này':'Nghe rồi tìm đúng chữ',
  big:lv<5?`<div class="lt">${c}</div>`:'<div class="lt">?</div>',reveal:c})};

// ---- từ ----
const FIRST=L.map((l,i)=>i).filter(i=>L[i][2][0]===L[i][0]&&L[i][0]!=='K');
const TONES=['','\u0300','\u0301','\u0309','\u0303','\u0323'],TR=/[\u0300\u0301\u0303\u0309\u0323]/;
const TONED=[['Bò','🐄'],['Cá','🐟'],['Gà','🐔'],['Kiến','🐜'],['Lá','🍃'],['Mèo','🐱'],['Quà','🎁'],['Rùa','🐢'],['Táo','🍎'],['Gấu','🐻'],['Thỏ','🐇'],['Nhà','🏠'],['Bướm','🦋'],['Chuối','🍌'],['Đèn','💡'],['Ngựa','🐴']];
const wordClip=w=>{const i=L.findIndex(l=>l[2]===w);return'w'+(i>=0?i:29+['Gấu','Thỏ','Nhà','Cây','Bướm','Chuối','Trăng','Đèn','Ngựa'].indexOf(w))};
const wordQ=lv=>{
 if(lv<=2){const i=pick(FIRST),[c,,w,p]=L[i];const pool=shuf(L.map(l=>l[0]).filter(x=>x!==c&&!(lv===1&&like(c).includes(x))));
  const near=lv===2?shuf(like(c)):[];
  return mk(c,[...new Set([...near,...pool])].slice(0,lv===1?2:3),{key:'w'+w,ask:'Từ này còn thiếu chữ gì?',clips:['w'+i],big:`<div class="pic">${p}</div><div class="wd"><b>_</b>${w.slice(1)}</div>`})}
 if(lv===3){const all=[...TONED.map(x=>x[0]),'Voi','Hoa','Kem','Nho','Ong','Sao','Xe'];const PIC={Voi:'🐘',Hoa:'🌸',Kem:'🍦',Nho:'🍇',Ong:'🐝',Sao:'⭐',Xe:'🚗'};
  const w=pick(all),p=PIC[w]||TONED.find(x=>x[0]===w)[1];return mk(w,shuf(all.filter(x=>x!==w)).slice(0,3),{key:'w'+w,ask:'Từ nào đúng với hình?',clips:[wordClip(w)],big:`<div class="pic">${p}</div>`,words:1})}
 const [w,p]=pick(TONED),d=w.normalize('NFD'),v=TONES.map(t=>d.replace(TR,t).normalize('NFC')).filter(x=>x!==w);
 return mk(w,shuf(v).slice(0,lv===4?3:5),{key:'w'+w,ask:'Từ nào viết đúng dấu?',clips:[wordClip(w)],big:`<div class="pic">${p}</div>`,words:1})};

// ---- toán ----
const PICS=['🍎','🐥','🌸','🍓','🐟','⭐','🎈','🍄'];
const rows=(n,p,cut=0)=>`<div class="cnt">${Array.from({length:n},(_,i)=>`<span class="${i>=n-cut?'cut':''}">${p}</span>`).join('')}</div>`;
const near=(a,n,max=999)=>{const s=new Set();let r=3;while(s.size<n){const d=Math.floor(r),x=a+rr(-d,d);if(x!==a&&x>=0&&x<=max)s.add(x);r+=.2}return[...s]};
const SH={'hình tròn':'<circle cx="50" cy="50" r="38"/>','hình vuông':'<rect x="14" y="14" width="72" height="72" rx="4"/>','hình tam giác':'<path d="M50 12 90 86H10Z"/>','hình chữ nhật':'<rect x="6" y="28" width="88" height="46" rx="4"/>'};
const shp=k=>`<svg class="shp" viewBox="0 0 100 100" role="img" aria-label="${k}">${SH[k]}</svg>`;
const eq=t=>`<div class="eq">${t}</div>`;
const num=(ans,n,q,max)=>mk(String(ans),near(ans,n,max).map(String),{key:'m'+q.say+q.big.length,...q});
const math=lv=>{const p=pick(PICS),k=rnd(3);
 if(lv===1){if(k===0){const ks=Object.keys(SH),r=pick(ks);return mk(shp(r),shuf(ks.filter(x=>x!==r&&!(/vuông|nhật/.test(x)&&/vuông|nhật/.test(r)))).slice(0,2).map(shp),{key:'s'+r,ask:'Đâu là '+r+'?',say:'Đâu là '+r+'?',big:'',lite:1})}
  const n=rr(1,5);return num(n,2,{key:'c'+n,ask:'Có mấy hình?',say:'Bé đếm xem có mấy hình?',big:rows(n,p)},6)}
 if(lv===2){if(k===0){const a=shuf([1,2,3,4,5,6,7,8,9,10]).slice(0,3),big=rnd(2),r=big?Math.max(...a):Math.min(...a),t='Số nào '+(big?'lớn':'bé')+' nhất?';return mk(String(r),a.filter(x=>x!==r).map(String),{key:'b'+a+big,ask:t,say:t,big:''})}
  const n=rr(5,10);return num(n,3,{key:'c'+n,ask:'Có mấy hình?',say:'Bé đếm xem có mấy hình?',big:rows(n,p)},12)}
 if(lv===3){if(k){const a=rr(1,5),b=rr(1,5);return num(a+b,3,{key:`${a}+${b}`,ask:'Tất cả có bao nhiêu?',say:`${a} cộng ${b} bằng mấy?`,big:`<div class="two">${rows(a,p)}<b>+</b>${rows(b,p)}</div>${eq(`${a} + ${b} = ?`)}`},12)}
  const a=rr(3,9),b=rr(1,a-1);return num(a-b,3,{key:`${a}-${b}`,ask:'Bớt đi rồi còn mấy?',say:`${a} trừ ${b} bằng mấy?`,big:rows(a,p,b)+eq(`${a} − ${b} = ?`)},12)}
 if(lv===4){if(k===0){const s=pick([1,2,5]),a=rr(1,s===5?4:9)*(s===5?5:1),h=rr(1,3),q=[0,1,2,3,4].map(i=>a+i*s);return num(q[h],3,{key:'d'+q,ask:'Số nào còn thiếu?',say:'Số nào còn thiếu trong dãy?',big:`<div class="seq">${q.map((x,i)=>`<span>${i===h?'?':x}</span>`).join('')}</div>`})}
  const add=k===1,x=rr(6,12),y=rr(2,8),a=add?x:x+y;return num(add?x+y:x,3,{key:`${a}${add}${y}`,ask:'Bằng bao nhiêu?',say:`${a} ${add?'cộng':'trừ'} ${y} bằng bao nhiêu?`,big:eq(`${a} ${add?'+':'−'} ${y} = ?`)},30)}
 const m=rnd(4);
 if(m===0){const a=pick([2,5]),b=rr(2,9);return num(a*b,5,{key:`${a}x${b}`,ask:'Bằng bao nhiêu?',say:`${a} nhân ${b} bằng bao nhiêu?`,big:eq(`${a} × ${b} = ?`)})}
 if(m===1){const a=rr(4,12),b=rr(3,9);return num(b,5,{key:`${a}+?${b}`,ask:'Số nào còn thiếu?',say:`${a} cộng mấy bằng ${a+b}?`,big:eq(`${a} + ? = ${a+b}`)})}
 const add=m===2,x=rr(11,60),y=rr(5,35),a=add?x:x+y;return num(add?x+y:x,5,{key:`${a}${add}${y}`,ask:'Bằng bao nhiêu?',say:`${a} ${add?'cộng':'trừ'} ${y} bằng bao nhiêu?`,big:eq(`${a} ${add?'+':'−'} ${y} = ?`)},99)};

// ---- đố vui: [câu đố, đáp án đúng, các đáp án sai] ----
const RID=[[
['Con gì kêu “meo meo”, thích bắt chuột?','🐱 Mèo','🐶 Chó|🐔 Gà'],['Con gì kêu “gâu gâu”, trông nhà giúp bé?','🐶 Chó','🐱 Mèo|🐟 Cá'],['Con gì gáy “ò ó o” gọi bé dậy?','🐓 Gà trống','🐷 Heo|🐸 Ếch'],['Con gì kêu “ụt ịt”, ăn no lại ngủ?','🐷 Heo','🐄 Bò|🐦 Chim'],['Con gì bơi dưới nước, có vây và có đuôi?','🐟 Cá','🐔 Gà|🐰 Thỏ'],['Quả gì vàng, dài và cong, khỉ rất thích?','🍌 Chuối','🍎 Táo|🍇 Nho']],[
['Con gì vòi dài, tai to như cái quạt?','🐘 Voi','🐴 Ngựa|🐻 Gấu|🐄 Bò'],['Con gì cổ rất dài, ăn lá trên cao?','🦒 Hươu cao cổ','🐘 Voi|🐷 Heo|🐢 Rùa'],['Con gì cõng mai trên lưng, có bốn chân, đi thật chậm?','🐢 Rùa','🐇 Thỏ|🐴 Ngựa|🐟 Cá'],['Con gì tai dài, thích ăn cà rốt?','🐇 Thỏ','🐱 Mèo|🐻 Gấu|🐸 Ếch'],['Con gì bay đi tìm hoa để làm mật ngọt?','🐝 Ong','🐜 Kiến|🐦 Chim|🐟 Cá'],['Cái gì xòe ra che bé khi trời mưa?','☂️ Cái ô','👟 Giày|⏰ Đồng hồ|🎒 Cặp']],[
['Cái gì có kim mà không khâu vá, chạy suốt ngày mà vẫn ở một chỗ?','⏰ Đồng hồ','🚗 Xe|✏️ Bút chì|📖 Sách'],['Cái gì có bốn chân mà không biết đi?','🪑 Cái ghế','🐶 Chó|🚲 Xe đạp|☂️ Cái ô'],['Quả gì vỏ xanh, ruột đỏ, có nhiều hạt đen?','🍉 Dưa hấu','🍌 Chuối|🍊 Cam|🍇 Nho'],['Cái gì càng gọt lại càng ngắn?','✏️ Bút chì','📖 Sách|⚽ Bóng|🎒 Cặp'],['Cái gì buổi sáng mọc đằng đông, tỏa nắng cả ngày?','☀️ Mặt trời','🌙 Mặt trăng|⭐ Ngôi sao|☁️ Mây'],['Cái gì bảy màu hiện ra sau cơn mưa?','🌈 Cầu vồng','☁️ Mây|⚡ Tia chớp|❄️ Tuyết']],[
['Con gì lúc bé có đuôi, sống dưới nước, lớn lên mất đuôi, nhảy trên bờ?','🐸 Ếch','🐟 Cá|🐢 Rùa|🐇 Thỏ'],['Con gì lúc nhỏ là sâu, lớn lên có đôi cánh đẹp?','🦋 Bướm','🐦 Chim|🐓 Gà trống|🐜 Kiến'],['Cái gì có nhiều trang, không có miệng mà vẫn kể chuyện?','📖 Sách','📺 Ti vi|🎒 Cặp|🎈 Bóng bay'],['Cái gì bay cao nhờ gió, có dây mà không có động cơ?','🪁 Diều','🚁 Trực thăng|🚀 Tên lửa|🐦 Chim'],['Cái gì càng cháy sáng thì càng thấp đi?','🕯️ Cây nến','💡 Bóng đèn|☀️ Mặt trời|⭐ Ngôi sao'],['Con gì tám chân, giăng tơ để bắt mồi?','🕷️ Nhện','🐜 Kiến|🐝 Ong|🦋 Bướm']],[
['Trong vườn có 3 con gà. Có tất cả mấy cái chân gà?','6','3|5|12'],['Hôm nay là thứ Hai. Ngày mai là thứ mấy?','Thứ Ba','Thứ Tư|Chủ nhật|Thứ Sáu'],['An cao hơn Bình. Bình cao hơn Chi. Ai thấp nhất?','Chi','An|Bình|Bằng nhau'],['Một ki-lô-gam bông và một ki-lô-gam sắt, bên nào nặng hơn?','Bằng nhau','Sắt|Bông|Không cân được'],['Tháng nào có ít ngày nhất trong năm?','Tháng Hai','Tháng Một|Tháng Sáu|Tháng Mười Hai'],['Cái gì là của bé, nhưng người khác lại gọi nhiều hơn bé?','Tên của bé','Cái áo|Đôi dép|Cái mũ'],['Trên cành có 5 con chim, 2 con bay đi. Trên cành còn mấy con?','3','2|5|7'],['Mẹ có 10 cái kẹo, chia đều cho 2 bé. Mỗi bé được mấy cái?','5','2|8|10']]];
const opt=t=>{const m=t.match(/^(\P{L}\S*) (.+)$/u);return m&&!/^\d/.test(t)?`<span class="em">${m[1]}</span><small>${m[2]}</small>`:`<small class="solo">${t}</small>`};
const riddle=lv=>{const [q,r,w]=pick(RID[lv-1]);return mk(opt(r),w.split('|').map(opt),{key:'r'+q,ask:'Đố bé biết!',say:q,big:`<p class="rid">${q}</p>`,lite:1})};

const GEN={find:letter,word:wordQ,math,rid:riddle};
// tránh lặp lại câu vừa hỏi
const make=(kind,lv,seen=[])=>{let q;for(let i=0;i<40;i++){q=GEN[kind](lv);if(!seen.includes(q.key))break}return q};
return{make,RID,idx};
};
