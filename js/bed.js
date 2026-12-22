// Truyện trước khi ngủ: chỉ nghe, màn hình tối, hẹn giờ tắt. Mỗi truyện là một tệp âm thanh liền
// để vẫn nghe được khi khóa màn hình. BHC.BED: lời truyện, BHC.BEDT: {id:[số giây, [mốc bắt đầu từng đoạn]]}
BHC.bed=A=>{
const {$,esc}=A,B=BHC.BED.filter(b=>BHC.BEDT[b.id]),au=new Audio();au.preload='none';
// thu lại truyện thì tăng số v ở đây và trong sw.js để máy đã lưu bản cũ nhận bản mới
const TM=[[0,'Hết truyện này'],[15,'15 phút'],[30,'30 phút'],[-1,'Hết các truyện']];
const src=b=>`audio/t/${b.id}.mp3?v=2`,dur=b=>BHC.BEDT[b.id][0];
let tm=0,i=-1,seg=-1,end=0,left=0,dimT=0,want=false,dl=0;
try{const v=+localStorage['bhc-ngu'];if(TM.some(x=>x[0]===v))tm=v}catch(e){}
const over=()=>tm>0&&Date.now()>=end,arm=()=>{end=tm>0?Date.now()+tm*6e4:0};
const list=()=>{$('zzQ').innerHTML=`<div class="zzT"><span aria-hidden="true">🌙</span><p>Bé nằm thoải mái, nhắm mắt và nghe thôi nhé. Có thể khóa màn hình, truyện vẫn đọc tiếp.</p></div>
 <h3 id="zzL">Tự tắt sau</h3><div class="zzM" role="group" aria-labelledby="zzL">${TM.map(([v,t])=>`<button data-tm="${v}" aria-pressed="${v===tm}">${t}</button>`).join('')}</div>
 <h3>Chọn truyện</h3><div class="zzG">${B.map((b,n)=>`<button data-n="${n}"><span aria-hidden="true">${b.e}</span><span><b>${esc(b.n)}</b><small>${Math.max(1,Math.round(dur(b)/60))} phút</small></span></button>`).join('')}</div>
 ${navigator.serviceWorker?.controller?`<div class="row"><button id="zzD">Tải cả ${B.length} truyện để nghe khi mất mạng (${BHC.BEDMB} MB)</button></div>`:''}<p class="hint" id="zzO" aria-live="polite"></p>`};
const get=async()=>{if(dl)return;dl=1;let bad=0,n=0;const o=t=>{if($('zzO'))$('zzO').textContent=t};o('Đang tải…');for(const b of B){try{const r=await fetch(src(b));if(!r.ok)throw 0;await r.arrayBuffer();o(`Đã tải ${++n}/${B.length} truyện`)}catch(e){bad++}}dl=0;o(bad?'Chưa tải hết. Kiểm tra mạng rồi bấm lại để tải tiếp.':'Đã tải xong. Mất mạng vẫn nghe được.')};
// ---- màn hình nghe ----
const wake=()=>{clearTimeout(dimT);$('zP').classList.remove('dim');if(!au.paused)dimT=setTimeout(()=>$('zP').classList.add('dim'),20000)};
const btn=()=>{const p=au.paused;$('zB').textContent=p?'▶':'❚❚';$('zB').setAttribute('aria-label',p?'Nghe':'Tạm dừng');if('mediaSession'in navigator)navigator.mediaSession.playbackState=p?'paused':'playing'};
const note=t=>{$('zN').textContent=t};
const info=()=>note(tm===0?'Tự tắt khi hết truyện này':tm<0?'Tự tắt khi hết các truyện':`Tự tắt sau khoảng ${Math.max(1,Math.ceil((end-Date.now())/6e4))} phút`);
const put=n=>{seg=n;$('zX').textContent=B[i].t[n]||''};
const go=()=>{want=true;au.volume=1;if(tm>0&&over())arm();info();const p=au.play();if(p)p.catch(e=>{if(want&&e.name!=='AbortError'&&!au.error)btn()})};
const load=n=>{i=(n+B.length)%B.length;const b=B[i];au.src=src(b);$('zE').textContent=b.e;$('zH').textContent=b.n;$('zF').style.width='0';put(0);
 if('mediaSession'in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:b.n,artist:'Trạng Nhí',album:'Truyện trước khi ngủ',artwork:[{src:'icon-512.png',sizes:'512x512',type:'image/png'}]});go()};
const pause=()=>{want=false;au.pause()};
const open=n=>{A.quiet();left=B.length;arm();$('zP').hidden=false;document.body.classList.add('zOn');load(n);$('zB').focus();wake()};
const close=()=>{pause();clearTimeout(dimT);$('zP').hidden=true;document.body.classList.remove('zOn');const b=document.querySelector(`#zzQ [data-n="${i}"]`);if(b){b.focus({preventScroll:true});const r=b.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)b.scrollIntoView({block:'center'})}};
const done=()=>{pause();clearTimeout(dimT);note('Chúc bé ngủ ngon');$('zP').classList.add('dim')};
au.onplay=()=>{btn();wake()};au.onpause=()=>{btn();if(want)want=false};
au.ontimeupdate=()=>{if(i<0||!want)return;const T=BHC.BEDT[B[i].id],t=au.currentTime;let n=0;while(n+1<T[1].length&&T[1][n+1]<=t)n++;$('zF').style.width=Math.min(100,t/T[0]*100)+'%';
 // hết giờ thì nhỏ dần rồi dừng ở cuối đoạn, không cắt ngang câu
 if(over()){au.volume=Math.max(.25,au.volume-.03);if(n>seg){done();return}}if(n!==seg){put(n);info()}};
au.onended=()=>{want=true;if(tm===0||over()||tm<0&&--left<=0)return done();load(i+1)};
au.onerror=()=>{if(i<0||$('zP').hidden)return;want=false;btn();clearTimeout(dimT);$('zP').classList.remove('dim');note('Chưa mở được truyện. Kiểm tra mạng rồi bấm nghe lại.')};
const toggle=()=>{if(au.error||!au.src)return load(i);if(!au.paused)return pause();if(au.ended||au.currentTime>=dur(B[i])-.3)au.currentTime=0;left=B.length;go()};
const skip=d=>{left=B.length;load(i+d)};
$('zB').onclick=toggle;$('zR').onclick=()=>skip(1);$('zL').onclick=()=>skip(-1);$('zC').onclick=close;
$('zP').addEventListener('pointerdown',wake);$('zV').onclick=wake;
$('zP').addEventListener('keydown',e=>{wake();if(e.key==='Escape')close();if(e.key==='Tab'){const l=[...$('zP').querySelectorAll('button:not(#zV)')],k=l.indexOf(document.activeElement);e.preventDefault();l[(k+(e.shiftKey?-1:1)+l.length)%l.length].focus()}});
if('mediaSession'in navigator)for(const [k,f] of [['play',()=>{if(au.paused)toggle()}],['pause',pause],['nexttrack',()=>skip(1)],['previoustrack',()=>skip(-1)]])try{navigator.mediaSession.setActionHandler(k,f)}catch(e){}
$('zzQ').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='zzD')return get();if(b.dataset.tm){tm=+b.dataset.tm;try{localStorage['bhc-ngu']=tm}catch(e){}for(const x of document.querySelectorAll('.zzM button'))x.setAttribute('aria-pressed',+x.dataset.tm===tm);return}open(+b.dataset.n)};
return{show:list,stop:()=>{if(!$('zP').hidden)close()},n:B.length,au}};
