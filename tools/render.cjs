const {chromium}=require('playwright-core'),fs=require('fs')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const p=await b.newPage()
await p.addScriptTag({path:'three.min.js'})
await p.addScriptTag({path:'crash.js'})
fs.mkdirSync('frames',{recursive:true})
for(let i of Array.from({length:132},(_,i)=>i)){
fs.writeFileSync('frames/'+i+'.jpg',Buffer.from(await p.evaluate(i=>frame(i/24),i),'base64'))}
await b.close()})()

