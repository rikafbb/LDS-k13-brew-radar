import { adaptSqlite } from './adapter.mjs';
import { createWorkspace,importCsv,csvHeader } from '../etl/store-core.mjs';
import { buildReporting } from '../dashboard/report-core.mjs';
import { readStorage,writeStorage } from './storage.mjs';

function exportCsv(db,id){
  const rows=db.prepare(`SELECT transaction_id,day,time,quantity,store,product,category,price_minor/100.0 AS unit_price
    FROM sale WHERE workspace_id=? ORDER BY day,time,transaction_id`).all(id);
  const field=val=>'"'+String(val).replaceAll('"','""')+'"';
  return csvHeader+'\r\n'+rows.map(row=>Object.values(row).map(field).join(',')).join('\r\n');
}

export function buildService(sqlite,storage,schema,querySql){
  const report=buildReporting(querySql);
  return async (action,options={})=>{
    const {version,bytes}=await readStorage(storage);
    const raw=bytes?new sqlite.Database(bytes):new sqlite.Database();
    const db=adaptSqlite(raw);
    try{
      db.exec('PRAGMA foreign_keys=ON;');
      if(!bytes)db.exec(schema);
      if(action==='list')return db.prepare('SELECT id,name,currency FROM workspace ORDER BY id').all();
      if(action==='create'){
        const id=createWorkspace(db,options.name,options.currency);
        await writeStorage(storage,version,db.export());
        return {id};
      }
      const id=Number(options.id);
      if(!Number.isSafeInteger(id) || id<1 || !db.prepare('SELECT 1 FROM workspace WHERE id=?').get(id))
        throw Error('Proyek tidak ditemukan.');
      if(action==='report')return report.getReport(db,id,options.store);
      if(action==='export')return exportCsv(db,id);
      if(action==='import'){
        let outcome,validationError;
        try{
          outcome=importCsv(db,id,options.csv,'Impor browser',{evaluate:()=>report.evaluateWorkspace(db,id)});
        }catch(error){
          validationError=error;
        }
        // Preserve warnings and successful imports. A stale tab cannot overwrite another tab.
        await writeStorage(storage,version,db.export());
        if(validationError)throw validationError;
        return outcome;
      }
      throw Error('Operasi tidak dikenal.');
    }finally{db.close()}
  };
}
