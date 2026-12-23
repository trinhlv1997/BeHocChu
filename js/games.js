// Trò chơi thêm. Mỗi trò: {n: tên, e: hình, run(Q, L, w, H)}; Q khung chơi, L mức 1–10, w số lần đã thắng.
// H: up(a, b, i, n) số ngẫu nhiên từ a tới b, lớn dần theo câu i trong n câu; miss() số lần sai ở lượt này;
//    win(lời khen, 1 nếu chơi hai người nên không tính mức), say, fx, snd, rnd, shuf, shake, auto(), after(hàm, ms) tự hủy khi rời trò chơi, L29 bảng chữ cái, W từ có vần.
BHC.GAMES=(()=>{
const box=(Q,mid,ask='')=>{Q.innerHTML=`<div class="stage gx"><p class="ask" id="gxA">${ask}</p>${mid}<p class="msg" id="gxM" aria-live="polite"></p></div>`;return{ask:t=>{Q.querySelector('#gxA').textContent=t},msg:t=>{Q.querySelector('#gxM').textContent=t}}};
const tell=(H,t)=>{if(H.auto())H.say(t)};
const hearB='<button class="go" id="gxS">Nghe</button>';

// ---- Cho thú ăn: đếm đúng số, thêm cho đủ, chia đều ----
const feed={n:'Cho thú ăn',e:'🐻',run(Q,L,w,H){
 const AN=['🐻','🐰','🐵','🐼','🐘','🐷'],FR=['🍎','🍌','🍓','🥕','🍐','🍊'],N=5;let i=0;
 // cho ăn, thêm cho đủ, bớt cho còn, chia đều
 const [ty,lo,hi,e1,e2]=[['an',1,3],['an',2,6],['an',5,10],['them',5,10],['them',8,18],['bot',3,9],['bot',7,15],['chia',2,3,2,3],['chia',2,4,3,5],['chia',3,5,4,6]][L-1],chia=ty==='chia',bot=ty==='bot';
 const draw=()=>{if(i>=N)return H.win('Các bạn no bụng rồi!');let er=0;
  const an=H.shuf(AN),fr=FR[H.rnd(6)],k=chia?H.up(lo,hi,i,N):1,each=chia?H.up(e1,e2,i,N):0,need=chia?each*k:H.up(lo,hi,i,N),had=ty==='them'?1+H.rnd(Math.min(9,need-2)):bot?need+2+H.rnd(4):0;
  const pl=Array(k).fill(had);let left=chia?need:bot?0:need-had+2+H.rnd(3);
  const t=chia?`Chia đều ${need} quả cho ${k} bạn nhé!`:bot?`Bớt đi cho còn ${need} quả nhé!`:had?`Cho ăn thêm để đủ ${need} quả nhé!`:`Cho bạn ăn ${need} quả nhé!`;
  const u=box(Q,`<div class="gxn">${i+1}/${N}</div><div class="fdP"></div><div class="fdT" aria-label="Khay quả"></div><div class="row">${hearB}<button class="ok" id="gxO">Xong</button></div>`,t);
  const P=Q.querySelector('.fdP'),T=Q.querySelector('.fdT');
  const red=()=>{P.innerHTML=pl.map((n,j)=>`<div class="fd1"><span class="fdA" aria-hidden="true">${an[j]}</span><button class="fdB" data-j="${j}" aria-label="Đĩa ${j+1}, đang có ${n} quả, chạm để thêm">${fr.repeat(n)||'<small>Chạm để cho ăn</small>'}</button><button class="fdM" data-m="${j}" ${n>(bot?0:had)?'':'disabled'}>Bớt 1 quả</button></div>`).join('');
   T.innerHTML=k>1?`<div class="fdL">${fr.repeat(left)||'Hết quả'}</div>`:Array(left).fill(`<button class="fdF" aria-label="Cho ăn 1 quả">${fr}</button>`).join('')};
  const add=j=>{if(!left)return;left--;pl[j]++;H.fx(['tap']);red()};red();
  P.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m){pl[+b.dataset.m]--;left++;H.fx(['tap']);red()}else add(+b.dataset.j)};
  T.onclick=e=>{if(e.target.closest('.fdF'))add(0)};
  Q.querySelector('#gxS').onclick=()=>H.say(t);tell(H,t);let ok=0;
  Q.querySelector('#gxO').onclick=()=>{if(ok)return;let m='';if(k>1){if(left)m=`Còn ${left} quả chưa chia.`;else if(pl.some(x=>x!==each))m='Các đĩa chưa bằng nhau.'}else if(pl[0]!==need)m=(pl[0]>need?'Nhiều quá rồi, bớt đi nhé.':'Còn thiếu, thêm nữa nhé.')+(++er>1?` Đĩa đang có ${pl[0]} quả.`:'');
   if(m){u.msg(m);H.fx(['no']);H.shake(P);return}ok=1;u.msg(k>1?`Đúng rồi! ${need} chia ${k} bằng ${each}.`:bot?`Đúng rồi! ${had} bớt ${had-need} còn ${need}.`:had?`Đúng rồi! ${had} thêm ${need-had} là ${need}.`:'Măm măm, ngon quá!');H.fx(['pop']);P.classList.add('yum');i++;H.after(draw,1500)}};
 draw()}};

