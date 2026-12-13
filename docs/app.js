const reset=document.querySelector('#reset')
const play=document.querySelector('#play')
const count=document.querySelector('#count')
const detail=document.querySelector('#detail')
const info=document.querySelector('#info')
const surveyList=document.querySelector('#surveyList')
const surveyKey=document.querySelector('#surveyKey')
const retry=document.querySelector('#retry')
function escapeHTML(value){
 const entities={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}
 return String(value).replace(/[&<>"']/g,ch=>entities[ch])
}
let english=false
const cv=document.querySelector('canvas'),c=cv.getContext('2d'),card=document.querySelector('article'),buttons=[...document.querySelectorAll('nav button')],pi=Math.PI,rad=pi/180
const initialSpin= !matchMedia("(prefers-reduced-motion: reduce)").matches
let W,H,R,X,Y,dpr,bg,stars=[],visible=[],yaw=.8,tilt=.26,zoom=1,auto=initialSpin,chosen,group=0
const colors=['#86dcff','#ffd685','#ff807c','#80ffad','#cf90ff','#ff93dd','#28d4b1','#ffa04b','#708cff','#bdf74b','#ed5353','#f1ef99','#bd77db','#88ada1','#ffd1e3','#dbab77','#ffffff','#9a84fc','#00bfff','#f8b4a0','#92969d','#ff52bc']
function ellipse(x,y,r,h,col){c.beginPath();c.ellipse(x,y,r,h,0,0,2*pi);c.fillStyle=col;c.fill()}
function gradient(x,y,r,stops){let g=c.createRadialGradient(x,y,0,x,y,r);stops.forEach(([a,b])=>g.addColorStop(a,b));return g}
const jwButton=document.querySelector('#jw')
let layer=0
const jwEvents=jwCatalog.map(o=>({...o,jw:true,k:2,a:1/(1+o.z)}))
const list=document.querySelector('#catalog'),full=document.querySelector('#full')
function updateTools(){
 const active=document.body.classList.contains('immersive')
 full.textContent=active?(english?'↙ Exit':'↙ 戻る'):(english?'⛶ Full screen':'⛶ 全画面')
 document.querySelector('#browse').textContent=english?'JWST list':'JWST一覧'
}
function focusMode(on){
 document.body.classList.toggle('immersive',on)
 updateTools();resize()
}
full.onclick=async()=>{
 if(document.body.classList.contains('immersive')){
  focusMode(false)
  if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{})
 }else{
  selectStar(null);focusMode(true)
  try{await document.documentElement.requestFullscreen()}catch{}
 }
}
document.addEventListener('fullscreenchange',()=>focusMode(!!document.fullscreenElement))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.fullscreenElement&&!document.querySelector('dialog[open]'))focusMode(false)})
document.querySelector('#browse').onclick=()=>{
 const rows=document.querySelector('#jwRows')
 rows.replaceChildren()
 for(const s of jwEvents){
  const button=document.createElement('button')
  button.textContent=(s.photo?'△ ':'◇ ')+s.id+' · '+s.z+' · '+s.field
  button.onclick=()=>{
   list.close();layer=2;filter(0);zoom=1;spin(false)
   yaw=pi/2-s.ra*rad;tilt=0;nearby=jwEvents;selectStar(s)
  }
  rows.append(button)
 }
 list.showModal();list.scrollTop=0
}
function jwDetails(s,t,next){
 const link=(paper,label)=>'<a target="_blank" href="https://arxiv.org/abs/'+escapeHTML(paper)+'">'+label+' ↗</a>'
 let notes='',refs=link(s.paper,t('論文','Paper'))
 let method=s.photo?t('母銀河の測光赤方偏移','Host photometric redshift'):t('母銀河の分光赤方偏移','Host spectroscopic redshift')
 switch(s.field){
 case 'VENUS':
  method=t('分光赤方偏移','Spectroscopic redshift')
  notes=t('分光確認された水素に富むII型。重力レンズで約25〜30倍に増光した2像を、像101.1の位置に1点で表示。HSTの初検出からJWST分光まで観測者系で約576日、静止系で約94日。連続観測ではありません。スペクトルのモデル比較は親星の形成環境の Z ≲ 0.1 Z☉ を示唆します。','Spectroscopically confirmed H-rich Type II. Two images magnified by about 25–30× are plotted once at image 101.1. First HST detection to JWST spectroscopy spans about 576 observer days (94 rest-frame days), with gaps. Spectral models suggest a progenitor environment with Z ≲ 0.1 Z☉.')
  refs+=' · '+link('2602.14074',t('レンズ像','Lens images'));break
 case 'BEACON':
  method=t('Ia型を仮定した測光推定','Photometric fit assuming Type Ia')
  notes=t('Ia型候補。分光未確認で、型と z はテンプレートに依存します。推定発生率は最短遅延時間 1 Gyr 未満を支持しますが、親星の金属量は未確定で、単一縮退モデル全体を排除できません。座標は EGS 89475。','Type Ia candidate without spectroscopic confirmation. Type and redshift depend on the template. Inferred rates favor a minimum delay below 1 Gyr. Progenitor metallicity is unknown and single-degenerate channels are not ruled out. Position from EGS 89475.')
  refs+=' · '+link('2507.06292v1',t('座標','Position'))+' · '+link('2604.17963',t('照合','Cross-ID'));break
 case 'COSMOS-Web':
  method=t('分光赤方偏移','Spectroscopic redshift')
  notes=t('II型候補。測光分類と分光赤方偏移の確度を区別してください。','Type II candidate. Photometric classification is distinct from the spectroscopic redshift.');break
 default:
  refs+=' · '+link('2406.05060',t('座標','Positions'))
  if(s.kind)notes=s.kind==='II'?t('II型が有力。超新星の分光信号は弱く、IIP 型は測光に基づく推定です。','Likely Type II. Weak SN spectral signal. The IIP subtype is inferred photometrically.'):t('分光分類 ','Spectroscopic classification ')+escapeHTML(s.kind)
  else notes=t('超新星候補。型は分光未確認。光度曲線によるモデル上の分類確率で、0 や 1 も確定を意味しません。','SN candidate without spectroscopic typing. Model probabilities from photometry, even 0 or 1, are not confirmations.')+'<br>STARDUST2 P(Ia) = '+escapeHTML(s.p)
  if(s.id==='SN 2023adsy')refs+=' · '+link('2406.05089','Ia')
  if(s.id==='SN 2023adsv')refs+=' · '+link('2501.05513','IIP')
 }
 return '<b>'+escapeHTML(s.id)+'</b>'+next+'<div>JWST · '+escapeHTML(s.field)+'<br>RA '+s.ra.toFixed(6)+'° · Dec '+s.dec.toFixed(6)+'°<br>'+method+'<br>z '+(s.photo?'≈ ':'= ')+escapeHTML(s.z)+(s.err?' ± '+escapeHTML(s.err):'')+' · a ≈ '+s.a.toFixed(4)+'</div><div class="warn">'+notes+'<br>'+t('選定例。Pantheon+ 集計外。','Selected example outside Pantheon+ counts.')+'</div>'+refs
}
function resize(){
 W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio,2);cv.width=W*dpr;cv.height=H*dpr
 X=W/2;Y=H/2
 const compact=H<=560,mobile=W<=850
 const controls=compact?74:mobile?166:132
 R=Math.max(1,Math.min(W*.46,(Y-controls)/1.21,Y-(compact?64:mobile?181:36)))
 if(document.body.classList.contains("immersive"))R=Math.min(W*.48,H*.405)
 c.scale(dpr,dpr)
 bg=document.createElement('canvas')
 rim=document.createElement('canvas')
 bg.width=rim.width=cv.width;bg.height=rim.height=cv.height
 cachedRadius=null
 draw()
}
let rim,cachedRadius
function cacheGlobe(r){
 // Reproduce the same star field for a given viewport.
 let seed=0xC05D0
 function random(){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  return seed/4294967296
 }
 c.fillStyle=gradient(X,Y,R*1.74,[[0,'#234366'],[.58,'#10223d'],[1,'#030811']]);c.fillRect(0,0,W,H)
 for(let j=0;j<W*H/1400;j++)ellipse(random()*W,random()*H,.65,.65,'#c5e2ff55')
 c.save();c.translate(X,Y);c.scale(r,r)
 c.save();c.translate(0,1.14);c.scale(1,.14);ellipse(0,0,.84,.84,gradient(0,0,.84,[[0,'#000'],[1,'#0000']]));c.restore()
 for(let [y,w,gold] of [[1.113,.51,0],[1.097,.51,1],[1.085,.51,0],[1.06,.495,0],[1.033,.475,0],[1.006,.465,0],[.99,.47,1],[.98,.475,0],[.965,.475,1],[.957,.471,0]]){
 let g=c.createLinearGradient(-w,0,w,0);(gold?['#513325','#ffebbb','#99704b','#f6cd90','#50321b','#b48a56','#37271c']:['#050711','#536175','#243041','#101728','#080b13','#243349','#040811']).forEach((v,i)=>g.addColorStop(i/6,v));ellipse(0,y,w,.087,g)}
 ellipse(0,.953,.44,.071,'#070e1a')
 ellipse(0,0,1,1,gradient(-.16,-.18,1.26,[[0,'#173354'],[.55,'#08172e'],[1,'#102b4b']]))
 ellipse(0,0,1,1,gradient(0,0,1,[[0,'#629eff00'],[.8,'#629eff06'],[.957,'#79bdff27'],[.986,'#c0eeff75'],[.995,'#4885b591'],[1,'#e0f8ff']]))
 c.restore()
 bg.getContext('2d').drawImage(cv,0,0)
 // Reflections overlay the points. Latitude circles stay in the dynamic pass.
 const edge=rim.getContext('2d')
 edge.clearRect(0,0,rim.width,rim.height)
 edge.save();edge.scale(dpr,dpr);edge.translate(X,Y);edge.scale(r,r)
 for(let [start,end,width,alpha] of [[3.59,4.58,.026,.14],[3.76,4.37,.008,.38],[.18,1.18,.009,.3],[1.93,2.75,.015,.13]]){
 edge.beginPath();edge.arc(0,0,.955,start,end);edge.strokeStyle='rgba(219,246,255,'+alpha+')';edge.lineWidth=width;edge.lineCap='round';edge.stroke()}
 edge.restore()
 cachedRadius=r
}
function draw(){
 const r=R*zoom
 if(cachedRadius!==r)cacheGlobe(r)
 c.save();c.resetTransform();c.drawImage(bg,0,0);c.restore()
 c.save();c.translate(X,Y);c.scale(r,r)
 c.lineWidth=.75/r
 for(let j=-2;j<=2;j++){let t=j*pi/6;c.beginPath();c.ellipse(0,-Math.sin(t)*Math.cos(tilt),Math.cos(t),Math.abs(Math.cos(t)*Math.sin(tilt)),0,0,2*pi);c.strokeStyle='#a9ddff20';c.stroke()}
 c.globalCompositeOperation='source-over'
 for(let s of visible){
 let u=s.ra*rad+yaw,v=s.dec*rad,h=s.a*Math.cos(v),b=s.a*Math.sin(v),z=h*Math.cos(u)
 s.x=h*Math.sin(u);s.y=z*Math.sin(tilt)-b*Math.cos(tilt);s.depth=z*Math.cos(tilt)+b*Math.sin(tilt)
 }
 // Preserve the catalog order for hit testing and list navigation.
 for(const s of [...visible].sort((a,b)=>a.depth-b.depth)){
 if(s.jw){
  c.save();c.translate(s.x,s.y);c.rotate(pi/4);c.globalAlpha=1;c.strokeStyle='#72ffcf';c.fillStyle='#09322e';c.lineWidth=1.7/r
  if(s.photo){c.rotate(-pi/4);c.strokeStyle='#ffbc6d';c.fillStyle='#502a16';c.beginPath();c.moveTo(0,-5/r);c.lineTo(-5/r,4/r);c.lineTo(5/r,4/r);c.closePath();c.fill();c.stroke()}
  else{c.fillRect(-4/r,-4/r,8/r,8/r);c.strokeRect(-4/r,-4/r,8/r,8/r)}c.restore();continue
 }
 let size=(1.17+.41*s.depth)*Math.min(1.2,R/210+.24)/R/Math.sqrt(zoom)
 c.globalAlpha=.7+.3*s.depth;c.drawImage(s.sprite,s.x-6*size,s.y-6*size,12*size,12*size)
 if(s.mixed){c.globalAlpha=1;c.strokeStyle='#fff';c.lineWidth=1/r;c.beginPath();c.arc(s.x,s.y,4/r,0,2*pi);c.stroke()}
 }
 c.globalAlpha=1;c.globalCompositeOperation='source-over'
 c.save();c.resetTransform();c.drawImage(rim,0,0);c.restore()
 if(chosen){c.beginPath();c.arc(chosen.x,chosen.y,11/r,0,2*pi);c.lineWidth=1.5/r;c.strokeStyle='white';c.stroke()}
 c.restore()
}
const sprites=colors.map(color=>{let el=document.createElement('canvas');el.width=el.height=64;let ctx=el.getContext('2d');ctx.fillStyle=gradient(32,32,32,[[0,'white'],[.12,color],[.18,color+'bb'],[.32,color+'42'],[1,color+'00']]);ctx.fillRect(0,0,64,64);return el})
const surveys=Pantheon.surveys
const surveyColors=new Map(Object.keys(surveys).map((id,i)=>[id,id==='100'?21:i]))
function surveyColor(id){return surveyColors.get(String(id))??20}
const mode=document.querySelector('#mode'),key=document.querySelector('#key')
const ranges={color:['c',.1],stretch:['x₁',1],mass:['log M★',10],res:['Δμ (mag)',.15]}
function massIndex(v){
 if(!Number.isFinite(v)||v<=2)return 20
 if(v===7||v===11.5)return 4
 return v<10?0:1
}
function massDetail(v){
 const i=massIndex(v)
 if(i===20)return (english?'Mass unverified':'質量未確認')+'<br>HOST_LOGMASS = '+escapeHTML(v)
 const label='log₁₀(M★/M☉) = '+escapeHTML(v)
 if(i===4)return label+'<br>'+(english?'Possible fit artifact':'推定上の偏りに注意')
 const [n,e]=(10**v).toExponential(2).split('e+')
 return label+'<br>≈ '+n+' × 10<sup>'+e+'</sup> M☉'
}
function repaint(){
 const m=mode.value;key.classList.toggle('mass',m==='mass')
 document.body.classList.toggle('other',m!=='z')
 const swatch=(color,t)=>'<span><i style="--c:'+color+'"></i>'+t+'</span>'
 if(m==='survey'){
 key.innerHTML='<button onclick="surveyList.showModal()">'+(english?'Survey legend':'サーベイ別の凡例')+' ↗</button>'
 surveyKey.innerHTML=Object.keys(surveys).map(id=>swatch(colors[surveyColor(id)],escapeHTML(surveys[id]))).join('')
 }else if(m==='mass'){
 key.innerHTML='<span>log₁₀(M★/M☉)</span>'+swatch(colors[0],english?'Other < 10':'他の値 < 10')+swatch(colors[1],english?'Other ≥ 10':'他の値 ≥ 10')+swatch(colors[4],english?'7 or 11.5*':'7・11.5※')+swatch(colors[20],english?'Unverified':'未確認')
 }else if(m==='z')key.textContent=''
 else{
 const [name,v]=ranges[m]
 key.innerHTML=(['< −'+v,english?'−'+v+' to +'+v:'±'+v+' 以内','> +'+v]).map((t,i)=>swatch(colors[i],t)).join('')
 }
 const tr=(ja,en)=>english?en:ja
 for(const s of stars){
  const bins=new Set(s.obs.map(o=>{
   if(m==='z')return s.k
   if(m==='survey')return surveyColor(o.survey)
   if(m==='mass')return massIndex(o.mass)
   const v=ranges[m][1]
   return o[m]<-v?0:o[m]>v?2:1
  }))
  s.mixed=bins.size>1
  s.sprite=sprites[s.mixed?16:[...bins][0]]
 }
 const caution=document.querySelector('#caution')
 caution.textContent=(m==='z'?tr('観測範囲の偏りを含みます','Coverage varies by survey'):m==='survey'?tr('◎ 複数サーベイ','◎ Multiple surveys'):tr('◎ 観測で分類が異なる','◎ Different bins across observations'))+
 (m==='mass'?tr(' · 紫は推定に注意',' · Purple: check fit'):m==='res'?tr(' · 仮定モデル依存',' · Model dependent'):'')
 updateLayer();selectStar(chosen)
}
mode.onchange=repaint
let nearby=[]
function selectStar(s){
 chosen=s;card.hidden=!s
 if(s){
  const t=(ja,en)=>english?en:ja,obs=s.obs
  const pos=nearby.indexOf(s)
  const next=pos>=0&&nearby.length>1?'<br><button id="cycle">'+(nearby===jwEvents?t('一覧の次へ','Next in list'):t('近くの次の点','Next nearby point'))+' · '+(pos+1)+' / '+nearby.length+' ›</button>':''
  if(s.jw){
   detail.innerHTML=jwDetails(s,t,next)
  }else{
  const diff=k=>new Set(obs.map(o=>o[k])).size>1
  const warnings=[]
  if(s.z<0.01)warnings.push(t('z < 0.01 では固有速度がハッブル残差に大きく影響します。','At z < 0.01, peculiar velocities can strongly affect Hubble residuals.'))
  if(diff('id'))warnings.push(t('別名を含む同一天体候補です。照合は暫定です。','Possible aliases grouped by position, redshift and peak date. Identification is provisional.'))
  if(obs.length>1)warnings.push(t('同じ爆発の観測として集計。独立な標本として数えず、平均もしていません。','Grouped as one event. These fits are not independent and have not been averaged.'))
  if(s.mixed)warnings.push(mode.value==='survey'?t('複数サーベイで観測。','Multiple surveys.'):t('観測によって色の分類が変わります。','Measurements fall in different color bins.'))
  if(diff('mass'))warnings.push(t('母銀河の恒星質量が観測行で異なります。','Host mass differs between rows.'))
  if(obs.some(o=>massIndex(o.mass)===4))warnings.push(t('7・11.5 には推定処理による集中があります。','Fits can pile up at 7 and 11.5.'))
  if(obs.some(o=>massIndex(o.mass)===20))warnings.push(t('−9・2 は物理的な質量として未確認です。','−9 and 2 are unverified as physical masses.'))
  detail.innerHTML='<b>'+escapeHTML(obs[0].id)+'</b>'+next+
   '<div>RA '+escapeHTML(s.ra)+'° · Dec '+escapeHTML(s.dec)+'°<br>zHD '+escapeHTML(s.z)+' · a '+s.a.toFixed(6)+'</div>'+
   warnings.map(w=>'<div class="warn">'+w+'</div>').join('')+
   '<strong>'+obs.length+t(' 件の観測',' light curve(s)')+'</strong>'+
   obs.map(o=>'<section><strong>'+escapeHTML((surveys[o.survey]??('ID '+o.survey)))+' · '+escapeHTML(o.id)+'</strong><br>PKMJD '+escapeHTML(o.day)+' · '+t('データ行 ','Data row ')+escapeHTML(o.row)+
   '<br>c '+escapeHTML(o.color)+' · x₁ '+escapeHTML(o.stretch)+'<br>'+massDetail(o.mass)+'<br>Δμ '+o.res.toFixed(4)+' mag</section>').join('')+
   '<div class="warn">'+t('Δμ は仮定した平坦 ΛCDM との差。誤差・共分散は表示に含みません。','Δμ uses a reference flat ΛCDM model. Uncertainties and covariance are not shown.')+'</div>'
  }
  const cycle=document.querySelector('#cycle')
  if(cycle)cycle.onclick=()=>selectStar(nearby[(pos+1)%nearby.length])
  card.scrollTop=0
 }
 draw()
}
function updateLayer(){
 const n=visible.filter(s=>s.jw).length
 document.body.classList.toggle('jwOnly',layer===2)
 if(layer===2)document.querySelector('#caution').textContent=english?'◇ Spectroscopic z · △ Photometric z':'◇ 分光 z · △ 測光 z（候補含む）'
 jwButton.classList.toggle('on',layer>0)
 jwButton.textContent=['◇ JWST','P+ ＋ JWST',english?'◇ JWST only':'◇ JWSTのみ'][layer]
 jwButton.title=english?'Cycle between both samples, JWST only and Pantheon+ only':'両方 → JWSTのみ → Pantheon+のみ'
 document.querySelector('#jwcount').textContent=layer?'◇ JWST · '+n+' / '+jwEvents.length+' '+(english?'incl. candidates':'候補含む')+(n===0?(english?' · excluded by z filter':' · z 絞り込みで非表示'):''):''
}
jwButton.onclick=()=>{layer=(layer+1)%3;filter(group)}
function filter(i){
 group=i
 const p=layer===2?[]:stars.filter(s=>!i||s.k===i-1)
 visible=p.concat(layer&&(!i||i===3)?jwEvents:[])
 count.textContent=p.length.toLocaleString('en-US')
 document.querySelector('#observations').textContent=p.reduce((n,s)=>n+s.obs.length,0).toLocaleString('en-US')
 updateLayer()
 buttons.forEach((b,j)=>b.classList.toggle('on',j===i));chosen=null;repaint()}
