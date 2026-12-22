// Tập viết theo thứ tự nét. BHC.NET[chữ] = các nét theo đúng thứ tự, mỗi nét viết từ đầu tới cuối đường.
// Dáng chữ in, vẽ trong khung 200 x 200 rồi tự phóng cho vừa ô. "tên nét|đường SVG"; "chấm|x y" là một chấm.
(()=>{
const T='nét thẳng|',N='nét ngang|',X='nét xiên|',C='nét cong|',K='nét cong kín|',M='nét móc|';
const mu=y=>'dấu mũ|M78 '+(y+22)+'L100 '+y+'L122 '+(y+22),tr='dấu trăng|',
 rU='nét râu|M150 36Q166 58 134 68';
const A=[X+'M100 50L54 172',X+'M100 50L146 172',N+'M70 132H130'],E=[T+'M62 50V172',N+'M62 50H136',N+'M62 111H124',N+'M62 172H136'],
 O=[K+'M100 50C34 50 34 172 100 172C166 172 166 50 100 50'],U=['nét móc hai đầu|M58 50V128C58 187 142 187 142 128V50'],
 D=[T+'M62 50V172',C+'M62 50H88C160 50 160 172 88 172H62'],P=[T+'M62 50V172',C+'M62 50H98C144 50 144 114 98 114H62'];
const ca=K+'M134 112C126 80 64 80 64 125C64 170 126 170 134 138',a=[ca,T+'M134 90V160'],d=[ca,T+'M134 40V160'],
 e=[C+'M66 125H134C134 76 64 76 64 125C64 170 118 170 132 146'],o=[K+'M100 90C54 90 54 160 100 160C146 160 146 90 100 90'],
 u=[M+'M68 90V134C68 170 126 168 132 136',T+'M132 90V160'],bu=C+'M66 112C76 80 136 80 136 125C136 170 76 170 66 138';
BHC.NET={
A,Ă:[...A,tr+'M78 20Q100 46 122 20'],Â:[...A,mu(16)],
B:[T+'M62 50V172',C+'M62 50H96C138 50 138 108 96 108H62',C+'M62 108H98C146 108 146 172 98 172H62'],
C:[C+'M142 74C126 40 58 42 58 111C58 180 126 182 142 148'],D,Đ:[...D,N+'M42 111H92'],E,Ê:[...E,mu(16)],
G:[C+'M142 74C126 40 56 42 56 111C56 184 144 188 144 118',N+'M106 118H144'],
H:[T+'M58 50V172',T+'M142 50V172',N+'M58 111H142'],I:[T+'M100 50V172'],
K:[T+'M62 50V172',X+'M140 50L62 118',X+'M88 95L144 172'],L:['nét thẳng rồi ngang|M64 50V172H138'],
M:[T+'M50 50V172','hai nét xiên liền nhau|M50 50L100 132L150 50',T+'M150 50V172'],
N:[T+'M56 50V172',X+'M56 50L144 172',T+'M144 50V172'],
O,Ô:[...O,mu(16)],Ơ:[...O,rU],P,Q:[...O,X+'M112 138L150 180'],R:[...P,X+'M96 114L142 172'],
S:[C+'M138 70C122 38 64 44 64 80C64 116 140 102 140 142C140 182 74 184 58 150'],
T:[N+'M50 50H150',T+'M100 50V172'],U,Ư:[...U,'nét râu|M166 34Q178 58 142 64'],
V:['hai nét xiên liền nhau|M54 50L100 172L146 50'],X:[X+'M58 50L142 172',X+'M142 50L58 172'],
Y:[X+'M54 50L100 112',X+'M146 50L100 112',T+'M100 112V172'],
a,ă:[...a,tr+'M80 54Q100 78 120 54'],â:[...a,mu(52)],b:[T+'M66 40V160',bu],
c:[C+'M132 104C116 80 64 82 64 125C64 168 116 170 132 146'],d,đ:[...d,N+'M110 62H158'],e,ê:[...e,mu(52)],
g:[ca,'nét móc dưới|M134 90V168C134 202 84 202 70 184'],h:[T+'M68 40V160',M+'M68 116C76 82 132 80 132 118V160'],
i:[T+'M100 90V160','chấm|100 62'],k:[T+'M70 40V160',X+'M126 90L70 130',X+'M88 117L130 160'],l:[T+'M100 40V160'],
m:[T+'M46 90V160',M+'M46 112C52 82 98 82 98 114V160',M+'M98 112C104 82 152 82 152 114V160'],
n:[T+'M68 90V160',M+'M68 114C76 82 132 82 132 116V160'],o,ô:[...o,mu(56)],ơ:[...o,'nét râu|M144 76Q160 94 129 104'],
p:[T+'M66 90V196',bu],q:[ca,T+'M134 90V196'],r:[T+'M78 90V160',C+'M78 116C84 94 104 86 124 94'],
s:[C+'M128 104C116 84 74 86 74 106C74 128 130 118 130 142C130 166 82 166 70 146'],
t:[M+'M96 56V140C96 160 112 162 124 156',N+'M72 90H122'],u,ư:[...u,'nét râu|M152 72Q166 94 132 100'],
v:['hai nét xiên liền nhau|M62 90L100 160L138 90'],x:[X+'M66 90L134 160',X+'M134 90L66 160'],y:[X+'M64 90L102 160',X+'M140 90L84 196'],
0:[K+'M100 50C46 50 46 172 100 172C154 172 154 50 100 50'],1:['nét xiên rồi thẳng|M74 78L104 50V172'],
2:['nét cong rồi ngang|M64 82C66 38 136 40 136 82C136 112 84 140 62 172H140'],
3:['hai nét cong liền nhau|M66 66C84 38 134 46 134 78C134 104 114 109 98 109C120 109 140 116 140 142C140 180 78 184 60 152'],
4:['nét xiên rồi ngang|M112 50L54 138H146',T+'M118 96V172'],
5:[N+'M72 50H134','nét thẳng rồi cong|M72 50L68 104C98 84 142 100 142 134C142 180 78 182 60 152'],
6:[C+'M130 62C110 42 60 52 60 118C60 190 142 186 142 136C142 92 66 92 60 132'],
7:['nét ngang rồi xiên|M60 50H140L92 172',N+'M84 112H130'],
8:['nét cong liền|M132 74C126 40 66 44 68 78C70 108 140 106 140 142C140 182 60 182 60 142C60 108 134 108 132 74'],
9:[K+'M136 84C136 38 62 38 62 84C62 128 136 128 136 84','nét cong dưới|M136 84V122C136 178 90 186 66 158']};

// các nét thành dãy điểm cách đều, đã phóng vừa khung và đưa vào giữa
const memo={},STEP=2;
const pen=ch=>{if(memo[ch])return memo[ch];const S=BHC.NET[ch];if(!S)return null;
 const raw=S.map(s=>{const [n,d]=s.split('|');if(n==='chấm')return{n,dot:1,p:[d.split(' ').map(Number)]};const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);const L=e.getTotalLength(),p=[];for(let i=0;i<=200;i++){const q=e.getPointAtLength(L*i/200);p.push([q.x,q.y])}return{n,e,L,p}});
 const all=raw.flatMap(r=>r.p),x=all.map(p=>p[0]),y=all.map(p=>p[1]),x0=Math.min(...x),x1=Math.max(...x),y0=Math.min(...y),y1=Math.max(...y),k=Math.min(1.45,148/(x1-x0||1),156/(y1-y0||1)),f=([a,b])=>[100+(a-(x0+x1)/2)*k,100+(b-(y0+y1)/2)*k];
 return memo[ch]=raw.map(r=>{if(r.dot)return{n:'chấm',dot:1,p:r.p.map(f)};const m=Math.max(2,Math.round(r.L*k/STEP)),p=[];for(let i=0;i<=m;i++){const q=r.e.getPointAtLength(r.L*i/m);p.push(f([q.x,q.y]))}return{n:r.n,p}})};
BHC.pen=pen;

// ô tập viết. on = {step(i,n,tên), bad(lỗi), done()}; easy: bé nhỏ thì cho lệch nhiều hơn
BHC.writer=(pad,ch,on,{easy=false}={})=>{
 pad.innerHTML='<canvas role="img"></canvas>';const cv=pad.firstChild,S=pen(ch),c=cv.getContext('2d'),dp=devicePixelRatio||1,tol=easy?25:20;
 let W=0,i=0,k=0,down=false,last=null,errs=0,over=false,dead=false,raf=0,demo=null,pulse=0,t0=0;
 cv.setAttribute('aria-label',`Tập viết ${/\d/.test(ch)?'số':'chữ'} ${ch}, ${S.length} nét`);
 const line=(p,w,col,to=p.length)=>{if(!to)return;c.strokeStyle=c.fillStyle=col;c.lineWidth=w;c.beginPath();if(p.length===1){c.arc(p[0][0],p[0][1],w*.62,0,7);c.fill();return}c.moveTo(...p[0]);for(let j=1;j<to;j++)c.lineTo(...p[j]);c.stroke()};
 // chỗ đặt số: lùi ra sau điểm đầu nét, tránh đè nhau
 const badge=(()=>{const o=[];S.forEach(s=>{const [x,y]=s.p[0],q=s.p[Math.min(6,s.p.length-1)],l=Math.hypot(q[0]-x,q[1]-y)||1,b=s.dot?[1,0]:[(x-q[0])/l,(y-q[1])/l];let best=null;for(let r=0;r<16;r++){const t=Math.atan2(b[1],b[0])+(r%2?1:-1)*Math.ceil(r/2)*Math.PI/8,p=[x+17*Math.cos(t),y+17*Math.sin(t)];if(p[0]<9||p[1]<9||p[0]>191||p[1]>191||o.some(z=>Math.hypot(z[0]-p[0],z[1]-p[1])<17))continue;const v=Math.min(...S.flatMap(z=>z.p.map(w=>Math.hypot(w[0]-p[0],w[1]-p[1]))),16)-r*.35;if(!best||v>best[0])best=[v,p]}o.push(best?best[1]:[x,y])});return o})();
 const arrow=(p,j,col)=>{const a=p[Math.max(0,j-3)],b=p[j],t=Math.atan2(b[1]-a[1],b[0]-a[0]);c.fillStyle=col;c.save();c.translate(...b);c.rotate(t);c.beginPath();c.moveTo(7,0);c.lineTo(-4,-6);c.lineTo(-4,6);c.closePath();c.fill();c.restore()};
 const draw=()=>{if(!W||dead)return;c.setTransform(dp*W/200,0,0,dp*W/200,0,0);c.clearRect(0,0,200,200);c.lineCap=c.lineJoin='round';
  for(const s of S)line(s.p,17,'#ff9f1c33');
  const di=demo?demo.i:i;S.forEach((s,j)=>{if(j<di)line(s.p,13,demo?'#2ea8ff':'#ff5a36')});
  const s=S[di];if(s){
   if(demo){line(s.p,13,'#2ea8ff',Math.max(1,Math.min(s.p.length,demo.k|0)));}else{
    c.setLineDash([1,7]);if(!s.dot)line(s.p,3,'#b45f00');c.setLineDash([]);
    if(k)line(s.p,13,'#ff5a36',k+1);
    if(!s.dot)for(let j=Math.max(k+12,14);j<s.p.length-4;j+=26)arrow(s.p,j,'#b45f00');
    const [x,y]=s.p[k];c.fillStyle='#17a34a';c.beginPath();c.arc(x,y,8+Math.sin(pulse/9)*1.6,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=2.4;c.stroke()}}
  S.forEach((s,j)=>{const [x,y]=badge[j],now=j===di;c.globalAlpha=j<di?.35:1;c.fillStyle=now?'#17803d':'#77708f';c.beginPath();c.arc(x,y,now?8.5:7,0,7);c.fill();c.fillStyle='#fff';c.font=`800 ${now?12:10}px "Baloo 2",system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(j+1,x,y+.8);c.globalAlpha=1});
  if(demo&&s){const [x,y]=s.p[Math.min(demo.k|0,s.p.length-1)];c.save();c.translate(x,y);c.rotate(.65);for(const [col,q] of [['#ffc93c',[-5,-11,5,-11,5,-36,-5,-36]],['#ff8fa3',[-5,-36,5,-36,5,-42,-5,-42]],['#f6d7a7',[0,0,5,-11,-5,-11]],['#3b3157',[0,0,2,-4.4,-2,-4.4]]]){c.fillStyle=col;c.beginPath();for(let j=0;j<q.length;j+=2)c.lineTo(q[j],q[j+1]);c.fill()}c.restore()}};
 const loop=t=>{if(dead)return;if(!pad.isConnected)return stop();raf=requestAnimationFrame(loop);if(!W)return;const f=Math.min(3,(t-t0)/16.7||1);t0=t;pulse+=f;
  if(demo){if(demo.w>0)demo.w-=f;else{const s=S[demo.i];demo.k+=(easy?1:1.4)*f;if(demo.k>=s.p.length+3){demo.k=0;demo.i++;demo.w=14;if(demo.i>=(demo.to??S.length)){demo=null;tell()}}}}
  draw()};
 const at=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*200,(e.clientY-r.top)/r.height*200]};
 const tell=()=>{if(i<S.length)on.step?.(i,S.length,S[i].n)};
 const bad=t=>{down=false;errs++;on.bad?.(t);if(errs%3===0)demo={i,k:0,w:20,to:i+1}};
 const fin=()=>{down=false;i++;k=0;if(i<S.length){tell();on.ok?.();return}over=true;draw();on.done?.(errs)};
 const go=p=>{const s=S[i].p;let b=-1,m=1e9;for(let j=k;j<=Math.min(s.length-1,k+14);j++){const d=at(p,s[j]);if(d<m){m=d;b=j}}if(m<=tol){k=b;if(k>=s.length-1-Math.min(easy?9:7,s.length*.2)){k=s.length-1;fin()}}else if(m>tol*1.5)bad('lac')};
 cv.onpointerdown=e=>{if(!e.isPrimary||over||dead)return;e.preventDefault();if(demo){demo=null;tell()}const p=pos(e),s=S[i];try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(at(p,s.p[k])<=tol+5){if(s.dot)return fin();down=true;last=p;return}
  if(!s.dot&&!k&&at(p,s.p[s.p.length-1])<=tol)return bad('nguoc');
  if(S.some((z,j)=>j>i&&Math.min(...z.p.map(q=>at(p,q)))<tol*.6)&&Math.min(...s.p.map(q=>at(p,q)))>tol)return bad('thutu');bad('dau')};
 cv.onpointermove=e=>{if(!down||!e.isPrimary)return;const p=pos(e),n=Math.max(1,Math.ceil(at(p,last)/5)),a=last;for(let j=1;j<=n&&down;j++)go([a[0]+(p[0]-a[0])*j/n,a[1]+(p[1]-a[1])*j/n]);last=p};
 cv.onpointerup=cv.onpointercancel=()=>{down=false};
 const ro=new ResizeObserver(()=>{W=pad.clientWidth;if(W){cv.width=cv.height=W*dp;draw()}});ro.observe(pad);
 const stop=()=>{dead=true;cancelAnimationFrame(raf);ro.disconnect()};
 const show=()=>{if(over)return;down=false;demo={i:0,k:0,w:12}};
 raf=requestAnimationFrame(loop);tell();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)show();
 return{stop,show,reset(){i=k=errs=0;over=down=false;demo=null;tell()},state:()=>({i,k,errs,over,demo:!!demo})}};
// lời nhắc khi viết chưa đúng
BHC.NETM={dau:'Bé bắt đầu từ chấm xanh nhé.',lac:'Bé đi theo mũi tên nhé.',nguoc:'Nét này viết ngược rồi. Bé bắt đầu từ chấm xanh nhé.',thutu:'Chưa tới nét này. Bé viết nét có chấm xanh trước nhé.'};
})();
