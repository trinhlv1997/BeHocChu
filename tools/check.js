// Kiểm tra dữ liệu bài học: node tools/check.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');global.window=global;
const run=f=>(0,eval)(fs.readFileSync(path.join(root,f),'utf8'));
run('js/registry.js');for(const f of fs.readdirSync(root+'/content').filter(f=>f.endsWith('.js')).sort())run('content/'+f);run('js/qgen.js');run('js/logic.js');
const html=fs.readFileSync(root+'/index.html','utf8'),L=eval(html.match(/const L=(\[\[[\s\S]*?\]\]);/)[1]);
const once=new Set(),bad=new Set(),N=+process.argv[2]||150;let n=0;
for(const voice of [true,false]){BHC.packs.forEach(()=>0);const C=BHC.build(L,()=>voice);C.errors.forEach(e=>bad.add(e));
 for(const l of C.list){const seen=[],types=[],keys=new Set();for(let i=0;i<N;i++){let q;try{q=l.make({seen:seen.slice(-12),types})}catch(e){bad.add(l.id+': lỗi '+e.stack.split('\n').slice(0,3).join(' '));break}n++;seen.push(q.key);types.push(q.ty);keys.add(q.key);const w=m=>{const h=l.id+q.kn+m;if(once.has(h))return;once.add(h);bad.add(`${l.id} [${q.kn}]: ${m} | ${q.ask} ${q.opts||q.w||JSON.stringify(q.l||q.it||'')}`)};
  if(q.need&&!voice)w('cần giọng đọc');if(!q.ask||/undefined|NaN|null/.test(JSON.stringify([q.ask,q.big,q.opts,q.w,q.l,q.why,q.say,q.ans].filter(x=>x!==undefined))))w('thiếu dữ liệu');
  if(q.t==='pick'){if(q.opts.length<2||q.opts.length>4||new Set(q.opts.map(x=>x.replace(/\s+/g,' '))).size!==q.opts.length||q.a<0||q.opts.some(o=>!o.trim()))w('đáp án lỗi');if(!q.why&&!q.clips&&!['hearw'].includes(q.ty))w('thiếu giải thích')}
  if(q.t==='pair'&&(q.l.length<3||new Set(q.l.map(x=>x[0])).size!==q.l.length||new Set(q.r).size!==q.r.length))w('cặp lỗi');
  if(q.t==='bask'&&(q.names.length<2||q.it.length<4||q.it.some(x=>!x[0])))w('giỏ lỗi');
  if(q.t==='order'&&(q.w.length<2||q.m.join()===q.w.join()&&new Set(q.w).size>1))w('thứ tự lỗi')}
  if(keys.size<8)bad.add(l.id+': chỉ có '+keys.size+' câu khác nhau');if(l.mem)for(let i=0;i<5;i++){const m=l.mem();if(m.t==='mem'&&(m.l.length<3||m.l.some(x=>!x[0]||!x[1])))bad.add(l.id+': thẻ nhớ lỗi '+JSON.stringify(m.l))}
  for(const k of l.gens){const y=l.make({only:k.k});if(y.kn!==k.k&&!y.need&&voice)bad.add(l.id+': không gọi lại được mã '+k.k)}
  if(!l.cards.length&&!l.pages)bad.add(l.id+': không có phần học')}
 if(voice){const s={};C.list.forEach(l=>s[l.sub]=(s[l.sub]||0)+1);console.log('Số bài:',C.list.length,s,'| vần:',BHC.RIMES.length)}}
console.log(`Đã thử ${n} câu, ${bad.size} lỗi`);[...bad].slice(0,60).forEach(x=>console.log('-',x));process.exit(bad.size?1:0);
