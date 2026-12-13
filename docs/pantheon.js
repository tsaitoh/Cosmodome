/* Cosmodome: transform the pinned upstream table in memory. */
const Pantheon=(()=>{
 const surveys={1:'SDSS',4:'SNLS',5:'CSP',10:'DES',15:'PS1MD',18:'CNIa0.02',50:'LOWZ/JRK07',51:'LOSS1',56:'SOUSA',57:'LOSS2',61:'CFA1',62:'CFA2',63:'CFA3S',64:'CFA3K',65:'CFA4p2',66:'CFA4p3',100:'HST',101:'SNAP',106:'CANDELS',150:'FOUND'}
 const url='https://raw.githubusercontent.com/PantheonPlusSH0ES/DataRelease/82af1443540fa9e046c317545c9b93cbbad573f8/Pantheon%2B_Data/4_DISTANCES_AND_COVAR/Pantheon%2BSH0ES.dat'
 const expected='1cb0fc379ef066afdc2ffd1857681cc478024570d8a3eba284fb645775198cf8'
 function residual(z,hel,mu){
  const step=z/1000
  let sum=0
  for(let j=0;j<=1000;j++){
   const w=j===0||j===1000?1:j%2?4:2
   sum+=w/Math.sqrt(.3*(1+j*step)**3+.7)
  }
  const dl=(1+hel)*299792.458/73*step*sum/3
  return Number((mu-25-5*Math.log10(dl)).toFixed(6))
 }
 async function parse(bytes){
  if(!globalThis.crypto?.subtle)throw Error('https')
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('')
  if(hash!==expected)throw Error('hash')
  const lines=new TextDecoder().decode(bytes).trim().split(/\r?\n/)
  const header=lines.shift().trim().split(/\s+/),groups=new Map()
  for(const [i,line] of lines.entries()){
   const cols=line.trim().split(/\s+/)
   const get=k=>cols[header.indexOf(k)],num=k=>Number(get(k))
   const ra=num('RA'),dec=num('DEC'),z=num('zHD'),key=[ra,dec,z].join(',')
   if(!groups.has(key))groups.set(key,{ra,dec,z,obs:[]})
   groups.get(key).obs.push({id:get('CID'),row:i+1,survey:num('IDSURVEY'),day:num('PKMJD'),color:num('c'),stretch:num('x1'),mass:num('HOST_LOGMASS'),res:residual(z,num('zHEL'),num('MU_SH0ES'))})
  }
  if(groups.size!==1533||lines.length!==1701)throw Error('invalid')
  return [...groups.values()]
 }
 async function loadBytes(file){
  if(file)return file.arrayBuffer()
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),18000)
  try{
   const response=await fetch(url,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'})
   if(!response.ok)throw Error('download')
   return await response.arrayBuffer()
  }finally{clearTimeout(timeout)}
 }
 async function load(file){return parse(await loadBytes(file))}
 return {url,load,parse,loadBytes,surveys}
})()
if(typeof module!=='undefined')module.exports=Pantheon
