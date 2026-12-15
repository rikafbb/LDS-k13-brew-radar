export function recommendedUnits(forecast,capacity,bufferPercent) {
  if(forecast===null || capacity===null) return null;
  return Math.min(capacity,Math.ceil(forecast*(1+bufferPercent/100)));
}

export function simulate(rows,method,capacity,bufferPercent) {
  if (!rows.length || capacity===null) return null;
  const result={days:rows.length,surplus:0,shortage:0,baselineSurplus:0,baselineShortage:0};
  for(const row of rows) {
    const plan=recommendedUnits(row[method],capacity,bufferPercent);
    const baseline=recommendedUnits(row.baseline,capacity,0);
    result.surplus+=Math.max(0,plan-row.actual);
    result.shortage+=Math.max(0,row.actual-plan);
    result.baselineSurplus+=Math.max(0,baseline-row.actual);
    result.baselineShortage+=Math.max(0,row.actual-baseline);
  }
  return result;
}
