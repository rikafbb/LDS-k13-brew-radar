import { readFileSync } from 'node:fs';
import { asDay,forecastSeries } from '../model/forecast.mjs';

export const queries={
  D1:'deskriptif/D1-penjualan-bulanan',D2:'deskriptif/D2-performa-produk',
  D3:'deskriptif/D3-jam-ramai',D4:'deskriptif/D4-performa-cabang',D5:'deskriptif/D5-harga-kuantitas',
  G1:'diagnostik/G1-dua-pekan',G2:'diagnostik/G2-akhir-pekan',G3:'diagnostik/G3-slot-periode'
};
export function runQuery(db,key,dataset,store=null) {
  const sql=readFileSync(new URL('../sql/'+queries[key]+'.sql',import.meta.url),'utf8');
  return db.prepare(sql).all(sql.includes('$store')?{dataset,store}:{dataset});
}

export function forecasts(db,id,store){
  const bounds=db.prepare('SELECT min(day) AS first,max(day) AS last FROM sale WHERE workspace_id=? AND store=?').get(id,store);
  if(!bounds.last) return [];
  const first=asDay(bounds.first),last=asDay(bounds.last);
  if(last-first<55) return [];
  const products=db.prepare(`SELECT product FROM sale
    WHERE workspace_id=? AND store=? AND day<=date(?,'-28 days')
    GROUP BY product ORDER BY sum(quantity) DESC,product LIMIT 3`).all(id,store,bounds.last);
  const observed=new Set(db.prepare('SELECT DISTINCT day FROM sale WHERE workspace_id=? AND store=?').all(id,store).map(row=>asDay(row.day)));
  return products.map(({product})=>{
    const data=new Map(db.prepare(`SELECT day,sum(quantity) AS units FROM sale
       WHERE workspace_id=? AND store=? AND product=? GROUP BY day`).all(id,store,product)
      .map(row=>[asDay(row.day),row.units]));
    return {product,...forecastSeries(data,observed,first,last)};
  });
}

export function evaluateWorkspace(db,id){
  const branches=runQuery(db,'D4',id);
  return branches.flatMap(({cabang})=>forecasts(db,id,cabang).map(f=>({
    store:cabang,product:f.product,start:f.testStart,end:f.testEnd,n:f.test.rows.length,
    model:f.test.model,baseline:f.test.baseline,method:f.method
  })));
}

export function getReport(db,id,requestedStore=null){
  const branches=runQuery(db,'D4',id), store=branches.some(x=>x.cabang===requestedStore)?requestedStore:branches[0]?.cabang;
  const period=db.prepare('SELECT min(day) AS first,max(day) AS last,count(*) AS count FROM sale WHERE workspace_id=?').get(id);
  const logs=db.prepare(`SELECT imported_at AS at,source,received,inserted,duplicates,status,detail
    FROM import_log WHERE workspace_id=? ORDER BY id DESC LIMIT 8`).all(id);
  const evaluation=db.prepare('SELECT evaluation FROM import_log WHERE workspace_id=? AND evaluation IS NOT NULL ORDER BY id DESC LIMIT 1').get(id);
  return {period,logs,branches,store,
    data:Object.fromEntries(Object.keys(queries).map(key=>[key,runQuery(db,key,id,store??null)])),
    forecasts:store?forecasts(db,id,store):[],evaluation:evaluation?JSON.parse(evaluation.evaluation):[]};
}
