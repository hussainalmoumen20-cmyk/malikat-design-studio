// Offline layout proof for the same localized DOM as index.html
const fs=require('fs'),vm=require('vm'),sharp=require('sharp'),{createCanvas,loadImage}=require('@napi-rs/canvas'),frames=require('../home/ui/frames')
const main={querySelectorAll:()=>[]},nav={}
const app=vm.runInNewContext(['messages.js','../puzzles/boards.js','results.js','traitor.js','groups.js','multiplayer.js','preview.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+';({pages,paint})',{document:{documentElement:{},querySelector:k=>k==='main'?main:nav}})
const images={}
function parse(s){
 let root={kids:[]},stack=[root]
 for(const token of s.match(/<[^>]+>|[^<]+/g)){
 if(token.startsWith('</')){stack.pop();continue}
 let tag=token[0]==='<'?token.match(/^<(\w+)/)[1]:'str'
 const node={tag,raw:token,kids:[],cls:(token.match(/class="([^"]+)/)||[])[1]?.split(' ')[0]}
 stack.at(-1).kids.push(node)
 if(!['str','input','img','path','circle'].includes(tag))stack.push(node)
 }
 return root.kids[0]
}
const content=n=>n.tag==='str'?n.raw:n.kids.map(content).join('')
const isolated=s=>s.replace(/\d+(?:[–:/]\d+)+/g,match=>'\u2066'+match+'\u2069')
function proof(page,width,lang,theme){
 const ar=lang==='ar',dark=theme==='dark',ink=dark?'#fffaf6':'#241239',gold=dark?'#ffda77':'#662f08'
 app.paint({page,lang,theme,settings_lang:ar?0:1})
 const tv=main.className.includes(' tv')&&width>=800,root=parse(main.innerHTML),canvas=createCanvas(width,3400),c=canvas.getContext('2d'),jobs=[],targets=[]
 const font=z=>(ar?'700 ':'800 ')+z+'px "'+(ar?'Noto Sans Arabic':'Open Sans')+'", "Noto Sans Arabic", "Noto Sans CJK SC", "DejaVu Sans", "Noto Color Emoji"'
 function line(s,x,y,z,color=ink,raised=false,emoji=false){
 jobs.push(()=>{c.save();c.font=emoji?z+'px "Noto Color Emoji"':font(z);c.fillStyle=color;c.textAlign='center';c.direction=ar&&!/^\d/.test(s)?'rtl':'ltr';if(ar)s=isolated(s);c.lineJoin='round'
 if(raised){c.strokeStyle='#24113e';c.lineWidth=4;c.strokeText(s,x,y+z*.34+1);c.strokeText(s,x,y+z*.34)}
 c.fillText(s,x,y+z*.34);c.restore()})
 }
 function wrap(s,w,z,min=12){
 for(;;z--){
 c.font=font(z)
 let lines=['']
 for(let word of s.split(' ')){
 const t=(lines.at(-1)+' '+word).trim()
 if(c.measureText(t).width>w&&lines.at(-1))lines.push(word)
 else lines[lines.length-1]=t
 }
 if(lines.every(l=>c.measureText(l).width<=w+1)&&(lines.length<=2||z===min))return {lines,z,h:lines.length*z*1.47}
 if(z<=min)throw Error([page,width,s,w].join(' '))
 }
 }
 function words(o,x,y,col=ink,raised=false){o.lines.forEach((s,i)=>line(s,x,y+(i-(o.lines.length-1)/2)*o.z*1.47,o.z,col,raised))}
 function skin(type,x,y,w,h,state='normal',idx=jobs.length){
 const f=frames[theme+'/'+type+'-'+state],e=f.edge,b=f.edgeY
 jobs.splice(idx,0,()=>{
 const a=[0,e,f.w-e,f.w],d=[0,b,f.h-b,f.h],u=[0,e,w-e,w],v=[0,b,h-b,h]
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 if(e===44&&j)continue
 if(a[i+1]===a[i]||d[j+1]===d[j])continue
 c.drawImage(images[theme],2*(f.x+a[i]),2*(f.y+d[j]),2*(a[i+1]-a[i]),2*(e===44?f.h:d[j+1]-d[j]),x+u[i],y+v[j],u[i+1]-u[i],e===44?h:v[j+1]-v[j])
 }
 })
 }
 function art(path,x,y,size){jobs.push(()=>c.drawImage(images[path],x-size/2,y-size/2,size,size))}
 const src=n=>n.raw.match(/src="([^"]+)/)[1]
 function draw(n,x,y,w){
 let {cls:k,tag:t,kids:a,raw:r}=n,s=content(n),cx=x+w/2,idx=jobs.length
 const place=(dx,size)=>ar?x+w-dx-size:x+dx
 const hit=(x,y,w,h)=>targets.push({x,y,w,h})
 if(t==='header'){
 const o=wrap(content(a[1]),w-146,22,18),h=Math.max(66,Math.ceil(o.h+24))
 skin('round',place(0,52),y+8,52,52);hit(place(0,52),y+8,52,52);line(ar?'›':'‹',place(0,52)+26,y+31,32)
 skin('daily',x+60,y,w-120,h);art('../assets/core/crown.png',cx,y,50);words(o,cx,y+h/2+3,'white',true);return h+6
 }
 if(k==='roomcode'){line(s,cx,y+(tv?48:32),tv?72:44,gold);return tv?102:70}
 if(k==='matrix'){
  const tiles=a[0].kids,n=Math.sqrt(tiles.length),d=Math.min(54,Math.floor((w-26)/n)),size=d*n,xx=Math.floor(cx-size/2+10),yy=y+24
  for(let i=0;i<n;i++){
   line('ABCDEFGHI'[i],xx+(i+.5)*d,y+9,13)
   line(String(i+1),xx-14,yy+(i+.5)*d,13)
  }
  jobs.push(()=>{
   c.fillStyle='#2a193d';c.fillRect(xx-2,yy-2,size+4,size+4)
   for(const [i,q] of tiles.entries()){
    const left=xx+i%n*d,top=yy+Math.floor(i/n)*d
    const [,color,b,l]=q.raw.match(/background:(#\w+);border-top-width:(\d)px;border-left-width:(\d)px/)
    c.fillStyle=color;c.fillRect(left+Number(l)-1,top+Number(b)-1,d-l,d-b)
    if(q.raw.includes('conflict')){
     const glow=c.createRadialGradient(left+d/2,top+d/2,1,left+d/2,top+d/2,d*.7)
     glow.addColorStop(0,'#fffad0');glow.addColorStop(.72,'#ff1734');glow.addColorStop(1,'#bc0028')
     c.fillStyle=glow;c.fillRect(left+1,top+1,d-2,d-2)
    }
    if(q.raw.includes('marked'))c.drawImage(images.cross,left,top,d,d)
    else if(q.kids[0]?.tag==='img'){
     c.drawImage(images['../assets/core/queen.png'],left+2,top+2,d-4,d-4)
     if(q.kids.length>1)c.drawImage(images['../assets/tools/lock.png'],left+d*.58,top+d*.56,d*.36,d*.36)
    }
    if(q.raw.includes('target')){
     c.beginPath();c.arc(left+d/2,top+d/2,d*.41,0,Math.PI*2);c.lineWidth=5;c.strokeStyle='white';c.stroke();c.lineWidth=3;c.strokeStyle='#bf0426';c.stroke()
    }
   }
  })
  return size+27
 }
 if(k==='mosaic'){
  const n=Math.sqrt(a.length),size=Math.min(Math.floor(w/n),54),side=n*size,xx=Math.round(cx-side/2)
  jobs.push(()=>{
   c.fillStyle='#2d1d40';c.fillRect(xx-3,y,side+6,side+6)
   a.forEach((q,i)=>{
    const left=xx+i%n*size,top=y+3+Math.floor(i/n)*size
    const [,color,b,l]=q.raw.match(/background:(#\w+);border-top-width:(\d)px;border-left-width:(\d)px/)
    c.fillStyle=color;c.fillRect(left+Number(l)-1,top+Number(b)-1,size-l,size-b)
    if(q.kids.length)c.drawImage(images.piece,left+3,top+3,size-6,size-6)
   })
  })
  return side+6
 }
 if(k==='hero'){
  const size=Math.min(w,page==='invite'?108:page==='setup'?124:page==='lost'?172:212)
  art(src(n),cx,y+size/2,size);return size
 }
 if(k==='popup'){
  jobs.push(()=>{c.fillStyle='#100625a6';c.fillRect(0,0,width,canvas.height)})
  return draw(a[0],x+8,y+92,w-16)+92
 }
 if(k==='feature'){
  const o=wrap(s,w,tv?34:23,17);words(o,cx,y+o.h/2+5,gold);return Math.ceil(o.h)+10
 }
 if(k==='medallion'){art(src(n),cx,y+53,106);return 106}
 if(k==='portrait'){skin('panel',cx-51,y,102,102);line(s,cx,y+48,62,ink,false,true);return 102}
 if(k==='scene'){a.forEach((q,i)=>art(src(q),cx+[0,-112,112,0][i],y+[91,132,132,149][i],[182,100,100,82][i]));return 194}
 if(t==='label'){
 line(content(a[0]),cx,y+12,tv?22:16);skin('bar',x,y+30,w,58)
 const value=a[1].kids[0].raw.match(/value="([^"]*)"/)?.[1]
 if(value)line(value,cx,y+57,22)
 const eye=a[1].kids.length>1
 hit(place(0,w-(eye?60:0)),y+30,w-(eye?60:0),58)
 if(eye){const ex=place(w-52,52)+26;hit(ex-24,y+34,48,48);jobs.push(()=>{c.strokeStyle=ink;c.lineWidth=2.6;c.beginPath();c.ellipse(ex,y+58,12,8,0,0,7);c.stroke();c.beginPath();c.arc(ex,y+58,3,0,7);c.stroke()})}
 return 88
 }
 if(t==='button'){
 if(k==='toggle'){skin('switch',x,y+4,w,40,r.includes('checked="true"')?'on':'normal');hit(x,y,w,48);return 48}
 const big=['main','secondary','danger'].includes(k),on=r.includes('pressed="true"'),emoji=r.includes('avatar'),opt=r.includes('option')
 const o=wrap(opt?content(a[1].kids[1]):emoji?'':s,w-(k==='secondary'?56:big?90:opt?90:32),k==='secondary'&&width<=380?18:big?20:opt?13:r.includes('compact')?14:16,big?18:12)
 const h=emoji?64:Math.max(big?64:54,Math.ceil(o.h+(opt?54:19)))
 skin(k,x,y,w,h,r.includes('disabled')?'disabled':on?'selected':'normal');hit(x,y,w,h)
 if(emoji)line(s,cx,y+29,34,ink,false,true)
 else if(opt){
 const xx=place(16,44),tx=place(74,w-90)+(w-90)/2
 jobs.push(()=>{['#ff7788','#fac358','#64c8ff','#9874eb'].forEach((col,i)=>{c.fillStyle=a[0].raw.includes('calm')?['#d9a7ad','#e6d4a4','#a3cfde','#c3b0e0'][i]:a[0].raw.includes('clear')?['#6a2886','#ffbb00','#00af7a','#097abe'][i]:col;c.fillRect(xx+i%2*22,y+h/2-22+Math.floor(i/2)*22,22,22)});if(a[0].raw.includes('clear')){c.fillStyle='white';for(let i=0;i<44;i+=7)c.fillRect(xx+i,y+h/2-22,1,44)}})
 line(content(a[1].kids[0]),tx,y+23,16);words(o,tx,y+38+o.h/2)
 }else words(o,cx,y+h/2-2,big?'white':ink,big)
 return h
 }
 if(k==='row'||k==='entry'){
 let sizes=a.map(q=>q.tag==='img'?Number(q.raw.match(/width="(\d+)/)[1]):q.cls==='emoji'?(q.raw.includes('grow')?0:46):q.cls==='toggle'?68:q.raw.includes('grow')?0:q.tag==='strong'&&q.kids[0]?.cls==='name'?0:q.tag==='strong'?Math.max(28,content(q).length*(tv?19:15)):q.tag==='bdi'?58:0)
 const free=(w-sizes.reduce((x,y)=>x+y,0)-10*(a.length-1))/(sizes.filter(x=>!x).length||1)
 let dx=0,h=0
 const parts=a.map((q,i)=>{
 const size=sizes[i]||free,xx=place(dx,size);dx+=size+10
 const result=draw(q,xx,y,size),part=jobs.splice(idx);h=Math.max(h,result);return [result,part]
 })
 for(const [hh,part] of parts)jobs.push(()=>{c.save();c.translate(0,Math.floor((h-hh)/2));part.forEach(fn=>fn());c.restore()})
 return h
 }
 if(t==='img'){art(src(n),cx,y+w/2,w);return w}
 if(k==='emoji'){line(s,cx,y+20,s.length>4?26:34,ink,false,true);return 46}
 if(t==='table'){
 const rows=[...a[0].kids,...a[1].kids],ws=[.23,.17,.2,.2,.2]
 let dy=0
 for(let tr of rows){
 let pos=0
 const os=tr.kids.map((cell,i)=>wrap(content(cell),w*ws[i]-2,13))
 let h=Math.ceil(Math.max(...os.map(o=>o.h)))+18
 os.forEach((o,i)=>{words(o,place(pos,w*ws[i])+w*ws[i]/2,y+dy+h/2,dy?ink:gold);pos+=ws[i]*w});dy+=h
 }
 return dy
 }
 if(k==='graph'){
 a.forEach((q,i)=>{const z=+content(q.kids[0]),ww=w/a.length,xx=place(ww*i,ww)+ww/2
 jobs.push(()=>{const g=c.createLinearGradient(0,y+175-6*z,0,y+175);g.addColorStop(0,i===7?'#ffef92':'#83fcff');g.addColorStop(1,i===7?'#ff9800':'#0782ec');c.fillStyle=g;c.beginPath();c.roundRect(xx-ww*.36,y+175-6*z,ww*.72,6*z,5);c.fill()});line(String(z),xx,y+162-6*z,13);line(String(i+1),xx,y+191,13)})
 return 203
 }
 if(k==='grid'||(width>=800&&/columns|cards/.test(r))){
 const cols=k==='grid'?Number(r.match(/--n:(\d+)/)[1]):2,gap=8,ww=Math.floor((w-gap*(cols-1))/cols)
 let dy=0
 for(let i=0;i<a.length;i+=cols)dy+=Math.max(...a.slice(i,i+cols).map((q,j)=>draw(q,place(j*(ww+gap),ww),y+dy,ww)))+gap
 return dy-gap
 }
 if(t==='section'||k==='panel'||k==='stack'||k==='columns'||(t==='div'&&a.length>1)){
 const pad=k==='panel'?16:0
 let dy=pad
 for(const child of a)dy+=draw(child,x+pad,y+dy,w-2*pad)+10
 const h=Math.max(pad?56:0,dy-10+pad+2)
 if(pad)skin('panel',x,y,w,h,'normal',idx)
 return h
 }
 const o=wrap(s,w,tv?24:t==='strong'||t==='h2'?20:t==='small'?13:16)
 words(o,cx,y+o.h/2,t==='strong'?gold:t==='h2'?'white':ink,t==='h2');return Math.ceil(o.h)
 }
 const W=Math.min(width-24,width>=800&&root.raw.includes('wide')?(tv?1120:780):490)
 const viewport=width===390?844:width===360?800:900
 const h=draw(root,Math.floor((width-W)/2),28,W)+56,H=Math.max(viewport,h)
 const shift=main.className.includes('outcome')&&page!=='invite'?Math.floor((H-h)/2):0
 for(const a of targets){
 if(a.w<48||a.h<48||a.x<0||a.x+a.w>width||a.y+a.h>H)throw Error(JSON.stringify(a))
 for(const b of targets)if(a!==b&&Math.max(a.x-b.x-b.w,b.x-a.x-a.w,a.y-b.y-b.h,b.y-a.y-a.h)<8)throw Error(JSON.stringify([a,b]))
 }
 const bg=images[dark?'terrace':'courtyard'],scale=Math.max(width/bg.width,H/bg.height)
 c.drawImage(bg,(width-bg.width*scale)/2,(H-bg.height*scale)/2,bg.width*scale,bg.height*scale)
 c.translate(0,shift);jobs.forEach(fn=>fn())
 return {canvas,H}
}
;(async()=>{
 images.cross=await loadImage(await sharp('../assets/board/exclude.svg').png().toBuffer())
 images.piece=await loadImage(await sharp('../assets/board/queen.svg').png().toBuffer())
 for(const dir of ['core','town','tools','cast'])for(const f of fs.readdirSync('../assets/'+dir)){const path='../assets/'+dir+'/'+f;images[path]=await loadImage(path)}
 for(const t of ['dark','light','terrace','courtyard'])images[t]=await loadImage(t==='dark'||t==='light'?'../shared/'+t+'@2x.png':'../assets/backgrounds/'+t+'.webp')
 for(const width of [390,360,1366])for(const [p,n] of Object.entries(app.pages)){
 if(process.env.MATCH&&!new RegExp(process.env.MATCH).test(p))continue
 try{
 const pics=['en','ar'].flatMap(l=>['dark','light'].map(t=>proof(p,width,l,t)))
 const cols=width>800?2:4,H=Math.max(...pics.map(o=>o.H)),sheet=createCanvas(cols*(width+12)-12,(4/cols)*(H+12)-12),g=sheet.getContext('2d')
 g.fillStyle='#181236';g.fillRect(0,0,sheet.width,sheet.height)
 pics.forEach(({canvas,H:h},i)=>g.drawImage(canvas,0,0,width,h,i%cols*(width+12),Math.floor(i/cols)*(H+12),width,h))
 await sharp(sheet.toBuffer('image/png')).webp({quality:82}).toFile('review/'+n+'-'+width+'.webp')
 console.log(p,width,H)
 }catch(e){console.error(p,width,e.message,e.stack.split('\n')[1]);process.exitCode=1}
 }
})()
