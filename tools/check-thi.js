// Kiểm tra mọi đề thi: node tools/check-thi.js [số đề ngẫu nhiên mỗi loại]
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');global.window=global;global.BHC={};global.addEventListener=()=>{};global.document={addEventListener(){}};
const run=f=>(0,eval)(fs.readFileSync(path.join(root,f),'utf8'));run('lessons.js');run('content/de-thi.js');run('js/thi.js');
const L=eval(fs.readFileSync(root+'/index.html','utf8').match(/const L=(\[\[[\s\S]*?\]\]);/)[1]),CO=makeCourse(L),T=BHC.thi({$:()=>null,CO,esc:x=>x,prof:()=>({id:'a'})});
const M=+process.argv[2]||150,bad=new Set(),ty={},dup={};let n=0,de=0;for(const g in BHC.DE){const D=BHC.DE[g];D.kho.forEach((x,p)=>{const L=x.split('\n');if(L.length!==8||D.tb[p].length!==8||new Set(D.tb[p]).size!==8)bad.add(g+' kì '+p+' thiếu câu');for(const l of L){const y=l.split('~'),o=[y[1],...(y[2]||'').split('|')];if(y.length!==3||o.length!==(g<4?3:4)||new Set(o).size!==o.length)bad.add('câu lỗi '+l)}})}
const val=s=>+s.replace(/[\s\u00a0]/g,'').replace(',','.');
const good=q=>q.t==='pick'?q.a:q.t==='num'?q.ans.replace(/\u00a0/g,''):q.t==='order'?q.w.reduce((a,w)=>{a.push(q.m.findIndex((x,i)=>x===w&&!a.includes(i)));return a},[]):q.t==='pair'?q.l.map(x=>q.r.indexOf(x[1])):q.it.map(x=>x[1]);
for(const g of [2,3,4,5,6])for(const s of 'TVH')for(const p of [0,1,2,3])for(const k of [0,1,2])for(let i=0;i<(k?1:M);i++){const id=`${g}${s}${p}${k}`,l=T.build(id,i*7919+1);de++;const w=m=>bad.add(id+': '+m);
 if(l.length!==20)w('có '+l.length+' câu');if(l.map(x=>x.d).join('')!=='00000000001111122222')w('sai thứ tự mức khó '+l.map(x=>x.d).join(''));if(k&&JSON.stringify(l)!==JSON.stringify(T.build(id,99)))w('đề không cố định');
 for(const {q,t} of l){n++;ty[q.t]=(ty[q.t]||0)+1;const e=q.key.slice(0,140);if(/undefined|NaN|null/.test(JSON.stringify([q.ask,q.big,q.opts,q.ans,q.say,q.w,q.l].filter(x=>x!==undefined))))w('thiếu dữ liệu '+e);
  if(q.t==='pick'&&(q.opts.length<2||q.opts.length>4||new Set(q.opts).size!==q.opts.length||q.a<0))w('đáp án lỗi '+e);if(q.t==='num'&&(!Number.isFinite(val(q.ans))||val(q.ans)<0))w('số lỗi '+e+q.ans);
  if(q.clips)w('cần nghe '+e);if(!T.right(q,good(q)))w('đúng mà không nhận '+e);if(T.right(q,null))w('bỏ trống mà nhận');if(q.t==='pick'&&T.right(q,(q.a+1)%q.opts.length))w('sai mà nhận '+e);if((s==='T'&&t!=='T')||(s==='V'&&t!=='V'))w('lạc môn')}}
for(const g of [2,3,4,5,6])for(const s of 'TV')for(const p of [0,1,2,3]){const a=T.build(`${g}${s}${p}1`).map(x=>x.q.key),b=T.build(`${g}${s}${p}2`).map(x=>x.q.key),c=a.filter(x=>b.includes(x)).length;if(c)dup[`${g}${s}${p}`]=c}
console.log(`Đã thử ${de} đề, ${n} câu, ${bad.size} lỗi`,ty,'câu trùng giữa đề 1 và đề 2:',dup);[...bad].slice(0,40).forEach(x=>console.log('-',x));process.exit(bad.size?1:0);
