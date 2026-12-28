import fs from 'node:fs';
const read=f=>fs.readFileSync(f,'utf8');
export const bundle=()=>read('index.html').replace(/<link rel="stylesheet" href="styles.css">/,()=>`<style>${read('styles.css')}</style>`).replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>`<script>${read(f)}</script>`);
if(process.argv[1].endsWith('/build.mjs'))fs.writeFileSync('dist/index.html',bundle());
