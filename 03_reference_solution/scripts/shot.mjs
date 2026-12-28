import fs from 'node:fs';import {execFileSync} from 'node:child_process';import {pathToFileURL} from 'node:url';import os from 'node:os';import path from 'node:path';import {bundle} from './build.mjs';
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'tea-')),html=path.join(tmp,'proof.html');
const views={'01-main':'','02-detail':`$('list').lastChild.click();paint(1550)`, '03-state':`$('reduce').click();$('query').value='空';render()`};
for(const [name,action] of Object.entries(views)){
 fs.writeFileSync(html,bundle()+`<script>${action};document.activeElement.blur()</script>`);
 const dest=path.resolve(process.argv[2]||'screenshots');fs.mkdirSync(dest,{recursive:true});
 execFileSync(process.env.CHROME||'chromium',['--headless','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--user-data-dir='+tmp+'/'+name,'--window-size=1280,720','--screenshot='+dest+'/'+name+'.png',pathToFileURL(html).href],{stdio:'inherit'});console.log(name)
}
