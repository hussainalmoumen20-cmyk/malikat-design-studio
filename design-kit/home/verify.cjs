const home=require('./home'),messages=require('./messages'),assert=require('assert'),sharp=require('sharp')
const ctx=require('@napi-rs/canvas').createCanvas(1,1).getContext('2d')
const measure=(s,z,font,weight)=>{ctx.font=weight+' '+z+'px "'+font+'"';return ctx.measureText(s).width}
const lum=(r,g,b)=>[r,g,b].reduce((v,x,i)=>{let n=x/255;return v+[.2126,.7152,.0722][i]*(n<.04045?n/12.92:((n+.055)/1.055)**2.4)},0)
;(async()=>{
let min=100,count=0
for(let theme of ['dark','light']){
 const {data,info}=await sharp('ui/'+theme+'@2x.png').ensureAlpha().raw().toBuffer({resolveWithObject:true})
 for(let [id,f] of Object.entries(require('./ui/frames'))){
   if(!id.startsWith(theme+'/')||id.includes('switch'))continue
   if(id.includes('/main-')||id.includes('/secondary-')){
    const outline=lum(35,16,56),label=lum(255,254,250)
    min=Math.min(min,(label+.05)/(outline+.05))
    continue
   }
   const fg=lum(...f.fg.match(/../g).map(n=>parseInt(n,16)))
   for(let y=9;y<f.h-9;y++){
    const i=((f.y+y)*info.width+f.x+f.w/2)*8
    const bg=lum(...data.slice(i,i+3))
    min=Math.min(min,(Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05))
   }
 }
 for(let lang of ['ar','en'])for(let [width,height] of [[360,800],[390,844],[1366,900]]){
  let audit=[]
  home({width,height,measure,lang,theme,audit})
  for(let a of audit){
   assert(a.fit&&a.z>=12&&a.w>=48&&a.h>=48)
   count++
  }
 }
}
console.log({count,min})
assert(min>=4.5)
})()
