'use strict';
const $=id=>document.getElementById(id), S=Score, media=matchMedia('(prefers-reduced-motion: reduce)');
let rows=structuredClone(S.defaults),active,frame=0,epoch=0,t=0;
try{
 const data=JSON.parse(localStorage.getItem('tide.score.v1'));
 if(data){for(const r of rows)if(S.valid(data[r.id]))r.ms=data[r.id];$('reduce').checked=data.static===true}
}catch{}
function params(){return {...Object.fromEntries(rows.map(r=>[r.id,r.ms])),static:$('reduce').checked}}
function save(){try{localStorage.setItem('tide.score.v1',JSON.stringify(params()))}catch{$('note').textContent='仅本次生效：未开放本地存储'}}
const end=()=>S.total(rows),still=()=>media.matches||$('reduce').checked;
function paint(time){
 t=still()?end():Math.min(end(),Math.max(0,Math.round(time)));
 const [l,w,p]=rows.map(r=>S.ease(r.ease,S.phase(r,t)));
 $('line').style.strokeDashoffset=1-l;
 $('sea').setAttribute('transform',`translate(${60*(w-1)} ${95*(1-w)})`);
 $('sun').setAttribute('transform',`translate(0 ${45*(1-w)})`);$('sun').style.opacity=w;
 $('type').style.opacity=p;
 Array.from($('type').children).forEach((el,i)=>el.setAttribute('transform',`translate(0 ${S.wave(p,i)})`));
 $('seek').max=end();$('seek').value=t;$('clock').value=`${t} / ${end()} ms`;
 $('play').textContent=frame?'暂停':t===end()?'重播':'播放';
 $('status').textContent=still()?'静态':frame?'播放中':t===end()?'已完成':t?'已暂停':'就绪';
 for(const id of ['play','seek','reset'])$(id).disabled=still();
 if(active){const x=S.phase(active,t), y=S.ease(active.ease,x);
 $('point').setAttribute('cx',280*x);$('point').setAttribute('cy',48-44*y);$('pct').value=(100*y).toFixed(1)+'%'}
}
function stop(){cancelAnimationFrame(frame);frame=0}
function tick(now){if(now-epoch>=end())stop();else frame=requestAnimationFrame(tick);paint(now-epoch)}
$('play').onclick=()=>{if(frame)stop();else{if(t===end())t=0;epoch=performance.now()-t;frame=requestAnimationFrame(tick)}paint(t)};
$('seek').oninput=()=>{stop();paint(+$('seek').value)};
$('reset').onclick=()=>{stop();paint(0)};
function render(id=active?.id){
 const a=S.select(rows,$('query').value,$('filter').value);
 active=a.find(r=>r.id===id)||a[0];$('detail').hidden=!active;
 $('list').textContent=a.length?'':'0 / 3　无匹配轨道，请清空检索或切换分类';
 for(const r of a){const b=document.createElement('button');b.textContent=r.name;
 const s=document.createElement('span');s.textContent=`${r.start}–${r.start+r.ms} ms`;b.append(s);
 b.style.setProperty('--start',100*r.start/end()+'%');b.style.setProperty('--len',100*r.ms/end()+'%');
 b.setAttribute('aria-pressed',r===active);b.onclick=()=>{render(r.id);$('list').querySelector('[aria-pressed=true]').focus()};$('list').append(b)}
 if(active){$('duration').value=active.ms;$('name').textContent=`${active.name} · ${active.ease}  (${a.length}/3)`;
 $('curve').setAttribute('d',Array.from({length:101},(_,i)=>`${i?'L':'M'}${2.8*i} ${48-44*S.ease(active.ease,i/100)}`).join(' '))}
 $('note').textContent='';paint(t)
}
$('filter').onchange=$('query').oninput=()=>render();
document.querySelector('form').onsubmit=e=>{e.preventDefault();const n=$('duration').valueAsNumber;
 if(!S.valid(n)){$('note').textContent='请输入 200–2000 ms，步长 50 ms';return}
 stop();active.ms=n;render();$('note').textContent='已应用';save()};
$('restore').onclick=()=>{stop();rows=structuredClone(S.defaults);$('query').value='';$('filter').selectedIndex=0;$('reduce').checked=false;t=end();render('line');save()};
$('reduce').onchange=()=>{stop();paint(end());save()};media.onchange=()=>{stop();paint(end())};
$('export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({tracks:rows,total:end(),static:still()},null,2)],{type:'application/json'}));a.download='tide-score.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)};
t=end();render();
