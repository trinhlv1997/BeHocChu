// Âm thanh do máy tạo ra: nhạc cụ, nốt nhạc, nhịp, tiếng chạm. Không cần tệp âm thanh.
BHC.sound=getAC=>{
const SC=[262,294,330,349,392,440,494,523];let live=[];
const env=(c,t,v,d,a=.01)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(c.destination);return g};
const osc=(c,f,t,d,v,ty='sine',f2)=>{const o=c.createOscillator();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*.7);o.connect(env(c,t,v,d));o.start(t);o.stop(t+d+.05);live.push(o)};
const noise=(c,t,d,v,fq)=>{const b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=b;f.type='bandpass';f.frequency.value=fq;s.connect(f).connect(env(c,t,v,d,.004));s.start(t);live.push(s)};
const pluck=(c,f,t,d,v)=>{const n=Math.round(c.sampleRate/f),b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),x=b.getChannelData(0),r=Array.from({length:n},()=>Math.random()*2-1);for(let i=0;i<x.length;i++){const k=i%n;x[i]=r[k];r[k]=(r[k]+r[(k+1)%n])*.4985}const s=c.createBufferSource();s.buffer=b;s.connect(env(c,t,v,d,.003));s.start(t);live.push(s)};
const piano=(c,f,t,v=.3)=>{osc(c,f,t,1.1,v,'triangle');osc(c,f*2,t,.6,v*.3);osc(c,f*3,t,.3,v*.12)},drum=(c,t,v=.8)=>{osc(c,150,t,.35,v,'sine',55);noise(c,t,.08,v*.4,900)};
const I={piano:(c,t)=>([262,330,392,523].forEach((f,i)=>piano(c,f,t+i*.28)),1.9),drum:(c,t)=>([0,.4,.8,1,1.2].forEach(x=>drum(c,t+x)),1.6),guitar:(c,t)=>([165,220,294,392].forEach((f,i)=>pluck(c,f,t+i*.22,1.8,.5)),2.4),
bell:(c,t)=>([0,.7].forEach(x=>[1,2.4,3.9,5.4].forEach((m,i)=>osc(c,620*m,t+x,1.6/(i+1),.22/(i+1)))),2.2),flute:(c,t)=>([523,587,659,587,523].forEach((f,i)=>{osc(c,f,t+i*.32,.42,.24);noise(c,t+i*.32,.3,.03,f*2)}),1.9),
gong:(c,t)=>([1,1.48,2.1,2.7,3.6].forEach((m,i)=>osc(c,130*m,t,2.8/(1+i*.4),.24/(1+i*.5))),2.6),wood:(c,t)=>([523,659,784,659,1046].forEach((f,i)=>{osc(c,f,t+i*.2,.22,.4,'triangle');noise(c,t+i*.2,.03,.3,1800)}),1.3),
high:(c,t)=>(osc(c,1319,t,.7,.25),osc(c,1568,t+.35,.7,.25),1.1),low:(c,t)=>(osc(c,110,t,.8,.55,'triangle'),osc(c,98,t+.4,.8,.55,'triangle'),1.3),loud:(c,t)=>(drum(c,t,1),drum(c,t+.3,1),.8),soft:(c,t)=>(drum(c,t,.13),drum(c,t+.3,.13),.8),
fast:(c,t)=>{for(let i=0;i<10;i++)drum(c,t+i*.17,.6);return 1.9},slow:(c,t)=>{for(let i=0;i<4;i++)drum(c,t+i*.8,.6);return 3},beat2:(c,t)=>{for(let i=0;i<6;i++)drum(c,t+i*.42,i%2?.18:.9);return 2.7},beat3:(c,t)=>{for(let i=0;i<9;i++)drum(c,t+i*.36,i%3?.18:.9);return 3.4},
tap:(c,t)=>(osc(c,520,t,.07,.1,'triangle',760),.08),pop:(c,t)=>(osc(c,300,t,.12,.35,'sine',900),.12),no:(c,t)=>(osc(c,240,t,.22,.16,'triangle',170),.25),coin:(c,t)=>(osc(c,988,t,.1,.16,'square'),osc(c,1319,t+.09,.3,.16,'square'),.4),win:(c,t)=>([523,659,784,1047,1319].forEach((f,i)=>piano(c,f,t+i*.12,.28)),1.4)};
const stop=()=>{for(const x of live)try{x.stop()}catch(e){}live=[]};
// play(['piano','n0','d3']) trả về số giây sẽ kêu
const play=(l,keep)=>{const c=getAC();if(!c)return 0;if(!keep)stop();if(live.length>200)live=live.slice(-60);let t=c.currentTime+.03,s=t;for(const k of l){let d=.5;if(/^n\d$/.test(k)){piano(c,SC[+k[1]],t,.35);d=.75}else if(/^d\d$/.test(k)){for(let i=0;i<+k[1];i++)drum(c,t+i*.55);d=+k[1]*.55+.2}else if(I[k])d=I[k](c,t)+(l.length>1?.35:0);t+=d}return t-s};
return{play,stop,has:k=>!!I[k]||/^[nd]\d$/.test(k)}};