buttons.forEach((b,i)=>b.onclick=()=>filter(i))
function spin(v){auto=v;play.textContent=v?'II':'▶';play.setAttribute('aria-label',english?(v?'Pause rotation':'Start rotation'):(v?'回転を停止':'自動回転'))}
play.onclick=()=>spin(!auto)
reset.onclick=()=>{zoom=1;yaw=.8;tilt=.26;spin(initialSpin);layer=0;filter(0);mode.value="z";repaint()}
let pts=new Map(),tap=false,start
function dist(){let [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)||1}
function scale(f){zoom=Math.max(.65,Math.min(5,zoom*f));draw()}
cv.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);start=e;tap=pts.size===1;spin(false)}
cv.onpointermove=e=>{
 let a=pts.get(e.pointerId);if(!a)return
 if(Math.hypot(e.x-start.x,e.y-start.y)>5)tap=false
 if(pts.size===2){let old=dist();pts.set(e.pointerId,e);scale(dist()/old)}
 else{yaw+=(e.x-a.x)/(R*zoom);tilt=Math.max(-pi/2,Math.min(pi/2,tilt+(e.y-a.y)/(R*zoom)));pts.set(e.pointerId,e);draw()}
}
cv.onpointercancel=e=>{pts.delete(e.pointerId);tap=false}
cv.onpointerup=e=>{pts.delete(e.pointerId);if(!tap)return
 const distance=s=>Math.hypot(X+s.x*R*zoom-e.x,Y+s.y*R*zoom-e.y)
 nearby=visible.filter(s=>distance(s)<18).sort((a,b)=>(b.jw&&distance(b)<7?1:0)-(a.jw&&distance(a)<7?1:0)||distance(a)-distance(b))
 selectStar(nearby[0])}
