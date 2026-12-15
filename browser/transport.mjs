let worker,nextId=0;
const waiting=new Map();

function local(action,options){
  if(!worker){
    worker=new Worker('/browser/worker.js');
    worker.onmessage=({data:{id,result,error}})=>{
      const task=waiting.get(id);
      if(!task)return;
      waiting.delete(id);
      clearTimeout(task.timer);
      if(error)task.reject(Error(error));
      else task.resolve(result);
    };
    worker.onerror=()=>{
      for(const task of waiting.values()){
        clearTimeout(task.timer);
        task.reject(Error('Mesin SQLite browser gagal dimuat.'));
      }
      waiting.clear();
      worker.terminate();worker=undefined;
    };
  }
  return new Promise((resolve,reject)=>{
    const id=++nextId;
    const timer=setTimeout(()=>{
      waiting.delete(id);
      reject(Error('Operasi belum selesai. Periksa Riwayat impor sebelum mencoba lagi.'));
    },120000);
    waiting.set(id,{resolve,reject,timer});
    worker.postMessage({id,action,options});
  });
}

async function loadJson(path){
  const result=await fetch(path);
  if(!result.ok)throw Error('Aset demo belum tersedia.');
  return result.json();
}
const demo={id:'demo',name:'Maven Roasters · Demo',currency:'USD',demo:true};
let reportMap;
export async function call(path,body){
  const url=new URL(path,location.origin);
  if(url.pathname==='/api/config')return {browser:true,review:false};
  if(url.pathname==='/api/projects'){
    if(body===undefined){
      let projects=[];
      try{projects=await local('list')}catch{/* Demo remains accessible if storage is blocked. */}
      return [demo,...projects];
    }
    return local('create',JSON.parse(body));
  }
  const parts=url.pathname.match(/^\/api\/projects\/([^/]+)\/(report|import|export)$/);
  if(!parts)throw Error('Operasi ini tersedia pada aplikasi SQLite lokal.');
  const [,id,action]=parts;
  const store=url.searchParams.get('store');
  if(id==='demo'){
    if(action!=='report')throw Error('Buat proyek sendiri untuk menambah transaksi.');
    reportMap??=await loadJson('/demo-branches.json');
    const index=Object.hasOwn(reportMap,store)?reportMap[store]:0;
    return loadJson('/report-'+index+'.json');
  }
  return local(action,{id,store,csv:body});
}
