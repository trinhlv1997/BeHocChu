// Hình cầu thủ kiểu huy hiệu (viền đậm, màu phẳng) vẽ bằng SVG. BHC.MAT(tên, mã nước) ra hình; bỏ mã nước thì mặc áo bí mật.
// Mỗi người: da(1 sáng … 5 nâu đậm) tóc màu-tóc râu thêm | nửa-rộng-má nửa-rộng-hàm cằm mắt(t to, v vừa, h hẹp) xếch mũi môi lông-mày tuổi(0–3) | dáng nét-mặt
// thêm: b băng đô, c cười tươi, x mắt xanh, l mắt xanh lá, n nữ, h tàn nhang, k khuyên tai. Nét mặt: c cười, o hò reo, w nháy mắt, - mỉm cười
(()=>{
const DA=[0,'#fbdcc0','#f3c69c','#dca677','#a9714a','#7d5136'],DD=[0,'#e9b896','#d9a273','#bd8455','#875433','#5f3a25'],
 TOC={d:['#2a262d','#6d6675'],n:['#5a3826','#2b1a12'],s:['#94683f','#4a3019'],v:['#f2cf63','#a97c22'],c:['#d97f3c','#8a4716'],x:['#8d867e','#4b4641']};
const P=Object.fromEntries(`Nguyễn Quang Hải:2 vuot d - c|43 33 184 h 1 9 5 4 0|bong c
Nguyễn Công Phượng:2 song d - -|42 31 186 v 1 9 6 5 0|dam o
Đặng Văn Lâm:1 re n lun -|42 33 190 v 0 8 5 5 0|gang -
Nguyễn Tiến Linh:2 vuot d - -|42 32 188 h 1 9 5 4 0|khoanh -
Nguyễn Xuân Son:4 cua d ron c|43 36 188 v 0 11 7 4 1|dang c
Quế Ngọc Hải:3 ngan d - -|43 35 187 h 1 10 6 5 1|khoanh -
Đoàn Văn Hậu:2 mai d - -|41 32 189 h 1 9 6 4 0|like -
Huỳnh Như:3 bob d - nc|42 32 183 v 1 9 6 3 0|tim c
Lê Công Vinh:2 nhon d - -|42 32 187 h 1 9 5 4 1|chi -
Nguyễn Hồng Sơn:3 re d - c|43 34 185 h 0 10 5 4 2|bong c
Lionel Messi:1 re n ram -|42 34 186 v -1 9 4 5 1|chi -
Cristiano Ronaldo:3 vuot d - -|42 34 190 v 1 8 5 5 1|dang o
Neymar:3 mao n ron ck|41 32 187 v 0 9 6 4 1|vay w
Kylian Mbappé:4 cua d - c|42 32 187 t 0 11 7 4 0|khoanh c
Son Heung-min:1 mai d - c|43 33 185 h 1 9 5 5 0|anh c
Erling Haaland:1 bui v - bx|42 35 192 h 0 9 6 3 0|dam o
Mohamed Salah:3 bong d ram c|42 32 188 t 0 10 5 6 1|bong c
Luka Modrić:1 dai s lun b|38 28 189 h -1 9 4 4 2|like -
Harry Kane:1 re s lun x|41 35 192 h -1 8 4 4 1|dam o
Jude Bellingham:4 xoan d - -|42 33 188 v 0 10 6 5 0|dang -
Lamine Yamal:4 xoan d - c|41 30 186 t 0 10 6 5 0|like c
Kevin De Bruyne:1 ngan c - hx|43 34 186 v -1 8 4 3 1|tim c
Robert Lewandowski:1 re n - x|42 35 190 v 0 9 4 5 1|cham -
Virgil van Dijk:4 bui d ram -|43 35 191 v 0 10 6 5 1|khoanh -
Manuel Neuer:1 re v - x|43 36 190 h 0 9 4 3 1|gang -
Thibaut Courtois:1 vuot n lun -|40 32 192 v -1 9 5 5 0|gang o
Gianluigi Buffon:2 dai n de b|42 35 190 v 0 9 5 5 2|gang o
Vinícius Júnior:5 xoan d - c|41 31 186 v 0 12 7 4 0|dam o
Antoine Griezmann:1 vuot s lun x|40 30 187 v 0 8 5 4 1|vay c
N'Golo Kanté:5 troc d - c|42 33 185 v 0 12 7 3 1|like c
Luis Suárez:2 ngan d - c|42 35 187 v 0 9 5 5 1|chi c
Sadio Mané:5 mao d - c|41 32 187 v 0 12 7 3 1|cham c
Chanathip Songkrasin:3 mai d - c|43 33 184 h 1 10 6 4 0|bong c
Mitoma Kaoru:1 mai n - -|40 30 188 h 1 8 5 4 0|like -
Achraf Hakimi:3 xoan d ron -|41 32 188 v 0 9 6 5 0|khoanh -
Alex Morgan:1 duoi s - bnx|40 29 187 t 0 7 6 3 0|like c
Marta:3 duoi d - nc|41 31 188 v 0 9 6 4 1|chi o
Pelé:5 tron d - c|43 34 186 v 0 12 7 4 1|dam c
Diego Maradona:3 bong d - -|44 37 185 v 0 10 5 6 1|bong -
Zinédine Zidane:2 hoi n - l|42 34 191 h 0 10 4 5 2|khoanh -
David Beckham:1 nhon v lun xk|41 34 189 v 0 8 5 4 0|dang -
Ronaldinho:4 loxo d de bc|41 33 191 v 0 12 7 4 1|vay c
Ronaldo Nazário:4 chom d - c|44 36 186 v 0 11 7 4 0|mot c
Johan Cruyff:1 dai s - -|39 29 190 v 0 9 4 4 1|bong -
Franz Beckenbauer:1 song s - x|41 33 190 h 0 9 4 4 2|khoanh -
Miroslav Klose:1 ngan n - x|41 33 191 h 0 9 4 4 1|chi c
Andrés Iniesta:1 hoi n - -|41 32 187 v -1 9 4 4 1|dam -
Iker Casillas:2 re d lun -|42 34 188 v 0 9 5 6 1|gang -
Didier Drogba:5 loxo d de b|43 36 190 v 0 13 7 4 1|khoanh -
Samuel Eto'o:5 cua d - -|42 33 187 v 0 12 7 4 1|dang o
Zlatan Ibrahimović:2 bui d de -|42 35 194 h 0 12 5 6 2|dang -
Roberto Baggio:2 duoi n de l|40 32 189 v 0 9 5 5 1|bong -
Paolo Maldini:2 dai n - x|41 34 190 v 0 8 5 5 1|khoanh -
Eusébio:4 tron d - c|43 34 187 v 0 12 7 4 1|dam o
Tim Cahill:3 ngan d - -|43 36 188 v 0 10 6 6 1|quyen -
Gareth Bale:1 bui n - -|40 32 190 v -1 9 5 4 1|tim -
Park Ji-sung:2 ngan d - -|41 32 188 h 1 9 6 4 1|like -
Keylor Navas:3 vuot d lun -|42 34 188 v 0 10 5 5 1|gang o
James Rodríguez:2 vuot d - c|42 33 186 v 0 9 5 5 0|like c
Guillermo Ochoa:2 bong n - b|41 32 189 v 0 9 5 5 1|gang -`.split('\n').map(l=>{const i=l.indexOf(':');return[l.slice(0,i),l.slice(i+1).split('|').map(x=>x.split(' '))]}));
const f=v=>+v.toFixed(1),V='#17131a';let id=0;
BHC.MAT=(ten,q)=>{const [[a,t,m,rau,x],so,[dang,net]]=P[ten]||P['Miroslav Klose'],[w0,j0,c0]=so.map(Number),mt=so[3],xe=+so[4],mui=+so[5],moi=+so[6],may=+so[7],tu=+so[8],co=k=>x.includes(k),nu=co('n'),da=DA[a],dd=DD[a],[h1,h2]=TOC[m],u='hh'+(++id);
 const W=51+(w0-41.5)*1.6,J=36+(j0-33)*1.7-(nu?3:0),L=184+(c0-187.5)*1.5,l=120-W,r=120+W,C=J*.45,hg={khoanh:1,gang:0,dang:-1,cham:1,vay:-1,like:-1,dam:-1,mot:1,bong:-1}[dang]||0,dx=hg*6;
 const [ao,vien,k='']=(q?BHC.AO[q]:'#a89fca #5d5490').split(' ');
 const o=(d,fill,w=3.2,e='')=>`<path d="${d}" fill="${fill}" stroke="${V}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`,ne=(d,c=V,w=2.6,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"${e.includes('linecap')?'':' stroke-linecap="round"'}${e}/>`;
 // ---- tóc: sau, truoc, nét; ben = hai bên cạo mờ ----
 let sau='',truoc='',nt='',ben=0;const tr=(d,w)=>o(d,h1,w),nn=d=>ne(d,h2,2.4);
 const cap=(tp,ln)=>`M${l-3} 114C${l-11} ${tp+26} ${l+8} ${tp} 120 ${tp}C${r-8} ${tp} ${r+11} ${tp+26} ${r+3} 114L${r-7} 106Q${r-5} 90 ${r-15} ${ln}Q120 ${ln-9} ${l+15} ${ln}Q${l+5} 90 ${l+7} 106z`;
 const so1=(rx,ry,cy,g0,g1,n,R)=>{let s='';for(let i=0;i<=n;i++){const g=(g0+(g1-g0)*i/n)*Math.PI/180,X=f(120+rx*Math.cos(g)),Y=f(cy+ry*Math.sin(g));s+=i?`A${R} ${R} 0 0 1 ${X} ${Y}`:`M${X} ${Y}`}return s};
 const xoay=(l0)=>l0.map(([X,Y,s=5])=>`M${X-s} ${Y}a${s} ${s} 0 1 1 ${s} ${s}`).join('');
 const bv=`M${l-2} 114C${l-6} 66 ${l+8} 46 120 46C${r-8} 46 ${r+6} 66 ${r+2} 114L${r-8} 108Q${r-6} 90 ${r-14} 80L${l+14} 80Q${l+6} 90 ${l+8} 108z`;
 switch(t){
 case'ngan':truoc=tr(cap(38,79));nt=nn(`M${l+14} 66Q${l+26} 50 112 47M100 66Q112 54 134 52M130 68Q146 58 ${r-16} 60M${r-12} 76Q${r-4} 82 ${r-3} 92`);break;
 case'cua':truoc=o(bv,h1);nt=nn(`M${l+16} 68h.1M${l+30} 60h.1M108 56h.1M124 60h.1M140 56h.1M${r-20} 66h.1M${l+42} 70h.1M132 70h.1`);break;
 case'tron':truoc=tr(cap(30,78));nt=nn(xoay([[l+18,64],[l+38,48],[118,58],[140,46],[r-18,62]]));break;
 case'vuot':ben=1;truoc=tr(`M${l+3} 88C${l-8} 62 ${l+4} 44 ${l+20} 42C${l+34} 22 112 20 126 28C142 18 ${r-8} 24 ${r-4} 40C${r+12} 52 ${r+6} 74 ${r-3} 88Q${r-10} 77 ${r-24} 75Q122 64 ${l+20} 79Q${l+8} 80 ${l+3} 88z`);nt=nn(`M${l+14} 70Q${l+18} 50 104 40M${l+36} 68Q108 48 132 40M126 66Q138 48 ${r-10} 46M${r-24} 70Q${r-12} 62 ${r-4} 62`);break;
 case'nhon':ben=1;truoc=tr(`M${l+3} 88C${l-4} 72 ${l+2} 62 ${l+4} 56L${l-4} 42L${l+16} 44L${l+16} 22L${l+36} 36L112 12L${l+66} 33L146 16L148 36L${r+1} 26L${r-5} 48L${r+8} 52C${r+6} 68 ${r+4} 78 ${r-3} 88Q${r-10} 78 ${r-20} 76Q120 66 ${l+20} 77Q${l+8} 80 ${l+3} 88z`);nt=nn(`M${l+20} 66L${l+18} 48M104 62L108 38M128 62L136 40M${r-20} 66L${r-12} 48`);break;
 case'mao':ben=1;truoc=tr(`M82 82C68 52 82 22 116 24C150 18 170 48 158 82Q120 66 82 82z`);nt=+a>3?nn(xoay([[100,58],[118,42],[138,56],[120,64,4]])):nn('M92 68Q92 46 108 34M110 66Q110 46 126 34M130 68Q134 50 144 40');break;
 case're':truoc=tr(`M${l-3} 114C${l-12} 62 ${l+8} 38 108 38C${r-6} 26 ${r+14} 62 ${r+3} 114L${r-7} 106Q${r-5} 88 ${r-14} 80Q132 82 94 60Q88 76 ${l+13} 84Q${l+5} 92 ${l+7} 106z`);nt=nn(`M94 60Q100 48 112 44M108 66Q126 50 146 50M128 74Q146 62 ${r-8} 66M${l+6} 82Q${l+14} 66 ${l+28} 60`);break;
 case'mai':truoc=tr(`M${l-6} 120C${l-18} 58 ${l+4} 32 120 32C${r-4} 32 ${r+18} 58 ${r+6} 120L${r-5} 100L${r-16} 104L${r-22} 90L${r-36} 102L${r-46} 88L112 101L${l+34} 88L${l+24} 102L${l+15} 91L${l+5} 102z`);nt=nn(`M118 40Q94 52 ${l+24} 78M124 42Q120 60 114 78M130 42Q150 56 ${r-24} 78M${l+2} 88Q${l+2} 68 ${l+14} 56`);break;
 case'bob':sau=tr(`M${l-9} 172C${l-26} 80 ${l-6} 28 120 28C${r+6} 28 ${r+26} 80 ${r+9} 172Q${r-2} 184 ${r-14} 172L${l+14} 172Q${l+2} 184 ${l-9} 172z`);truoc=tr(`M${l-5} 126C${l-14} 60 ${l+6} 34 108 34C${r-4} 26 ${r+16} 60 ${r+5} 126Q${r} 96 ${r-13} 82Q132 80 98 58Q90 80 ${l+12} 90Q${l+3} 104 ${l-5} 126z`);nt=nn(`M98 58Q102 46 114 40M114 64Q134 50 150 54M136 74Q152 66 ${r-4} 78M${l+4} 88Q${l+12} 68 ${l+28} 58`);break;
 case'song':truoc=tr(`M${l-4} 118C${l-18} 104 ${l-14} 88 ${l-9} 78C${l-16} 58 ${l} 44 ${l+14} 42C${l+26} 22 112 26 122 32C142 18 ${r-12} 30 ${r-6} 44C${r+16} 50 ${r+14} 74 ${r+9} 82C${r+18} 96 ${r+12} 110 ${r+4} 118Q${r+1} 100 ${r-10} 86Q${r-18} 96 ${r-28} 80Q132 94 118 76Q104 94 92 80Q${l+14} 96 ${l+8} 88Q${l} 102 ${l-4} 118z`);nt=nn(`M${l+8} 68q8-16 22-16M104 62q2-18 18-20M130 66q12-14 26-12M${r-10} 74q8-2 10-8`);break;
 case'xoan':ben=1;truoc=tr(so1(W+3,44,82,184,356,8,13)+`Q${r-12} 74 ${r-18} 78A11 11 0 0 1 138 74A11 11 0 0 1 118 72A11 11 0 0 1 98 75A11 11 0 0 1 ${l+16} 79Q${l+8} 74 ${f(120-(W+3)*.998)} 79z`);nt=nn(xoay([[l+16,62],[l+32,50],[110,60],[122,46],[140,58],[r-18,60]]));break;
 case'bong':sau=tr(so1(W+26,64,92,140,400,15,17)+'z');truoc=tr(so1(W+4,44,82,184,356,8,13)+`Q${r-10} 78 ${r-16} 82A12 12 0 0 1 138 76A12 12 0 0 1 116 73A12 12 0 0 1 96 77A12 12 0 0 1 ${l+14} 84Q${l+6} 80 ${f(120-(W+4)*.998)} 79z`,2.4);nt=nn(xoay([[l-12,74,6],[l-10,104,6],[l+6,50,6],[r+12,76,6],[r+10,106,6],[r-6,50,6],[l+24,60],[108,50],[128,58],[r-22,58],[118,38,6]]));break;
 case'troc':nt=`<path d="${bv}" fill="${h1}" opacity=".16" clip-path="url(#${u}m)"/>`+ne(`M${l+18} 74Q${l+24} 60 104 56`,'#fff',5,' opacity=".6"');break;
 case'hoi':truoc=tr(`M${l-3} 116C${l-9} 88 ${l-1} 72 ${l+8} 62Q${l+17} 78 ${l+9} 92L${l+7} 108z`)+tr(`M${r+3} 116C${r+9} 88 ${r+1} 72 ${r-8} 62Q${r-17} 78 ${r-9} 92L${r-7} 108z`);nt=ne(`M${l+22} 70Q${l+28} 58 108 54`,'#fff',5,' opacity=".6"');break;
 case'chom':ben=1;truoc=tr(`M96 84Q90 54 120 50Q150 54 144 84Q120 72 96 84z`);break;
 case'dai':sau=tr(`M${l-13} 180C${l-28} 92 ${l-6} 28 120 28C${r+6} 28 ${r+28} 92 ${r+13} 180Q${r+2} 194 ${r-16} 182L${l+16} 182Q${l-2} 194 ${l-13} 180z`);truoc=tr(`M${l-6} 138C${l-16} 62 ${l+4} 34 120 34C${r-4} 34 ${r+16} 62 ${r+6} 138Q${r+2} 104 ${r-12} 86Q132 78 121 54Q108 78 ${l+12} 86Q${l-2} 104 ${l-6} 138z`);nt=nn(`M121 54V42M112 66Q${l+22} 70 ${l+6} 88M130 66Q${r-22} 70 ${r-6} 88M${l-8} 146v24M${r+8} 146v24`);break;
 case'bui':sau=o('M99 34C94 8 146 8 141 34C146 50 94 50 99 34z',h1)+nn('M108 34Q112 20 126 20M116 38Q128 36 132 26');truoc=tr(cap(38,76));nt=nn(`M${l+12} 72Q${l+22} 52 112 44M106 66Q112 54 118 44M134 66Q128 54 124 44M${r-12} 72Q${r-22} 52 130 44`);break;
 case'duoi':sau=tr(`M${r-16} 46C${r+36} 40 ${r+36} 110 ${r+28} 142C${r+26} 168 ${r+14} 184 ${r-4} 192C${r+8} 160 ${r+4} 110 ${r-10} 82z`)+nn(`M${r+4} 66Q${r+22} 96 ${r+14} 150`);truoc=tr(cap(36,77));nt=nn(`M${l+12} 74Q${l+26} 52 ${r-16} 52M108 68Q124 58 ${r-12} 60M136 70Q148 66 ${r-8} 70`);break;
 case'loxo':sau=Array.from({length:8},(_,i)=>{const s=i%2?-1:1,X=f(120+s*(W-2+(i>>1)*6)),d=`M${X-s*6} 66q${s*8} 26 ${s*3} 50t${s*2} ${48+(i*7)%16}`;return ne(d,V,15.5)+ne(d,h1,10)+ne(d,h2,8,' stroke-dasharray="1.8 9" stroke-linecap="butt"')}).join('');truoc=tr(cap(36,76));nt=nn(`M${l+14} 72Q${l+24} 52 112 44M106 66Q112 54 116 44M134 66Q130 54 126 44M${r-14} 72Q${r-24} 52 132 44`)}
 // ---- mặt ----
 const mat=`M${l} 100C${l-2} 40 ${r+2} 40 ${r} 100C${r+1} 128 ${120+J+6} 146 ${120+J} 162Q${f(120+J-6)} ${L-8} ${f(120+C)} ${L-1}Q120 ${L+4} ${f(120-C)} ${L-1}Q${f(120-J+6)} ${L-8} ${120-J} 162C${120-J-6} 146 ${l-1} 128 ${l} 100z`;
 const tai=(s,tren)=>{const X=120+s*(W+(tren?-3:3));return o(`M${X-s*4} 104C${X+s*3} 92 ${X+s*15} 97 ${X+s*13} 112C${X+s*11} 126 ${X+s*3} 134 ${X-s*4} 128`,da)+ne(`M${X+s*2} 106Q${X+s*9} 104 ${X+s*6} 114Q${X+s*4} 118 ${X+s*1} 118`,V,2)+(co('k')?`<circle cx="${X+s*4}" cy="131" r="4" fill="#fff" stroke="${V}" stroke-width="1.800"/>`:'')};
 const E=s=>{const X=120+dx+s*(hg?s===hg?19:22:21),y=113;if(net==='w'&&s>0)return ne(`M${X-8} ${y+1}Q${X} ${y-6} ${X+8} ${y+1}`,V,3);const R=mt==='t'?4.8:mt==='h'?3.5:4.2,ic=co('x')?'#2f78bd':co('l')?'#4d8a45':V;
  return`<ellipse cx="${X}" cy="${y}" rx="${R}" ry="${R+.8}" fill="${ic}"${ic===V?'':` stroke="${V}" stroke-width="1.800"`}/><circle cx="${X-1.2}" cy="${y-1.6}" r="1.200" fill="#fff"/>`+ne(`M${X-s*9} ${y-4}Q${X-s*1} ${f(y-(mt==='h'?7.5:11))} ${X+s*9} ${f(y-3.500-xe*1.5)}`,V,nu?3:2)+(nu?ne(`M${X+s*9} ${f(y-3.5-xe*1.5)}l${s*4.5}-4M${X+s*5} ${y-8}l${s*3}-5`,V,2.4):'')+(tu>0&&!nu?ne(`M${X-s*5} ${y+9}q${s*5} 3 ${s*9} 0`,V,1.4,' opacity=".55"'):'')};
 const B=s=>{const X=120+dx+s*(hg?s===hg?20:23:22);return ne(`M${X-s*11} ${net==='o'?95:97}Q${X} ${f(90-xe*.6)} ${X+s*12} ${f(96-xe*1.3)}`,m==='v'?'#a97c22':m==='d'?V:h2,1.6+may*.95-(nu?1.6:0))};
 const nx=120+dx*1.35,nz=mui*.72,nm=hg?`M${nx+hg*1} 112Q${nx+hg*6} 126 ${nx+hg*(nz+1.5)} 134Q${nx+hg*(nz+1)} 142 ${nx-hg*3} 140`:`M${nx-nz} 134Q${nx-nz-2} 140 ${nx-nz+3} 141Q${nx} 144 ${nx+nz-3} 141Q${nx+nz+2} 140 ${nx+nz} 134`;
 const X=120+dx,my=157,lp=['','#e79a86','#d98a70','#bf7355','#8f5541','#74412f'][a],mie=net==='o'?o(`M${X-15} ${my-3}Q${X} ${my-8} ${X+15} ${my-3}Q${X+15} ${my+17} ${X} ${my+18}Q${X-15} ${my+17} ${X-15} ${my-3}z`,'#5a1518',2.8)+`<path d="M${X-12} ${my-3}Q${X} ${my-6} ${X+12} ${my-3}l-1 4.500Q${X} ${my} ${X-11} ${my+1.5}z" fill="#fff"/><path d="M${X-8} ${my+13}Q${X} ${my+5} ${X+8} ${my+13}Q${X} ${my+18} ${X-8} ${my+13}z" fill="#e8737a"/>`
  :net==='c'||net==='w'?o(`M${X-17} ${my-3}Q${X} ${my+3} ${X+17} ${my-3}Q${X+12} ${my+12+moi*.3} ${X} ${my+12+moi*.3}Q${X-12} ${my+12+moi*.3} ${X-17} ${my-3}z`,'#fff',2.8)+ne(`M${X-13} ${my+5}Q${X} ${my+9} ${X+13} ${my+5}`,V,1.2)+ne(`M${X-20} ${my-6}l4 3M${X+20} ${my-6}l-4 3`,V,2)
  :rau==='ram'?o(`M${X-13} ${my-3}Q${X} ${my+1} ${X+13} ${my-3}Q${X} ${my+14} ${X-13} ${my-3}z`,lp,2.2)
  :(nu?`<path d="M${X-11} ${my}Q${X-4} ${my-5} ${X} ${my-3}Q${X+4} ${my-5} ${X+11} ${my}Q${X} ${my+11} ${X-11} ${my}z" fill="#d9565c" stroke="${V}" stroke-width="1.800"/>`:'')+ne(`M${X-14} ${my-2}Q${X} ${my+6} ${X+14} ${my-2}`,V,2.8)+(nu?'':ne(`M${X-5} ${my+9}Q${X} ${my+11} ${X+5} ${my+9}`,V,1.6));
 const vr=`M${l-1} 112Q${l+2} 144 ${120-J-1} 162Q${f(120-J+5)} ${L-6} ${f(120-C)} ${L+1}Q120 ${L+6} ${f(120+C)} ${L+1}Q${f(120+J-5)} ${L-6} ${120+J+1} 162Q${r-2} 144 ${r+1} 112Q${r-5} 130 ${r-14} 141Q${X+20} 146 ${X+15} 149Q${X} 143 ${X-15} 149Q${X-20} 146 ${l+14} 141Q${l+5} 130 ${l-1} 112z`;
 const R=rau==='ram'?o(vr,h1,2.8)+ne(`M${120-J+8} 166q3 8 9 12M${120+J-8} 166q-3 8-9 12M120 ${L-9}v5`,h2,2.2):rau==='ron'?`<path d="${vr}" fill="${h1}" opacity=".62"/>`:rau==='lun'?`<path d="${vr}" fill="${h1}" opacity=".2"/>`:rau==='de'?o(`M${X-17} 152Q${X-10} 144 ${X} 147Q${X+10} 144 ${X+17} 152Q${X} 149 ${X-17} 152z`,h1,1.8)+o(`M${X-9} ${L-13}Q${X} ${L-17} ${X+9} ${L-13}Q${X+10} ${L+3} ${X} ${L+6}Q${X-10} ${L+3} ${X-9} ${L-13}z`,h1,2):'';
 const dau=`<g transform="translate(120 142) scale(.8) rotate(${hg*3}) translate(-120 -186)">${sau}${hg<1?tai(1):''}${hg>-1?tai(-1):''}${o(mat,da,3.8)}<path d="M${r-3} 100C${r-2} 126 ${120+J+3} 146 ${120+J-3} 161Q${f(120+J-9)} ${L-9} ${f(120+C)} ${L-4}Q${r-14} 150 ${r-3} 100z" fill="${dd}" opacity=".55"/>${ben?`<path d="${bv}" fill="${h1}" opacity=".5" clip-path="url(#${u}m)"/>`:''}${R}${co('h')?ne(`M${X-28} 128h.1M${X-22} 133h.1M${X-30} 136h.1M${X+28} 128h.1M${X+22} 133h.1M${X+30} 136h.1`,'#c06f36',3):''}${E(-1)}${E(1)}${B(-1)}${B(1)}${ne(nm,V,2.6)}${mie}${tu>1?ne(`M${X-14} 84Q${X} 81 ${X+14} 84`,V,1.6,' opacity=".6"'):''}${rau==='-'&&!nu&&w0<42?ne(`M${X-28} 140q4 10 2 16`,V,1.6,' opacity=".6"'):''}${truoc}${nt}${co('b')?ne(`M${l-1} 88Q120 58 ${r+1} 88`,V,12,' stroke-linecap="butt"')+ne(`M${l} 88Q120 58 ${r} 88`,nu?'#f573ab':'#fff',7,' stroke-linecap="butt"'):''}${hg>0?tai(1,1):hg<0?tai(-1,1):''}</g>`;
 // ---- thân và tay ----
 const than='M76 158Q98 146 120 146Q142 146 164 158Q170 190 166 232L74 232Q70 190 76 158z',hoa=k[0]==='s'?[78,102,126,150].map(z=>`<path d="M${z} 140h12v96h-12z"/>`).join(''):k[0]==='o'?Array.from({length:42},(_,i)=>(i%7+(i/7|0))%2?'':`<path d="M${68+i%7*15} ${142+(i/7|0)*15}h15v15h-15z"/>`).join(''):'';
 const gg=dang==='gang'?'#ffe14d':da;
 const tay=(p,ban,g=0)=>{const [[ax,ay],[bx,by],[cx,cy]]=p,d=`M${ax} ${ay}L${bx} ${by}L${cx} ${cy}`,mx=ax+(bx-ax)*.62,my=ay+(by-ay)*.62,n=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/n,uy=(by-ay)/n,vx=-uy*14,vy=ux*14,ks=k?k.slice(1):0;
  return ne(d,V,24)+ne(d,da,17.500)+o(`M${f(mx+vx)} ${f(my+vy)}L${f(ax+vx)} ${f(ay+vy)}A14 14 0 0 1 ${f(ax-vx)} ${f(ay-vy)}L${f(mx-vx)} ${f(my-vy)}z`,ao,3)+(ks?ne(`M${ax} ${ay}L${f(mx-ux*2)} ${f(my-uy*2)}`,ks,7,' stroke-linecap="butt"'):'')+ne(`M${f(mx-ux*5+vx*.89)} ${f(my-uy*5+vy*.89)}L${f(mx-ux*5-vx*.89)} ${f(my-uy*5-vy*.89)}`,vien,4,' stroke-linecap="butt"')+(ban?`<g transform="translate(${cx} ${cy}) rotate(${g})">${ban}</g>`:'')};
 const ngon=(l0,c=da,w=7.5)=>l0.map(d=>ne(d,V,w+5.500)).join('')+l0.map(d=>ne(d,c,w)).join(''),
  nam=o('M-12-9Q-12-14-6-14L7-14Q13-14 13-8L13 6Q13 13 5 13L-6 13Q-12 13-12 6z',da)+ne('M-5-13v10M1.500-13v10M7.500-12.500v9.500M-12-2Q-4 4 5-1',V,2),
  xoe=ngon(['M-6-4L-15-15','M-3-6L-6-22','M3-6L4-23','M7-3L14-18','M8 4L18 0'])+`<circle r="10.500" fill="${da}"/>`+ne('M-6 5Q0 1 6 5',V,1.8),
  gt=`<g transform="scale(1.250)">${ngon(['M-6-4L-13-16','M-2-6L-4-21','M4-6L6-21','M8 4L17-2'],gg,8.5)}${o('M-10-5Q-12 12-8 14L9 14Q12 8 10-3',gg,2.8)}${ne('M-8 10h17',vien,4)}<path d="M-8-6Q0-11 9-5L9 6L-8 6z" fill="${gg}"/></g>`,
  tro=ngon(['M-4-8L-4-27'])+nam,cai=ngon(['M-6-8Q-10-16-7-25'],da,11)+o('M-12-8Q-12-13-7-13L8-13Q14-13 14-7L14 7Q14 13 8 13L-6 13Q-12 13-12 7z',da)+ne('M14-5H1M14 1H0M14 7H1M-6-11Q0-9 0-3',V,2),shaka=ngon(['M-9-6L-20-17','M9-6L17-20'])+nam;
 const ball=(X,Y,R=19)=>`<g transform="translate(${X} ${Y})"><circle r="${R}" fill="#fff" stroke="${V}" stroke-width="3"/><path d="M0-7L7-2L4 6L-4 6L-7-2z" fill="${V}"/>${ne('M0-7V-17M7-2L16-6M4 6L10 15M-4 6L-10 15M-7-2L-16-6',V,2)}</g>`;
 const T0=[78,164],P0=[162,164];let truocT='',sauT='';
 switch(dang){
 case'khoanh':truocT=tay([P0,[190,206],[96,210]])+tay([T0,[50,206],[146,204]])+o('M140 192Q158 188 162 200Q162 212 146 215z',da,3)+ne('M150 197l10 1M149 204l11 1',V,1.8);break;
 case'dang':sauT=tay([T0,[48,190],[32,162]],xoe,-30)+tay([P0,[192,190],[208,162]],`<g transform="scale(-1 1)">${xoe}</g>`,30);break;
 case'chi':sauT=tay([T0,[42,186],[36,142]],tro,-6)+tay([P0,[198,186],[204,142]],`<g transform="scale(-1 1)">${tro}</g>`,6);break;
 case'mot':sauT=tay([T0,[42,190],[36,146]],tro,-6);truocT=tay([P0,[194,198],[164,220]],nam,-60);break;
 case'dam':sauT=tay([T0,[40,190],[34,142]],nam,-8);truocT=tay([P0,[196,196],[160,214]],nam,-70);break;
 case'quyen':truocT=tay([P0,[196,204],[166,174]],nam,-14)+tay([T0,[44,204],[70,176]],nam,14);break;
 case'cham':truocT=tay([T0,[46,204],[104,196]],nam,84)+tay([P0,[194,204],[136,196]],`<g transform="scale(-1 1)">${nam}</g>`,-84);break;
 case'like':sauT=tay([P0,[200,192],[206,150]],`<g transform="scale(-1 1)">${cai}</g>`,6);truocT=tay([T0,[44,198],[80,214]],nam,70);break;
 case'vay':sauT=tay([P0,[200,190],[206,144]],shaka,10);truocT=tay([T0,[44,198],[80,214]],nam,70);break;
 case'gang':sauT=tay([T0,[42,192],[32,140]],`<g transform="scale(-1 1)">${gt}</g>`,-10)+tay([P0,[198,192],[208,140]],gt,10);break;
 case'tim':truocT=tay([T0,[44,206],[88,206]])+tay([P0,[196,206],[152,206]])+ne('M120 214C92 198 96 172 109 172C117 172 120 180 120 184C120 180 123 172 131 172C144 172 148 198 120 214z',V,15.5)+ne('M120 214C92 198 96 172 109 172C117 172 120 180 120 184C120 180 123 172 131 172C144 172 148 198 120 214z',da,10)+'<path d="M120 206C103 194 104 180 110 180C116 180 119 188 120 192C121 188 124 180 130 180C136 180 137 194 120 206z" fill="#f0485a"/>';break;
 case'anh':truocT=tay([T0,[44,204],[88,178]])+tay([P0,[196,204],[152,190]])+ngon(['M94 196V170H124','M146 170V198H116'],da,8);break;
 default:sauT=tay([T0,[42,190],[36,144]],nam,-8);truocT=tay([P0,[204,192],[196,218]])+ball(166,203,21)+ngon(['M194 212L180 208','M195 218L178 217','M192 224L179 225'],da,7)+`<circle cx="196" cy="217" r="8.500" fill="${da}"/>`}
 return`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 240 240"><defs><linearGradient id="${u}n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9d4ee"/><stop offset=".45" stop-color="#9dbfe0"/><stop offset="1" stop-color="#8fb3d8"/></linearGradient><filter id="${u}b" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="-5" dy="6" stdDeviation="4" flood-color="#33527a" flood-opacity=".45"/></filter><clipPath id="${u}m"><path d="${mat}"/></clipPath><clipPath id="${u}t"><path d="${than}"/></clipPath></defs><rect width="240" height="240" fill="url(#${u}n)"/><path d="M-10 90L110-10H170L-10 160z" fill="#fff" opacity=".14"/><g filter="url(#${u}b)">${sauT}${o(than,ao,3.6)}<g clip-path="url(#${u}t)"><g fill="${k.slice(1)}">${hoa}</g><path d="M150 150Q160 190 152 240H176V150z" fill="#000" opacity=".13"/><path d="M84 164Q80 190 84 214" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/></g>${ne(than,V,3.6)}${o('M104 130L102 150Q120 170 138 150L136 130z',dd,3)}${ne('M100 149Q120 175 140 149',V,11)}${ne('M100 149Q120 175 140 149',vien,5.500)}${['cham','khoanh','tim','anh','quyen'].includes(dang)?truocT+dau:dau+truocT}</g></svg>`};
BHC.MAT.co=n=>!!P[n];
})();
