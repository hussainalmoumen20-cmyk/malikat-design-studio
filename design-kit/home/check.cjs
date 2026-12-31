const sharp=require('sharp'),home=require('./home'),messages=require('./messages'),fs=require('fs'),assert=require('assert')
const ctx=require('@napi-rs/canvas').createCanvas(1,1).getContext('2d')
const measure=(s,z,font,weight)=>{ctx.font=weight+' '+z+'px "'+font+'"';return ctx.measureText(s).width}
const L=color=>color.match(/../g).reduce((v,x,i)=>{let n=parseInt(x,16)/255;return v+[.2126,.7152,.0722][i]*(n<.04045?n/12.92:((n+.055)/1.055)**2.4)},0)
let contrast=Object.values(require('./ui/frames')).map(f=>(Math.max(L(f.fg),L(f.color))+.05)/(Math.min(L(f.fg),L(f.color))+.05))
console.log('Min contrast',Math.min(...contrast));assert(Math.min(...contrast)>4.5)
;(async()=>{
const map={}
for(let [width,height] of [[360,800],[390,844],[1366,900]]){
let pics=[]
for(let lang of ['en','ar'])for(let theme of ['dark','light']){
let options={measure,width,height,theme,lang},audit=[]
home({...options,audit,asset:k=>map[k]??=k})
for(let a of audit){
 assert(a.fit,a.id)
 assert(a.w>=48&&a.h>=48&&a.z>=12&&a.x>=0&&a.x+a.w<=width)
 for(let b of audit)if(a!==b)assert(a.x>=b.x+b.w+8||b.x>=a.x+a.w+8||a.y>=b.y+b.h+8||b.y>=a.y+a.h+8,a.id+b.id)
}
for(let k of Object.keys(map))if(map[k]===k)map[k]='data:image/png;base64,'+(await sharp(k).png().toBuffer()).toString('base64')
let code=home({...options,asset:k=>map[k]})
let path='review/'+width+'-'+lang+'-'+theme+'.png'
fs.mkdirSync('review',{recursive:true})
await sharp(Buffer.from(code)).png().toFile(path)
pics.push(path)
}
let w=width===1366?2:4
await sharp({create:{width:w*(width+12)-12,height:4/w*(height+12)-12,channels:3,background:'#171333'}}).composite(pics.map((input,i)=>({input,left:i%w*(width+12),top:Math.floor(i/w)*(height+12)}))).png().toFile('review/Home-'+width+'.png')
}
})()
