// Chân dung cầu thủ vẽ bằng SVG. BHC.MAT(tên, mã nước) ra hình; bỏ mã nước thì mặc áo bí mật.
// Mỗi người: da(1 sáng … 5 nâu đậm) tóc màu-tóc râu thêm | nửa-rộng-má nửa-rộng-hàm cằm mắt(t to, v vừa, h hẹp) xếch mũi môi lông-mày tuổi(0–3)
// thêm: b băng đô, c cười tươi, x mắt xanh, l mắt xanh lá, n nữ, h tàn nhang, k hoa tai
(()=>{
const DA=[0,['#f3c9a9','#d49a78','#fde3cd'],['#e6b48c','#bd8259','#f8d3b0'],['#cf9666','#9a6238','#e8b88c'],['#9c6540','#6a3f25','#bf875f'],['#6f452d','#452818','#946244']],
 TOC={d:['#1b1718','#4a4246'],n:['#3a2519','#775039'],s:['#6b4a2d','#a87f54'],v:['#c79a4b','#f3d88f'],c:['#a35a28','#dc9354'],x:['#5c554f','#a09890']};
const P=Object.fromEntries(`Nguyễn Quang Hải:2 vuot d - c|43 33 184 h 1 9 5 4 0
Nguyễn Công Phượng:2 song d - -|42 31 186 v 1 9 6 5 0
Đặng Văn Lâm:1 re n lun -|42 33 190 v 0 8 5 5 0
Nguyễn Tiến Linh:2 vuot d - -|42 32 188 h 1 9 5 4 0
Nguyễn Xuân Son:4 cua d ron c|43 36 188 v 0 11 7 4 1
Quế Ngọc Hải:3 ngan d - -|43 35 187 h 1 10 6 5 1
Đoàn Văn Hậu:2 mai d - -|41 32 189 h 1 9 6 4 0
Huỳnh Như:3 bob d - nc|42 32 183 v 1 9 6 3 0
Lê Công Vinh:2 nhon d - -|42 32 187 h 1 9 5 4 1
Nguyễn Hồng Sơn:3 re d - c|43 34 185 h 0 10 5 4 2
Lionel Messi:1 re n ram -|42 34 186 v -1 9 4 5 1
Cristiano Ronaldo:3 vuot d - -|42 34 190 v 1 8 5 5 1
Neymar:3 mao n ron ck|41 32 187 v 0 9 6 4 1
Kylian Mbappé:4 cua d - c|42 32 187 t 0 11 7 4 0
Son Heung-min:1 mai d - c|43 33 185 h 1 9 5 5 0
Erling Haaland:1 bui v - bx|42 35 192 h 0 9 6 3 0
Mohamed Salah:3 bong d ram c|42 32 188 t 0 10 5 6 1
Luka Modrić:1 dai s lun b|38 28 189 h -1 9 4 4 2
Harry Kane:1 re s lun x|41 35 192 h -1 8 4 4 1
Jude Bellingham:4 xoan d - -|42 33 188 v 0 10 6 5 0
Lamine Yamal:4 xoan d - c|41 30 186 t 0 10 6 5 0
Kevin De Bruyne:1 ngan c - hx|43 34 186 v -1 8 4 3 1
Robert Lewandowski:1 re n - x|42 35 190 v 0 9 4 5 1
Virgil van Dijk:4 bui d ram -|43 35 191 v 0 10 6 5 1
Manuel Neuer:1 re v - x|43 36 190 h 0 9 4 3 1
Thibaut Courtois:1 vuot n lun -|40 32 192 v -1 9 5 5 0
Gianluigi Buffon:2 dai n de b|42 35 190 v 0 9 5 5 2
Vinícius Júnior:5 xoan d - c|41 31 186 v 0 12 7 4 0
Antoine Griezmann:1 vuot s lun x|40 30 187 v 0 8 5 4 1
N'Golo Kanté:5 troc d - c|42 33 185 v 0 12 7 3 1
Luis Suárez:2 ngan d - c|42 35 187 v 0 9 5 5 1
Sadio Mané:5 mao d - c|41 32 187 v 0 12 7 3 1
Chanathip Songkrasin:3 mai d - c|43 33 184 h 1 10 6 4 0
Mitoma Kaoru:1 mai n - -|40 30 188 h 1 8 5 4 0
Achraf Hakimi:3 xoan d ron -|41 32 188 v 0 9 6 5 0
Alex Morgan:1 duoi s - bnx|40 29 187 t 0 7 6 3 0
Marta:3 duoi d - nc|41 31 188 v 0 9 6 4 1
Pelé:5 tron d - c|43 34 186 v 0 12 7 4 1
Diego Maradona:3 bong d - -|44 37 185 v 0 10 5 6 1
Zinédine Zidane:2 hoi n - l|42 34 191 h 0 10 4 5 2
David Beckham:1 nhon v lun xk|41 34 189 v 0 8 5 4 0
Ronaldinho:4 loxo d de bc|41 33 191 v 0 12 7 4 1
Ronaldo Nazário:4 chom d - c|44 36 186 v 0 11 7 4 0
Johan Cruyff:1 dai s - -|39 29 190 v 0 9 4 4 1
Franz Beckenbauer:1 song s - x|41 33 190 h 0 9 4 4 2
Miroslav Klose:1 ngan n - x|41 33 191 h 0 9 4 4 1
Andrés Iniesta:1 hoi n - -|41 32 187 v -1 9 4 4 1
Iker Casillas:2 re d lun -|42 34 188 v 0 9 5 6 1
Didier Drogba:5 loxo d de b|43 36 190 v 0 13 7 4 1
Samuel Eto'o:5 cua d - -|42 33 187 v 0 12 7 4 1
Zlatan Ibrahimović:2 bui d de -|42 35 194 h 0 12 5 6 2
Roberto Baggio:2 duoi n de l|40 32 189 v 0 9 5 5 1
Paolo Maldini:2 dai n - x|41 34 190 v 0 8 5 5 1
Eusébio:4 tron d - c|43 34 187 v 0 12 7 4 1
Tim Cahill:3 ngan d - -|43 36 188 v 0 10 6 6 1
Gareth Bale:1 bui n - -|40 32 190 v -1 9 5 4 1
Park Ji-sung:2 ngan d - -|41 32 188 h 1 9 6 4 1
Keylor Navas:3 vuot d lun -|42 34 188 v 0 10 5 5 1
James Rodríguez:2 vuot d - c|42 33 186 v 0 9 5 5 0
Guillermo Ochoa:2 bong n - b|41 32 189 v 0 9 5 5 1`.split('\n').map(l=>{const i=l.indexOf(':');return[l.slice(0,i),l.slice(i+1).split('|').map(x=>x.split(' '))]}));
const f=v=>+v.toFixed(1);let id=0;
BHC.MAT=(ten,q)=>{const [[a,t,m,rau,x],[W,J,L,mt,xe,nw,lf,bd,tu]]=(P[ten]||P['Miroslav Klose']).map((l,i)=>i?l.map((v,j)=>j===3?v:+v+(j===1?2.5:j===2?-3:0)):l),co=k=>x.includes(k),[da,toi,sang]=DA[a],[h1,h2]=TOC[m],u='ct'+(++id),nu=co('n'),dam=+a>3;
 let sd=[...ten].reduce((s,c)=>s*31+c.charCodeAt(0)>>>0,7);const rd=(p=0,q1=1)=>{sd=sd+0x6D2B79F5>>>0;let z=Math.imul(sd^sd>>>15,1|sd);z^=z+Math.imul(z^z>>>7,61|z);return p+((z^z>>>14)>>>0)/4294967296*(q1-p)};
 const l=120-W,r=120+W,[ao,vien,k='']=(q?BHC.AO[q]:'#a89fca #5d5490').split(' '),C=J*.44;
 const mat=`M${l} 100C${l-2} 38 ${r+2} 38 ${r} 100C${r+1} 124 ${120+J+5} 142 ${120+J} 160Q${f(120+J-5)} ${L-9} ${f(120+C)} ${L-1}Q120 ${L+4} ${f(120-C)} ${L-1}Q${f(120-J+5)} ${L-9} ${120-J} 160C${120-J-5} 142 ${l-1} 124 ${l} 100z`;
 // ---- tóc ----
 const cap=(tp,ln,w=2,j='')=>`M${l-w} 116C${l-w-5} 76 ${l+6} ${tp} 120 ${tp}C${r-6} ${tp} ${r+w+5} 76 ${r+w} 116L${r-3} 106Q${r-3} 90 ${r-13} ${ln+7}${j||`Q120 ${ln-8} ${l+13} ${ln+7}`}Q${l+3} 90 ${l+3} 106z`;
 const soi=(n,p,o=1,w=1.1)=>Array.from({length:n},()=>`<path d="${p()}" stroke="${rd()<.5?h2:rd()<.5?'#000':h1}" stroke-opacity="${f(rd(.25,.75)*o)}" stroke-width="${f(rd(.6,1.6)*w)}"/>`).join('');
 const quat=(px,py,ln,b=0)=>()=>{const v=rd(),x0=l-4+v*(2*W+8),y0=ln+rd(0,22)+Math.abs(v-.5)*46;return`M${f(x0)} ${f(y0)}Q${f((x0+px)/2+(x0-120)*.35+b)} ${f(py+rd(4,22))} ${f(px+(x0-px)*rd(.25,.6))} ${f(py+rd(-4,10))}`};
 const cuon=(x0,x1,y0,y1,s)=>()=>{const X=rd(x0,x1),Y=rd(y0,y1),R=rd(s*.6,s);return`M${f(X-R)} ${f(Y)}a${f(R)} ${f(R)} 0 1 1 ${f(R)} ${f(R)}a${f(R*.55)} ${f(R*.55)} 0 1 1 ${f(-R*.5)} ${f(-R*.7)}`};
 const cham=(n,x0,x1,y0,y1)=>Array.from({length:n},()=>`M${f(rd(x0,x1))} ${f(rd(y0,y1))}h.1`).join('');
 const bup=(n,rx,ry,cy,a0,a1,s)=>Array.from({length:n},(_,i)=>{const g=(a0+(a1-a0)*i/(n-1))*Math.PI/180,R=s+rd(-2,2);return`M${f(120+rx*Math.cos(g)-R)} ${f(cy+ry*Math.sin(g))}a${f(R)} ${f(R)} 0 1 0 ${f(2*R)} 0a${f(R)} ${f(R)} 0 1 0 ${f(-2*R)} 0z`}).join('');
 // sau: tóc phía sau đầu; truoc: khối tóc phía trước; st: sợi; ben: tóc mai cắt ngắn
 let sau='',truoc='',st='',sst='',mo=1,ben=0;
 const mong=`M${l-1} 114C${l-6} 78 ${l+5} 48 120 48C${r-5} 48 ${r+6} 78 ${r+1} 114L${r-4} 106Q${r-3} 90 ${r-12} 80Q120 66 ${l+12} 80Q${l+3} 90 ${l+4} 106z`;
 switch(t){
 case'ngan':truoc=cap(45,74);st=soi(120,quat(116,46,72));break;
 case'cua':truoc=mong;mo=.8;st=`<path d="${cham(420,l-2,r+2,48,112)}" stroke="#000" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/><path d="${cham(120,l,r,50,90)}" stroke="${h2}" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/>`;break;
 case'tron':truoc=cap(36,73,4);st=soi(230,cuon(l-6,r+6,36,108,3.2),.9);break;
 case'vuot':ben=1;truoc=`M${l+1} 92C${l-3} 62 ${l+8} 50 ${l+14} 44C86 30 104 30 112 32C132 24 152 32 ${r-8} 44C${r+4} 54 ${r+2} 74 ${r-1} 92Q${r-6} 80 ${r-14} 74Q138 66 122 70Q104 64 ${l+16} 75Q${l+5} 80 ${l+1} 92z`;st=soi(130,()=>{const X=rd(l+2,r-4),v=(X-120)/W;return`M${f(X)} ${f(78+rd(-4,8)+v*v*12)}Q${f(X+4+v*8)} ${f(rd(50,62))} ${f(X+rd(6,20))} ${f(rd(30,46))}`});break;
 case'nhon':ben=1;truoc=`M${l+1} 94C${l-3} 70 ${l+4} 58 ${l+8} 52L${l+6} 40L${l+20} 44L${l+24} 28L${l+36} 38L116 20L${l+58} 36L144 24L146 40L${r-3} 36L${r-7} 53C${r+2} 64 ${r+2} 78 ${r-1} 94Q${r-6} 80 ${r-15} 74Q120 64 ${l+15} 75Q${l+5} 80 ${l+1} 94z`;st=soi(130,()=>{const X=rd(l+3,r-3);return`M${f(X)} ${f(rd(66,84))}Q${f(X+(X-120)*.05)} 56 ${f(X+(X-120)*.25+rd(-5,5))} ${f(rd(24,46))}`});break;
 case'mao':ben=1;truoc=`M84 76C78 54 84 38 100 32C118 24 144 28 152 42C160 54 158 66 154 76Q120 62 84 76z`;st=soi(80,quat(124,34,60))+(+a>3?soi(110,cuon(82,158,32,74,3.4)):'');break;
 case're':truoc=`M${l-2} 114C${l-8} 72 ${l+6} 43 112 40C${r-2} 34 ${r+10} 70 ${r+2} 114L${r-4} 104Q${r-3} 88 ${r-12} 76Q136 80 98 58Q90 72 ${l+12} 80Q${l+4} 92 ${l+4} 106z`;st=soi(120,()=>{const X=rd(l-4,r+6);return X<96?`M${f(98-rd(0,6))} ${f(rd(44,58))}Q${f((X+92)/2)} ${f(rd(50,66))} ${f(X)} ${f(rd(76,112))}`:`M${f(97+rd(0,6))} ${f(rd(44,58))}Q${f((X+104)/2)} ${f(rd(38,66))} ${f(X)} ${f(56+(X-96)*.55+rd(-8,18))}`});break;
 case'mai':truoc=`M${l-4} 120C${l-14} 66 ${l+2} 36 120 36C${r-2} 36 ${r+14} 66 ${r+4} 120Q${r} 108 ${r-5} 98L${r-14} 103L${r-20} 92L${r-31} 101L${r-39} 90L112 102L${l+30} 91L${l+22} 102L${l+14} 93L${l+6} 101Q${l} 110 ${l-4} 120z`;st=soi(150,()=>{const X=rd(l-8,r+8);return`M${f(120+(X-120)*.35)} ${f(rd(38,48))}Q${f(120+(X-120)*.95)} ${f(rd(48,66))} ${f(X)} ${f(rd(88,112)+Math.abs(X-120)*.15)}`});break;
 case'bob':sau=`M${l-8} 176C${l-22} 84 ${l-6} 33 120 33C${r+6} 33 ${r+22} 84 ${r+8} 176Q${r-4} 182 ${r-12} 172L${l+12} 172Q${l+4} 182 ${l-8} 176z`;sst=soi(90,()=>{const s=rd()<.5?-1:1,X=120+s*rd(W-6,W+12);return`M${f(120+s*W*.8)} ${f(rd(46,80))}Q${f(X+s*6)} 110 ${f(X)} ${f(rd(150,178))}`});
 truoc=`M${l-3} 122C${l-12} 66 ${l+4} 39 112 38C${r-2} 34 ${r+12} 66 ${r+3} 122Q${r} 92 ${r-12} 78Q132 78 100 56Q90 76 ${l+10} 86Q${l+2} 100 ${l-3} 122z`;st=soi(110,()=>{const X=rd(l-4,r+4);return`M${f(100+rd(-3,5))} ${f(rd(42,56))}Q${f((X+100)/2)} ${f(rd(44,60))} ${f(X)} ${f(70+Math.abs(X-100)*.5+rd(-8,14))}`});break;
 case'song':truoc=`M${l-4} 120C${l-14} 98 ${l-8} 84 ${l-7} 74C${l-10} 56 ${l+8} 46 ${l+16} 42C92 28 112 32 122 34C140 26 158 36 ${r-6} 48C${r+12} 56 ${r+8} 76 ${r+7} 82C${r+12} 96 ${r+8} 110 ${r+4} 120Q${r+1} 100 ${r-8} 88Q${r-18} 92 ${r-26} 80Q128 88 116 76Q104 88 94 80Q${l+12} 92 ${l+7} 92Q${l} 104 ${l-4} 120z`;st=soi(150,()=>{const X=rd(l-8,r+8),y=rd(36,60);return`M${f(120+(X-120)*.5)} ${f(y)}q${f((X-120)*.3-6)} 8 ${f((X-120)*.3)} 18t${f(rd(-6,8))} ${f(rd(14,34))}`});break;
 case'xoan':ben=1;truoc=bup(11,W-2,30,76,186,354,10)+bup(8,W-14,20,70,196,344,12)+`M${l+10} 74Q120 34 ${r-10} 74Q120 66 ${l+10} 74z`;st=soi(260,cuon(l-6,r+6,34,86,4.4),1.1);break;
 case'bong':sau=bup(17,W+18,58,96,148,392,20)+`M${l-6} 130L${l-6} 60L120 30L${r+6} 60L${r+6} 130z`;sst=soi(420,cuon(l-36,r+36,22,150,6),1);truoc=bup(12,W+1,40,84,184,356,13)+bup(8,W-12,24,66,196,344,14);st=soi(240,cuon(l-10,r+10,30,100,5.4),1);break;
 case'troc':truoc=mong;mo=.13;st=`<path d="${cham(160,l+2,r-2,60,100)}" stroke="#000" stroke-opacity=".22" stroke-width="1.2" stroke-linecap="round"/>`;break;
 case'hoi':truoc=`M${l-1} 118C${l-7} 88 ${l} 70 ${l+9} 60Q${l+14} 74 ${l+9} 88Q${l+4} 96 ${l+4} 108zM${r+1} 118C${r+7} 88 ${r} 70 ${r-9} 60Q${r-14} 74 ${r-9} 88Q${r-4} 96 ${r-4} 108zM${l+9} 62Q120 34 ${r-9} 62Q120 48 ${l+9} 62z`;mo=.85;st=soi(80,()=>{const s=rd()<.5?-1:1,X=120+s*(W-rd(0,9));return`M${f(X)} ${f(rd(64,90))}q${s*3} 8 ${s*2} ${f(rd(8,16))}`},.8);break;
 case'chom':ben=1;truoc=`M${l+20} 80Q${l+18} 56 120 50Q${r-18} 56 ${r-20} 80Q120 68 ${l+20} 80z`;st=`<path d="${cham(200,l+18,r-18,50,82)}" stroke="#000" stroke-opacity=".6" stroke-width="1.8" stroke-linecap="round"/>`;break;
 case'dai':sau=`M${l-9} 166C${l-22} 92 ${l-4} 33 120 33C${r+4} 33 ${r+22} 92 ${r+9} 166Q${r+2} 176 ${r-12} 164L${l+12} 164Q${l-2} 176 ${l-9} 166z`;sst=soi(150,()=>{const s=rd()<.5?-1:1,X=120+s*rd(W-8,W+16);return`M${f(120+s*W*.7)} ${f(rd(40,80))}C${f(X+s*8)} 90 ${f(X-s*6)} 130 ${f(X+rd(-4,4))} ${f(rd(140,172))}`});
 truoc=`M${l-4} 130C${l-14} 66 ${l+2} 37 120 37C${r-2} 37 ${r+14} 66 ${r+4} 130Q${r+2} 104 ${r-10} 84Q134 74 121 52Q106 74 ${l+10} 84Q${l-2} 104 ${l-4} 130z`;st=soi(130,()=>{const s=rd()<.5?-1:1,X=120+s*rd(6,W+5);return`M${f(120+s*rd(0,3))} ${f(rd(38,54))}Q${f(120+(X-120)*.75)} ${f(rd(44,62))} ${f(X)} ${f(62+Math.abs(X-120)*.9+rd(-6,24))}`});break;
 case'bui':sau='M100 30C96 8 144 8 140 30C144 44 98 46 100 30z';sst=soi(40,()=>`M${f(rd(101,112))} ${f(rd(18,38))}Q120 ${f(rd(8,28))} ${f(rd(128,139))} ${f(rd(18,38))}`);truoc=cap(40,72);st=soi(140,()=>{const X=rd(l-3,r+3);return`M${f(X)} ${f(66+Math.pow(Math.abs(X-120)/W,2)*34+rd(-3,14))}Q${f(120+(X-120)*.8)} ${f(rd(46,58))} ${f(120+(X-120)*.2)} ${f(rd(36,44))}`});break;
 case'duoi':sau=`M${r-18} 46C${r+34} 44 ${r+30} 110 ${r+26} 140C${r+24} 170 ${r+12} 186 ${r-2} 196C${r+8} 160 ${r+6} 110 ${r-10} 82z`;sst=soi(60,()=>{const v=rd(0,16);return`M${f(r-14+v*.4)} ${f(50+v)}C${f(r+28-v)} ${f(60+v)} ${f(r+26-v)} 130 ${f(r+4+rd(-3,12))} ${f(rd(160,194))}`});truoc=cap(41,70);st=soi(140,()=>{const X=rd(l-3,r+3);return`M${f(X)} ${f(68+Math.pow(Math.abs(X-120)/W,2)*34+rd(-3,14))}Q${f(X+8)} ${f(rd(48,60))} ${f(r-12-rd(0,14))} ${f(rd(46,60))}`});break;
 case'loxo':sau=`M${l-4} 150L${l-4} 60Q120 24 ${r+4} 60L${r+4} 150L${r-4} 100L${l+4} 100z`;sst=Array.from({length:22},(_,i)=>{const s=i%2?-1:1,X=120+s*(W-6+(i>>1)*2.2),c=soiMau(i);return`<path d="M${f(X-s*6)} 64q${s*8} 14 ${s*4} 28t${s*1} 28t${s*2} 28t${-s*2} ${f(rd(18,34))}" stroke="${c}" stroke-width="6.5" stroke-linecap="round"/><path d="M${f(X-s*6)} 64q${s*8} 14 ${s*4} 28t${s*1} 28t${s*2} 28t${-s*2} 20" stroke="#000" stroke-opacity=".5" stroke-width="6.5" stroke-dasharray="1.4 4"/>`}).join('');truoc=cap(40,69);st=soi(130,()=>{const X=rd(l-3,r+3);return`M${f(X)} ${f(68+Math.pow(Math.abs(X-120)/W,2)*34+rd(-3,14))}Q${f(120+(X-120)*.85)} 54 ${f(120+(X-120)*.45)} ${f(rd(40,48))}`},1,1.5)}
 function soiMau(i){return i%3?h1:h2+'cc'}
 // ---- râu ----
 const vr=`M${l} 108Q${l+2} 138 ${120-J} 160Q${f(120-J+5)} ${L-8} ${f(120-C)} ${L}Q120 ${L+5} ${f(120+C)} ${L}Q${f(120+J-5)} ${L-8} ${120+J} 160Q${r-2} 138 ${r} 108Q${r-5} 130 ${r-13} 140Q142 143 136 146Q120 140 104 146Q98 143 ${l+13} 140Q${l+5} 130 ${l} 108z`,
  vde=`M101 152Q104 144 120 146.500Q136 144 139 152Q130 149 120 150.500Q110 149 101 152zM109 ${L-17}Q120 ${L-20} 131 ${L-17}Q133 ${L-4} 120 ${L+4}Q107 ${L-4} 109 ${L-17}z`,
  loR=`M102 157Q120 ${149-lf*.2} 138 157Q132 ${163+lf} 120 ${164+lf}Q108 ${163+lf} 102 157z`,
  lr=(n,w=1,y1=L+4)=>Array.from({length:n},()=>{const X=rd(l,r),Y=rd(112,y1);return`M${f(X)} ${f(Y)}l${f((X-120)*.03+rd(-1,1))} ${f(rd(2,5)*w)}`}).join('');
 let R='';if(rau!=='-'){const v=rau==='de'?vde:vr,o={ram:.86,ron:.42,lun:.2,de:.8}[rau],n={ram:700,ron:560,lun:480,de:420}[rau];R=`<clipPath id="${u}r"><path d="${v}"/></clipPath><path d="${v}" fill="${h1}" opacity="${o}" filter="url(#${u}n)"/><g clip-path="url(#${u}r)" stroke-linecap="round"><path d="${lr(n,rau==='lun'?.38:rau==='ron'?.6:.9)}" stroke="${h1}" stroke-width="${rau==='lun'?.6:.75}" opacity="${rau==='lun'?.55:.75}"/>${rau==='lun'?'':`<path d="${lr(n>>2)}" stroke="${h2}" stroke-width=".8" opacity=".55"/>`}</g>${rau==='ram'||rau==='ron'?`<path d="${loR}" fill="${da}" opacity=".9" filter="url(#${u}n)"/>`:''}`}
 // ---- mắt, mũi, miệng ----
 const mh={t:7.6,v:6.5,h:5}[mt],mw=12,mi=co('x')?['#4f86b8','#1f4a75']:co('l')?['#7c9a5a','#3f5a2e']:dam?['#4a2a18','#1c0e08']:['#6b4226','#2a160c'];
 const mt1=s=>{const X=120+s*19.5,y=114,o=X+s*mw,i=X-s*mw,yo=y-xe*1.2,d=`M${i} ${y+1.5}Q${f(X-s*2)} ${f(y-mh*1.75)} ${o} ${yo}Q${f(X+s*1)} ${f(y+mh*1.15)} ${i} ${y+1.5}z`,k=u+(s>0?'p':'t');
  return`<ellipse cx="${X}" cy="${y-1}" rx="15" ry="9.500" fill="${toi}" opacity=".32" filter="url(#${u}m)"/><clipPath id="${k}"><path d="${d}"/></clipPath><path d="${d}" fill="#f6f1ec"/><g clip-path="url(#${k})"><circle cx="${X}" cy="${y-.8}" r="6.200" fill="${mi[1]}"/><circle cx="${X}" cy="${y-.4}" r="5" fill="${mi[0]}"/><circle cx="${X}" cy="${y-.6}" r="2.700" fill="#0c0808"/><path d="M${X-14} ${y-9}h28v7q-14-4-28 0z" fill="#000" opacity=".22"/><circle cx="${X-1.8}" cy="${y-2.6}" r="1.300" fill="#fff"/><circle cx="${X+1.7}" cy="${y+1.4}" r=".7" fill="#fff" opacity=".7"/></g><path d="M${i} ${y+1.5}Q${f(X-s*2)} ${f(y-mh*1.75)} ${o} ${yo}" fill="none" stroke="#21130e" stroke-width="${nu?2.6:1.8}" stroke-linecap="round"/>${nu?`<path d="M${o} ${yo}l${s*3.5}-3M${f(X+s*7)} ${f(yo-4)}l${s*2.6}-3.200M${f(X+s*2)} ${f(y-mh*1.05)}l${s*1.2}-3" stroke="#21130e" stroke-width="1.400" stroke-linecap="round"/>`:''}<path d="M${i+s*1.5} ${y+2.5}Q${X} ${f(y+mh*1.2)} ${o-s} ${yo+1}" fill="none" stroke="${toi}" stroke-width=".9" opacity=".9"/>${mt==='h'&&xe>0?'':`<path d="M${i+s*2} ${f(y-mh*.75)}Q${X} ${f(y-mh*1.95)} ${o+s} ${yo-2.5}" fill="none" stroke="${toi}" stroke-width="1.100" opacity=".85"/>`}<path d="M${i+s*3} ${y+9}Q${X+s*2} ${y+13} ${o-s} ${y+7}" fill="none" stroke="${toi}" stroke-width="1" opacity="${.25+tu*.15}"/>${tu>1?`<path d="M${o+s*3} ${y-1}l${s*5}-2M${o+s*3} ${y+2}l${s*5} 1" stroke="${toi}" stroke-width=".8" opacity=".6"/>`:''}`};
 const may=s=>{const i=120+s*8.5,o=120+s*35,y=101-(mt==='t'?1:0),p=`M${i} ${y+1}Q${120+s*20} ${f(y-5-bd*.55)} ${o} ${f(y-1-xe)}Q${120+s*21} ${f(y-3+bd*.35)} ${i+s} ${f(y+bd*.75)}z`;return`<path d="${p}" fill="${m==='v'?'#a07a3c':h1}" opacity="${m==='v'?.75:.82}"/>`+Array.from({length:18},(_,j)=>{const v=j/18,X=i+(o-i)*v;return`<path d="M${f(X)} ${f(y+2-Math.sin(v*2.8)*4.5)}l${f(s*(1.5+v*3))} ${f(-3.4+v*3.6)}" stroke="${m==='v'?'#8a6631':h1}" stroke-width="1" opacity=".8" stroke-linecap="round"/>`}).join('')};
 const nm=141,n1=nw,mui=`<path d="M${120-5} 108Q${120-3} 126 ${120-n1*.7} ${nm-6}M125 108Q123 126 ${f(120+n1*.7)} ${nm-6}" fill="none" stroke="${toi}" stroke-width="3" opacity=".3" filter="url(#${u}n)"/><path d="M126 104Q132 124 ${f(120+n1+1)} ${nm}L124 ${nm-4}Q125 120 126 104z" fill="${toi}" opacity=".3" filter="url(#${u}n)"/><path d="M${f(120-n1*.55)} ${nm+3}Q120 ${nm+7} ${f(120+n1*.55)} ${nm+3}" fill="none" stroke="${toi}" stroke-width="4" opacity=".5" filter="url(#${u}n)"/><path d="M${f(120-n1*.6)} ${nm-7}Q${f(120-n1-2)} ${nm-5} ${120-n1} ${nm}Q${f(120-n1+2)} ${nm+3} ${f(120-n1*.45)} ${nm+1}M${f(120+n1*.6)} ${nm-7}Q${f(120+n1+2)} ${nm-5} ${120+n1} ${nm}Q${f(120+n1-2)} ${nm+3} ${f(120+n1*.45)} ${nm+1}M${f(120-n1*.4)} ${nm+2}Q120 ${nm+5} ${f(120+n1*.4)} ${nm+2}" fill="none" stroke="${toi}" stroke-width="1.500" stroke-linecap="round"/><path d="M${f(120-n1*.62)} ${nm+1}q${f(n1*.2)}-2.600 ${f(n1*.42)} .6zM${f(120+n1*.62)} ${nm+1}q${f(-n1*.2)}-2.600 ${f(-n1*.42)} .6z" fill="#2a120a" opacity=".8"/><ellipse cx="118.500" cy="${nm-6}" rx="3" ry="3.500" fill="${sang}" opacity=".75" filter="url(#${u}n)"/><path d="M118 106V${nm-12}" stroke="${sang}" stroke-width="3.500" opacity=".5" filter="url(#${u}n)"/>`;
 const mo1=nu?'#c0605a':['','#cf9180','#bf7f66','#a8684c','#7f4a3a','#5f3429'][a],mo2=nu?'#d47c74':['','#dea594','#d09278','#bb7b60','#9c6353','#85503f'][a];
 const mieng=co('c')?`<path d="M99 154Q109 ${151-lf*.3} 120 153Q131 ${151-lf*.3} 141 154Q136 ${168+lf*.4} 120 ${169+lf*.4}Q104 ${168+lf*.4} 99 154z" fill="#4a1716"/><path d="M102 155Q120 158 138 155Q133 164.500 120 165Q107 164.500 102 155z" fill="#fbf7f1"/><path d="M108 156v6.500M114 156.500v8M120 157v8M126 156.500v8M132 156v6.500" stroke="#b9a99c" stroke-width=".5" opacity=".7"/><path d="M98 153.500Q110 ${150-lf} 117 ${152-lf*.6}Q120 ${153-lf*.5} 123 ${152-lf*.6}Q130 ${150-lf} 142 153.500Q130 155 120 156Q110 155 98 153.500z" fill="${mo1}"/><path d="M103 162Q120 ${168+lf*.2} 137 162Q132 ${168+lf} 120 ${169+lf}Q108 ${168+lf} 103 162z" fill="${mo2}"/><path d="M112 ${167.5+lf*.4}q8 1.500 16 0" stroke="#fff" stroke-width="1.300" opacity=".35" stroke-linecap="round" fill="none"/><path d="M${120-nw-6} 141Q${120-nw-15} 149 95 158M${120+nw+6} 141Q${120+nw+15} 149 145 158" fill="none" stroke="${toi}" stroke-width="1.600" opacity=".65" stroke-linecap="round"/>`
  :`<path d="M102 155Q112 ${153.5-lf*.6} 117 ${154.5-lf*.55}Q120 ${156-lf*.5} 123 ${154.5-lf*.55}Q128 ${153.5-lf*.6} 138 155Q120 160.500 102 155z" fill="${mo1}"/><path d="M103.500 156Q120 160.500 136.500 156Q131 ${161+lf*.75} 120 ${162+lf*.75}Q109 ${161+lf*.75} 103.500 156z" fill="${mo2}"/><path d="M100.500 154Q110 158.500 120 158.200Q130 158.500 139.500 154" fill="none" stroke="#4a1d18" stroke-width="1.400" stroke-linecap="round" opacity=".85"/><path d="M113 ${160+lf*.3}q7 1.200 14 0" stroke="#fff" stroke-width="1.300" opacity=".3" stroke-linecap="round" fill="none"/>${tu?`<path d="M${120-nw-5} 143Q${120-nw-11} 149 97 155M${120+nw+5} 143Q${120+nw+11} 149 143 155" fill="none" stroke="${toi}" stroke-width="1.200" opacity="${.25+tu*.15}" stroke-linecap="round"/>`:''}`;
 const tai=s=>{const X=120+s*(W+3);return`<path d="M${X-s*4} 104C${X+s*2} 96 ${X+s*8} 102 ${X+s*7} 112C${X+s*6} 122 ${X+s*2} 131 ${X-s*4} 128z" fill="${s>0?toi:da}"/><path d="M${X+s*1} 105Q${X+s*5} 107 ${X+s*3.5} 115Q${X+s*2} 122 ${X-s*1} 122" fill="none" stroke="${toi}" stroke-width="1.600" opacity=".8"/>${co('k')?`<circle cx="${X}" cy="128" r="2" fill="#fff" stroke="#8aa" stroke-width=".6"/>`:''}`};
 const than='M8 240C10 212 34 204 84 192Q120 214 156 192C206 204 230 212 232 240z',den=Array.from({length:16},()=>`<circle cx="${f(rd(0,240))}" cy="${f(rd(8,90))}" r="${f(rd(4,13))}" fill="${rd()<.5?'#fff6cf':'#bfe3ff'}" opacity="${f(rd(.12,.4))}"/>`).join('');
 const hoa=k[0]==='s'?[30,66,102,138,174,210].map(X=>`<path d="M${X-9} 180h18v60h-18z"/>`).join(''):k[0]==='o'?Array.from({length:60},(_,i)=>{const c=i%15,d=i/15|0;return(c+d)%2?'':`<path d="M${c*16} ${180+d*16}h16v16h-16z"/>`}).join(''):'';
 return`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 240 240"><defs><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23426e"/><stop offset=".5" stop-color="#4f7fae"/><stop offset=".62" stop-color="#4d9350"/><stop offset="1" stop-color="#2d6b36"/></linearGradient><radialGradient id="${u}d" gradientUnits="userSpaceOnUse" cx="104" cy="100" r="92"><stop offset="0" stop-color="${sang}"/><stop offset=".45" stop-color="${da}"/><stop offset="1" stop-color="${toi}"/></radialGradient><linearGradient id="${u}h" gradientUnits="userSpaceOnUse" x1="80" y1="30" x2="160" y2="120"><stop offset="0" stop-color="${h2}"/><stop offset=".4" stop-color="${h1}"/><stop offset="1" stop-color="${h1}"/></linearGradient><linearGradient id="${u}b" gradientUnits="userSpaceOnUse" x1="0" y1="66" x2="0" y2="118"><stop offset="0" stop-color="${h1}" stop-opacity=".85"/><stop offset="1" stop-color="${h1}" stop-opacity=".12"/></linearGradient><filter id="${u}n" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.300"/></filter><filter id="${u}m" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter><clipPath id="${u}f"><path d="${mat}"/></clipPath><clipPath id="${u}a"><path d="${than}"/></clipPath>${truoc?`<clipPath id="${u}c"><path d="${truoc}"/></clipPath>`:''}${sau?`<clipPath id="${u}s"><path d="${sau}"/></clipPath>`:''}</defs>
<rect width="240" height="240" fill="url(#${u}g)"/><g filter="url(#${u}n)">${den}</g>${sau?`<path d="${sau}" fill="${h1}"/><g fill="none" ${t==='loxo'?'':`clip-path="url(#${u}s)"`}>${sst}</g>`:''}
<path d="M94 160L92 196Q120 226 148 196L146 160z" fill="${da}"/><path d="M94 166Q120 ${L+26} 146 166L148 196Q134 206 120 208Q104 206 92 196z" fill="${toi}" opacity=".75" filter="url(#${u}n)"/><path d="M103 196l10 12M137 196l-10 12" stroke="${toi}" stroke-width="2" opacity=".6"/>
<path d="${than}" fill="${ao}"/><g clip-path="url(#${u}a)"><g fill="${k.slice(1)}">${hoa}</g><g filter="url(#${u}m)"><path d="M150 196Q200 206 240 240H176z" fill="#000" opacity=".2"/><path d="M40 208Q60 216 62 240H30zM100 214Q110 226 104 240h14z" fill="#000" opacity=".14"/><path d="M56 204Q84 208 92 226" stroke="#fff" stroke-width="6" opacity=".22" fill="none"/></g><path d="M44 206Q54 222 52 240M196 206Q186 222 188 240" stroke="#000" stroke-width="1.500" opacity=".25" fill="none"/></g><path d="M86 191Q120 222 154 191" fill="none" stroke="${vien}" stroke-width="7"/><path d="M89 189Q120 215 151 189" fill="none" stroke="#000" stroke-width="1.500" opacity=".3"/>
${tai(-1)}${tai(1)}<path d="${mat}" fill="url(#${u}d)"/><g clip-path="url(#${u}f)"><g filter="url(#${u}m)"><path d="M${r+4} 90Q${r-8} 130 ${120+J-4} 164L${120+C} ${L+6}L${r+10} ${L}z" fill="${toi}" opacity=".55"/><path d="M${l-4} 118Q${l+10} 140 ${120-J+4} 166L${l-6} 176z" fill="${toi}" opacity=".35"/><path d="M${l} 78Q120 52 ${r} 78V60H${l}z" fill="${toi}" opacity=".5"/><path d="M104 ${167+lf*.6}Q120 ${171+lf*.6} 136 ${167+lf*.6}" stroke="${toi}" stroke-width="5" opacity=".6" fill="none"/><ellipse cx="93" cy="131" rx="11" ry="6" fill="${sang}" opacity=".6"/><ellipse cx="145" cy="131" rx="9" ry="5" fill="${sang}" opacity=".35"/><ellipse cx="111" cy="86" rx="22" ry="8" fill="${sang}" opacity=".45"/><ellipse cx="119" cy="${L-8}" rx="9" ry="4" fill="${sang}" opacity=".4"/><circle cx="90" cy="138" r="9" fill="#d9573f" opacity="${dam?.1:.2}"/><circle cx="150" cy="138" r="9" fill="#d9573f" opacity="${dam?.08:.16}"/></g>${co('h')?`<path d="${cham(46,88,152,124,140)}" stroke="#a8592c" stroke-width="1.500" stroke-linecap="round" opacity=".55"/>`:''}${tu>1?`<path d="M100 84Q120 80 140 84M103 90Q120 87 137 90" stroke="${toi}" stroke-width="1" fill="none" opacity=".45"/>`:''}</g>
${R}${mt1(-1)}${mt1(1)}${may(-1)}${may(1)}${mui}${mieng}
${ben?`<path d="${mong}" fill="url(#${u}b)"/>`:''}${truoc?`<path d="${truoc}" fill="#000" opacity=".25" transform="translate(0 2.500)" filter="url(#${u}n)" clip-path="url(#${u}f)"/><path d="${truoc}" fill="url(#${u}h)" opacity="${mo}"/><g clip-path="url(#${u}c)" fill="none" stroke-linecap="round">${st}</g>`:''}
${t==='troc'||t==='hoi'||t==='chom'?`<ellipse cx="102" cy="62" rx="14" ry="6" fill="#fff" opacity=".35" filter="url(#${u}n)" transform="rotate(-18 102 62)"/>`:''}${co('b')?`<path d="M${l-1} 84Q120 58 ${r+1} 84" fill="none" stroke="${nu?'#ee5f9c':'#f2f2f2'}" stroke-width="6.500"/><path d="M${l-1} 87Q120 61 ${r+1} 87" fill="none" stroke="#000" stroke-width="1.200" opacity=".3"/>`:''}</svg>`};
BHC.MAT.co=n=>!!P[n];
})();