// ---- Đi chợ: trả đúng số tiền ----
const shop={n:'Đi chợ',e:'🛒',run(Q,L,w,H){
 // hình, tên, giá thấp nhất và cao nhất (nghìn đồng) ; T3 từ mức 4, T4 từ mức 7
 const T3=[['🍎','quả táo',5,15],['🥛','hộp sữa',7,15],['✏️','bút chì',5,10],['🍞','ổ bánh mì',10,30],['📒','quyển vở',8,25],['🥬','bó rau',8,20],['🍌','nải chuối',15,40],['🧃','hộp nước',8,15],['🥚','vỉ trứng',25,45],['🧦','đôi tất',15,45]],T4=[['⚽','quả bóng',60,200],['🎒','cặp sách',150,400],['👕','cái áo',80,300],['📚','bộ sách',90,350],['🧸','gấu bông',100,350],['👟','đôi giày',200,400]];
 const CO=[[1,2,5],[1,2,5],[1,2,5,10],[1,2,5,10,20],[1,2,5,10,20,50],[1,2,5,10,20],[5,10,20,50,100],[5,10,20,50,100,200],[5,10,20,50,100,200,500],[5,10,20,50,100,200]][L-1],K=L>3?' nghìn':' đồng',N=4,two=L===5||L===9,back=L===6?50:L===10?500:0,its=H.shuf(L<7?T3:L===7?T4.filter(x=>x[2]<130):T4);let i=0;
 const draw=()=>{if(i>=N)return H.win('Bé đi chợ giỏi quá!');
  let er=0;const cost=x=>L<4?H.up(...[[1,5],[4,10],[8,20]][L-1],i,N):L<7?x[2]+H.rnd(x[3]-x[2]+1):x[2]+5*H.rnd((Math.min(x[3],L===7?200:999)-x[2])/5+1),buy=(two?[its[i*2%its.length],its[(i*2+1)%its.length]]:[its[i%its.length]]).map(x=>[x,cost(x)]),all=buy.reduce((a,b)=>a+b[1],0),pr=back?back-all:all,paid=[];const sum=()=>paid.reduce((a,b)=>a+b,0);
  const t=back?`Khách đưa ${back} nghìn đồng. Bé trả lại tiền thừa nhé!`:two?'Bé tính tổng rồi trả đủ tiền cho hai món nhé!':L<4?`Bé trả ${pr} đồng nhé!`:L===4?`Bé trả ${pr} nghìn đồng nhé!`:'Bé trả đúng số tiền ghi trên bảng giá nhé!';
  const note=(v,a)=>`<button class="mn ${L<4?'cn':''}" style="--h:${(CO.indexOf(v)*67+20)%360}" ${a} aria-label="${v}${K}">${v}${L>3?'<small>nghìn</small>':''}</button>`;
  const u=box(Q,`<div class="gxn">${i+1}/${N}</div><div class="shL">${buy.map(([x,c])=>`<div class="shI"><span aria-hidden="true">${x[0]}</span><b>${c}${K}</b><small>${x[1]}</small></div>`).join('')}</div><div class="shP"></div><div class="shW">${CO.map(v=>note(v,`data-v="${v}"`)).join('')}</div><div class="row">${hearB}<button class="ok" id="gxO">${back?'Trả lại':'Trả tiền'}</button></div>`,t);
  const P=Q.querySelector('.shP'),red=()=>{P.innerHTML=`<div class="shR">${paid.map((v,j)=>note(v,`data-j="${j}"`)).join('')||'<small>Chạm vào tiền bên dưới để trả</small>'}</div><b>Đã đưa: ${sum()}${K}</b>`};red();
  Q.querySelector('.shW').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(paid.length>=20){u.msg('Nhiều tờ quá. Bé đổi sang tờ lớn hơn nhé.');return}paid.push(+b.dataset.v);H.fx(['tap']);u.msg('');red()};
  P.onclick=e=>{const b=e.target.closest('button');if(!b)return;paid.splice(+b.dataset.j,1);H.fx(['tap']);u.msg('');red()};
  Q.querySelector('#gxS').onclick=()=>H.say(t);tell(H,t);let ok=0;
  Q.querySelector('#gxO').onclick=()=>{if(ok)return;const d=sum()-pr;if(d){u.msg(d>0?`Thừa ${d}${K}. Chạm vào tiền đã đưa để lấy lại.`:`Còn thiếu ${-d}${K}.`);if(++er>1&&(two||back))u.msg(two?`Gợi ý: ${buy[0][1]} + ${buy[1][1]} = ${pr}. Bé trả ${pr}${K}.`:`Gợi ý: ${back} − ${all} = ${pr}. Bé trả lại ${pr}${K}.`);H.fx(['no']);H.shake(P);return}ok=1;u.msg('Vừa đủ! Cảm ơn bé.');H.fx(['coin']);i++;H.after(draw,1300)}};
 draw()}};

