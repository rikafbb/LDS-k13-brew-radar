import { strict as verify } from 'node:assert';
import { mkdtempSync,mkdirSync,readFileSync,writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openStore,createWorkspace,importCsv,parseCsv } from './store.mjs';
import { refreshInbox } from './inbox.mjs';
import { evaluateWorkspace,getReport } from '../dashboard/report.mjs';
import { simulate } from '../preskriptif/plan.mjs';

const [csvPath,output='log/replay']=process.argv.slice(2);
if(!csvPath)throw Error('Pemakaian: node etl/replay.mjs CSV_INDUK [DIREKTORI_BUKTI]');
const [header,...rows]=parseCsv(readFileSync(csvPath,'utf8'));
const column=header.indexOf('transaction_date');
if(column<0)throw Error('CSV membutuhkan transaction_date.');
const day=value=>/^\d{5}$/.test(value)
  ?new Date(Date.UTC(1899,11,30)+Number(value)*86400000).toISOString().slice(0,10):value;
const buckets=new Map();
for(const row of rows){
  const key=day(row[column]);
  if(!buckets.has(key))buckets.set(key,[]);
  buckets.get(key).push(row);
}
const dates=[...buckets.keys()].sort();
verify.equal(dates[0],'2023-01-01','Masukan harus workbook Coffee Shop Sales.');
verify.equal(dates.at(-1),'2023-06-30','Masukan harus workbook Coffee Shop Sales.');
verify.equal(rows.length,149116,'Jumlah baris sumber tidak cocok.');
const encode=value=>'"'+String(value??'').replaceAll('"','""')+'"';
const csv=records=>records.map(row=>row.map(encode).join(',')).join('\n')+'\n';
const temp=mkdtempSync(join(tmpdir(),'brew-replay-'));
const db=openStore(join(temp,'replay.sqlite'));
const id=createWorkspace(db,'Maven Roasters - replay historis','USD');
const inbox=join(temp,'inbox'),folder=join(inbox,String(id));
mkdirSync(folder,{recursive:true});
const file=(records)=>csv([header,...records]);
const ranges=[
  ['2023-06-03','2023-06-09'],
  ['2023-06-10','2023-06-16'],
  ['2023-06-17','2023-06-23'],
  ['2023-06-24','2023-06-30']
];
const seed=dates.filter(key=>key<ranges[0][0]).flatMap(key=>buckets.get(key));
verify.equal(importCsv(db,id,file(seed),'Data awal historis',{evaluate:()=>evaluateWorkspace(db,id)}).added,seed.length);
const updates=[],evaluations=[],stock=[];
for(const [first,last] of ranges){
  const batch=dates.filter(key=>key>=first && key<=last).flatMap(key=>buckets.get(key));
  const name=first+'.csv';
  writeFileSync(join(folder,name),file(batch));
  const runs=refreshInbox(db,inbox);
  const run=runs.find(row=>row.file===name);
  verify.equal(run?.status,'OK');
  verify.equal(run.added,batch.length);
  const report=getReport(db,id,'Lower Manhattan');
  verify.equal(report.period.last,last);
  const evaluated=report.evaluation;
  verify.ok(evaluated.length>0);
  const previousWeek=updates.at(-1);
  verify.equal(report.period.count,(previousWeek?.baris_total??seed.length)+run.added);
  const rerun=refreshInbox(db,inbox);
  verify.ok(rerun.every(row=>row.status==='SKIP'));
  updates.push({awal:first,akhir:last,baris_baru:run.added,duplikat:run.duplicates,baris_total:report.period.count,
    produk_cabang_dievaluasi:evaluated.length,pemindaian_ulang:'SKIP',status:run.status});
  evaluations.push(...evaluated.map(({store,product,start,end,n,model,baseline,method})=>({
    batch_akhir:last,cabang:store,produk:product,uji_awal:start,uji_akhir:end,hari_uji:n,
    mae_model:model,mae_baseline:baseline,metode:method
  })));
  stock.push(...report.forecasts.map(f=>({
    batch_akhir:last,cabang:report.store,produk:f.product,awal_prediksi:f.days[0].date,
    ...simulate(f.test.rows,f.method,35,5)
  })));
}
verify.equal(updates.at(-1).baris_total,rows.length);
mkdirSync(output,{recursive:true});
for(const [name,records] of Object.entries({pembaruan:updates,'evaluasi-ulang':evaluations,'simulasi-stok':stock})){
  const header=Object.keys(records[0]);
  writeFileSync(join(output,name+'.csv'),csv([header,...records.map(row=>header.map(key=>row[key]))]));
}
db.close();
console.log(JSON.stringify({seed:seed.length,updates,evaluations:evaluations.length},null,2));
