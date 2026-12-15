import { createHash } from 'node:crypto';
import { mkdirSync,readdirSync,readFileSync,statSync } from 'node:fs';
import { join } from 'node:path';
import { importCsv } from './store.mjs';
import { evaluateWorkspace } from '../dashboard/report.mjs';

export const maxCsvBytes=40*1024*1024;

export function refreshInbox(db,inbox) {
  mkdirSync(inbox,{recursive:true});
  const results=[];
  for(const {id} of db.prepare('SELECT id FROM workspace ORDER BY id').all()){
    const folder=join(inbox,String(id));
    mkdirSync(folder,{recursive:true});
    const files=readdirSync(folder,{withFileTypes:true}).filter(e=>e.isFile() && /\.csv$/i.test(e.name));
    for(const {name} of files.sort((a,b)=>a.name.localeCompare(b.name))){
      try {
        const path=join(folder,name);
        if(statSync(path).size>maxCsvBytes) throw Error('CSV melebihi 40 MB.');
        const bytes=readFileSync(path);
        const digest=createHash('sha256').update(bytes).digest('hex');
        const status=importCsv(db,id,bytes.toString('utf8'),'Inbox: '+name,{digest,evaluate:()=>evaluateWorkspace(db,id)});
        results.push({workspace:id,file:name,...status});
      } catch(error) {
        results.push({workspace:id,file:name,status:'PERINGATAN',detail:error.message});
      }
    }
  }
  return results;
}