// ---- Tìm từ ẩn: mức 1 tìm chữ, mức cao tìm từ ----
const word={n:'Tìm từ ẩn',e:'🔎',run(Q,L,w,H){
 const AB='ABCDĐEGHIKLMNOPQRSTUVXY';
 if(L<4){const N=3,Z=[3,4,5][L-1],GR=['AĂÂ','EÊ','OÔƠ','UƯ','DĐ'];let i=0;const draw=()=>{if(i>=N)return H.win('Bé tìm giỏi quá!');const gr=L===3?GR[H.rnd(GR.length)]:0,c=gr?gr[H.rnd(gr.length)]:H.L29[H.rnd(29)],li=H.L29.indexOf(c),n=H.up(...[[2,3],[3,5],[4,7]][L-1],i,N),cs=H.shuf([...Array(n).fill(c),...Array.from({length:Z*Z-n},()=>{let x;do x=gr&&H.rnd(2)?gr[H.rnd(gr.length)]:H.L29[H.rnd(29)];while(x===c);return x})]);let k=0;
   const t=`Tìm tất cả chữ ${c}`,u=box(Q,`<div class="gxn">${i+1}/${N}</div><div class="wsG" style="--n:${Z}">${cs.map(x=>`<button data-c="${x}">${x}</button>`).join('')}</div><div class="row">${hearB}</div>`,t);
   const hear=()=>H.say({clips:['p'+li]});Q.querySelector('#gxS').onclick=hear;if(H.auto())hear();
   Q.querySelector('.wsG').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('ok2')||k>=n)return;if(b.dataset.c!==c){H.fx(['no']);H.shake(b);return}b.classList.add('ok2');H.fx(['pop']);k++;u.msg(`${k}/${n}`);if(k===n){i++;H.after(draw,1000)}}};draw();return}
 const [S,cnt,nd]=[[6,3,1],[7,3,2],[7,4,2],[8,4,3],[8,5,3],[9,6,3],[9,6,3]][L-4],DR=[[1,0],[0,1],[1,1]].slice(0,nd),pic=L===10;let g,ws;
 // luôn xếp được: thử lại tới khi đủ chỗ
 for(let tr=0;tr<200;tr++){g=Array(S*S).fill('');ws=[];const pool=H.shuf(H.W.filter(x=>x.e&&/^[a-zà-ỹđ]+$/.test(x.w)&&x.w.length>1&&x.w.length<S));for(const x of pool){if(ws.length>=cnt)break;const c=[...x.w.toUpperCase()];if(ws.some(y=>y.t.includes(c.join(''))||c.join('').includes(y.t)||y.e===x.e))continue;
   for(let a=0;a<30;a++){const [dx,dy]=DR[H.rnd(DR.length)],X=H.rnd(S-dx*(c.length-1)),Y=H.rnd(S-dy*(c.length-1)),at=c.map((_,j)=>(Y+dy*j)*S+X+dx*j);if(at.every((p,j)=>!g[p]||g[p]===c[j])){at.forEach((p,j)=>g[p]=c[j]);ws.push({w:x.w,e:x.e,t:c.join('')});break}}}if(ws.length>=cnt)break}
 g=g.map(c=>c||AB[H.rnd(AB.length)]);
 const t=pic?'Nhìn hình rồi tự tìm từ trong bảng chữ nhé!':'Tìm các từ ẩn trong bảng chữ nhé!',u=box(Q,`<div class="wsL">${ws.map((x,j)=>pic?`<button data-w="${j}" data-t="${x.t}" aria-label="Nghe từ ${x.w}"><i aria-hidden="true">${x.e}</i> ${'•'.repeat(x.t.length)}</button>`:`<span data-w="${j}"><i aria-hidden="true">${x.e}</i> ${x.t}</span>`).join('')}</div><div class="wsG drag" style="--n:${S}">${g.map((c,j)=>`<button data-i="${j}">${c}</button>`).join('')}</div>`,t);u.msg(pic?'Chạm vào hình để nghe từ.':'Kéo qua các chữ, hoặc chạm chữ đầu rồi chữ cuối.');if(pic)Q.querySelector('.wsL').onclick=e=>{const b=e.target.closest('button');if(b)H.say(ws[+b.dataset.w].w)};tell(H,t);
 const G=Q.querySelector('.wsG'),el=[...G.children];let a=-1,dn=-1,done=0;
 const line=(p,q)=>{const x=p%S,y=p/S|0,X=q%S,Y=q/S|0,dx=Math.sign(X-x),dy=Math.sign(Y-y),n=Math.max(Math.abs(X-x),Math.abs(Y-y));if(X-x&&Y-y&&Math.abs(X-x)!==Math.abs(Y-y))return null;return Array.from({length:n+1},(_,j)=>(y+dy*j)*S+x+dx*j)};
 const hl=l=>el.forEach((b,j)=>b.classList.toggle('sel',!!l&&l.includes(j)));
 const end=(p,q)=>{hl(null);a=-1;const l=line(p,q);if(!l)return;const s=l.map(j=>g[j]).join(''),r=[...l].reverse().map(j=>g[j]).join(''),k=ws.findIndex(x=>!x.ok&&(x.t===s||x.t===r));if(k<0){H.fx(['no']);u.msg('Chưa phải từ cần tìm.');return}ws[k].ok=1;l.forEach(j=>el[j].classList.add('ok2'));Q.querySelector(`[data-w="${k}"]`).classList.add('dn');H.fx(['pop']);u.msg(`Đúng rồi, “${ws[k].w}”!`);tell(H,ws[k].w);if(++done===ws.length)H.after(()=>H.win('Bé tìm hết từ rồi!'),1300)};
 const tap=p=>{if(done===ws.length)return;if(a<0){a=p;hl([p]);H.fx(['tap'])}else if(a===p){a=-1;hl(null)}else end(a,p)};
 const at=e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.wsG button');return b&&G.contains(b)?+b.dataset.i:-1};
 G.onpointerdown=e=>{const p=at(e);if(p<0||done===ws.length)return;dn=p;try{G.setPointerCapture(e.pointerId)}catch(_){}};
 G.onpointermove=e=>{if(dn<0)return;const p=at(e);if(p>=0&&p!==dn)hl(line(dn,p))};
 G.onpointerup=e=>{if(dn<0)return;const s=dn,p=at(e);dn=-1;if(p===s)tap(p);else if(p>=0)end(s,p);else{hl(null);a=-1}};G.onpointercancel=()=>{dn=-1;hl(null)};
 G.onclick=e=>{if(e.detail===0){const b=e.target.closest('button');if(b)tap(+b.dataset.i)}}}};

