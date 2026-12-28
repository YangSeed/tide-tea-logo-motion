const Score={
 defaults:[
 {"id":"line","name":"茶盏描边","kind":"图形","start":0,"ms":1000,"ease":"out"},
 {"id":"sea","name":"潮涌日升","kind":"图形","start":400,"ms":1200,"ease":"smooth"},
 {"id":"type","name":"波浪字标","kind":"字标","start":1100,"ms":900,"ease":"smooth"}
],
 valid:n=>Number.isInteger(n)&&n>=200&&n<=2000&&n%50===0,
 total:a=>Math.max(...a.map(r=>r.start+r.ms)),
 ease:(k,x)=>k==='out'?1-(1-x)**3:x*x*(3-2*x),
 phase:(r,t)=>Math.min(1,Math.max(0,(t-r.start)/r.ms)),
 select:(a,q,k)=>a.filter(r=>(k==='全部'||r.kind===k)&&r.name.includes(q.trim())).sort((a,b)=>a.start-b.start),
 wave:(p,i)=>-18*Math.sin(Math.PI*p)*Math.sin(Math.PI*2*p-i*Math.PI/3)
};
if(typeof module!=='undefined')module.exports=Score;
