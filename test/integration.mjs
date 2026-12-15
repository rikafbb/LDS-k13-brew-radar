import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { request } from 'node:http';
import { fileURLToPath } from 'node:url';
import { mkdtempSync,mkdirSync,readFileSync,writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openStore,createWorkspace,importCsv,csvHeader } from '../etl/store.mjs';
import { evaluateWorkspace,getReport } from '../dashboard/report.mjs';
import { refreshInbox } from '../etl/inbox.mjs';
import { simulate } from '../preskriptif/plan.mjs';

const tmp=mkdtempSync(join(tmpdir(),'brew-radar-test-'));
const path=join(tmp,'test.sqlite'),inbox=join(tmp,'inbox');
const db=openStore(path);
const main=createWorkspace(db,'Maven Roasters','USD');
const other=createWorkspace(db,'Data Sendiri','IDR');
const csv=readFileSync(process.argv[2],'utf8');
const run=(id,data)=>importCsv(db,id,data,'Tes',{evaluate:()=>evaluateWorkspace(db,id)});
const first=run(main,csv);
assert.equal(first.added,149116);
const original=getReport(db,main,'Lower Manhattan');
assert.equal(original.branches.length,3);
assert.equal(Object.keys(original.data).length,8);
assert.ok(original.forecasts.every(f=>f.test.rows.length>0));
assert.ok(simulate(original.forecasts[0].test.rows,original.forecasts[0].method,20,5).days>0);
const otherRow='1,2024-01-01,13:00,2,Cabang Contoh,Espresso,Kopi,12000';
assert.equal(run(other,csvHeader+'\n'+otherRow).added,1);
assert.equal(run(other,csvHeader+'\n'+otherRow).duplicates,1);
assert.throws(()=>run(other,csvHeader+'\n'+otherRow.replace('12000','9900')),/bertentangan/);
assert.throws(()=>run(other,csvHeader+'\n'+otherRow.replace(/^1,/,'2,')+'\n3,2024-02-31,09:00,2,Toko,Kopi,Kopi,5000'),/Baris 3/);
assert.equal(getReport(db,other).period.count,1);
assert.equal(getReport(db,main).period.count,149116);

const folder=join(inbox,String(main));
mkdirSync(folder,{recursive:true});
for(let i=1;i<=2;i++){
  writeFileSync(join(folder,i+'.csv'),csvHeader+'\n'+[('TEST-'+i),'2023-07-0'+i,'08:00',20,'Lower Manhattan',original.forecasts[0].product,'Coffee',3].join(','));
  assert.equal(refreshInbox(db,inbox).filter(x=>x.added).length,1);
}
assert.equal(refreshInbox(db,inbox).filter(x=>x.added).length,0);
assert.equal(getReport(db,main,'Lower Manhattan').period.count,149118);
assert.ok(getReport(db,main,'Lower Manhattan').evaluation.length);
assert.notDeepEqual(getReport(db,main,'Lower Manhattan').data.G1,original.data.G1);
assert.notEqual(getReport(db,main,'Lower Manhattan').forecasts[0].days[0].date,original.forecasts[0].days[0].date);

const port=3489,host='http://127.0.0.1:'+port;
const proc=spawn(process.execPath,[new URL('../dashboard/server.mjs',import.meta.url).pathname.replace(/^\/(?=[A-Z]:)/i,'')],{
  env:{...process.env,BREW_DB:path,BREW_INBOX:inbox,PORT:String(port),BREW_REFRESH_MINUTES:'0.005'},
  stdio:['ignore','pipe','inherit']
});
try{
  await Promise.race([once(proc.stdout,'data'),new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Server tidak merespons')),4000);timer.unref()})]);
  const page=await fetch(host);
  assert.equal(page.status,200);
  assert.match(await page.text(),/Brew Radar/);
  assert.equal((await (await fetch(host+'/api/projects')).json()).length,2);
  assert.equal((await fetch(host+'/api/projects/1/import',{method:'POST',headers:{origin:'https://example.com'},body:'test'})).status,403);
  const manual=await fetch(host+'/api/projects/2/import',{method:'POST',headers:{origin:host},body:csvHeader+'\n'+otherRow.replace(/^1,/,'2,')});
  assert.equal((await manual.json()).added,1);
  const rawReport=await (await fetch(host+'/api/projects/2/report')).json();
  assert.equal(rawReport.period.count,2);
  writeFileSync(join(inbox,String(other),'timer.csv'),csvHeader+'\n'+otherRow.replace(/^1,/,'3,'));
  for(let attempts=0;attempts<20 && getReport(db,other).period.count!==3;attempts++)
    await new Promise(ok=>setTimeout(ok,150));
  assert.equal(getReport(db,other).period.count,3);
  assert.equal(getReport(db,main).period.count,149118);
}finally{
  proc.kill();
  db.close();
}
console.log('Lulus: data asli, 8 query, ramalan dan saran, pemisahan proyek, rollback, impor HTTP, dua refresh, deduplikasi dan timer.');

const reviewHost='review.example.test';
const review=spawn(process.execPath,[fileURLToPath(new URL('../dashboard/server.mjs',import.meta.url))],{
  env:{...process.env,BREW_DB:path,PORT:'3490',BREW_REVIEW_ORIGIN:'https://'+reviewHost,BREW_REVIEW_PROJECT:String(main)},
  stdio:['ignore','pipe','inherit']
});
const reviewFetch=(route,method='GET',host=reviewHost)=>new Promise((resolve,reject)=>{
  const req=request({hostname:'127.0.0.1',port:3490,path:route,method,headers:{host}},res=>{
    let body='';
    res.on('data',chunk=>{body+=chunk});
    res.on('end',()=>resolve({status:res.statusCode,data:JSON.parse(body)}));
  });
  req.on('error',reject);
  req.end();
});
try{
  await Promise.race([once(review.stdout,'data'),new Promise((_,reject)=>{const timer=setTimeout(()=>reject(Error('Mode peninjauan tidak merespons')),4000);timer.unref()})]);
  assert.equal((await reviewFetch('/api/config')).data.review,true);
  assert.deepEqual((await reviewFetch('/api/projects')).data.map(x=>x.id),[main]);
  assert.equal((await reviewFetch('/api/projects/'+other+'/report')).status,400);
  assert.equal((await reviewFetch('/api/projects/'+main+'/report')).data.logs.length,0);
  assert.equal((await reviewFetch('/api/projects','POST')).status,405);
  assert.equal((await reviewFetch('/api/config','GET','other.example.test')).status,403);
}finally{review.kill()}
console.log('Lulus: mode review hanya-baca, satu proyek, pemisahan data dan hostname.');