// ---- Robot tìm sao: xếp lệnh rồi cho chạy ----
const robot={n:'Robot tìm sao',e:'🤖',run(Q,L,w,H){
 const [S,wall,far,hasK,rel]=[[4,0,2],[4,3,3],[5,5,4],[5,7,5],[5,5,5,1],[6,9,6,1],[5,4,4,0,1],[6,9,5,0,1],[6,8,6,1,1],[7,13,8,1,1]][L-1],N=3,D=[[0,-1],[1,0],[0,1],[-1,0]],CM=rel?[['F','⬆️','Tiến'],['L','↩️','Quay trái'],['R','↪️','Quay phải']]:[[0,'⬆️','Lên'],[2,'⬇️','Xuống'],[3,'⬅️','Trái'],[1,'➡️','Phải']];let i=0;
 const path=(m,s,t)=>{const d={[s]:0},q=[s];for(const c of q){if(c===t)return d[c];const x=c%S,y=c/S|0;for(const [a,b] of D){const X=x+a,Y=y+b,p=Y*S+X;if(X>=0&&Y>=0&&X<S&&Y<S&&!m.has(p)&&!(p in d)){d[p]=d[c]+1;q.push(p)}}}return-1};
 const draw=()=>{if(i>=N)return H.win('Robot tới đích rồi!');let m,s,t,k=-1,g=0;
  do{const c=H.shuf(Array.from({length:S*S},(_,j)=>j));[s,t]=c;k=hasK?c[2]:-1;m=new Set(c.slice(3,3+wall))}while((k<0?path(m,s,t)<far+(i>1?1:0)||path(m,s,t)>far+4:path(m,s,k)<2||path(m,k,t)<2||path(m,s,k)+path(m,k,t)<far||path(m,s,k)+path(m,k,t)>far+5)&&g++<500||path(m,s,t)<0||k>=0&&(path(m,s,k)<0||path(m,k,t)<0));
  const ask=k>=0?'Giúp robot lấy chìa khoá rồi tới ngôi sao!':'Xếp lệnh đưa robot tới ngôi sao nhé!',pr=[];let run=0,dir=1;
  const u=box(Q,`<div class="gxn">${i+1}/${N}</div><div class="rbW"><div class="rbG" style="--n:${S}">${Array.from({length:S*S},(_,j)=>`<div>${m.has(j)?'🪨':j===t?'⭐':j===k?'🔑':''}</div>`).join('')}<span class="rbR"><i>🤖</i>${rel?'<em></em>':''}</span></div><div><div class="rbP" aria-label="Các lệnh đã xếp"></div><div class="rbC">${CM.map(c=>`<button data-c="${c[0]}"><span aria-hidden="true">${c[1]}</span>${c[2]}</button>`).join('')}</div><div class="row"><button id="rbX">Xóa hết</button><button class="ok" id="gxO">Chạy</button></div></div></div>`,ask);tell(H,ask);
  const R=Q.querySelector('.rbR'),P=Q.querySelector('.rbP'),key=()=>k>=0?Q.querySelectorAll('.rbG>div')[k]:null;
  const put=(p,d)=>{R.style.transform=`translate(${p%S*100}%,${(p/S|0)*100}%)`;const e=R.querySelector('em');if(e)e.style.transform=`rotate(${d*90}deg)`};
  const red=c=>{P.innerHTML=pr.map((x,j)=>`<button data-j="${j}" class="${j===c?'on':''}" aria-label="Lệnh ${j+1}: ${CM.find(y=>y[0]===x)[2]}, chạm để bỏ">${CM.find(y=>y[0]===x)[1]}</button>`).join('')||'<small>Chạm vào các lệnh để xếp</small>'};put(s,dir);red();
  Q.querySelector('.rbC').onclick=e=>{const b=e.target.closest('button');if(!b||run)return;if(pr.length>=40){u.msg('Nhiều lệnh quá. Bé tìm đường ngắn hơn nhé.');return}pr.push(rel?b.dataset.c:+b.dataset.c);H.fx(['tap']);u.msg('');red()};
  P.onclick=e=>{const b=e.target.closest('button');if(!b||run)return;pr.splice(+b.dataset.j,1);H.fx(['tap']);red()};
  Q.querySelector('#rbX').onclick=()=>{if(!run){pr.length=0;u.msg('');red()}};
  Q.querySelector('#gxO').onclick=()=>{if(run||!pr.length)return;run=1;let p=s,d=1,j=0,got=k<0;u.msg('');
   const back=t=>{u.msg(t);H.fx(['no']);H.after(()=>{run=0;put(s,1);if(k>=0)key().textContent='🔑';red()},1100)};
   const st=()=>{if(j>=pr.length)return back(p===t&&!got?'Robot chưa lấy chìa khoá.':'Robot chưa tới nơi. Bé sửa lệnh nhé.');const c=pr[j];red(j++);if(c==='L'||c==='R')d+=c==='R'?1:-1;else{const [a,b]=D[rel?(d%4+4)%4:c],X=p%S+a,Y=(p/S|0)+b,q=Y*S+X;if(X<0||Y<0||X>=S||Y>=S||m.has(q))return back(m.has(q)?'Ối, đụng tảng đá!':'Ối, ra ngoài mất!');p=q}
    put(p,d);H.fx(['tap']);if(p===k&&!got){got=true;key().textContent='';H.fx(['coin'])}if(p===t&&got){u.msg(`Tới nơi với ${j} lệnh!`);H.fx(['pop']);i++;return void H.after(draw,1300)}H.after(st,430)};st()}};
 draw()}};