window.addEventListener('resize',resize);resize()
const loader=document.querySelector('#loader'),recovery=document.querySelector('#recovery')
document.querySelector('#raw').href=Pantheon.url
let failure='',prev=0
function loadText(){
 const tr=(ja,en)=>english?en:ja
 document.querySelector('#loadMessage').textContent=failure==='hash'?tr('原表の版が異なるため読み込みを中止しました。指定の原表を選択してください。','Checksum mismatch. Select the linked version of the original table.'):
 failure==='https'?tr('照合には HTTPS または localhost が必要です。','Verification requires HTTPS or localhost.'):
 failure?tr('Pantheon+ を取得できませんでした。再試行するか、リンク先の原表を保存して開いてください。JWST一覧は利用できます。','Pantheon+ unavailable. Retry or save and open the linked table. The JWST list is still available.'):
 tr('Pantheon+ 原表を取得・照合中…','Loading and verifying Pantheon+…')
}
async function loadData(file){
 if(retry.disabled)return
 retry.disabled=true
 failure='';loader.hidden=false;recovery.hidden=true;loadText()
 try{
  const data=await Pantheon.load(file)
  stars=data.map(s=>({...s,k:s.z<.1?0:s.z<.5?1:2,a:1/(1+s.z)}))
  if(layer!==2)filter(group)
  loader.hidden=true
 }catch(err){failure=err.message||'offline';recovery.hidden=false;loadText()}
 finally{retry.disabled=false}
}
retry.onclick=()=>loadData()
document.querySelector('#localTable').onchange=e=>{const file=e.target.files[0];e.target.value='';if(file)loadData(file)}
function frame(t){if(t-prev>30){if(auto&&!list.open&&!info.open&&!surveyList.open){yaw+=Math.min(70,t-prev)*.000065;draw()}prev=t}requestAnimationFrame(frame)}
const languageButton=document.querySelector('#language')
const labels=Array.from(document.querySelectorAll('[data-en]'),el=>[el,el.textContent])
function setLanguage(en){
 english=en;updateTools();loadText()
 document.querySelectorAll('a[href^="sources.html"]').forEach(a=>a.href='sources.html?lang='+(en?'en':'ja'))
 document.documentElement.lang=en?'en':'ja'
 languageButton.lang=en?'ja':'en'
 languageButton.textContent=en?'日本語':'English'
 for(const [el,ja] of labels)el.textContent=en?el.dataset.en:ja
 reset.setAttribute('aria-label',en?'Reset view':'初期表示')
 document.querySelector('aside button:last-child').setAttribute('aria-label',en?'About the data':'データについて')
 document.querySelectorAll('dialog > button:first-child, article > button:first-child').forEach(el=>el.setAttribute('aria-label',en?'Close':'閉じる'))
 spin(auto)
 repaint()
}
languageButton.onclick=()=>{
 setLanguage(!english)
 try{localStorage.setItem('cosmodome.lang',document.documentElement.lang)}catch{}
}
let savedLanguage
try{savedLanguage=localStorage.getItem('cosmodome.lang')}catch{}
setLanguage(savedLanguage==='en')

loadData();requestAnimationFrame(frame)
