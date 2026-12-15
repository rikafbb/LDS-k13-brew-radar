export async function call(path,body){
  const res=await fetch(path,body===undefined?{}:{method:'POST',body});
  const payload=await res.json();
  if(!res.ok)throw Error(payload.error);
  return payload;
}