// ---- Nhớ nhạc: nghe, nhìn rồi bấm lại ----
const simon={n:'Nhớ nhạc',e:'🎶',run(Q,L,w,H){
 const goal=[3,4,4,5,5,6,6,7,8,9][L-1],K=[3,3,4,4,5,5,6,6,6,6][L-1],sp=[700,660,620,580,560,530,500,470,440,400][L-1],sq=[H.rnd(K),H.rnd(K)],AN=['🐸','🐤','🐱','🐷','🐶','🐮'].slice(0,K),NT=['n0','n2','n4','n7','n5','n1'],BN=['ếch','gà con','mèo','heo','cún','bò'],t='Nghe các bạn hát rồi bấm lại đúng thứ tự nhé!';let i=0,lock=1,ply=0;
 const u=box(Q,`<div class="gxn" id="smN"></div><div class="smG k${K}">${AN.map((a,j)=>`<button data-k="${j}" style="--c:${['#2c8f3f','#d79a00','#1470b8','#c93663','#7a4fcf','#0d8579'][j]}" aria-label="Bạn ${BN[j]}">${a}</button>`).join('')}</div><div class="row"><button class="go" id="smR">Nghe lại</button></div>`,t),B=[...Q.querySelectorAll('.smG button')];
 const lit=k=>{H.snd.play([NT[k]],1);B[k].classList.add('on');H.after(()=>B[k].classList.remove('on'),Math.min(320,sp-120))};
 const show=()=>{const me=++ply;lock=1;i=0;Q.querySelector('#smN').textContent=`${sq.length}/${goal}`;u.msg('Nghe nhé…');sq.forEach((k,j)=>H.after(()=>{if(me===ply)lit(k)},500+j*sp));H.after(()=>{if(me===ply){lock=0;u.msg('Tới lượt bé!')}},500+sq.length*sp)};
 Q.querySelector('#smR').onclick=()=>{if(!lock)show()};
 Q.querySelector('.smG').onclick=e=>{const b=e.target.closest('button');if(!b||lock)return;const k=+b.dataset.k;lit(k);if(k!==sq[i]){lock=1;H.fx(['no']);u.msg('Chưa đúng, mình nghe lại nhé.');H.after(show,1200);return}if(++i<sq.length)return;lock=1;if(sq.length>=goal){u.msg('Tuyệt vời!');H.after(()=>H.win('Tai thính, nhớ giỏi!'),900);return}u.msg('Đúng rồi!');sq.push(H.rnd(K));H.after(show,900)};
 if(H.auto()&&H.can(t)){H.say(t);u.msg('Chuẩn bị…');H.after(show,3600)}else show()}};

