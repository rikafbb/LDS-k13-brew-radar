import { recommendedUnits, simulate } from '/plan.mjs';
import { call } from '/transport.mjs';

const byId=id=>document.getElementById(id);
const project=byId('project'), branch=byId('branch'), status=byId('status'), result=byId('result');
const navigation=byId('navigation'), dataTools=byId('data-tools');
const keys='transaction_id,transaction_date,transaction_time,transaction_qty,store_location,product_detail,product_category,unit_price';
const views=new Set(['overview','diagnostic','forecast','plan','data']);
const number=new Intl.NumberFormat('id-ID',{maximumFractionDigits:2});
const dates=new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const scroller=new Intl.DateTimeFormat('id-ID',{month:'short',year:'2-digit',timeZone:'UTC'});
const weekdays=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
let projects=[], report=null, view='overview', requestId=0, selectedProduct='', reviewMode=false, browserMode=false, importing=false;
let settings={capacity:null,buffer:5};

const esc=value=>String(value??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=value=>value==null?'—':number.format(value);
const date=value=>value?dates.format(new Date(value+'T00:00:00Z')):'—';
const delta=value=>value>0?'+'+num(value):num(value);
const method=value=>value==='model'?'Rata-rata 4 pekan':'Pekan sebelumnya';
const money=(value,currency)=>new Intl.NumberFormat('id-ID',{style:'currency',currency,currencyDisplay:'code',maximumFractionDigits:2}).format(value);

function message(text,bad=false){
  status.textContent=text;
  status.classList.toggle('bad',bad);
}
function options(select,items,selected){
  select.replaceChildren(...items.map(([id,text])=>new Option(text,id)));
  if(items.some(([id])=>String(id)===String(selected)))select.value=selected;
}
const activeProject=()=>projects.find(item=>String(item.id)===project.value);
async function loadProjects(selected){
  projects=await call('/api/projects');
  options(project,projects.map(item=>[item.id,item.name]),selected);
  await load();
}
async function load(store,{background=false}={}){
  const request=++requestId, active=activeProject();
  updateDataControls();
  if(!active){
    options(branch,[]);
    branch.disabled=true;
    report=null;render();return;
  }
  const data=await call('/api/projects/'+active.id+'/report?store='+encodeURIComponent(store??''));
  if(request!==requestId)return;
  if(background && data.period.count===report?.period.count && data.logs[0]?.at===report?.logs[0]?.at)return;
  if(background && document.activeElement.matches('input,select,textarea'))return;
  report=data;
  options(branch,report.branches.map(item=>[item.cabang,item.cabang]),report.store);
  branch.disabled=!report.branches.length;
  if(!browserMode)byId('inbox').textContent='Folder proyek: data/masuk/'+active.id+'/. Server memeriksanya secara berkala selama berjalan.';
  render();
}

function heading(kicker,title,subtitle,extra=''){
  return '<div class="page-heading"><div><p class="kicker">'+kicker+'</p><h1>'+title+'</h1><p>'+subtitle+'</p></div>'+extra+'</div>';
}
function panel(title,sub,content){
  return '<section class="panel"><div class="panel-head"><div><h2>'+title+'</h2>'+(sub?'<p>'+sub+'</p>':'')+'</div></div>'+content+'</section>';
}
function details(title,content){
  return '<details class="panel report-details"><summary>'+title+'</summary>'+content+'</details>';
}
function table(title,fields,rows){
  if(!rows.length)return '<p class="muted">Data belum tersedia.</p>';
  return '<div class="scroll"><table><caption>'+esc(title)+'</caption><thead><tr>'+
    fields.map(field=>'<th scope="col">'+esc(field)+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function metrics(rows){
  return '<div class="cards">'+rows.map(([label,value,sub])=>'<div class="metric"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong><small>'+esc(sub)+'</small></div>').join('')+'</div>';
}
function bars(rows,label,value,format=num){
  if(!rows.length)return '<p class="muted">Data belum tersedia.</p>';
  const max=Math.max(1,...rows.map(x=>Math.abs(value(x)??0)));
  return '<div class="chart">'+rows.map(row=>{
    const amount=value(row);
    return '<div class="bar"><span>'+esc(label(row))+'</span><div class="track" aria-hidden="true"><i class="'+
      (amount<0?'down':'')+'" data-width="'+Math.round(Math.abs(amount??0)*100/max)+'"></i></div><strong>'+esc(format(amount))+'</strong></div>';
  }).join('')+'</div>';
}
function heatmap(rows){
  const map=new Map(rows.map(row=>[row.hari+'-'+row.jam,row.transaksi]));
  const max=Math.max(1,...rows.map(row=>row.transaksi));
  const hours=Array.from({length:24},(_,i)=>String(i).padStart(2,'0'));
  return '<div class="scroll"><div class="heat" aria-hidden="true"><span></span>'+hours.map(h=>'<span>'+h+'</span>').join('')+
    weekdays.map((day,i)=>'<span class="day">'+day+'</span>'+hours.map(hour=>{
      const count=map.get(i+'-'+hour)??0;
      const level=count?Math.ceil(4*count/max):0;
      return '<span class="cell q'+level+'" title="'+day+' '+hour+'.00 — '+num(count)+' transaksi"></span>';
    }).join('')).join('')+'</div></div><div class="legend">Lebih sepi <b></b> Lebih ramai</div>';
}
function applyWidths(){
  result.querySelectorAll('[data-width]').forEach(el=>{el.style.width=el.dataset.width+'%'});
}

function renderOverview(active){
  const {data,store,branches}=report;
  const selected=branches.find(item=>item.cabang===store);
  const busy=[...data.D3].sort((a,b)=>b.transaksi-a.transaksi).slice(0,8);
  result.innerHTML=heading('Deskriptif','Ringkasan penjualan','Lihat kinerja '+esc(store)+' dan pola transaksi pada periode data.')+
    metrics([
      ['Pendapatan bruto',money(selected.pendapatan,active.currency),store],
      ['Unit terjual',num(selected.unit),store],
      ['Transaksi',num(selected.transaksi),store]
    ])+
    '<div class="two">'+panel('Penjualan bulanan','Unit semua cabang',
      bars(data.D1.slice(-12),x=>scroller.format(new Date(x.bulan+'-01T00:00:00Z')),x=>x.unit))+
    panel('Produk terlaris','Unit di cabang terpilih',bars(data.D2.slice(0,6),x=>x.produk,x=>x.unit))+'</div>'+
    panel('Jam ramai','Jumlah transaksi menurut hari dan jam',heatmap(data.D3)+
      details('Lihat slot dengan transaksi tertinggi',table('Peringkat slot',['Hari','Jam','Transaksi'],busy.map(x=>[weekdays[Number(x.hari)],x.jam+'.00',num(x.transaksi)]))))+
    details('Bandingkan cabang dan kategori',
      table('Performa semua cabang',['Cabang','Transaksi','Unit','Pendapatan'],data.D4.map(x=>[x.cabang,num(x.transaksi),num(x.unit),money(x.pendapatan,active.currency)]))+
      table('Harga dan kuantitas di cabang terpilih',['Kategori','Harga rata-rata','Harga minimum','Harga maksimum','Unit per baris'],
        data.D5.map(x=>[x.kategori,money(x.rata_harga,active.currency),money(x.harga_min,active.currency),money(x.harga_maks,active.currency),num(x.rata_unit_per_baris)])));
}
function renderDiagnostic(){
  const {data,period,store}=report;
  const last=data.G1.reduce((sum,row)=>sum+row.terakhir,0), previous=data.G1.reduce((sum,row)=>sum+row.sebelumnya,0);
  const caveat=previous>0?'Perbandingan berakhir pada '+date(period.last)+'. Selisih membantu menemukan area yang perlu diperiksa.':'Data periode pembanding belum cukup untuk menyimpulkan tren.';
  result.innerHTML=heading('Diagnostik','Perubahan penjualan',esc(store)+' · '+esc(caveat))+
    metrics([['Terakhir',num(last),'Unit dalam tujuh hari terakhir'],['Sebelumnya',num(previous),'Unit dalam tujuh hari pembanding'],['Perubahan',previous>0?delta(last-previous):'—','Selisih unit']])+
    '<div class="two">'+panel('Kontribusi kategori','Perubahan unit dari pekan sebelumnya',
      bars(data.G1.slice(0,8),x=>x.kategori,x=>x.selisih,delta))+
    panel('Perubahan menurut jam','Perbandingan dua periode',
      table('Unit terjual',['Slot waktu','Sebelumnya','Terakhir','Selisih'],data.G3.map(x=>[x.slot,num(x.sebelumnya),num(x.terakhir),delta(x.selisih)])))+'</div>'+
    panel('Hari kerja dan akhir pekan','Rata-rata dihitung dari hari yang punya transaksi.',
      table('Rata-rata unit terjual',['Kelompok','Hari teramati','Unit per hari'],data.G2.map(x=>[x.kelompok,num(x.hari_teramati),num(x.rata_unit_per_hari)])));
}
function productFocus(){
  return report.forecasts.find(row=>row.product===selectedProduct)??report.forecasts[0];
}
function renderForecast(){
  const focus=productFocus();
  result.innerHTML=heading('Prediktif','Prediksi tujuh hari','Estimasi unit terjual untuk produk prioritas di '+esc(report.store)+'.')+
    (!focus?panel('Histori belum cukup','Prediksi membutuhkan minimal 56 hari kalender per cabang dan observasi hari sejenis.',''):
    '<div class="two">'+
    panel('Perkiraan harian','Horizon dimulai setelah transaksi terakhir cabang.',
      '<label>Produk<select id="focus-product"></select></label><div id="prediction"></div>')+
    panel('Akurasi pada data uji',date(focus.testStart)+' sampai '+date(focus.testEnd)+' · MAE lebih kecil menunjukkan galat yang lebih rendah.',
      table('Galat dalam unit',['Produk','Model','Baseline','Hari uji','Metode'],report.forecasts.map(f=>[f.product,num(f.test.model),num(f.test.baseline),f.test.rows.length,method(f.method)])))+'</div>'+
    '<p class="note">Metode dipilih pada periode validasi sebelum data uji. Produk tanpa histori yang cukup dapat memiliki tanggal tanpa prediksi.</p>');
  if(!focus)return;
  const select=byId('focus-product');
  options(select,report.forecasts.map(f=>[f.product,f.product]),focus.product);
  const draw=()=>{
    const row=productFocus();
    byId('prediction').innerHTML=bars(row.days,x=>date(x.date),x=>x.units);
    applyWidths();
  };
  select.onchange=()=>{selectedProduct=select.value;draw()};
  draw();
}
function renderPlan(){
  const {forecasts,store}=report;
  result.innerHTML=heading('Preskriptif','Rencana stok','Simulasi jumlah unit yang disiapkan di '+esc(store)+'.')+
    panel('Kapasitas dan cadangan','Masukkan batas unit per produk per hari. Gunakan kapasitas aktual sebelum menerapkan saran.',
      '<div class="settings"><label>Kapasitas per produk<input id="capacity" type="number" min="0" max="1000000" step="1" placeholder="Contoh 35"></label>'+
      '<label>Cadangan (%)<input id="buffer" type="number" min="0" max="100" step="1"></label></div>')+
    '<div id="plans"></div>';
  const capacity=byId('capacity'), buffer=byId('buffer');
  capacity.value=settings.capacity??'';buffer.value=settings.buffer;
  const draw=()=>{
    settings={capacity:capacity.validity.valid && Number.isInteger(capacity.valueAsNumber)?capacity.valueAsNumber:null,
      buffer:buffer.validity.valid && Number.isFinite(buffer.valueAsNumber)?buffer.valueAsNumber:0};
    const host=byId('plans');
    if(!forecasts.length){host.innerHTML=panel('Histori belum cukup','Rencana stok memerlukan hasil prediksi yang bisa dihitung.','');return}
    if(settings.capacity===null){host.innerHTML='<div class="callout"><p>Isi kapasitas untuk melihat saran dan hasil simulasi.</p></div>';return}
    const {capacity:max,buffer:extra}=settings;
    host.innerHTML='<div class="two">'+panel('Rencana per hari','Unit yang disiapkan setelah cadangan dan batas kapasitas.',
      table('Saran unit',['Tanggal',...forecasts.map(f=>f.product)],forecasts[0].days.map((d,i)=>[
        date(d.date),...forecasts.map(f=>num(recommendedUnits(f.days[i].units,max,extra)))])))+
    panel('Simulasi pada periode uji','Bandingkan kelebihan dan kekurangan terhadap baseline tanpa cadangan.',
      table('Jumlah unit dalam periode uji',['Produk','Lebih / kurang','Baseline lebih / kurang'],forecasts.flatMap(f=>{
        const row=simulate(f.test.rows,f.method,max,extra);
        return row?[[f.product,num(row.surplus)+' / '+num(row.shortage),num(row.baselineSurplus)+' / '+num(row.baselineShortage)]]:[];
      })))+'</div>';
  };
  capacity.oninput=buffer.oninput=draw;
  draw();
}
function updateDataControls(){
  const active=activeProject(), editable=Boolean(active&&!active.demo);
  for(const id of ['upload','manual'])byId(id).querySelector('button').disabled=!editable||importing;
  byId('private-backup').disabled=!editable||importing;
  byId('import-context').textContent=active?.demo?'Buat proyek sendiri untuk mengimpor CSV. Proyek demo bersifat baca-saja.':
    active?'Tujuan impor: '+active.name+'. Gunakan format template CSV.':'Buat proyek sebelum mengimpor transaksi.';
  byId('add').textContent=active?.demo?'Pakai data sendiri':'Tambah data';
  const demoCredit=byId('demo-credit');
  if(demoCredit)demoCredit.hidden=!active?.demo;
}
function renderHistory(){
  const {logs=[],evaluation=[]}=report??{};
  byId('data-history').innerHTML=panel('Riwayat impor','Data terbaru muncul setelah impor berhasil.',
    table('Aktivitas terakhir',['Waktu','Sumber','Ditambahkan','Dilewati','Status','Catatan'],
      logs.map(x=>[new Date(x.at).toLocaleString('id-ID'),x.source,num(x.inserted),num(x.duplicates),x.status,x.detail||'—'])))+
    details('Evaluasi tersimpan dari impor terakhir',
      table('MAE setelah pembaruan',['Cabang','Produk','Model','Baseline','Hari uji'],evaluation.map(x=>[x.store,x.product,num(x.model),num(x.baseline),x.n])));
}
function render(){
  const dataView=view==='data';
  result.hidden=dataView;dataTools.hidden=!dataView;
  const active=activeProject();
  byId('context').querySelector('strong').textContent=active?.name??'Workspace';
  updateDataControls();
  byId('period').textContent=report?.period.count?date(report.period.first)+' – '+date(report.period.last):'Belum ada transaksi';
  if(dataView){renderHistory();return}
  if(!active || !report?.period.count){
    result.innerHTML=heading('Workspace','Mulai dari data transaksi','Buat proyek, lalu impor transaksi atau masukkan satu transaksi.')+
      '<div class="callout"><p><button class="primary" id="empty-data" type="button">Buka pengelolaan data</button></p></div>';
    byId('empty-data').onclick=()=>openView('data');return;
  }
  if(view==='overview')renderOverview(active);
  else if(view==='diagnostic')renderDiagnostic();
  else if(view==='forecast')renderForecast();
  else renderPlan();
  applyWidths();
}
function openView(next,scroll=true){
  view=views.has(next) && !(reviewMode && next==='data')?next:'overview';
  for(const button of navigation.querySelectorAll('button')){
    if(button.dataset.view===view)button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  }
  if(location.hash.slice(1)!==view)history.replaceState(null,'','#'+view);
  message('');
  render();
  if(scroll)window.scrollTo(0,0);
}
function handler(run){
  return async event=>{
    event.preventDefault();
    try{await run(event)}catch(error){message(error.message,true)}
  };
}
navigation.onclick=event=>{
  const next=event.target.closest('button')?.dataset.view;
  if(next)openView(next);
};
window.addEventListener('hashchange',()=>openView(location.hash.slice(1),false));
byId('add').onclick=()=>{openView('data');if(activeProject()?.demo)byId('create').elements.name.focus()};
project.onchange=handler(()=>load());
branch.onchange=handler(()=>load(branch.value));
byId('create').onsubmit=handler(async event=>{
  const form=new FormData(event.target);
  const created=await call('/api/projects',JSON.stringify({name:form.get('name'),currency:String(form.get('currency')).trim().toUpperCase()}));
  await loadProjects(created.id);event.target.reset();message('Proyek dibuat. Impor data saat siap.');
});
async function importData(read,active){
  if(!active || active.demo)throw Error('Buat atau pilih proyek sendiri.');
  if(importing)return;
  importing=true;
  updateDataControls();
  message('Memeriksa transaksi di '+active.name+'…');
  try{
    const csv=await read();
    const outcome=await call('/api/projects/'+active.id+'/import',csv);
    await load(branch.value);
    message(num(outcome.added)+' transaksi ditambahkan ke '+active.name+'. '+num(outcome.duplicates)+' duplikat identik dilewati.');
  }catch(error){
    try{await load(branch.value)}catch{/* The original import error has priority. */}
    throw error;
  }finally{
    importing=false;
    updateDataControls();
  }
}
byId('upload').onsubmit=handler(async event=>{
  const active=activeProject();
  const file=new FormData(event.target).get('csv');
  if(file.size>40*1024*1024)throw Error('Batas berkas 40 MB.');
  await importData(()=>file.text(),active);event.target.reset();
});
byId('manual').onsubmit=handler(async event=>{
  const form=new FormData(event.target);
  const row=keys.split(',').map(k=>'"'+String(form.get(k)).replaceAll('"','""')+'"').join(',');
  await importData(()=>keys+'\r\n'+row,activeProject());event.target.reset();
});
byId('private-backup').onclick=handler(async()=>{
  const active=activeProject();
  if(!active || active.demo)return;
  const csv=await call('/api/projects/'+active.id+'/export');
  const link=document.createElement('a');
  const objectUrl=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
  link.href=objectUrl;link.download='brew-radar-proyek-'+active.id+'.csv';
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(objectUrl),1000);
  message('Cadangan CSV proyek sudah disiapkan.');
});byId('refresh').onclick=handler(async()=>{
  const rows=await call('/api/refresh','{}');
  await load(branch.value);
  const warnings=rows.filter(x=>x.status==='PERINGATAN').length;
  message(rows.reduce((n,row)=>n+(row.added??0),0)+' transaksi baru. '+warnings+' peringatan.',warnings>0);
});
async function start(){
  const config=await call('/api/config');
  reviewMode=config.review;
  browserMode=Boolean(config.browser);
  byId('browser-data-info').hidden=!browserMode;
  byId('folder-mode').hidden=browserMode;
  if(browserMode)document.querySelector('.workspace-note').lastChild.textContent=' Penyimpanan browser';
  if(reviewMode){
    byId('add').hidden=true;
    navigation.querySelector('[data-view="data"]').hidden=true;
    document.querySelector('.workspace-note').lastChild.textContent=' Mode peninjauan';
  }
  openView(location.hash.slice(1),false);
  await loadProjects();
}
start().catch(error=>message(error.message,true));

setInterval(()=>{
  if(!document.hidden && report && activeProject() && !document.activeElement.matches('input,select,textarea')){
    load(branch.value,{background:true}).catch(()=>{ /* Foreground actions surface connection errors. */ });
  }
},45000);