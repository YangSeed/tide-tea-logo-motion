import fs from 'node:fs';import assert from 'node:assert/strict';import S from '../src/store.js';import {bundle} from './build.mjs';
const read=p=>fs.readFileSync(p,'utf8');
function test(label,condition){assert.ok(condition,label);console.log('PASS',label)}
const req=read('../01_request/原始需求.md'),rubric=read('../04_rubric.md'),sources=read('../SOURCES.md');
for(const p of ['../01_request/原始需求.md','../02_inputs/docs/rules.md','../02_inputs/data/score.json','../04_rubric.md','../README.md','../LICENSE','../CONSTRAINT.md','../DEDUP.md','index.html','styles.css','src/store.js','src/app.js','dist/index.html','README.md'])test(p,read(p).trim().length>=200);
for(const key of ['Visual Coding','SVG 与动画','专家','第一轮','第二轮','第三轮'])test(key,req.includes(key));
for(const n of ['01-main','02-detail','03-state']){
 test(n+' SVG',read('../02_inputs/'+n+'.svg').includes('viewBox="0 0 1280 720"'));
 for(const [p,w] of [['../02_inputs/',2560],['screenshots/',1280]]){const b=fs.readFileSync(p+n+'.png');test(p+n,b.toString('ascii',1,4)==='PNG'&&b.readUInt32BE(16)===w&&b.readUInt32BE(20)===w*9/16)}
}
test('bundle',bundle()===read('dist/index.html'));test('offline',!/(?:src|href)=["']https?:|@import|fetch\(/.test(bundle()));
test('stroke',/pathLength="1" stroke-dasharray="1"/.test(bundle()));
const rows=JSON.parse(read('../02_inputs/data/score.json'));assert.deepEqual(S.defaults,rows);test('timing',S.total(rows)===2000&&rows.map(r=>r.start+r.ms).join()==='1000,1600,2000');
for(const [r,time,target] of [[0,500,.875],[1,700,.15625],[1,1000,.5],[1,1300,.84375],[2,1550,.5],[2,0,0],[2,2100,1]])test('sample '+time,Math.abs(S.ease(rows[r].ease,S.phase(rows[r],time))-target)<1e-8);
test('glyph',Math.abs(S.wave(.5,1)+15.588)<.001);test('filter',S.select(rows,' 潮 ','图形').length===1);test('stable',S.select([{...rows[1],start:0},rows[0],rows[2]],'','图形').map(r=>r.id).join()==='sea,line');test('bounds',[200,950,2000].every(S.valid)&&![0,225,2050,250.5].some(S.valid));
for(const c of 'VFQ')test('rubric '+c,rubric.split('\n').filter(s=>s.startsWith(c)&&/步骤.*预期.*判定/.test(s)).length===6);
function visit(dir){for(const entry of fs.readdirSync('../'+dir,{withFileTypes:true})){const p=dir+entry.name;if(entry.isDirectory())visit(p+'/');else test(p,sources.includes(p))}}
visit('02_inputs/');test('license',sources.includes('授权覆盖 AI 模型训练与评测，并允许改写加工')&&sources.includes('CC0')&&sources.includes('MIT'));test('scope',read('../CONSTRAINT.md').includes('品牌 Logo 动效'));
console.log('RESULT: PASS ac=5');