// ---- Tinh mắt: tìm hình khác các hình còn lại ----
const odd={n:'Tinh mắt',e:'👀',run(Q,L,w,H){
 const PR=[['🍎🍌','🐶🐟','🚗🌳','⭐🌙','🐘🐤','🏠⚽','🍓🥕','🦋🐢','☀️🌧️','🎈🎁'],['🐱🐶','🍎🍓','🚗🚌','🐻🐵','🌹🌻','🍋🍌','🐔🐤','⚽🏀','🐟🐬','🌲🌵'],['🐱🐯','🍎🍅','🐭🐹','😀😮','🌕🌞','🍊🍑','🐴🦄','🚓🚕','🌳🌲','📕📗'],['bd','pq','mn','ăâ','oô','69','uư','EF','PR','OQ','VY','38','ơô','dđ']][[0,1,1,2,2,2,3,3,3,3][L-1]],ps=H.shuf(PR),N=8,t='Tìm hình khác với các hình còn lại nhé!';let i=0;
 const draw=()=>{if(i>=N)return H.win('Mắt bé tinh quá!');let c=ps[i%ps.length].match(/\p{Extended_Pictographic}\uFE0F?|\p{L}|\d/gu);if(H.rnd(2))c.reverse();const n=H.up(...[[2,3],[3,4],[4,4],[3,4],[4,5],[5,6],[4,5],[5,6],[6,6],[6,7]][L-1],i,N),tot=n*n,k=H.rnd(tot);
  const u=box(Q,`<div class="gxn">${i+1}/${N}</div><div class="odG" style="--n:${n}">${Array.from({length:tot},(_,j)=>`<button data-j="${j}">${c[j===k?1:0]}</button>`).join('')}</div>`,L>6?'Tìm chữ khác với các chữ còn lại nhé!':t);let ok=0;
  Q.querySelector('.odG').onclick=e=>{const b=e.target.closest('button');if(!b||ok)return;if(+b.dataset.j!==k){H.fx(['no']);H.shake(b);u.msg('Nhìn kỹ thêm nhé.');return}ok=1;b.classList.add('ok2');H.fx(['pop']);u.msg('Đúng rồi!');i++;H.after(draw,700)}};
 tell(H,L>6?'Tìm chữ khác với các chữ còn lại nhé!':t);draw()}};

// ---- chọn chơi với máy hay hai người ----
const modes=(Q,two)=>`<div class="grs" role="group" aria-label="Chọn cách chơi"><button data-w="0" aria-pressed="${!two}">Chơi với máy</button><button data-w="1" aria-pressed="${!!two}">Hai người</button></div>`;

// ---- Cờ ca-rô ----
const caro={n:'Cờ ca-rô',e:'❌',run(Q,L,w,H){
 const [S,W,dull]=[[3,3,.85],[3,3,.65],[5,4,.4],[5,4,.32],[5,4,.25],[7,4,.17],[7,5,.32],[7,5,.25],[9,5,.16],[9,5,.09]][L-1],ask=`Xếp ${W} dấu thẳng hàng là thắng.`;let two=0,b,turn,over,gen=0;
 const lines=[];for(let y=0;y<S;y++)for(let x=0;x<S;x++)for(const [a,c] of[[1,0],[0,1],[1,1],[-1,1]]){const X=x+a*(W-1),Y=y+c*(W-1);if(X>=0&&X<S&&Y<S)lines.push(Array.from({length:W},(_,j)=>(y+c*j)*S+x+a*j))}
 const won=p=>lines.find(l=>l.every(c=>b[c]===p)),free=()=>b.flatMap((v,j)=>v?[]:[j]);
 const best=()=>{const f=free();if(H.rnd(100)<100*Math.min(.85,dull+.1*H.miss()))return f[H.rnd(f.length)];for(const p of[2,1])for(const c of f){b[c]=p;const o=won(p);b[c]=0;if(o)return c}
  const sc=f.map(c=>{let s=H.rnd(3);for(const l of lines)if(l.includes(c)){const m=l.filter(x=>b[x]===2).length,h=l.filter(x=>b[x]===1).length;if(!h)s+=1+10**m;if(!m)s+=1+9**h*.9}return s});return f[sc.indexOf(Math.max(...sc))]};
 const draw=()=>{gen++;b=Array(S*S).fill(0);turn=1;over=0;const u=box(Q,`${modes(Q,two)}<div class="crG" style="--n:${S}">${b.map((_,j)=>`<button data-j="${j}" aria-label="Ô ${j+1}, trống"></button>`).join('')}</div><div class="row"><button id="crN">Ván mới</button></div>`,ask),G=Q.querySelector('.crG');
  const who=()=>u.msg(two?`Lượt của ${turn===1?'✕':'◯'}`:turn===1?'Lượt của bé (✕)':'Máy đang nghĩ…');who();
  const put=(c,p)=>{b[c]=p;const e=G.children[c];e.textContent=p===1?'✕':'◯';e.className=p===1?'x':'o';e.setAttribute('aria-label',`Ô ${c+1}, ${p===1?'dấu nhân':'dấu tròn'}`);H.fx(['tap']);const l=won(p);if(l){over=1;l.forEach(x=>G.children[x].classList.add('ok2'));if(p===1||two){u.msg(two?`${p===1?'✕':'◯'} thắng!`:'Bé thắng rồi!');H.after(()=>H.win(two?`${p===1?'✕':'◯'} thắng ván này!`:'Bé thắng máy rồi!',two),1300)}else{H.fx(['no']);u.msg('Máy thắng ván này. Bé chơi lại nhé!')}return}if(!free().length){over=1;u.msg('Hoà rồi! Bé chơi ván mới nhé.');return}turn=3-p;who()};
  G.onclick=e=>{const x=e.target.closest('button');if(!x||over||b[+x.dataset.j]||!two&&turn!==1)return;put(+x.dataset.j,turn);if(!two&&!over){const me=gen;H.after(()=>{if(me===gen)put(best(),2)},650)}};
  Q.querySelector('.grs').onclick=e=>{const x=e.target.closest('button');if(x){two=+x.dataset.w;draw()}};Q.querySelector('#crN').onclick=draw};
 draw();tell(H,ask)}};

