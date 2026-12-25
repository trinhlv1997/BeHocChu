// Hình cầu thủ kiểu huy hiệu (viền đậm, màu phẳng) vẽ bằng SVG. BHC.MAT(tên, mã nước) ra hình; bỏ mã nước thì mặc áo bí mật.
// Mỗi người: da(1 sáng … 5 nâu đậm) tóc màu-tóc râu thêm | nửa-rộng-má nửa-rộng-hàm cằm mắt(t to, v vừa, h hẹp) xếch mũi môi lông-mày tuổi(0–3) | dáng nét-mặt
// thêm: b băng đô, c cười tươi, x mắt xanh, l mắt xanh lá, n nữ, h tàn nhang, k khuyên tai. Nét mặt: c cười, o hò reo, w nháy mắt, - mỉm cười
(()=>{
const DA=[0,'#fbdcc0','#f3c69c','#dca677','#a9714a','#7d5136'],DD=[0,'#e8af8c','#d59a69','#b97e4e','#83502f','#583320'],DS=[0,'#fff0e0','#fddcb9','#f0c295','#c68d62','#9b6a4b'],NE=[0,'#8a4a33','#7c4226','#653418','#3a1c0e','#26110a'],
 TOC={d:['#29242b','#0d0b0f','#7b7488'],n:['#55331f','#26150c','#9a6a48'],s:['#8d6239','#44290f','#cf9f6c'],v:['#ecc65a','#94691a','#fff0ae'],c:['#d17533','#7d3d10','#ffb473'],x:['#8d867e','#4b4641','#cfc8bf']};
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
BHC.MAT=(ten,q,so_)=>{const [[a,t,m,rau,x],so,[dang,net]]=P[ten]||P['Miroslav Klose'],[w0,j0,c0]=so.map(Number),mt=so[3],xe=+so[4],mui=+so[5],moi=+so[6],may=+so[7],tu=+so[8],co=k=>x.includes(k),nu=co('n'),da=DA[a],dd=DD[a],ds=DS[a],ln=NE[a],[h1,h2,hs]=TOC[m],u='hh'+(++id);
 const W=51+(w0-41.5)*1.6,J=36+(j0-33)*1.7-(nu?3:0),L=184+(c0-187.5)*1.5,l=120-W,r=120+W,C=J*.45,hg={khoanh:1,gang:0,dang:-1,cham:1,vay:-1,like:-1,dam:-1,mot:1,bong:-1}[dang]||0,dx=hg*6;
 const [ao,vien,k='']=(q?BHC.AO[q]:'#a89fca #5d5490').split(' ');
 const o=(d,fill,w=3.2,e='')=>`<path d="${d}" fill="${fill}" stroke="${V}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`,ne=(d,c=V,w=2.6,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"${e.includes('linecap')?'':' stroke-linecap="round"'}${e}/>`;
 // ---- tóc: sau, truoc, nét; ben = hai bên cạo mờ ----
 let sau='',truoc='',nt='',ben=0;const tr=(d,w)=>o(d,h1,w),nn=d=>ne(d,hs,2.600,' opacity=".6" transform="translate(-2.4 -1.8)"')+ne(d,h2,1.900);
 const cap=(tp,ln)=>`M${l-3} 114C${l-11} ${tp+26} ${l+8} ${tp} 120 ${tp}C${r-8} ${tp} ${r+11} ${tp+26} ${r+3} 114L${r-7} 106Q${r-5} 90 ${r-15} ${ln}Q120 ${ln-9} ${l+15} ${ln}Q${l+5} 90 ${l+7} 106z`;
 const so1=(rx,ry,cy,g0,g1,n,R)=>{let s='';for(let i=0;i<=n;i++){const g=(g0+(g1-g0)*i/n)*Math.PI/180,X=f(120+rx*Math.cos(g)),Y=f(cy+ry*Math.sin(g));s+=i?`A${R} ${R} 0 0 1 ${X} ${Y}`:`M${X} ${Y}`}return s};
 const xoay=(l0)=>l0.map(([X,Y,s=5])=>`M${X-s} ${Y}a${s} ${s} 0 1 1 ${s} ${s}`).join('');
 const bv=`M${l-2} 114C${l-6} 66 ${l+8} 46 120 46C${r-8} 46 ${r+6} 66 ${r+2} 114L${r-8} 108Q${r-6} 90 ${r-14} 80L${l+14} 80Q${l+6} 90 ${l+8} 108z`;
 switch(t){
 case'ngan':truoc=tr(cap(38,79));nt=nn(`M${l+14} 66Q${l+26} 50 112 47M100 66Q112 54 134 52M130 68Q146 58 ${r-16} 60M${r-12} 76Q${r-4} 82 ${r-3} 92`);break;
 case'cua':truoc=o(bv,h1);nt=ne(Array.from({length:44},(_,i)=>{const g=i*2.4,q2=Math.sqrt(i/44);return`M${f(120+Math.cos(g)*q2*(W-7))} ${f(66+Math.sin(g)*q2*13)}h.1`}).join(''),hs,1.900,' opacity=".55"');break;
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
 case'troc':nt=`<path d="${bv}" fill="${h1}" opacity=".16" clip-path="url(#${u}m)"/>`+ne(`M${l+22} 78Q${l+28} 67 106 64`,'#fff',4,' opacity=".45"');break;
 case'hoi':truoc=tr(`M${l-3} 116C${l-7} 98 ${l-4} 84 ${l+3} 77Q${l+15} 82 ${l+10} 95L${l+7} 109z`)+tr(`M${r+3} 116C${r+7} 98 ${r+4} 84 ${r-3} 77Q${r-15} 82 ${r-10} 95L${r-7} 109z`);nt=`<path d="${bv}" fill="${h1}" opacity=".08" clip-path="url(#${u}m)"/>`+ne(`M${l+24} 76Q${l+30} 66 108 63`,'#fff',4,' opacity=".45"');break;
 case'chom':ben=1;truoc=tr(`M96 84Q90 54 120 50Q150 54 144 84Q120 72 96 84z`);break;
 case'dai':sau=tr(`M${l-13} 180C${l-28} 92 ${l-6} 28 120 28C${r+6} 28 ${r+28} 92 ${r+13} 180Q${r+2} 194 ${r-16} 182L${l+16} 182Q${l-2} 194 ${l-13} 180z`);truoc=tr(`M${l-6} 138C${l-16} 62 ${l+4} 34 120 34C${r-4} 34 ${r+16} 62 ${r+6} 138Q${r+2} 104 ${r-12} 86Q132 78 121 54Q108 78 ${l+12} 86Q${l-2} 104 ${l-6} 138z`);nt=nn(`M121 54V42M112 66Q${l+22} 70 ${l+6} 88M130 66Q${r-22} 70 ${r-6} 88M${l-8} 146v24M${r+8} 146v24`);break;
 case'bui':sau=o('M99 34C94 8 146 8 141 34C146 50 94 50 99 34z',h1)+nn('M108 34Q112 20 126 20M116 38Q128 36 132 26');truoc=tr(cap(38,76));nt=nn(`M${l+12} 72Q${l+22} 52 112 44M106 66Q112 54 118 44M134 66Q128 54 124 44M${r-12} 72Q${r-22} 52 130 44`);break;
 case'duoi':sau=tr(`M${r-16} 46C${r+36} 40 ${r+36} 110 ${r+28} 142C${r+26} 168 ${r+14} 184 ${r-4} 192C${r+8} 160 ${r+4} 110 ${r-10} 82z`)+nn(`M${r+4} 66Q${r+22} 96 ${r+14} 150`);truoc=tr(cap(36,77));nt=nn(`M${l+12} 74Q${l+26} 52 ${r-16} 52M108 68Q124 58 ${r-12} 60M136 70Q148 66 ${r-8} 70`);break;
 case'loxo':sau=Array.from({length:8},(_,i)=>{const s=i%2?-1:1,X=f(120+s*(W-2+(i>>1)*6)),d=`M${X-s*6} 66q${s*8} 26 ${s*3} 50t${s*2} ${48+(i*7)%16}`;return ne(d,V,15.5)+ne(d,h1,10)+ne(d,h2,8,' stroke-dasharray="1.8 9" stroke-linecap="butt"')}).join('');truoc=tr(cap(36,76));nt=nn(`M${l+14} 72Q${l+24} 52 112 44M106 66Q112 54 116 44M134 66Q130 54 126 44M${r-14} 72Q${r-24} 52 132 44`)}
 // ---- mặt ----
 const cx=120+hg*4,jl=120-J+hg*2,jr=120+J+hg*2,
  ben_=(s,E0)=>{const X=120+s*W,j=s<0?jl:jr;return s===hg?[`${f(X-s*3.5)} 113`,`${X} 122`,`${X-s*1} 133`,`C${f(X-s*2)} 146 ${f(j+s*4)} 152 ${j} 163`]:[0,0,0,`C${X+s*1} 130 ${f(j+s*6)} 146 ${j} 163`]};
 const RR=ben_(1),LL=ben_(-1);
 const xuong=(X,a4)=>a4[0]?`Q${X} 107 ${a4[0]}Q${a4[1]} ${a4[2]}`:'';
 const cam=`Q${f(jr-5)} ${L-8} ${f(cx+C)} ${L-1}Q${cx} ${L+4} ${f(cx-C)} ${L-1}Q${f(jl+5)} ${L-8} ${jl} 163`;
 const lenT=LL[0]?`C${f(jl-4)} 152 ${l+2} 146 ${l+1} 133Q${l} 122 ${l+3.5} 113Q${l} 107 ${l} 100`:`C${f(jl-6)} 146 ${l-1} 130 ${l} 100`;
 const mat=`M${l} 100C${l-2} 40 ${r+2} 40 ${r} 100${xuong(r,RR)}${RR[3]}${cam}${lenT}z`;
 const tai=(s,tren)=>{const X=120+s*(W+(tren?-3:2));return o(`M${X-s*4} 104C${X+s*3} 91 ${X+s*15} 96 ${X+s*13} 111C${X+s*12} 121 ${X+s*8} 126 ${X+s*5} 130Q${X+s*3} 133 ${X} 131`,s>0?dd:da)+`<path d="M${X+s*1} 108Q${X+s*8} 100 ${X+s*8} 111Q${X+s*7} 121 ${X+s*1} 124z" fill="${s>0?ln:dd}" opacity="${s>0?.35:.9}"/>`+ne(`M${X+s*1} 106Q${X+s*10} 99 ${X+s*8.5} 111Q${X+s*7} 119 ${X+s*3} 122M${X+s*2} 113q${s*4}-1 ${s*3} 5`,ln,1.700)+(co('k')?`<circle cx="${X+s*3}" cy="132" r="3.800" fill="#fff" stroke="${V}" stroke-width="1.600"/>`:'')};
 const E=s=>{const X=120+dx+s*(hg?s===hg?18.5:22:21.5),y=113,hw=s===hg?9:10.5,hh=mt==='t'?7.6:mt==='h'?4.6:6.2,i=X-s*hw,oo=X+s*hw,yo=y-xe*1.6,ic=co('x')?['#5b9bd0','#22527f']:co('l')?['#7fa35e','#3d5a2b']:+a>3?['#5a3320','#24110a']:['#7a4a2b','#33190c'],k=u+'e'+(s>0?1:0);
  if(net==='w'&&s>0)return ne(`M${i} ${y+2}Q${X} ${y-7} ${oo} ${y+1}`,V,3.200)+ne(`M${i+s*2} ${y+7}Q${X} ${y+3} ${oo} ${y+6}`,ln,1.500);
  const tren=`M${i} ${y+2}Q${f(X-s*3)} ${f(y-hh*1.65)} ${oo} ${yo}`,mm=`${tren}Q${f(X+s*2)} ${f(y+hh*1.25)} ${i} ${y+2}z`,gx=X+hg*1.6;
  return`<path d="M${i-s*2} ${y+3}Q${X} ${y-17} ${oo+s*3} ${yo-1}Q${X} ${y+14} ${i-s*2} ${y+3}z" fill="${dd}" opacity=".6"/><clipPath id="${k}"><path d="${mm}"/></clipPath><path d="${mm}" fill="#fff"/><g clip-path="url(#${k})"><circle cx="${gx}" cy="${y-.6}" r="5.600" fill="${ic[1]}"/><circle cx="${gx}" cy="${y+.3}" r="4.200" fill="${ic[0]}"/><circle cx="${gx}" cy="${y-.4}" r="2.700" fill="#0d0708"/><path d="M${X-13} ${y-12}h26v10.500q-13-4-26 0z" fill="#33201c" opacity=".28"/><circle cx="${gx-1.9}" cy="${y-2.5}" r="1.500" fill="#fff"/></g>`+ne(tren,V,nu?3.4:2.7)+ne(`M${i+s*3} ${y+4.500}Q${X+s*2} ${f(y+hh*.95)} ${oo-s*1} ${yo+1.5}`,ln,1.300)+(mt==='h'?'':ne(`M${i+s*2} ${f(y-hh*.95)}Q${X-s*1} ${f(y-hh*1.75)} ${oo+s*1} ${f(yo-3.5)}`,ln,1.500))+(nu?ne(`M${oo} ${yo}l${s*4.500}-4M${oo-s*3} ${yo-3.5}l${s*3.5}-4.500`,V,2.200):'')+(tu>0&&!nu?ne(`M${i+s*3} ${y+10}q${s*7} 4 ${s*13}-1`,ln,1.300,' opacity=".6"'):'')+(tu>1?ne(`M${oo+s*4} ${y-2}l${s*4}-2M${oo+s*4} ${y+2}l${s*4} 1`,ln,1.200,' opacity=".7"'):'')};
 const B=s=>{const X=120+dx+s*(hg?s===hg?19.5:23:22.500),y=(net==='o'?95:97),i=X-s*(s===hg?11:13),oo=X+s*(s===hg?12:15),d=(nu?1.6:2.4)+may*(nu?.5:.85),m2=m==='v'?'#a87a26':m==='c'?'#a85a22':h1;return`<path d="M${i} ${f(y-1.5)}Q${f(X+s*2)} ${f(y-7-d*.35)} ${oo} ${f(y+1.5-xe*1.2)}Q${f(X+s*2)} ${f(y-6.5+d*.75)} ${i+s*.5} ${f(y-1.5+d)}Q${i-s*1.500} ${y} ${i} ${f(y-1.5)}z" fill="${m2}" stroke="${m2}" stroke-width="1.200" stroke-linejoin="round"/>`};
 const nx=120+dx*1.3,nz=mui*.86,sb=hg||1;
 const nm=`<path d="M${nx+sb*2} 108Q${nx+sb*4} 124 ${f(nx+sb*(nz+1))} 134Q${f(nx+sb*(nz+3))} 142 ${f(nx+sb*(nz-2))} 143Q${nx} 147 ${f(nx-sb*(nz-3))} 143Q${nx+sb*1} 139 ${nx+sb*1} 130z" fill="${dd}" opacity=".85"/><path d="M${nx-sb*1.500} 112V131" stroke="${ds}" stroke-width="4" stroke-linecap="round" opacity=".75"/><ellipse cx="${nx-sb*1}" cy="136" rx="4" ry="3" fill="${ds}" opacity=".85"/>`
  +(hg?ne(`M${nx+hg*3} 107Q${nx+hg*4} 122 ${f(nx+hg*(nz+1.5))} 133`,ln,2):'')+ne(`M${f(nx-nz+1)} 133Q${f(nx-nz-3.5)} 138 ${f(nx-nz)} 142.500Q${f(nx-nz+2)} 143.500 ${f(nx-nz+4)} 142M${f(nx+nz-1)} 133Q${f(nx+nz+3.5)} 138 ${f(nx+nz)} 142.500Q${f(nx+nz-2)} 143.500 ${f(nx+nz-4)} 142M${nx-3} 144Q${nx} 146 ${nx+3} 144`,ln,2.200);
 const X=120+dx,my=157,lp=nu?'#d2585c':['','#df8f7c','#cf8066','#b1674c','#824737','#673a30'][a],lt=nu?'#ec8485':['','#efb09f','#e0a088','#c98468','#a3655225','#8a5547'][a].slice(0,7),lf=moi;
 const rang=(y0,w)=>ne([-10,-5,0,5,10].map(v=>`M${X+v*w} ${f(y0-Math.abs(v)*.12)}v5.500`).join(''),'#b9aca4',.8);
 const cuoi=ne(`M${X-23} ${my-7}Q${X-26} ${my-1} ${X-22} ${my+4}M${X+23} ${my-7}Q${X+26} ${my-1} ${X+22} ${my+4}`,ln,1.700,' opacity=".8"')+(rau==='ram'?'':ne(`M${f(nx-nz-3)} 143Q${X-22} 148 ${X-25} 154M${f(nx+nz+3)} 143Q${X+22} 148 ${X+25} 154`,ln,1.700,' opacity=".65"'));
 const mie=net==='o'?o(`M${X-17} ${my-3}Q${X-8} ${f(my-8-lf*.5)} ${X} ${f(my-5-lf*.4)}Q${X+8} ${f(my-8-lf*.5)} ${X+17} ${my-3}Q${X+17} ${my+17} ${X} ${f(my+18+lf*.4)}Q${X-17} ${my+17} ${X-17} ${my-3}z`,lp,2)+`<path d="M${X-13.500} ${my-2}Q${X} ${my-5} ${X+13.500} ${my-2}Q${X+13} ${my+13} ${X} ${my+14}Q${X-13} ${my+13} ${X-13.500} ${my-2}z" fill="#4c1114"/><path d="M${X-12} ${my-2}Q${X} ${my-5} ${X+12} ${my-2}l-1.500 4Q${X} ${my+.5} ${X-10.500} ${my+2}z" fill="#fff"/><path d="M${X-8.500} ${my+10}Q${X} ${my+3} ${X+8.500} ${my+10}Q${X} ${my+15.500} ${X-8.500} ${my+10}z" fill="#de6169"/>`+ne(`M${X-23} ${my-6}Q${X-25} ${my+4} ${X-20} ${my+12}M${X+23} ${my-6}Q${X+25} ${my+4} ${X+20} ${my+12}`,ln,1.700,' opacity=".7"')
  :net==='c'||net==='w'?`<path d="M${X-19} ${my-4}Q${X-8} ${f(my-3-lf*.55)} ${X} ${f(my-1.5-lf*.45)}Q${X+8} ${f(my-3-lf*.55)} ${X+19} ${my-4}Q${X+13} ${f(my+12+lf*.55)} ${X} ${f(my+12.5+lf*.6)}Q${X-13} ${f(my+12+lf*.55)} ${X-19} ${my-4}z" fill="${lp}" stroke="${ln}" stroke-width="1.700" stroke-linejoin="round"/><path d="M${X-16} ${my-2.500}Q${X} ${my+2} ${X+16} ${my-2.500}Q${X+11} ${my+10} ${X} ${my+10.500}Q${X-11} ${my+10} ${X-16} ${my-2.500}z" fill="#fff" stroke="#4c1114" stroke-width="1.800" stroke-linejoin="round"/>${rang(my+2.4,1)}<path d="M${X-6} ${f(my+12+lf*.3)}q6 1.500 12 0" stroke="${lt}" stroke-width="1.800" fill="none" stroke-linecap="round"/>`+cuoi
  :`<path d="M${X-15} ${my-1.5}Q${X-6} ${f(my-3-lf*.65)} ${X} ${f(my-1.5-lf*.5)}Q${X+6} ${f(my-3-lf*.65)} ${X+15} ${my-1.5}Q${X} ${my+5} ${X-15} ${my-1.5}z" fill="${lp}"/><path d="M${X-13} ${my}Q${X} ${my+4} ${X+13} ${my}Q${X+8} ${f(my+6+lf*.55)} ${X} ${f(my+6.5+lf*.6)}Q${X-8} ${f(my+6+lf*.55)} ${X-13} ${my}z" fill="${lt}"/>`+ne(`M${X-17} ${my-3.500}Q${X-9} ${my+2} ${X} ${my+1.800}Q${X+9} ${my+2} ${X+17} ${my-3.500}`,V,2.200)+ne(`M${X-6} ${f(my+8+lf*.6)}Q${X} ${f(my+9.5+lf*.6)} ${X+6} ${f(my+8+lf*.6)}`,ln,1.500,' opacity=".7"')+(tu&&rau!=='ram'?ne(`M${f(nx-nz-3)} 144Q${X-19} 148 ${X-21} 153M${f(nx+nz+3)} 144Q${X+19} 148 ${X+21} 153`,ln,1.500,' opacity=".5"'):'');
 const vr=`M${l-1} 104Q${l+1} 146 ${jl-1} 163Q${f(jl+5)} ${L-6} ${f(cx-C)} ${L+1}Q${cx} ${L+7} ${f(cx+C)} ${L+1}Q${f(jr-5)} ${L-6} ${jr+1} 163Q${r-1} 146 ${r+1} 104Q${r-3} 128 ${r-11} 139Q${X+27} 147 ${X+21} 148Q${X+9} 143 ${X} 147Q${X-9} 143 ${X-21} 148Q${X-27} 147 ${l+11} 139Q${l+3} 128 ${l-1} 104z`;
 let sg=0;const gr=[...ten].reduce((q1,c)=>q1+c.charCodeAt(0),0),rn=()=>{sg++;const v=Math.sin(gr+sg*12.9898)*43758.5453;return v-Math.floor(v)},soi=(n,c,w,op,dai)=>`<g clip-path="url(#${u}r)" opacity="${op}">${ne(Array.from({length:n},()=>{const Y=114+rn()*(L-108),X1=l+rn()*(r-l);return`M${f(X1)} ${f(Y)}q${f((X1-cx)*-.02)} ${f(dai*.5)} ${f((X1-cx)*-.05)} ${dai}`}).join(''),c,w)}</g>`;
 const R=rau==='-'?'':`<clipPath id="${u}r"><path d="${vr}"/></clipPath>`+(rau==='ram'?o(vr,h1,2.200)+soi(70,hs,1.300,.5,6)+soi(50,h2,1.400,.7,6):rau==='ron'?`<path d="${vr}" fill="${h1}" opacity=".5"/>`+soi(150,h1,1.300,.8,3.500):rau==='lun'?`<path d="${vr}" fill="${h1}" opacity=".14"/>`+soi(130,h1,1.100,.5,1.500):o(`M${X-19} 153Q${X-9} 144 ${X} 147.500Q${X+9} 144 ${X+19} 153Q${X} 150 ${X-19} 153z`,h1,1.400)+o(`M${cx-9} ${L-13}Q${cx} ${L-17} ${cx+9} ${L-13}Q${cx+10} ${L+3} ${cx} ${L+6}Q${cx-10} ${L+3} ${cx-9} ${L-13}z`,h1,1.600)+ne(`M${cx-4} ${L-10}v9M${cx} ${L-12}v12M${cx+4} ${L-10}v9`,hs,1.200,' opacity=".5"'));
 const td=[...truoc.matchAll(/ d="([^"]+)"/g)].map(z=>z[1]).join(''),bongtoc=td?`<path d="${td}" fill="${dd}" opacity=".9" transform="translate(3 7)"/>`:'';
 const khoi=`<g clip-path="url(#${u}m)"><path d="M${r-9} 80Q${r-13} 118 ${r-17} 136Q${f(jr-9)} 152 ${f(jr-12)} 166Q${f(cx+C-4)} ${L-7} ${cx-4} ${L}L${cx} ${L+12}H${r+12}V70z" fill="${dd}" opacity=".75"/><path d="M${l+5} 92Q${l+20} 74 ${X-4} 82Q${X-14} 92 ${l+10} 104z" fill="${ds}" opacity=".45"/><path d="M${l+7} 127Q${l+18} 121 ${l+27} 128Q${l+20} 139 ${l+9} 136z" fill="${ds}" opacity=".7"/><ellipse cx="${cx-3}" cy="${L-10}" rx="9" ry="4.500" fill="${ds}" opacity=".6"/>${+a<4?`<ellipse cx="${l+18}" cy="138" rx="14" ry="10" fill="url(#${u}h)" opacity="${nu?.6:.38}"/><ellipse cx="${r-18}" cy="138" rx="14" ry="10" fill="url(#${u}h)" opacity="${nu?.55:.34}"/>`:''}${tu>0||J<36?`<path d="M${l} 134Q${l+13} 142 ${jl+7} 158Q${jl} 156 ${l} 150z" fill="${dd}" opacity=".6"/>`:''}${bongtoc}</g>`;
 const bt=td?`<clipPath id="${u}k"><path d="${td}"/></clipPath><g clip-path="url(#${u}k)"><path d="M${r-6} 20Q${r-16} 60 ${r-6} 125H${r+44}V20z" fill="#000" opacity=".2"/><path d="M${l+2} 74Q${l+8} 44 112 38" fill="none" stroke="${hs}" stroke-width="7" stroke-linecap="round" opacity=".28"/></g>`:'';
 const dau=`<g transform="translate(120 144) scale(.78) rotate(${hg*3}) translate(-120 -186)">${sau}${hg<1?tai(1):''}${hg>-1?tai(-1):''}${o(mat,da,3.600)}${ben?`<path d="${bv}" fill="${h1}" opacity=".5" clip-path="url(#${u}m)"/>`:''}${khoi}${R}${co('h')?ne(`M${X-28} 128h.1M${X-22} 133h.1M${X-30} 136h.1M${X-17} 129h.1M${X+28} 128h.1M${X+22} 133h.1M${X+30} 136h.1M${X+17} 129h.1`,'#c06f36',2.600):''}${E(-1)}${E(1)}${B(-1)}${B(1)}${nm}${mie}${tu>1?ne(`M${X-15} 84Q${X} 80 ${X+15} 84M${X-11} 90Q${X} 87 ${X+11} 90`,ln,1.300,' opacity=".55"'):''}${ne(mat,V,3.600)}${rau==='ram'?ne(`M${l-1} 118Q${l+1} 146 ${jl-1} 163Q${f(jl+5)} ${L-6} ${f(cx-C)} ${L+1}Q${cx} ${L+7} ${f(cx+C)} ${L+1}Q${f(jr-5)} ${L-6} ${jr+1} 163Q${r-1} 146 ${r+1} 118`,V,3.600):''}${truoc}${bt}${nt}${co('b')?ne(`M${l-1} 88Q120 58 ${r+1} 88`,V,12,' stroke-linecap="butt"')+ne(`M${l} 88Q120 58 ${r} 88`,nu?'#f573ab':'#fff',7.500,' stroke-linecap="butt"')+ne(`M${r-26} 77Q${r-10} 81 ${r} 88`,'#000',7.500,' stroke-linecap="butt" opacity=".14"'):''}${hg>0?tai(1,1):hg<0?tai(-1,1):''}</g>`;
 // ---- thân và tay ----
 const than='M98 150Q82 157 66 164Q60 170 64 184Q70 204 69 232L171 232Q170 204 176 184Q180 170 174 164Q158 157 142 150z',hoa=k[0]==='s'?[60,84,108,132,156].map(z=>`<path d="M${z+6} 140h12v96h-12z"/>`).join(''):k[0]==='o'?Array.from({length:56},(_,i)=>(i%8+(i/8|0))%2?'':`<path d="M${60+i%8*15} ${142+(i/8|0)*15}h15v15h-15z"/>`).join(''):'';
 const gg=dang==='gang'?'#ffe14d':da;
 // đoạn tay thuôn: hai vòng tròn nối nhau
 const doan=([x1,y1],[x2,y2],r1,r2,c)=>{const n=Math.hypot(x2-x1,y2-y1),px=-(y2-y1)/n,py=(x2-x1)/n;return`<path d="M${f(x1+px*r1)} ${f(y1+py*r1)}L${f(x2+px*r2)} ${f(y2+py*r2)}A${r2} ${r2} 0 0 0 ${f(x2-px*r2)} ${f(y2-py*r2)}L${f(x1-px*r1)} ${f(y1-py*r1)}A${r1} ${r1} 0 0 0 ${f(x1+px*r1)} ${f(y1+py*r1)}z" fill="${c}"/>`};
 const tay=(p,ban,g=0)=>{const [A,Z,K]=p,[ax,ay]=A,[bx,by]=Z,[cx1,cy1]=K,s=ax<120?-1:1,mx=ax+(bx-ax)*.66,my1=ay+(by-ay)*.66,n=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/n,uy=(by-ay)/n,ks=k?k.slice(1):0,m1=Math.hypot(cx1-bx,cy1-by),qx=-(cy1-by)/m1,qy=(cx1-bx)/m1,sg1=qx+qy*.6>0?1:-1;
  // n1: pháp tuyến phía ngoài thân
  let ox=-uy,oy=ux;if(ox*s-oy*.4<0){ox=-ox;oy=-oy}const R1=15.5,R2=14.5,sw=(ox*(-uy)-oy*(-ux))>0?1:0,q1=(v,h,R)=>`${f(ax+ux*v+ox*h*R)} ${f(ay+uy*v+oy*h*R)}`,mm=(h,R,t0=0)=>`${f(mx+ux*t0+ox*h*R)} ${f(my1+uy*t0+oy*h*R)}`;
  const tay1=`M${mm(1,R2)}L${q1(0,1,R1)}A${R1} ${R1} 0 0 ${sw} ${f(ax-ux*R1)} ${f(ay-uy*R1)}A${R1} ${R1} 0 0 ${sw} ${q1(0,-1,R1)}L${mm(-1,R2)}z`;
  return doan(A,Z,14,13,V)+doan(Z,K,13,10.500,V)+doan(A,Z,11,10,da)+doan(Z,K,10,7.500,da)+`<path d="M${f(bx+qx*sg1*2.5)} ${f(by+qy*sg1*2.5)}L${f(cx1+qx*sg1*1.5)} ${f(cy1+qy*sg1*1.5)}L${f(cx1+qx*sg1*7.5)} ${f(cy1+qy*sg1*7.5)}L${f(bx+qx*sg1*10)} ${f(by+qy*sg1*10)}Q${f(bx+qx*sg1*7-(cx1-bx)/m1*7)} ${f(by+qy*sg1*7-(cy1-by)/m1*7)} ${f(bx+qx*sg1*2.5)} ${f(by+qy*sg1*2.5)}z" fill="${dd}" opacity=".8"/>`+`<path d="${tay1}" fill="${ao}"/>`+(ks?ne(`M${ax} ${ay}L${f(mx)} ${f(my1)}`,ks,8,' stroke-linecap="butt"'):'')+`<path d="M${f(ax+ux*7-ox*12)} ${f(ay+uy*7-oy*12)}L${mm(-1,R2)}L${mm(-.2,R2)}z" fill="#000" opacity=".14"/>`+ne(`M${mm(.96,R2,-3)}L${mm(-.96,R2,-3)}`,vien,4.500,' stroke-linecap="butt"')+ne(`M${f(ax+(ox*.8-ux*.6)*R1)} ${f(ay+(oy*.8-uy*.6)*R1)}A${R1} ${R1} 0 0 ${1-sw} ${q1(0,1,R1)}L${mm(1,R2)}L${mm(-1,R2)}L${q1(n*.3,-1,R1)}`,V,3.200)+(ban?`<g transform="translate(${cx1} ${cy1}) rotate(${g})">${ban}</g>`:'')};
 const ngon=(l0,c=da,w=7.5)=>l0.map(d=>ne(d,V,w+5.500)).join('')+l0.map(d=>ne(d,c,w)).join(''),
  nam=o('M-12-9Q-12-14-6-14L7-14Q13-14 13-8L13 6Q13 13 5 13L-6 13Q-12 13-12 6z',da)+`<path d="M-10.500 5Q0 9 11.500 3L11.500 6Q11 11.500 5 11.500L-6 11.500Q-10.500 11.500-10.500 5z" fill="${dd}"/>`+ne('M-5-13v10M1.500-13v10M7.500-12.500v9.500M-12-2Q-4 5 6-1',V,1.900),
  xoe=ngon(['M-6-4L-15-15','M-3-6L-6-22','M3-6L4-23','M7-3L14-18','M8 4L18 0'])+`<circle r="10.500" fill="${da}"/>`+`<path d="M-9 4Q0 10 9 4Q6 10.500 0 10.500Q-6 10.500-9 4z" fill="${dd}"/>`+ne('M-6 5Q0 0 5-4M-5-2Q0-4 4-7',ln,1.500),
  gt=`<g transform="scale(1.250)">${ngon(['M-6-4L-13-16','M-2-6L-4-21','M4-6L6-21','M8 4L17-2'],gg,8.5)}${o('M-10-5Q-12 12-8 14L9 14Q12 8 10-3',gg,2.8)}${ne('M-8 10h17',vien,4)}<path d="M-8-6Q0-11 9-5L9 6L-8 6z" fill="${gg}"/></g>`,
  tro=ngon(['M-4-8L-4-27'])+nam,cai=ngon(['M-6-8Q-10-16-7-25'],da,11)+o('M-12-8Q-12-13-7-13L8-13Q14-13 14-7L14 7Q14 13 8 13L-6 13Q-12 13-12 7z',da)+ne('M14-5H1M14 1H0M14 7H1M-6-11Q0-9 0-3',V,2),shaka=ngon(['M-9-6L-20-17','M9-6L17-20'])+nam;
 const ball=(X,Y,R=19)=>`<g transform="translate(${X} ${Y})"><circle r="${R}" fill="#fff" stroke="${V}" stroke-width="3"/><path d="M0-7L7-2L4 6L-4 6L-7-2z" fill="${V}"/>${ne('M0-7V-17M7-2L16-6M4 6L10 15M-4 6L-10 15M-7-2L-16-6',V,2)}</g>`;
 const T0=[77,172],P0=[163,172];let truocT='',sauT='';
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
 case'tim':truocT=tay([T0,[44,206],[88,206]])+tay([P0,[196,206],[152,206]])+ne('M120 214C92 198 96 172 109 172C117 172 120 180 120 184C120 180 123 172 131 172C144 172 148 198 120 214z',V,15.5)+ne('M120 214C92 198 96 172 109 172C117 172 120 180 120 184C120 180 123 172 131 172C144 172 148 198 120 214z',da,10)+'<path d="M120 206C103 194 104 180 110 180C116 180 119 188 120 192C121 188 124 180 130 180C136 180 137 194 120 206z" fill="#f0485a"/>'+ne("M97 185l8 1M98 193l9-1M104 201l7-4M143 185l-8 1M142 193l-9-1M136 201l-7-4",ln,1.600);break;
 case'anh':truocT=tay([T0,[44,204],[88,178]])+tay([P0,[196,204],[152,190]])+ngon(['M94 196V170H124','M146 170V198H116'],da,8);break;
 default:sauT=tay([T0,[42,190],[36,144]],nam,-8);truocT=tay([P0,[204,192],[196,218]])+ball(166,203,21)+ngon(['M194 212L180 208','M195 218L178 217','M192 224L179 225'],da,7)+`<circle cx="196" cy="217" r="8.500" fill="${da}"/>`}
 return`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 240 240"><defs><linearGradient id="${u}n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9d4ee"/><stop offset=".45" stop-color="#9dbfe0"/><stop offset="1" stop-color="#8fb3d8"/></linearGradient><filter id="${u}b" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="-5" dy="6" stdDeviation="4" flood-color="#33527a" flood-opacity=".45"/></filter><radialGradient id="${u}h"><stop offset="0" stop-color="#e2553f"/><stop offset="1" stop-color="#e2553f" stop-opacity="0"/></radialGradient><clipPath id="${u}m"><path d="${mat}"/></clipPath><clipPath id="${u}t"><path d="${than}"/></clipPath></defs><rect width="240" height="240" fill="url(#${u}n)"/><path d="M-10 90L110-10H170L-10 160z" fill="#fff" opacity=".14"/><g filter="url(#${u}b)">${sauT}${o(than,ao,3.6)}<g clip-path="url(#${u}t)"><g fill="${k.slice(1)}">${hoa}</g><path d="M146 146Q166 176 152 200Q146 220 154 240H190V146z" fill="#000" opacity=".14"/><path d="M96 152Q120 184 144 152L150 156Q122 196 90 156z" fill="#000" opacity=".12"/><path d="M70 188Q84 196 92 212Q80 204 70 202zM170 186Q152 194 144 208Q158 202 170 200zM76 232Q96 218 118 226Q96 224 84 236z" fill="#000" opacity=".13"/><path d="M82 172Q78 186 82 200" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".3"/>${so_&&q?`<text x="120" y="${['cham','khoanh','tim','anh','quyen'].includes(dang)?-99:212}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="30" fill="${vien}" stroke="${ao}" stroke-width="5" paint-order="stroke">${so_}</text>`:''}</g>${ne(than,V,3.6)}${o(`M${f(120-Math.min(20,J*.5))} 122L98 152Q120 172 142 152L${f(120+Math.min(20,J*.5))} 122z`,da,3)}<path d="M${f(121-Math.min(20,J*.5))} 136Q120 156 ${f(119+Math.min(20,J*.5))} 134L140 151Q130 160 120 161Q108 158 100 150z" fill="${dd}"/>${ne('M96 150Q120 178 144 150',V,11.500)}${ne('M96 150Q120 178 144 150',vien,6)}${['cham','khoanh','tim','anh','quyen'].includes(dang)?truocT+dau:dau+truocT}</g></svg>`};
BHC.MAT.co=n=>!!P[n];
})();
