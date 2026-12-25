// Đoán quốc gia và Đoán cầu thủ: thêm vào BHC.GAMES. Dữ liệu ở content/nuoc.js, cờ và hình đất nước ở content/co.js. Các hàm H xem đầu tệp games.js.
(()=>{
const W=BHC.NUOC,CT=BHC.CT,CC=Object.keys(W),nm=c=>W[c]?.n||BHC.DTQ[c],
 flag=c=>`<img class="fl" src="${BHC.CO[c]}" alt="" draggable="false">`,
 map=c=>`<svg class="hdn" viewBox="0 0 200 200" role="img" aria-label="Hình một đất nước"><path fill-rule="evenodd" d="${BHC.HINH[c]}"/></svg>`,
 // hình cầu thủ; mo: độ mờ 0–3; q: mặc áo đội tuyển
 mat=(x,mo=0,q)=>`<span class="ctm cb${mo}"><img alt="Hình vẽ một cầu thủ" src="data:image/svg+xml,${encodeURIComponent(BHC.MAT(x.n,q&&x.q,x.s))}"></span>`,
 up1=s=>s[0].toUpperCase()+s.slice(1);
// áo đội tuyển; không truyền mã nước thì ra áo bí mật
const ao=(q,n)=>{const [a,b,k='']=(q?BHC.AO[q]:'#c9c4dd #4a4470').split(' '),c=k.slice(1),P='M62 22 84 14q16 14 32 0l22 8 40 30-20 30-18-10v104H60V72L42 82 22 52z';
 return`<svg class="ao" viewBox="0 0 200 190" role="img" aria-label="${q&&n?'Áo số '+n:'Chiếc áo bí mật'}"><clipPath id="aoC"><path d="${P}"/></clipPath><path d="${P}" fill="${a}"/><g clip-path="url(#aoC)" fill="${c}">${k[0]==='s'?[36,72,108,144].map(x=>`<path d="M${x} 0h20v190h-20z"/>`).join(''):k[0]==='o'?Array.from({length:32},(_,i)=>i%2^(i>>3)%2?'':`<path d="M${i%8*25} ${(i>>3)*48}h25v48h-25z"/>`).join(''):''}</g><path d="${P}" fill="none" stroke="#26213d" stroke-width="4" stroke-linejoin="round"/>${k&&n?`<circle cx="100" cy="106" r="36" fill="${a}"/>`:''}<text x="100" y="128" text-anchor="middle" font-size="62" font-weight="800" fill="${b}">${q?n||'':'?'}</text></svg>`};
// khung một câu. o: {ask, pic, g: gợi ý, g0: số gợi ý mở sẵn, op: [[nội dung, tên đọc máy, kiểu]], a, co: số cột, ok(sau khi đúng)}
const cau=(Q,H,i,N,o)=>{let mo=o.g?o.g0:0,xong=0;
 Q.innerHTML=`<div class="stage gx dn"><div class="gxn">${i+1}/${N}</div><p class="ask" id="gxA">${o.ask}</p>${o.pic?`<div class="dnP">${o.pic}</div>`:''}${o.g?'<ol class="dnG"></ol>':''}<div class="dnO ${o.k||''} ${(o.co||2)>2?'':o.op.length>4?'n6':'n4'}" style="--n:${o.co||2}">${o.op.map((x,j)=>`<button data-j="${j}" aria-label="${H.esc(x[1])}">${x[0]}</button>`).join('')}</div><p class="msg" id="gxM" aria-live="polite"></p><div class="row dnR">${o.g&&mo<o.g.length?'<button id="dnM">Thêm gợi ý</button>':''}<button class="go" id="gxS">Nghe</button></div></div>`;
 const $=s=>Q.querySelector(s),B=$('.dnO'),msg=t=>{$('#gxM').textContent=t},noi=()=>[['vi',o.say||o.ask],...(o.g||[]).slice(0,mo).map(t=>['vi',t])];
 const red=()=>{if(!o.g)return;const M=$('.ctm');if(M&&o.mo)M.className='ctm cb'+Math.max(0,o.g.length-mo);$('.dnG').innerHTML=o.g.map((t,j)=>j<mo?`<li>${H.esc(t)}</li>`:'<li class="kn">Gợi ý còn giấu</li>').join('');if($('#dnM')&&mo>=o.g.length)$('#dnM').hidden=true};
 const them=()=>{if(!o.g||mo>=o.g.length)return 0;mo++;red();return 1};red();
 if(o.g&&$('#dnM'))$('#dnM').onclick=()=>{H.fx(['tap']);if(them()&&H.auto())H.say([['vi',o.g[mo-1]]])};
 $('#gxS').onclick=()=>H.say(noi());if(H.auto())H.say(noi());
 B.onclick=e=>{const b=e.target.closest('button');if(!b||xong||b.disabled)return;const j=+b.dataset.j;
  if(j!==o.a){b.disabled=true;H.fx(['no']);H.shake(b);msg(them()?'Chưa đúng. Bé đọc thêm gợi ý nhé!':'Chưa đúng, bé thử lại nhé!');return}
  xong=1;b.classList.add('dg');for(const x of B.children)x.disabled=true;H.fx(['pop']);o.ok({$,msg})};
 return msg};
// phần thưởng sau câu đúng: thẻ kiến thức và nút đi tiếp
const the=($,pic,h,ps,nut,f)=>{for(const x of ['.dnO','.dnG','.dnP','.dnR','#gxA','#gxM'])if($(x))$(x).hidden=true;const d=document.createElement('div');d.className='dnT';d.innerHTML=`<p class="dnY">Đúng rồi!</p>${pic}<h3>${h}</h3>${ps.filter(Boolean).map(t=>`<p>${t}</p>`).join('')}<div class="row"><button class="ok" id="dnN">${nut}</button></div>`;$('.dn').append(d);$('#dnN').onclick=f;$('#dnN').focus({preventScroll:true});d.scrollIntoView({block:'nearest'})};
// lấy n nước gây nhiễu, ưu tiên cùng châu lục khi gan=1
const nhieu=(H,a,pool,n,gan)=>{const l=H.shuf(pool.filter(c=>c!==a));if(gan)l.sort((x,y)=>(W[y]?.c===W[a]?.c)-(W[x]?.c===W[a]?.c));return l.slice(0,n)};
const xao=(H,a,l)=>{const o=H.shuf([a,...l]);return[o,o.indexOf(a)]};

// ---- Đoán quốc gia ----
// k: co (tìm cờ theo tên), ten (nhìn cờ nói tên), goi (theo gợi ý), do (thủ đô), hinh (hình đất nước); v: độ quen; n: số đáp án; g0: gợi ý mở sẵn
const MN=[{k:'co',v:[1],n:3},{k:'ten',v:[1],n:3},{k:'goi',v:[1],n:4,g0:3},{k:'ten',v:[1,2],n:4},{k:'co',v:[1,2],n:6},{k:'goi',v:[1,2],n:4,g0:1},{k:'do',v:[1,2],n:4},{k:'nham',v:[1,2,3],n:4},{k:'hinh',v:[1,2,3],n:4},{k:'tron',v:[2,3],n:6}];
const nuoc={n:'Đoán quốc gia',e:'🌍',run(Q,L,w,H){
 const m=MN[L-1],N=L<6?6:8,co1=CC.filter(c=>m.v.includes(W[c].v)),ds=H.shuf(m.k==='hinh'?co1.filter(c=>BHC.HINH[c]):co1),T=nuoc.T={};let i=0,nhom=H.shuf(BHC.CODE);
 const nut=(k,c)=>k==='co'?[flag(c),'Lá cờ thứ ']:k==='ca'?[flag(c)+`<span>${nm(c)}</span>`,nm(c)]:[`<span>${nm(c)}</span>`,nm(c)];
 const draw=()=>{if(i>=N)return H.win('Nhà thám hiểm giỏi quá!');
  let k=m.k,a=ds[i%ds.length],l;
  if(k==='tron'){k=['hinh','goi','do','ten'][i%4];if(k==='hinh')a=ds.find((c,j)=>j>=i&&BHC.HINH[c]&&!ds.slice(0,i).includes(c))||a;if(a!==ds[i]){const j=ds.indexOf(a);[ds[i],ds[j]]=[ds[j],ds[i]]}}
  if(k==='nham'){const g=nhom[i%nhom.length];k=i%2?'ten':'co';a=g[H.rnd(g.length)];l=[...g.filter(c=>c!==a),...nhieu(H,a,CC.filter(c=>!g.includes(c)),m.n,1)].slice(0,m.n-1)}
  else l=nhieu(H,a,L<4?co1:L<10?CC.filter(c=>W[c].v<=Math.max(...m.v)):CC,m.n-1,L>4);
  const [op,ai]=xao(H,a,l),x=W[a];T.a=ai;T.c=a;T.k=k;
  const ask={co:`Đâu là lá cờ ${x.n}?`,ten:'Lá cờ này của nước nào?',goi:'Đây là nước nào?',do:`${x.tt||x.t} là thủ đô của nước nào?`,hinh:'Đất nước nào có hình như thế này?'}[k];
  cau(Q,H,i,N,{ask,say:k==='do'?`${x.t} là thủ đô của nước nào?`:ask,pic:k==='ten'?flag(a):k==='hinh'?map(a):'',g:k==='goi'?x.g:null,g0:m.g0||1,k:k==='co'?'cf':'',co:k==='co'?(m.n>4||m.n===3?3:2):2,a:ai,op:op.map((c,j)=>{const z=nut(k==='co'?'co':k==='ten'||L>5?'te':'ca',c);return k==='co'?[z[0],z[1]+(j+1)]:z}),
   ok:({$})=>{i++;H.after(()=>the($,flag(a),x.n,[`Thủ đô: <b>${x.tt||x.t}</b> · Thuộc ${x.c}`,H.esc(x.g[k==='goi'?2:H.rnd(3)])+'.'],i<N?'Câu tiếp ›':'Xong',draw),450)}})};
 draw()}};

// ---- Đoán cầu thủ ----
// k: nuoc (cầu thủ này của nước nào), goi (theo gợi ý), ao (nhìn áo), le (ai khác nước); q: hỏi thêm nước
const MC=[{k:'nuoc',v:[1],n:3},{k:'goi',v:[1],n:3,g0:3},{k:'goi',v:[1],n:4,g0:3,q:1},{k:'nuoc',v:[1,2],n:4},{k:'goi',v:[1,2],n:4,g0:3,q:1},{k:'goi',v:[2],n:4,g0:2,q:1},{k:'ao',v:[1,2],n:4,q:1},{k:'goi',v:[2,3],n:4,g0:1,q:1},{k:'le',v:[1,2,3],n:4},{k:'goi',v:[3],n:6,g0:1,q:1}];
const NC=[...new Set(CT.map(x=>x.q))];
const cauthu={n:'Đoán cầu thủ',e:'⚽',run(Q,L,w,H){
 const m=MC[L-1],N=m.q?5:6,po=CT.filter(x=>m.v.includes(x.v)&&(m.k!=='ao'||x.s)),ds=H.shuf(po),T=cauthu.T={};let i=0;
 // mỗi nước không ra quá hai lần trong một lượt khi còn nước khác
 const d={},sau=[],xep=ds.filter(x=>(d[x.q]=(d[x.q]|0)+1)<3||(sau.push(x),0));ds.splice(0,ds.length,...xep,...sau);
 const het=x=>[`${up1(x.p)} · ${nm(x.q)}`,H.esc(x.g[2])+'.'],tiep=()=>i<N?'Câu tiếp ›':'Xong',xg=($,x)=>the($,`<div class="dnA">${mat(x,0,1)}${flag(x.q)}</div>`,H.esc(x.n),het(x),tiep(),draw);
 const hoiNuoc=(x,ask,pic,ng)=>{const [op,ai]=xao(H,x.q,H.shuf(NC.filter(c=>c!==x.q&&(L>5||BHC.CT.some(y=>y.q===c&&y.v<3)))).slice(0,ng-1));T.a=ai;T.c=x.q;T.k='nuoc';
  cau(Q,H,i,N,{ask,say:'Cầu thủ này là người nước nào?',pic,k:'cf',co:ng===3||ng>4?3:2,a:ai,op:op.map((c,j)=>L<9?[flag(c)+`<span>${nm(c)}</span>`,nm(c)]:[flag(c),'Lá cờ thứ '+(j+1)]),ok:({$})=>{i++;H.after(()=>xg($,x),450)}})};
 const draw=()=>{if(i>=N)return H.win('Chuyên gia bóng đá nhí!');const x=ds[i%ds.length];
  if(m.k==='nuoc')return hoiNuoc(x,`${H.esc(x.n)} là người nước nào?`,mat(x),m.n);
  if(m.k==='le'){const nh=H.shuf(['vn','br','fr','it','de','gb-eng','ar','es','pt','kr','nl','be'].filter(c=>CT.filter(y=>y.q===c).length>=3)),q=nh[i%nh.length],b=H.shuf(CT.filter(y=>y.q===q)).slice(0,3),z=H.shuf(CT.filter(y=>y.q!==q&&y.q!=='gb-wls'&&y.v<3))[0],[op,ai]=xao(H,z,b);T.a=ai;T.c=z.n;T.k='le';
   cau(Q,H,i,N,{ask:'Ba cầu thủ cùng một nước. Ai là người nước khác?',k:'cf n4',a:ai,op:op.map(y=>[mat(y)+`<span>${H.esc(y.n)}</span>`,y.n]),ok:({$})=>{i++;H.after(()=>the($,`<div class="dnA">${mat(z,0,1)}${flag(z.q)}</div>`,`${H.esc(z.n)} là người ${nm(z.q)}`,[`Ba bạn còn lại là người ${nm(q)}.`,H.esc(z.g[2])+'.'],tiep(),draw),450)}});return}
  // đáp án nhiễu: cùng giới, ưu tiên cùng vị trí; ở dạng nhìn áo không trùng cả nước lẫn số
  const nu=y=>/^Chị/.test(y.g[0]),l=H.shuf(CT.filter(y=>y!==x&&y.v<=Math.max(...m.v)&&(L>3||y.v===1)&&(nu(y)===nu(x)||nu(x))&&!(m.k==='ao'&&y.q===x.q&&(y.s===x.s||!y.s)))).sort((a,b)=>(b.p===x.p)-(a.p===x.p)).slice(0,m.n-1),[op,ai]=xao(H,x,l);T.a=ai;T.c=x.n;T.k=m.k;
  cau(Q,H,i,N,{ask:m.k==='ao'?'Ai mặc chiếc áo này ở đội tuyển?':'Đây là cầu thủ nào?',pic:m.k==='ao'?ao(x.q,x.s)+`<p class="hint">Vị trí: ${x.p}</p>`:mat(x,m.g0<3?3-m.g0:0),mo:m.g0<3,g:m.k==='goi'?x.g:null,g0:m.g0,a:ai,op:op.map(y=>[`<span>${H.esc(y.n)}</span>`,y.n]),
   ok:({$,msg})=>{if(!m.q){i++;H.after(()=>xg($,x),450);return}msg('Đúng rồi! Còn một câu nữa…');H.after(()=>hoiNuoc(x,`${H.esc(x.n)} là người nước nào?`,m.k==='ao'?ao(x.q,x.s):mat(x),m.n),900)}})};
 draw()}};
Object.assign(BHC.GAMES,{nuoc,cauthu});
})();
