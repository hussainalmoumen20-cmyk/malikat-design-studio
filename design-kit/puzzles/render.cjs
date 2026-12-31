const fs=require('fs'),sharp=require('sharp'),menu=require('./puzzles').puzzle,assert=require('assert')
const ctx=require('@napi-rs/canvas').createCanvas(1,1).getContext('2d')
const measure=(s,z,font,weight)=>{ctx.font=weight+' '+z+'px "'+font+'"';return ctx.measureText(s).width}
const pages={lessons:'08-Lessons',guided:'09-Guided',classic:'10-Classic',gift:'10-Gift',daily:'11-Daily',noGift:'11-NoGift',solved:'11-Solved'}
;(async()=>{
fs.mkdirSync('review',{recursive:true})
let cache={},count=0
for(let [width,viewport] of [[360,800],[390,844],[1366,900]])for(let [page,name] of Object.entries(pages)){
 if(process.env.WIDTH&&Number(process.env.WIDTH)!==width)continue
 if(process.env.PAGE&&process.env.PAGE!==page)continue
 const height=Math.max(viewport,width>=800?800:page==='guided'?980:page==='gift'?884:['daily','noGift','solved'].includes(page)?940:800)
 const pics=[]
 for(let lang of ['en','ar'])for(let theme of ['dark','light']){
 let options={page,lang,theme,width,height,measure},audit=[]
 if(page==='gift'){options.page='classic';options.gift={sender:require('./messages')[lang].sampleGift}}
 if(['daily','noGift','solved'].includes(page)){options.page='daily';options.mistakes=1;options.hearts=2;options.hints=1;if(page==='solved'){let b=require('./puzzles').sample('daily');b.solution.forEach(k=>b.marks[k]=2);options.board=b;options.rank=7}}
 menu({...options,audit,asset:k=>cache[k]??=k})
 for(let a of audit){
 assert(a.w>=48&&a.h>=48&&a.x>=0&&a.x+a.w<=width&&a.y>=0&&a.y+a.h<=height,JSON.stringify(a))
 for(let b of audit)if(a!==b)assert(a.x>=b.x+b.w+8||b.x>=a.x+a.w+8||a.y>=b.y+b.h+8||b.y>=a.y+a.h+8,a.id+b.id)
 count++
 }
 if(process.argv.includes('--test'))continue
 for(let k in cache)if(cache[k]===k)cache[k]='data:image/png;base64,'+(await sharp(k,{density:k.endsWith('svg')?216:72}).png().toBuffer()).toString('base64')
 const code=menu({...options,asset:k=>cache[k]})
 let pic=await sharp(Buffer.from(code)).png().toBuffer()
 pics.push(pic)
 }
 if(!pics.length)continue
 let cols=width===1366?2:4
 let base=sharp({create:{width:cols*(width+12)-12,height:4/cols*(height+12)-12,channels:3,background:'#181236'}}).composite(pics.map((input,i)=>({input,left:i%cols*(width+12),top:Math.floor(i/cols)*(height+12)})))
 await base.webp({quality:89}).toFile('review/'+name+'-'+width+'.webp')
 console.log(name,width)
}
console.log(count)
})()
