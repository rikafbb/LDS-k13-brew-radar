/* Dedicated worker. User CSV never enters a network request. */
importScripts('/browser/vendor/sql-wasm.js');

let service;
async function getService(){
  if(!service){
    const [engine,local,storage,assets]=await Promise.all([
      initSqlJs({locateFile:name=>'/browser/vendor/'+name}),
      import('./service.mjs'),
      import('./storage.mjs'),
      import('./db-assets.mjs')
    ]);
    service=local.buildService(engine,await storage.openStorage(),assets.schema,assets.queries);
  }
  return service;
}
let queue=Promise.resolve();
self.onmessage=({data:{id,action,options}})=>{
  queue=queue.then(async()=>{
    try{
      const run=await getService();
      self.postMessage({id,result:await run(action,options)});
    }catch(error){
      self.postMessage({id,error:error.message});
    }
  });
};
