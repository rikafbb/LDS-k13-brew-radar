import { readFileSync } from 'node:fs';
import { buildReporting } from './report-core.mjs';

export const queries={
  D1:'deskriptif/D1-penjualan-bulanan',D2:'deskriptif/D2-performa-produk',
  D3:'deskriptif/D3-jam-ramai',D4:'deskriptif/D4-performa-cabang',D5:'deskriptif/D5-harga-kuantitas',
  G1:'diagnostik/G1-dua-pekan',G2:'diagnostik/G2-akhir-pekan',G3:'diagnostik/G3-slot-periode'
};
const sql=Object.fromEntries(Object.entries(queries).map(([key,path])=>[
  key,readFileSync(new URL('../sql/'+path+'.sql',import.meta.url),'utf8')
]));
export { sql as reportSql };
export const {runQuery,forecasts,evaluateWorkspace,getReport}=buildReporting(sql);
