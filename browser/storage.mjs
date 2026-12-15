const DB='brew-radar-private-projects';
const STORE='sqlite';

export function openStorage(){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open(DB,1);
    request.onupgradeneeded=()=>request.result.createObjectStore(STORE);
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(new Error('Penyimpanan browser tidak tersedia.'));
    request.onblocked=()=>reject(new Error('Tutup tab Brew Radar lama untuk membuka penyimpanan.'));
  });
}
export function readStorage(db){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,'readonly');
    const request=tx.objectStore(STORE).get('active');
    let value;
    request.onsuccess=()=>{value=request.result??{version:0,bytes:null}};
    tx.oncomplete=()=>resolve(value);
    tx.onerror=tx.onabort=()=>reject(Error('Penyimpanan browser tidak dapat dibaca.'));
  });
}
export function writeStorage(db,version,bytes){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,'readwrite');
    const store=tx.objectStore(STORE);
    const request=store.get('active');
    let stale=false;
    request.onsuccess=()=>{
      stale=(request.result?.version??0)!==version;
      if(stale)tx.abort();
      else store.put({version:version+1,bytes},'active');
    };
    tx.oncomplete=()=>resolve();
    tx.onabort=tx.onerror=()=>reject(Error(stale
      ?'Data berubah di tab lain. Muat ulang halaman, lalu coba lagi.'
      :'Data tidak dapat disimpan. Periksa kuota dan izin penyimpanan browser.'));
  });
}
