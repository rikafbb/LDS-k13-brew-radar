import { DatabaseSync } from 'node:sqlite';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { getReport } from '../dashboard/report.mjs';

const [file,idText,destination]=process.argv.slice(2);
const id=Number(idText);
if(!file || !Number.isSafeInteger(id) || !destination)
  throw Error('Pemakaian: node etl/export-review.mjs DATABASE PROJECT_ID DIREKTORI_KOSONG');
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
for(const name of ['index.html','style.css'])copyFileSync(new URL('../dashboard/'+name,import.meta.url),at(name));
copyFileSync(new URL('../preskriptif/plan.mjs',import.meta.url),at('plan.mjs'));
let app=readFileSync(new URL('../dashboard/app.mjs',import.meta.url),'utf8');
app=app.replace("const res=await fetch(path,body===undefined?{}:{method:'POST',body});",`if(body!==undefined) throw Error('Versi demo bersifat baca-saja.');
  const source=new URL(path,location.origin);
  const match=source.pathname.startsWith('/api/projects/') && source.pathname.endsWith('/report');
  const slug=reportIds[source.searchParams.get('store')]??'0';
  const asset=match?'./report-'+slug+'.json':source.pathname==='\/api\/projects'?'./projects.json':'./config.json';
  const res=await fetch(asset);`);

app=app.replace("document.querySelector('.workspace-note').lastChild.textContent=' Mode peninjauan';",
  "document.querySelector('.workspace-note').lastChild.textContent=' Demo historis';");
const ids=Object.fromEntries(report.branches.map((branch,index)=>[branch.cabang,String(index)]));
writeFileSync(at('app.mjs'),'const reportIds=Object.assign(Object.create(null),'+JSON.stringify(ids)+');\n'+app);
const json=(name,value)=>writeFileSync(at(name),JSON.stringify(value)+'\n');
json('config.json',{review:true});
json('projects.json',[project]);
for(const [index,{cabang}] of report.branches.entries()){
  const data=getReport(db,id,cabang);
  delete data.logs;
  // Show evaluation aggregates and forecasts without transaction-level records.
  for(const item of data.forecasts){delete item.validation.rows;item.test.rows=item.test.rows.map(x=>({actual:x.actual,model:x.model,baseline:x.baseline}));}
  json('report-'+index+'.json',data);
}
db.close();
const html=readFileSync(at('index.html'),'utf8').replace('<p id="status"',`<p class="note">Demo historis dari <a href="https://www.kaggle.com/datasets/keremkarayaz/coffee-shop-sales">Coffee Shop Sales</a>. Ringkasan SQLite per 30 Juni 2023. Hanya-baca.</p>
<p id="status"`);
writeFileSync(at('index.html'),html);
writeFileSync(at('_headers'),`/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Content-Security-Policy: default-src 'self'; style-src 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'
`);
console.log('Ekspor tiga cabang berhasil. Hanya ringkasan demo dan aset dashboard.');
