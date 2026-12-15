import { DatabaseSync } from 'node:sqlite';
import { copyFileSync,mkdirSync,readFileSync,writeFileSync } from 'node:fs';
import { resolve,join,dirname } from 'node:path';
import { getReport,reportSql } from '../dashboard/report.mjs';
import { csvHeader } from './store-core.mjs';

const [file,idText,destination]=process.argv.slice(2);
const id=Number(idText);
if(!file || !Number.isSafeInteger(id) || !destination)
  throw Error('Pemakaian: node etl/export-review.mjs DATABASE PROJECT_ID DIREKTORI_BARU');
const db=new DatabaseSync(file,{readOnly:true});
const project=db.prepare('SELECT id,name,currency FROM workspace WHERE id=?').get(id);
if(!project || project.name!=='Maven Roasters' || project.currency!=='USD')
  throw Error('Ekspor publik hanya mendukung proyek demo Maven Roasters.');
const report=getReport(db,id);
const allowedNames=["Astoria","Hell's Kitchen","Lower Manhattan"];
if(report.period.count!==149116 || report.period.first!=='2023-01-01' || report.period.last!=='2023-06-30' ||
    JSON.stringify(report.branches.map(b=>b.cabang).sort())!==JSON.stringify(allowedNames))
  throw Error('Cakupan proyek tidak cocok dengan snapshot Coffee Shop Sales yang disetujui.');
const out=resolve(destination);
mkdirSync(out,{recursive:false});
const at=name=>join(out,name);
function copy(source,target=source){
  mkdirSync(dirname(at(target)),{recursive:true});
  copyFileSync(new URL('../'+source,import.meta.url),at(target));
}
for(const name of ['index.html','app.mjs','style.css'])copy('dashboard/'+name,name);
copy('browser/transport.mjs','transport.mjs');
copy('preskriptif/plan.mjs','plan.mjs');
for(const file of ['worker.js','service.mjs','adapter.mjs','storage.mjs','vendor/sql-wasm.js','vendor/sql-wasm.wasm','vendor/LICENSE'])
  copy('browser/'+file);
for(const file of ['dashboard/report-core.mjs','model/forecast.mjs','etl/store-core.mjs'])copy(file);
copy('data/template/contoh.csv','contoh.csv');
writeFileSync(at('template.csv'),csvHeader+'\r\n');
const sourceSchema=readFileSync(new URL('../skema/schema.sql',import.meta.url),'utf8');
writeFileSync(at('browser/db-assets.mjs'),
  'export const schema='+JSON.stringify(sourceSchema)+';\nexport const queries='+JSON.stringify(reportSql)+';\n');

const ids=Object.fromEntries(report.branches.map((branch,index)=>[branch.cabang,index]));
writeFileSync(at('demo-branches.json'),JSON.stringify(ids)+'\n');
for(const [index,{cabang}] of report.branches.entries()){
  const data=getReport(db,id,cabang);
  data.logs=[];
  for(const item of data.forecasts){
    delete item.validation.rows;
    item.test.rows=item.test.rows.map(x=>({actual:x.actual,model:x.model,baseline:x.baseline}));
  }
  writeFileSync(at('report-'+index+'.json'),JSON.stringify(data)+'\n');
}
db.close();
const html=readFileSync(at('index.html'),'utf8').replace('<p id="status"',`<p class="note" id="demo-credit">Demo historis dari <a href="https://www.kaggle.com/datasets/keremkarayaz/coffee-shop-sales">Coffee Shop Sales</a>. Ringkasan SQLite per 30 Juni 2023.</p>
<p id="status"`);
writeFileSync(at('index.html'),html);
writeFileSync(at('_headers'),`/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Content-Security-Policy: default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'; worker-src 'self'; style-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; object-src 'none'
`);
console.log('Paket Cloudflare berisi ringkasan demo dan mesin SQLite untuk proyek privat di browser.');
