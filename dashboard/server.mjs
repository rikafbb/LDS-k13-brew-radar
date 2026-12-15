import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { openStore,createWorkspace,importCsv,csvHeader } from '../etl/store.mjs';
import { maxCsvBytes,refreshInbox } from '../etl/inbox.mjs';
import { evaluateWorkspace,getReport } from './report.mjs';

const database=process.env.BREW_DB??'data/mentah/brew-radar.sqlite';
const inbox=process.env.BREW_INBOX??'data/masuk';
const port=Number(process.env.PORT??3476);
const reviewOrigin=process.env.BREW_REVIEW_ORIGIN ? new URL(process.env.BREW_REVIEW_ORIGIN) : null;
const reviewId=Number(process.env.BREW_REVIEW_PROJECT??1);
const bind=process.env.BREW_BIND??'127.0.0.1';
if(bind!=='127.0.0.1' && !reviewOrigin)throw Error('Akses nonlokal memerlukan mode peninjauan.');
if(reviewOrigin && (reviewOrigin.protocol!=='https:' || reviewOrigin.pathname!=='/' ||
    reviewOrigin.search || reviewOrigin.hash || reviewOrigin.username || reviewOrigin.password)){
  throw Error('BREW_REVIEW_ORIGIN harus berupa origin HTTPS.');
}
const db=reviewOrigin?new DatabaseSync(database,{readOnly:true}):openStore(database);
if(reviewOrigin && !db.prepare('SELECT 1 FROM workspace WHERE id=?').get(reviewId))
  throw Error('Proyek demo untuk peninjauan tidak ditemukan.');
const files={
  '/':[ 'index.html','text/html; charset=utf-8' ],
  '/app.mjs':[ 'app.mjs','text/javascript; charset=utf-8' ],
  '/transport.mjs':[ 'transport.mjs','text/javascript; charset=utf-8' ],
  '/style.css':[ 'style.css','text/css; charset=utf-8' ],
  '/plan.mjs':[ '../preskriptif/plan.mjs','text/javascript; charset=utf-8' ]
};
function respond(res,status,type,body) {
  res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'self'; style-src 'self'; object-src 'none'; frame-ancestors 'none'"});
  res.end(body);
}
const json=(res,status,body)=>respond(res,status,'application/json; charset=utf-8',JSON.stringify(body));
async function body(req,limit) {
  const chunks=[];
  let length=0;
  for await(const chunk of req) {
    length+=chunk.length;
    if(length>limit) throw Error('Ukuran berkas melewati batas.');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}
function getWorkspace(path) {
  const id=Number(path?.[1]);
  if((reviewOrigin && reviewId!==id) || !db.prepare('SELECT 1 FROM workspace WHERE id=?').get(id)) throw Error('Proyek tidak ditemukan.');
  return id;
}

const server=createServer(async(req,res)=>{
  try {
    const host=req.headers.host;
    const allowed=reviewOrigin?[reviewOrigin.host]:['127.0.0.1:'+port,'localhost:'+port];
    if(!allowed.includes(host))return json(res,403,{error:'Alamat tidak diizinkan.'});
    if(reviewOrigin && req.method!=='GET')return json(res,405,{error:'Mode peninjauan hanya mengizinkan baca.'});
    const path=new URL(req.url,'http://127.0.0.1').pathname;
    if(req.method==='POST' && !['http://127.0.0.1:'+port,'http://localhost:'+port].includes(req.headers.origin))
      return json(res,403,{error:'Buka dashboard dari alamat lokal.'});
    const match=path.match(/^\/api\/projects\/(\d+)\/(report|import)$/);
    if(req.method==='GET' && Object.hasOwn(files,path)){
      const [file,type]=files[path];
      return respond(res,200,type,readFileSync(new URL(file,import.meta.url)));
    }
    if(req.method==='GET' && path==='/template.csv')
      return respond(res,200,'text/csv; charset=utf-8',csvHeader+'\r\n');
    if(req.method==='GET' && path==='/api/config')return json(res,200,{review:Boolean(reviewOrigin)});
    if(req.method==='GET' && path==='/api/projects'){
      const items=reviewOrigin?db.prepare('SELECT id,name,currency FROM workspace WHERE id=?').all(reviewId):
        db.prepare('SELECT id,name,currency FROM workspace ORDER BY id').all();
      return json(res,200,items);
    }
    if(req.method==='POST' && path==='/api/projects'){
      const {name,currency}=JSON.parse(await body(req,2048));
      return json(res,201,{id:createWorkspace(db,name,currency)});
    }
    if(req.method==='GET' && match?.[2]==='report'){
      const id=getWorkspace(match);
      const store=new URL(req.url,'http://127.0.0.1').searchParams.get('store');
      const report=getReport(db,id,store);
      if(reviewOrigin)report.logs=[];
      return json(res,200,report);
    }
    if(req.method==='POST' && match?.[2]==='import'){
      const id=getWorkspace(match);
      const csv=await body(req,maxCsvBytes);
      return json(res,200,importCsv(db,id,csv,'Dashboard',{evaluate:()=>evaluateWorkspace(db,id)}));
    }
    if(req.method==='POST' && path==='/api/refresh') return json(res,200,refreshInbox(db,inbox));
    return json(res,404,{error:'Halaman tidak ditemukan.'});
  } catch(error) {
    if(!res.headersSent) json(res,400,{error:error.message});
  }
});
const interval=Number(process.env.BREW_REFRESH_MINUTES??15);
if(!reviewOrigin && Number.isFinite(interval) && interval>0)
  setInterval(()=>{
    try { refreshInbox(db,inbox); }
    catch(error) { console.error('Pembaruan terjadwal gagal',error.message); }
  },Math.min(interval,1440)*60000).unref();
server.listen(port,bind,()=>console.log('Brew Radar: '+(reviewOrigin?.origin??'http://127.0.0.1:'+port)));
