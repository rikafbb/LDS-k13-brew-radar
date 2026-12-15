import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { adaptSqlite } from '../browser/adapter.mjs';
import { createWorkspace,importCsv,csvHeader } from '../etl/store-core.mjs';
import { openStore } from '../etl/store.mjs';
import { evaluateWorkspace,getReport } from '../dashboard/report.mjs';

const require=createRequire(import.meta.url);
const init=require('../browser/vendor/sql-wasm.js');
const sqlite=await init({wasmBinary:readFileSync(new URL('../browser/vendor/sql-wasm.wasm',import.meta.url))});
const schema=readFileSync(new URL('../skema/schema.sql',import.meta.url),'utf8');
const raw=new sqlite.Database();
const browser=adaptSqlite(raw);
browser.exec(schema);
const native=openStore(':memory:');
const sample=readFileSync(process.argv[2]??new URL('../data/template/contoh.csv',import.meta.url),'utf8');
for(const db of [browser,native]){
  const first=createWorkspace(db,'Dataset pertama','USD');
  const second=createWorkspace(db,'Dataset kedua','IDR');
  const result=importCsv(db,first,sample,'Tes',{evaluate:()=>evaluateWorkspace(db,first)});
  assert.ok(result.added>0);
  const again=csvHeader+'\nDemo-1,2026-12-15,09:00,1,Cabang Uji,Espresso,Kopi,22000';
  assert.equal(importCsv(db,second,again,'Uji').added,1);
  assert.equal(importCsv(db,second,again,'Duplikat').duplicates,1);
  const conflict=again.replace('22000','23000')+'\nDemo-2,2026-12-15,09:00,2,Cabang Uji,Latte,Kopi,23000';
  assert.throws(()=>importCsv(db,second,conflict,'Konflik'),/bertentangan/);
  assert.equal(getReport(db,second).period.count,1);
  assert.equal(getReport(db,first).period.count,result.added);
}
const webReport=getReport(browser,1,'Lower Manhattan');
const nodeReport=getReport(native,1,'Lower Manhattan');
for(const field of ['period','data','forecasts','evaluation']){
  assert.deepEqual(JSON.parse(JSON.stringify(webReport[field])),JSON.parse(JSON.stringify(nodeReport[field])));
}
const reopened=adaptSqlite(new sqlite.Database(browser.export()));
assert.deepEqual(getReport(reopened,1).period,webReport.period);
assert.equal(getReport(reopened,2).period.count,1);
console.log('SQLite browser dan Node menghasilkan delapan query serta kalkulasi model yang sama.');
console.log('Impor, duplikat, konflik, isolasi proyek, dan pemulihan database lulus. Baris: '+webReport.period.count);
reopened.close();browser.close();native.close();