// ---- Ô ăn quan ----
// ô 0–4 của người chơi dưới (trái sang phải), 5 quan phải, 6–10 của người chơi trên (phải sang trái), 11 quan trái
const QN=i=>i===5||i===11,side=i=>i<5?0:i>5&&i<11?1:-1;
const newQ=()=>({d:Array.from({length:12},(_,i)=>QN(i)?0:5),q:[0,0,0,0,0,1,0,0,0,0,0,1],s:[0,0],t:0});
const full=(g,i)=>g.d[i]+g.q[i]>0;
// rải một lượt, ghi từng bước để vẽ; trả về các bước [ô, loại]
const sow=(g,c,dir)=>{const log=[],nx=i=>(i+dir+12)%12;let h=g.d[c],i=c,n=0;g.d[c]=0;log.push([c,'lấy',h]);
 while(n++<300){while(h){i=nx(i);g.d[i]++;h--;log.push([i,'rải',h])}let k=nx(i);if(full(g,k)){if(QN(k))break;h=g.d[k];g.d[k]=0;i=k;log.push([k,'lấy',h]);continue}
  for(;;){const a=nx(k);if(full(g,k)||!full(g,a))break;const v=g.d[a]+g.q[a]*10;g.s[g.t]+=v;g.d[a]=g.q[a]=0;log.push([a,'ăn',v]);k=nx(a)}break}return log};
const cp=g=>({d:[...g.d],q:[...g.q],s:[...g.s],t:g.t});
const mine=(g,t=g.t)=>[0,1,2,3,4].map(i=>t?i+6:i).filter(i=>g.d[i]);
const endQ=g=>!full(g,5)&&!full(g,11);
// hết quân trên sân thì lấy 5 quân đã ăn rải lại; điểm có thể âm, coi như vay
const refill=g=>{if(mine(g).length||endQ(g))return 0;g.s[g.t]-=5;for(let i=0;i<5;i++)g.d[g.t?i+6:i]=1;return 1};
const closeQ=g=>{for(const t of[0,1])for(const i of mine(g,t)){g.s[t]+=g.d[i];g.d[i]=0}};
const think=(g,L,H)=>{const o=mine(g).flatMap(c=>[[c,1],[c,-1]]),val=(g,c,d)=>{const x=cp(g),b=x.s[x.t]-x.s[1-x.t];sow(x,c,d);return[x.s[x.t]-x.s[1-x.t]-b,x]};if(H.rnd(100)<100*Math.min(.9,[1,.8,.6,.45,.35,.25,.15,.18,.1,.04][L-1]+.12*(H.miss?.()||0)))return o[H.rnd(o.length)];
 const sc=o.map(([c,d])=>{let [v,x]=val(g,c,d);if(L>7&&!endQ(x)){x.t=1-x.t;refill(x);v-=Math.max(0,...mine(x).flatMap(c=>[1,-1].map(d=>val(x,c,d)[0])))}return v+H.rnd(10)/20});return o[sc.indexOf(Math.max(...sc))]};
