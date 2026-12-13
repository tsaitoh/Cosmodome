const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const p=require('../docs/pantheon.js')
async function verify(){
 const bytes=await p.loadBytes(process.argv[2]?new Blob([fs.readFileSync(process.argv[2])]):null)
 const groups=await p.parse(bytes)
 for(const {obs} of groups){
  const dates=obs.map(o=>o.day)
  assert(Math.max(...dates)-Math.min(...dates)<=5, 'PKMJD span exceeds five days: '+obs[0].id)
  for(const o of obs)assert(Object.hasOwn(p.surveys,o.survey),'Unknown survey '+o.survey)
 }
 const obs=groups.flatMap(s=>s.obs)
 assert.equal(groups.length,1533);assert.equal(obs.length,1701)
 assert.equal(new Set(obs.map(o=>o.row)).size,1701)
 assert.equal(new Set(obs.map(o=>o.id)).size,1543)
 assert(groups.every(s=>s.ra>=0&&s.ra<360&&Math.abs(s.dec)<=90&&s.z>0))
 for(const [key,count] of Object.entries({id:10,survey:136,mass:8})){
  assert.equal(groups.filter(s=>new Set(s.obs.map(o=>o[key])).size>1).length,count)
 }
 assert(obs.every(o=>Number.isFinite(o.res)))
 const jw=vm.runInNewContext(fs.readFileSync(__dirname+'/../docs/jwst.js','utf8')+';jwCatalog')
 assert.equal(new Set(jw.map(s=>s.id)).size,39)
 assert.equal(jw.filter(s=>s.photo).length,19)
 const modified=new Uint8Array(bytes.slice(0))
 modified[Math.floor(modified.length/2)]^=1
 await assert.rejects(p.parse(modified),/hash/)
 console.log('Passed: 1533 groups, 1701 rows, 39 JWST examples and invalid file rejection.')
}
verify().catch(e=>{console.error(e);process.exitCode=1})
