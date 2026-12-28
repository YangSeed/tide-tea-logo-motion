import {bundle} from './build.mjs';import fs from 'node:fs';import {execFileSync} from 'node:child_process';import {pathToFileURL} from 'node:url';import os from 'node:os';import path from 'node:path';
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'proof-')),html=path.join(tmp,'test.html');
function run(){
 let count=0;const ok=v=>{if(!v)throw Error('check '+(count+1));count++};
 try{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)throw Error('Playback tests require prefers-reduced-motion: no-preference. Disable reduced motion for this run; see F5 for reduced-motion testing.');
 ok(document.documentElement.scrollWidth<=innerWidth);ok(t===2000);$('reset').click();ok(t===0);$('play').click();ok(frame);$('play').click();ok(!frame);
 paint(500);ok(+$('line').style.strokeDashoffset===.125);paint(1000);ok($('sea').getAttribute('transform')==='translate(-30 47.5)');
 $('list').lastChild.click();paint(1550);ok($('pct').value==='50.0%');ok(Math.abs($('type').children[1].transform.baseVal[0].matrix.f+15.588)<.001);
 $('query').value='空';render();ok($('detail').hidden);$('query').value=' 潮 ';$('filter').selectedIndex=1;render();ok(active.id==='sea'&&$('list').childElementCount===1);
 for(const ms of [225,2000]){$('duration').value=ms;document.querySelector('form').requestSubmit();ok(end()===(ms===225?2000:2400))}
 ok(JSON.parse(localStorage.getItem('tide.score.v1')).sea===2000);$('reduce').click();ok(t===2400&&$('seek').disabled);$('restore').click();ok(t===2000&&!still());
 const p95=Array.from({length:100},(_,i)=>{let a=performance.now();paint(i*20);return performance.now()-a}).sort((a,b)=>a-b)[94];ok(p95<100);
 parent.document.title=`PASS ${count} width=${innerWidth} p95=${p95.toFixed(3)}ms`;
 }catch(e){parent.document.title='FAIL '+e}
}
const doc=(bundle()+`<script>(${run})()</script>`).replaceAll("&","&amp;").replaceAll('"',"&quot;");
for(const width of [1280,390]){
 fs.writeFileSync(html,`<!doctype html><title>pending</title><iframe width="${width}" height="844" srcdoc="${doc}"></iframe>`);
 const result=execFileSync(process.env.CHROME||'chromium',['--headless','--disable-gpu','--disable-dev-shm-usage','--user-data-dir='+tmp+'/'+width,'--window-size='+width+',844','--dump-dom',pathToFileURL(html).href],{encoding:'utf8'});
 const msg=result.match(/<title>(.*?)<\/title>/)?.[1];console.log(msg);if(!msg?.startsWith('PASS')||!msg.includes('width='+width+' '))process.exitCode=1
}
