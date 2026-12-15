import { readFileSync,writeFileSync } from 'node:fs';
import { openStore,createWorkspace,importCsv } from './store.mjs';
import { refreshInbox,maxCsvBytes } from './inbox.mjs';
import { evaluateWorkspace } from '../dashboard/report.mjs';

const [command,file,third,fourth]=process.argv.slice(2);
const database=process.env.BREW_DB??'data/mentah/brew-radar.sqlite';
if(!['create','import','refresh','export-log'].includes(command)) {
  console.error('Pemakaian: node etl/cli.mjs create NAMA USD | import CSV ID | refresh [folder] | export-log ID FILE');
  process.exit(1);
}
const db=openStore(database);
if(command==='create') console.log(createWorkspace(db,file,third??'USD'));
if(command==='import') {
  const id=Number(third);
  if(!db.prepare('SELECT 1 FROM workspace WHERE id=?').get(id)) throw Error('ID proyek tidak ada.');
  const buffer=readFileSync(file);
  if(buffer.length>maxCsvBytes) throw Error('CSV melebihi 40 MB.');
  console.log(JSON.stringify(importCsv(db,id,buffer.toString('utf8'),'CLI',{evaluate:()=>evaluateWorkspace(db,id)})));
}
if(command==='refresh') {
  const results=refreshInbox(db,file??'data/masuk');
  console.log(JSON.stringify(results,null,2));
  if(results.some(row=>row.status==='PERINGATAN')) process.exitCode=1;
}
if(command==='export-log') {
  if(!third) throw Error('Tentukan direktori dan nama file tujuan.');
  const log=db.prepare(`SELECT imported_at,source,received,inserted,duplicates,status,detail,evaluation
    FROM import_log WHERE workspace_id=? ORDER BY id`).all(Number(file));
  writeFileSync(third,JSON.stringify(log,null,2)+'\n');
}
db.close();
