function args(values){
  if(values.length===1 && values[0] && Object.getPrototypeOf(values[0])===Object.prototype)
    return Object.fromEntries(Object.entries(values[0]).map(([key,val])=>['$'+key,val??null]));
  return values.map(value=>value??null);
}

// Runs the same prepared SQL and transactional import as Node's SQLite implementation.
export function adaptSqlite(raw){
  const active=new Map();
  function closeStatements(){
    for(const entry of active.values())entry.free();
    active.clear();
  }
  function prepare(query){
    if(!active.has(query))active.set(query,raw.prepare(query));
    const statement=active.get(query);
    const createsProject=query.startsWith('INSERT INTO workspace(');
    function using(values,fn){
      statement.bind(args(values));
      try{return fn()}
      finally{statement.reset()}
    }
    return {
      all:(...values)=>using(values,()=>{
        const rows=[];
        while(statement.step())rows.push(statement.getAsObject());
        return rows;
      }),
      get:(...values)=>using(values,()=>statement.step()?statement.getAsObject():undefined),
      run:(...values)=>using(values,()=>{
        statement.step();
        const changes=raw.getRowsModified();
        const id=createsProject?raw.exec('SELECT last_insert_rowid()')[0].values[0][0]:undefined;
        return {changes,lastInsertRowid:id};
      })
    };
  }
  return {
    prepare,exec:query=>{raw.exec(query)},
    export:()=>{closeStatements();return raw.export()},
    close:()=>{closeStatements();raw.close()}
  };
}
