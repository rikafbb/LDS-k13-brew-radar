import {recommendedUnits,simulate} from '/plan.mjs';
const find=id=>document.getElementById(id);
const [project,branch,status,result]=['project','branch','status','result'].map(find);
const keys='transaction_id,transaction_date,transaction_time,transaction_qty,store_location,product_detail,product_category,unit_price';
let projects=[],report,requestId=0;
let settings={capacity:null,buffer:5};
const esc=value=>String(value??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number=new Intl.NumberFormat('id-ID',{maximumFractionDigits:2});
const num=value=>value==null?'—':number.format(value);
const formatMethod=value=>value==='model'?'Rata-rata hari sejenis':'Hari yang sama minggu sebelumnya';
function message(text,bad=false){status.textContent=text;status.classList.toggle('bad',bad)}
async function call(path,body){
  const options=body===undefined?{}:{method:'POST',body};
  const response=await fetch(path,options);
  const payload=await response.json();
  if(!response.ok) throw Error(payload.error);
  return payload;
}
function optionList(select,items,selected){
  select.replaceChildren(...items.map(([id,title])=>new Option(title,id)));
  if(items.some(([id])=>String(id)===String(selected))) select.value=selected;
}
async function loadProjects(selected){
  projects=await call('/api/projects');
  optionList(project,projects.map(x=>[x.id,x.name]),selected);
  await load();
}
async function load(selectedBranch){
  const request=++requestId;
  const active=projects.find(item=>String(item.id)===project.value);
  for(const id of ['upload','manual']) find(id).querySelector('button').disabled=!active;
  if(!active){
    branch.replaceChildren();
    result.textContent='Buat proyek untuk mulai memasukkan transaksi.';
    return;
  }
  const data=await call('/api/projects/'+active.id+'/report?store='+encodeURIComponent(selectedBranch??''));
  if(request!==requestId)return;
  report=data;
  optionList(branch,report.branches.map(x=>[x.cabang,x.cabang]),report.store);
  find('inbox').textContent='Untuk pembaruan berkala, simpan CSV di data/masuk/'+active.id+'/ pada komputer yang menjalankan Brew Radar.';
  render(active.currency);
}
function table(title,headers,rows){
  return '<div class="scroll"><table><caption>'+esc(title)+'</caption><thead><tr>'+
    headers.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const grid=(title,rows,limit=rows.length)=>rows.length ? table(title,Object.keys(rows[0]).map(x=>x.replaceAll('_',' ')),rows.slice(0,limit).map(row=>Object.values(row).map(x=>typeof x==='number'?num(x):x))) : '<p>Data belum tersedia.</p>';
const panel=(title,content)=>'<section class="panel"><h2>'+title+'</h2>'+content+'</section>';
function bars(rows){
  const max=Math.max(1,...rows.map(x=>x.unit));
  return rows.map(x=>'<div class="bar"><span>'+esc(x.bulan)+'</span><meter min="0" max="'+max+'" value="'+x.unit+'">'+x.unit+'</meter><strong>'+num(x.unit)+'</strong></div>').join('');
}
function render(currency){
  const {period,data,forecasts,logs,evaluation}=report;
  const selected=report.branches.find(x=>x.cabang===report.store);
  if(!period.count){
    result.innerHTML=panel('Mulai dengan transaksi pertama','<p>Impor file sesuai template atau gunakan formulir transaksi.</p>')+grid('Log impor',logs);
    return;
  }
  const cards=[['Transaksi',selected.transaksi],['Unit terjual',selected.unit],['Pendapatan ('+currency+')',selected.pendapatan]];
  result.innerHTML=panel('Apa yang terjadi?',
    '<p class="muted">Rentang proyek '+esc(period.first)+' sampai '+esc(period.last)+'</p><div class="cards">'+
    cards.map(([label,value])=>'<div class="card">'+esc(label)+'<strong>'+num(value)+'</strong></div>').join('')+'</div>'+
    '<h3>Unit bulanan semua cabang</h3>'+bars(data.D1)+
    grid('Produk prioritas menurut unit',data.D2,10)+
    grid('Cabang',data.D4)+grid('Harga dan kuantitas menurut kategori',data.D5)+
    grid('Sepuluh slot paling ramai · Minggu = 0',[...data.D3].sort((a,b)=>b.transaksi-a.transaksi).slice(0,10)))+
  panel('Apa yang berubah dan di mana?',
    '<p>Bandingkan dua pekan terakhir proyek pada cabang terpilih. Selisih dan asosiasi membantu mencari dugaan. Hari tanpa baris penjualan tidak diketahui status operasionalnya.</p>'+
    grid('Kontribusi kategori pada perubahan unit',data.G1)+grid('Hari kerja dan akhir pekan',data.G2)+grid('Perubahan menurut slot jam',data.G3))+
  panel('Berapa unit diperkirakan terjual?',
    forecasts.length?
    '<p>Uji kronologis '+esc(forecasts[0].testStart)+' sampai '+esc(forecasts[0].testEnd)+'. Metode dipilih pada validasi sebelumnya mulai '+esc(forecasts[0].validationStart)+'. Data hasil uji tidak dipakai untuk memilih metode.</p>'+
    table('MAE dalam unit, cabang terpilih',['Produk','Hari uji','MAE model','MAE baseline','Metode terpilih'],forecasts.map(f=>[f.product,f.test.rows.length,num(f.test.model),num(f.test.baseline),formatMethod(f.method)]))+
    table('Prediksi tujuh hari',['Tanggal','Produk','Unit'],forecasts.flatMap(f=>f.days.map(d=>[d.date,f.product,num(d.units)]))):
    '<p>Prediksi memerlukan minimal 56 hari kalender per cabang serta histori hari sejenis. Transaksi yang sudah diimpor tetap tampil pada analitik lain.</p>')+
  panel('Berapa unit sebaiknya disiapkan?',
    '<p>Masukkan batas kapasitas per produk per hari. Cadangan ditambahkan pada prediksi dan jumlah dibatasi kapasitas. Hasil simulasi memakai penjualan historis sebagai pembanding.</p>'+
    '<div class="settings"><label>Kapasitas per produk<input id="capacity" type="number" min="0" max="1000000" step="1" placeholder="Unit"></label>'+
    '<label>Cadangan (%)<input id="buffer" type="number" min="0" max="100" step="1"></label></div><div id="plans"></div>')+
  panel('Pembaruan data',
    grid('Riwayat impor',logs)+grid('Evaluasi tersimpan pada impor terakhir',evaluation));
  const capacity=find('capacity'), buffer=find('buffer');
  capacity.value=settings.capacity??'';buffer.value=settings.buffer;
  capacity.oninput=buffer.oninput=()=>{
    settings={capacity:capacity.validity.valid && Number.isInteger(capacity.valueAsNumber)?capacity.valueAsNumber:null,
      buffer:buffer.validity.valid && Number.isFinite(buffer.valueAsNumber)?buffer.valueAsNumber:0};
    plans();
  };
  plans();
}
function plans(){
  const {capacity,buffer}=settings;
  find('plans').innerHTML=capacity===null?'<p>Isi kapasitas untuk menghitung rekomendasi.</p>':
    report.forecasts.length?
    table('Rencana produksi',['Tanggal','Produk','Prediksi','Siapkan'],report.forecasts.flatMap(f=>f.days.map(d=>[
      d.date,f.product,num(d.units),num(recommendedUnits(d.units,capacity,buffer))])))+
    grid('Simulasi periode uji dan pembanding baseline',report.forecasts.flatMap(f=>{
      const outcome=simulate(f.test.rows,f.method,capacity,buffer);
      if(!outcome)return [];
      return [{produk:f.product,hari_uji:outcome.days,lebih:outcome.surplus,kurang:outcome.shortage,
        lebih_baseline:outcome.baselineSurplus,kurang_baseline:outcome.baselineShortage}];
    })):
    '<p>Rekomendasi muncul setelah prediksi tersedia.</p>';
}
function handler(run){return async event=>{event?.preventDefault();try{await run(event)}catch(error){message(error.message,true)}}}
project.onchange=handler(()=>load());
branch.onchange=handler(()=>load(branch.value));
find('create').onsubmit=handler(async e=>{
  const form=new FormData(e.target);
  const created=await call('/api/projects',JSON.stringify({name:form.get('name'),currency:String(form.get('currency')).trim().toUpperCase()}));
  await loadProjects(created.id);e.target.reset();message('Proyek dibuat.');
});
async function importData(csv){
  const target=project.value;
  if(!target) throw Error('Pilih proyek.');
  const outcome=await call('/api/projects/'+target+'/import',csv);
  await load(branch.value);
  message(num(outcome.added)+' baris ditambahkan · '+num(outcome.duplicates)+' duplikat identik dilewati.');
}
find('upload').onsubmit=handler(async e=>{
  const file=new FormData(e.target).get('csv');
  if(file.size>40*1024*1024)throw Error('Batas berkas 40 MB.');
  await importData(await file.text());e.target.reset();
});
find('manual').onsubmit=handler(async e=>{
  const form=new FormData(e.target);
  const csv=keys+'\r\n'+keys.split(',').map(k=>'"'+String(form.get(k)).replaceAll('"','""')+'"').join(',');
  await importData(csv);e.target.reset();
});
find('refresh').onclick=handler(async()=>{
  const rows=await call('/api/refresh','{}');
  await load(branch.value);
  const warnings=rows.filter(x=>x.status==='PERINGATAN').length;
  message(rows.reduce((n,row)=>n+(row.added??0),0)+' baris baru dari folder masuk · '+warnings+' peringatan.',warnings>0);
});
loadProjects().catch(error=>message(error.message,true));