const quan={n:'Ô ăn quan',e:'🪨',run(Q,L,w,H){
 const ask='Chọn một ô của mình, rồi chọn hướng rải quân.';let two=0,g,sel=-1,busy=0,gen=0,over=0;
 const st=n=>Array.from({length:Math.min(n,12)},(_,i)=>`<i style="--x:${(i*37+13)%70+8}%;--y:${(i*53+20)%62+10}%"></i>`).join('');
 const draw=()=>{gen++;g=newQ();sel=-1;busy=0;over=0;
  const cell=i=>`<button class="${QN(i)?'qn1':''}" data-i="${i}" style="grid-area:${i===11?'1/1/3/2':i===5?'1/7/3/8':i<5?`2/${i+2}`:`1/${12-i}`}"></button>`;
  const u=box(Q,`${modes(Q,two)}<div class="oqS"><span id="oq1"></span><span id="oq0"></span></div><div class="oqB">${[...Array(12).keys()].map(cell).join('')}</div><div class="row oqD"><button class="go" data-d="-1">‹ Rải sang trái</button><button class="go" data-d="1">Rải sang phải ›</button></div><details class="oqH"><summary>Cách chơi</summary><p>Mỗi ô nhỏ có 5 quân, hai ô lớn là quan, được tính 10 điểm. Lấy hết quân ở một ô của mình, rải lần lượt mỗi ô một quân. Rải hết mà ô kế tiếp còn quân thì lấy quân ô đó rải tiếp. Nếu ô kế tiếp trống, bé được ăn hết quân ở ô sau ô trống. Gặp ô quan còn quân hoặc hai ô trống liền nhau thì hết lượt. Khi hai ô quan đều hết, ai nhiều điểm hơn là thắng.</p></details><div class="row"><button id="oqN">Ván mới</button></div>`,ask),B=Q.querySelector('.oqB'),D=Q.querySelector('.oqD'),el=[...B.children];
  const nm=t=>two?(t?'Người chơi trên':'Người chơi dưới'):t?'Máy':'Bé';
  const red=(v,hot)=>{for(let i=0;i<12;i++){const e=el[i],n=v.d[i];e.innerHTML=(v.q[i]?'<u></u>':'')+st(n)+`<b>${n+v.q[i]*10||''}</b>`;const can=!busy&&!over&&side(i)===g.t&&n&&(two||!g.t);e.className=(QN(i)?'qn1 ':'')+(can?'can ':'')+(i===sel?'sel ':'')+(i===hot?'hot':'');e.setAttribute('aria-label',`${QN(i)?'Ô quan':side(i)?'Ô trên '+(11-i):'Ô dưới '+(i+1)}, ${n} quân${v.q[i]?' và quan':''}`);e.disabled=!can}
   for(const t of[0,1]){const e=Q.querySelector('#oq'+t);e.textContent=`${nm(t)}: ${v.s[t]} điểm`;e.classList.toggle('on',!over&&g.t===t)}for(const b of D.children)b.disabled=sel<0||busy||over};
  const say1=()=>u.msg(two?`Lượt của ${nm(g.t).toLowerCase()}`:g.t?'Máy đang nghĩ…':'Lượt của bé');
  const turn=()=>{busy=0;sel=-1;if(endQ(g)){closeQ(g);over=1;red(g);const [a,b]=g.s;if(a===b){u.msg(`Hoà ${a} – ${b}. Chơi ván nữa nhé!`);return}if(a>b||two){const t=two?`${nm(a>b?0:1)} thắng ${Math.max(a,b)} – ${Math.min(a,b)}!`:`Bé thắng ${a} – ${b}!`;u.msg(t);H.after(()=>H.win(t,two),1800)}else{H.fx(['no']);u.msg(`Máy thắng ${b} – ${a}. Bé chơi lại nhé!`)}return}
   const r=refill(g);if(!two&&g.t)busy=1;red(g);say1();if(r)u.msg(`${nm(g.t)} hết quân trên sân, lấy 5 điểm để rải lại.`);if(!two&&g.t){const me=gen;H.after(()=>{if(me===gen)move(...think(g,L,H))},r?1600:900)}};
  const move=(c,dir)=>{const me=gen,v=cp(g);busy=1;sel=-1;const log=sow(g,c,dir);let j=0;const T=log.length>45?110:210;const go=()=>{if(me!==gen)return;if(j>=log.length){g.t=1-g.t;H.after(()=>{if(me===gen)turn()},500);return}const [i,k,n]=log[j++];if(k==='lấy')v.d[i]=0;else if(k==='rải')v.d[i]++;else{v.d[i]=v.q[i]=0;v.s[v.t]+=n;u.msg(`${nm(v.t)} ăn được ${n} điểm!`);H.fx(['coin'])}if(k!=='ăn')H.fx(['tap']);red(v,i);H.after(go,k==='ăn'?800:T)};go()};
  B.onclick=e=>{const x=e.target.closest('button');if(!x||busy||over)return;const i=+x.dataset.i;if(side(i)!==g.t||!g.d[i])return;sel=i;H.fx(['tap']);u.msg('Chọn hướng rải quân.');red(g)};
  // người chơi trên có chiều đi ngược lại trên bàn, nên đổi dấu để nút đúng hướng nhìn thấy
  D.onclick=e=>{const x=e.target.closest('button');if(!x||sel<0||busy)return;move(sel,+x.dataset.d*(g.t?-1:1))};
  Q.querySelector('.grs').onclick=e=>{const x=e.target.closest('button');if(x){two=+x.dataset.w;draw()}};Q.querySelector('#oqN').onclick=draw;red(g);say1()};
 draw();tell(H,ask)},
 T:{newQ,sow,mine,endQ,refill,closeQ,think,full}};

return{feed,shop,word,robot,simon,odd,caro,quan}})();
