// 5 cảnh vẽ bằng SVG, vật chính nằm giữa để không bị cắt trên điện thoại
{
const S=(id,c0,c1,body)=>`<svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></linearGradient></defs><rect width="800" height="300" fill="url(#${id})"/>${body}</svg>`;
const cloud=(x,y,s,o=.9)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${o}"><ellipse cx="0" cy="0" rx="40" ry="16"/><circle cx="-12" cy="-11" r="17"/><circle cx="14" cy="-15" r="21"/></g>`;
const tree=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-46" width="14" height="50" rx="4" fill="#7a4a2a"/><circle cx="0" cy="-74" r="38" fill="${a}"/><path d="M0-112a38 38 0 0 1 0 76a44 44 0 0 0 0-76Z" fill="${b}"/></g>`;
const pine=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-16" width="12" height="20" fill="#6d4326"/><path d="M0-122 34-66H18L46-14H-46L-18-66H-34Z" fill="${a}"/><path d="M0-122 34-66H18L46-14H0Z" fill="${b}"/></g>`;
const fish=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0-56-20Q-48 0-56 20Z" fill="${b}"/><ellipse rx="36" ry="22" fill="${a}"/><path d="M-4-21Q8-36 18-18Z" fill="${b}"/><path d="M-6-21Q4 0-6 21L-16 19Q-6 0-16-19Z" fill="#fff" opacity=".75"/><circle cx="20" cy="-5" r="6" fill="#fff"/><circle cx="22" cy="-5" r="3" fill="#26213d"/></g>`;
const stars=[[60,40],[130,110],[210,30],[300,78],[350,24],[470,46],[560,96],[600,28],[690,60],[760,130],[40,170],[730,200],[255,140],[520,150]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3+1.4}" fill="#fff" opacity="${i%2?.95:.6}"/>`).join('');
window.SCENES=[
{n:'Nông trại',c:'#5a9e3d',svg:S('g1','#8fd3ff','#fff1bd',`<circle cx="250" cy="70" r="34" fill="#ffd23f"/><circle cx="250" cy="70" r="50" fill="#ffd23f" opacity=".25"/>${cloud(390,56,1)}${cloud(620,84,.8)}${cloud(90,70,.9)}
<path d="M0 190Q150 120 330 176T800 150V300H0Z" fill="#a9d86e"/><path d="M0 222Q220 160 470 206T800 194V300H0Z" fill="#7cc050"/>
<g transform="translate(486 110)"><path d="M0 100V38L50 0 100 38V100Z" fill="#d9432f"/><path d="M50 0 100 38V100H62V30Z" fill="#b83322"/><path d="M-10 42 50-8 110 42 103 50 50 6-3 50Z" fill="#fff"/><rect x="32" y="56" width="36" height="44" fill="#fff"/><path d="M35 59 65 97M65 59 35 97" stroke="#d9432f" stroke-width="5"/><circle cx="50" cy="30" r="9" fill="#ffe9a8"/></g>
${tree(210,214,.8,'#5fae3e','#4a9330')}${tree(690,206,.9,'#5fae3e','#4a9330')}
<g transform="translate(300 200)"><ellipse cx="34" cy="8" rx="36" ry="22" fill="#e8b84a"/><ellipse cx="34" cy="8" rx="22" ry="13" fill="none" stroke="#c4922c" stroke-width="4"/><ellipse cx="34" cy="8" rx="9" ry="5" fill="none" stroke="#c4922c" stroke-width="4"/></g>
<path d="M0 250Q260 218 520 246T800 236V300H0Z" fill="#5fae3e"/>`)},
{n:'Khu rừng',c:'#2f7d4f',svg:S('g2','#c9f0dc','#f4f6c9',`<g fill="#a5d6b4"><path d="M0 200V110Q60 60 110 112Q170 50 240 106Q310 44 380 100Q450 50 520 104Q590 46 660 108Q730 62 800 104V200Z"/></g>
<path d="M330 0 250 300H420L400 0Z" fill="#fff" opacity=".28"/>${pine(120,220,1.05,'#58a878','#418f62')}${pine(230,214,.8,'#6cb98a','#55a375')}${pine(560,214,.9,'#6cb98a','#55a375')}${pine(680,222,1.15,'#58a878','#418f62')}
<path d="M0 218Q200 190 400 212T800 206V300H0Z" fill="#4f9b5f"/>
${tree(330,236,1.15,'#3f8f55','#2f7844')}${tree(480,232,1.3,'#4a9c4c','#37833a')}
<g transform="translate(404 226)"><path d="M-7 0H7L9 20H-9Z" fill="#fff3dc"/><path d="M-26 2Q0-38 26 2Z" fill="#e8402a"/><circle cx="-9" cy="-9" r="4.5" fill="#fff"/><circle cx="8" cy="-13" r="4" fill="#fff"/><circle cx="13" cy="-4" r="3" fill="#fff"/></g>
<path d="M0 252Q240 228 480 250T800 242V300H0Z" fill="#2f7d4f"/>`)},
{n:'Biển xanh',c:'#0f6fae',svg:S('g3','#6fd3f5','#0f6fae',`<path d="M180 0 90 300H210L260 0ZM420 0 400 300H520L480 0ZM620 0 690 300H790L680 0Z" fill="#fff" opacity=".13"/>
${fish(330,92,1.1,'#ff8a3d','#e0631a')}${fish(520,140,.8,'#ffd23f','#e0a800')}${fish(180,160,.75,'#ff6f91','#d94a70')}${fish(660,80,.7,'#ff8a3d','#e0631a')}
<g fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"><circle cx="392" cy="66" r="7"/><circle cx="408" cy="42" r="4"/><circle cx="572" cy="112" r="5"/><circle cx="240" cy="128" r="6"/></g>
<path d="M250 260Q236 220 254 196T246 140M276 262Q290 226 274 206T284 168" stroke="#1f9e78" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M560 262V206M560 236Q538 230 536 208M560 226Q584 222 586 196M560 212Q556 200 562 186" stroke="#ff6f61" stroke-width="13" fill="none" stroke-linecap="round"/>
<path d="M0 246Q200 216 400 238T800 226V300H0Z" fill="#f5d994"/><path d="M0 268Q240 244 480 264T800 254V300H0Z" fill="#e6c272"/>
<path d="M420 222l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1Z" fill="#ff8a3d"/>`)},
{n:'Núi tuyết',c:'#4c78b8',svg:S('g4','#7fb6ee','#e9f4ff',`${cloud(150,60,.9)}${cloud(640,50,1)}
<path d="M-20 230 150 90 300 230Z" fill="#8aa9d6"/><path d="M500 230 660 76 840 230Z" fill="#8aa9d6"/><path d="M150 90 118 117 140 126 154 114 172 130 184 121ZM660 76 622 113 646 120 664 106 684 122 704 114Z" fill="#fff"/>
<path d="M210 240 400 40 600 240Z" fill="#6488c0"/><path d="M400 40 600 240H430L446 150Z" fill="#4f73ac"/><path d="M400 40 346 97 372 108 394 90 420 114 440 98 462 102Z" fill="#fff"/>
<path d="M0 226Q210 196 420 220T800 210V300H0Z" fill="#f4faff"/>${pine(240,238,.75,'#3f8f7a','#2f7565')}${pine(200,246,.6,'#3f8f7a','#2f7565')}${pine(610,238,.85,'#3f8f7a','#2f7565')}
<g transform="translate(486 236)"><circle r="24" fill="#fff"/><path d="M0-24a24 24 0 0 1 0 48a30 30 0 0 0 0-48Z" fill="#d5e4f5"/><circle cy="-34" r="16" fill="#fff"/><circle cx="-5" cy="-37" r="2.3" fill="#26213d"/><circle cx="6" cy="-37" r="2.3" fill="#26213d"/><path d="M0-33 14-30 0-28Z" fill="#ff8a3d"/><path d="M-15-22H15V-16H-15ZM8-18H15V0H8Z" fill="#e8402a"/><path d="M-13-47H13V-51H8V-64H-8V-51H-13Z" fill="#26213d"/></g>
<path d="M0 258Q240 234 500 256T800 246V300H0Z" fill="#d5e6f7"/><g fill="#fff"><circle cx="90" cy="130" r="4"/><circle cx="320" cy="60" r="4"/><circle cx="540" cy="110" r="4"/><circle cx="720" cy="150" r="4"/><circle cx="270" cy="150" r="3"/></g>`)},
{n:'Vũ trụ',c:'#1f3a7a',svg:S('g5','#0d1b4a','#27509a',`${stars}
<g transform="translate(270 96)"><circle r="40" fill="#ff9f5a"/><path d="M0-40a40 40 0 0 1 0 80a52 52 0 0 0 0-80Z" fill="#e87a35"/><path d="M-38-10Q0 4 39-8M-36 14Q0 26 36 14" stroke="#ffd0a3" stroke-width="6" fill="none"/><path d="M-39 4C-90 24-60 40 4 22S86-28 39-12" stroke="#ffe08a" stroke-width="8" fill="none" stroke-linecap="round"/></g>
<circle cx="640" cy="80" r="24" fill="#7fe0d0"/><path d="M640 56a24 24 0 0 1 0 48a32 32 0 0 0 0-48Z" fill="#4fbfae"/><circle cx="130" cy="170" r="15" fill="#ff7f9f"/>
<g transform="translate(470 130) rotate(28)"><path d="M-14 44 0 84 14 44Z" fill="#ffb400"/><path d="M-8 44 0 66 8 44Z" fill="#fff3b0"/><path d="M-22 20-42 52-18 44ZM22 20 42 52 18 44Z" fill="#e8402a"/><path d="M0-66Q30-30 20 46H-20Q-30-30 0-66Z" fill="#fff"/><path d="M0-66Q30-30 20 46H6Q14-20 0-66Z" fill="#cfdcf2"/><path d="M0-66Q15-48 20-28H-20Q-15-48 0-66Z" fill="#e8402a"/><circle cy="-6" r="11" fill="#2ea8ff" stroke="#26213d" stroke-width="4"/></g>
<path d="M0 246Q200 206 420 232T800 216V300H0Z" fill="#c9cfe6"/><path d="M0 268Q260 240 520 262T800 250V300H0Z" fill="#aab2d2"/><g fill="#a3abca"><ellipse cx="330" cy="240" rx="26" ry="7"/><ellipse cx="560" cy="238" rx="18" ry="5"/><ellipse cx="200" cy="246" rx="16" ry="5"/></g>`)}
];
}
