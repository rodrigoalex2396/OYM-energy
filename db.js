const DB_NAME='omega_mega_solar_v3';
const DB_VERSION=2;
let promise;
export function openDB(){
 if(promise)return promise;
 promise=new Promise((resolve,reject)=>{
  const req=indexedDB.open(DB_NAME,DB_VERSION);
  req.onupgradeneeded=()=>{
   const db=req.result;
   for(const name of ['products','assets','movements','settings','plants','trash'])if(!db.objectStoreNames.contains(name))db.createObjectStore(name,{keyPath:'id'});
  };
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });
 return promise;
}
export async function getAll(store){const db=await openDB();return new Promise((res,rej)=>{const r=db.transaction(store).objectStore(store).getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>rej(r.error);});}
export async function put(store,obj){const db=await openDB();return new Promise((res,rej)=>{const tx=db.transaction(store,'readwrite');tx.objectStore(store).put(obj);tx.oncomplete=()=>res(obj);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error);});}
export async function remove(store,id){const db=await openDB();return new Promise((res,rej)=>{const tx=db.transaction(store,'readwrite');tx.objectStore(store).delete(id);tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});}
export async function clearAll(){const db=await openDB();return new Promise((res,rej)=>{const names=['products','assets','movements','settings','plants','trash'];const tx=db.transaction(names,'readwrite');names.forEach(n=>tx.objectStore(n).clear());tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});}
export async function exportAll(){const names=['products','assets','movements','plants','settings','trash'];const values=await Promise.all(names.map(getAll));return {schemaVersion:2,app:'Ω&Mega Solar',exportedAt:new Date().toISOString(),...Object.fromEntries(names.map((n,i)=>[n,values[i]]))};}
