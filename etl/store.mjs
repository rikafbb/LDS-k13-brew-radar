import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';

export function openStore(path) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive:true });
  const db = new DatabaseSync(path);
  db.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;');
  db.exec(readFileSync(new URL('../skema/schema.sql', import.meta.url),'utf8'));
  return db;
}

export function createWorkspace(db,name,currency) {
  if (typeof name!=='string' || !name.trim() || name.trim().length>80 ||
      typeof currency!=='string' || !/^[A-Z]{3}$/.test(currency)) {
    throw new Error('Isi nama proyek dan kode mata uang tiga huruf.');
  }
  return Number(db.prepare('INSERT INTO workspace(name,currency) VALUES (?,?)').run(name.trim(),currency).lastInsertRowid);
}

export const csvHeader = 'transaction_id,transaction_date,transaction_time,transaction_qty,store_location,product_detail,product_category,unit_price';

export function parseCsv(data) {
  data=data.replace(/^\uFEFF/,'');
  const rows=[];
  let row=[], field='', quoted=false, closed=false;
  for (let i=0; i<data.length; i++) {
    const c=data[i];
    if (quoted) {
      if (c!=='"') field+=c;
      else if (data[i+1]==='"') { field+='"'; i++; }
      else { quoted=false; closed=true; }
    } else if (c===',' || c==='\n' || c==='\r') {
      row.push(field); field=''; closed=false;
      if(c!==',') {
        if (c==='\r' && data[i+1]==='\n') i++;
        if (row.some(value=>value.trim())) rows.push(row);
        row=[];
      }
    } else if (c==='"' && !field && !closed) quoted=true;
    else {
      if (closed || c==='"') throw Error('Kutipan CSV tidak valid.');
      field+=c;
    }
  }
  if(quoted) throw Error('Tanda kutip CSV belum ditutup.');
  row.push(field);
  if(row.some(value=>value.trim())) rows.push(row);
  return rows;
}

function normalize(values,line) {
  const [id,rawDay,rawTime,quantity,store,product,category,amount]=values.map(x=>x.trim());
  let day=rawDay, time=rawTime;
  if (/^\d{5}$/.test(day) && Number(day)>=61 && Number(day)<=90000)
    day=new Date(Date.UTC(1899,11,30)+Number(day)*86400000).toISOString().slice(0,10);
  if (/^(?:0(?:\.\d+)?|\.\d+)(?:e-\d+)?$/i.test(time) && Number(time)<1) {
    const seconds=Math.min(86399,Math.round(Number(time)*86400));
    time=new Date(seconds*1000).toISOString().slice(11,19);
  }
  if (/^\d{2}:\d{2}$/.test(time)) time+=':00';
  const date=new Date(day+'T00:00:00Z');
  const price=Math.round(Number(amount)*100);
  if (!id || !store || !product || !category || [id,store,product,category].some(s=>s.length>160) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(+date) || date.toISOString().slice(0,10)!==day ||
      !/^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(time) ||
      !/^\d+$/.test(quantity) || Number(quantity)<1 || Number(quantity)>1000000 ||
      !/^\d+(?:\.\d+)?$/.test(amount) || Math.abs(Number(amount)*100-price)>1e-6 || !Number.isSafeInteger(price) || price>1000000000) {
    throw Error('Baris '+line+' memiliki kolom wajib kosong atau nilai tidak valid.');
  }
  return [id,day,time,Number(quantity),store,product,category,price];
}

export function importCsv(db,workspace,data,source,{digest=null,evaluate=null}={}) {
  let received=0, added=0, duplicates=0;
  const record=db.prepare(`INSERT INTO import_log
    (workspace_id,source,received,inserted,duplicates,status,detail,evaluation) VALUES (?,?,?,?,?,?,?,?)`);
  const write=db.prepare('INSERT INTO sale VALUES (?,?,?,?,?,?,?,?,?) ON CONFLICT DO NOTHING');
  const lookup=db.prepare(`SELECT transaction_id,day,time,quantity,store,product,category,price_minor
    FROM sale WHERE workspace_id=? AND transaction_id=?`);
  db.exec('BEGIN IMMEDIATE');
  try {
    if (digest && db.prepare('SELECT 1 FROM inbox_done WHERE workspace_id=? AND digest=?').get(workspace,digest)) {
      db.exec('COMMIT');
      return { received:0,added:0,duplicates:0,status:'SKIP' };
    }
    const [headers,...rows]=parseCsv(data);
    received=rows.length;
    const indexes=csvHeader.split(',').map(h=>headers?.indexOf(h)??-1);
    if (indexes.includes(-1) || new Set(headers).size!==headers.length || !received)
      throw Error('Gunakan header CSV dari template dan minimal satu transaksi.');
    for (const [index,row] of rows.entries()) {
      if (row.length!==headers.length) throw Error('Jumlah kolom berbeda pada baris '+(index+2)+'.');
      const values=normalize(indexes.map(i=>row[i]),index+2);
      if (write.run(workspace,...values).changes) added++;
      else {
        const existing=lookup.get(workspace,values[0]);
        if (Object.values(existing).some((v,i)=>v!==values[i]))
          throw Error('ID transaksi bertentangan pada baris '+(index+2)+'. Seluruh batch dibatalkan.');
        duplicates++;
      }
    }
    const evaluation=added && evaluate ? JSON.stringify(evaluate()) : null;
    record.run(workspace,source,received,added,duplicates,'OK','',evaluation);
    if(digest) db.prepare('INSERT INTO inbox_done VALUES (?,?)').run(workspace,digest);
    db.exec('COMMIT');
    return {received,added,duplicates,status:'OK'};
  } catch(error) {
    db.exec('ROLLBACK');
    record.run(workspace,source,received,0,duplicates,'PERINGATAN',error.message,null);
    throw error;
  }
}
