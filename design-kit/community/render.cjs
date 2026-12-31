const {chromium}=require('playwright'),sharp=require('sharp'),assert=require('node:assert')
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']})
try{
const tab=await browser.newPage()
tab.on('pageerror',console.error)
await tab.goto('file://'+__dirname+'/index.html')
await tab.addStyleTag({content:'nav{display:none}'})
await tab.evaluate(async()=>{await Promise.all([document.fonts.load('800 16px Open'),document.fonts.load('700 16px Arabic')])})
for(const width of [390,360,1366]){
 await tab.setViewportSize({width,height:width===390?844:width===360?800:900})
 for(const [page,n] of Object.entries(await tab.evaluate(()=>pages))){
 if(process.env.MATCH&&!new RegExp(process.env.MATCH).test(page))continue
 const pics=[];let H=0
 for(let lang of ['en','ar'])for(let theme of ['dark','light']){
 const res=await tab.evaluate(async o=>{
 paint({...o,settings_lang:o.lang==='ar'?0:1})
 await Promise.all([...main.querySelectorAll('img')].map(i=>i.decode()))
 await document.fonts.ready
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 const controls=[...main.querySelectorAll('button,input')].map(a=>a.getBoundingClientRect())
 const errors=[]
 controls.forEach((a,i)=>{
 if(a.width<47.99||a.height<47.99||a.left<0||a.right>innerWidth+.1)errors.push(i)
 controls.slice(i+1).forEach((b,j)=>{if(Math.max(b.left-a.right,a.left-b.right,b.top-a.bottom,a.top-b.bottom)<7.95)errors.push([i,i+j+1])})
 })
 for(let el of main.querySelectorAll('button,h1,small,.row,td,th'))if(el.scrollWidth>el.clientWidth+1&&el.clientWidth)errors.push(el.textContent)
 return {errors,height:main.offsetHeight}
 },{page,lang,theme})
 if(res.errors.length)console.log(n,width,lang,res.errors)
 H=Math.max(H,res.height)
 pics.push(await tab.screenshot({fullPage:true}))
 }
 const cols=width===1366?2:4
 await sharp({create:{width:cols*(width+12)-12,height:4/cols*(H+12)-12,channels:3,background:'#181236'}}).composite(pics.map((input,i)=>({input,left:i%cols*(width+12),top:Math.floor(i/cols)*(H+12)}))).webp({quality:88}).toFile('review/'+n+'-'+width+'.webp')
 console.log(n,width,H)
 }
}
}finally{await browser.close()}
})()
