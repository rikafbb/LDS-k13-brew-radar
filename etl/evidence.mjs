import { writeFileSync,mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { openStore } from '../etl/store.mjs';
import { runQuery,queries,evaluateWorkspace,getReport } from '../dashboard/report.mjs';
import { recommendedUnits,simulate } from '../preskriptif/plan.mjs';

const [path,idText,out]=process.argv.slice(2);
const id=Number(idText);
if(!path || !Number.isSafeInteger(id) || !out) throw Error('node etl/evidence.mjs DATABASE ID DIREKTORI');
const db=openStore(path);
const report=getReport(db,id,'Lower Manhattan');
if(!report.period.count) throw Error('Dataset kosong.');
for(const path of ['sql/hasil','model','preskriptif']) mkdirSync(join(out,path),{recursive:true});
function writeCsv(file,rows,keys=Object.keys(rows[0]??{})){
  const encode=value=>'"'+String(value??'').replaceAll('"','""')+'"';
  const result=[keys.map(encode).join(','),...rows.map(row=>keys.map(key=>encode(row[key])).join(','))];
  writeFileSync(join(out,file),result.join('\n')+'\n');
}
for(const key of Object.keys(queries)) writeCsv('sql/hasil/'+key+'.csv',runQuery(db,key,id));
const evaluation=evaluateWorkspace(db,id);
writeCsv('model/hasil-evaluasi.csv',evaluation);
const capacity=35,buffer=5;
const plans=report.forecasts.flatMap(f=>f.days.map(d=>({cabang:report.store,produk:f.product,tanggal:d.date,prediksi:d.units,
  kapasitas:capacity,cadangan_persen:buffer,saran:recommendedUnits(d.units,capacity,buffer)})));
writeCsv('preskriptif/simulasi-rencana.csv',plans);
const validation=report.forecasts.map(f=>({produk:f.product,...simulate(f.test.rows,f.method,capacity,buffer)}));
writeCsv('preskriptif/simulasi-uji.csv',validation);
const metadata={period:report.period,stores:report.branches,first:report.forecasts[0],plans:plans.slice(0,7),
  diagnostics:report.data.G1.slice(0,2),validation,models:evaluation.slice(0,3)};
writeFileSync(join(out,'ringkasan-bukti.json'),JSON.stringify(metadata,null,2)+'\n');
db.close();
