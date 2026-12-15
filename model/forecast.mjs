export const asDay = value => Math.floor(Date.parse(value+'T00:00:00Z')/86400000);
export const isoDay = day => new Date(day*86400000).toISOString().slice(0,10);

export function forecastSeries(daily, observed, first, last) {
  const actual = day => observed.has(day) ? (daily.get(day)??0) : null;
  function predict(day, origin, weeks) {
    const values=[];
    for (let d=day-7; d>=origin-27 && values.length<weeks; d-=7) {
      if (d>origin) continue;
      const count=actual(d);
      if (count!==null) values.push(count);
      if (weeks===1) break;
    }
    if (values.length < (weeks===1?1:2)) return null;
    return values.reduce((total,v)=>total+v,0)/values.length;
  }
  const validationStart=last-27;
  const testStart=last-13;
  function evaluate(start,end) {
    const rows=[];
    for(let origin=start-1;origin<end;origin+=7) {
      for(let day=origin+1;day<=Math.min(origin+7,end);day++) {
        const observedUnits=actual(day), model=predict(day,origin,4), baseline=predict(day,origin,1);
        if([observedUnits,model,baseline].some(value=>value===null)) continue;
        rows.push({date:isoDay(day),actual:observedUnits,model,baseline});
      }
    }
    const mae=key=>rows.length? rows.reduce((n,row)=>n+Math.abs(row[key]-row.actual),0)/rows.length:null;
    return {rows,model:mae('model'),baseline:mae('baseline')};
  }
  if(last-first<55) return null;
  const validation=evaluate(validationStart,testStart-1);
  const method=validation.rows.length && validation.model<validation.baseline ? 'model':'baseline';
  const test=evaluate(testStart,last);
  return {
    validationStart:isoDay(validationStart),testStart:isoDay(testStart),testEnd:isoDay(last),
    validation,test,method,
    days:Array.from({length:7},(_,index)=>{
      const day=last+index+1;
      return {date:isoDay(day),units:predict(day,last,method==='model'?4:1)};
    })
  };
}
