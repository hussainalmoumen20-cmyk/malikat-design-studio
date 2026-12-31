const nodeMode=typeof module!=='undefined'
const menuLocales=nodeMode?require('./messages'):menuText
const skins=nodeMode?require('../home/ui/frames'):frames
const groups=[
 [['puzzle','puzzle'],['rush','tools/watch'],['archive','tools/hourglass'],['help','tools/hint'],['lessons','book']],
 [['duel','swords'],['party','lantern'],['traitor','mask'],['rivals','cast/captain'],['stream','live.svg'],['challenges','tools/shield']],
 [['awards','medal'],['rank','trophy'],['stats','tools/stats'],['account','cast/queen'],['settings','settings']]]
function contentHeight(page,width,height){
 return Math.max(height,page==='modes'?(width>=800?850:970):page==='help'?(width>=800?900:1120):800)
}
function menu({page='modes',width=390,height=844,lang='en',theme='dark',level=1,sudden=false,solved=[48,32,21,14,6],times=[34,78,165,282,459],measure,asset=x=>x,audit=[],density=2}){
 const t=menuLocales[lang],rtl=t.dir==='rtl',light=theme==='light',wide=width>=800
 const W=Math.min(width,wide?960:490),H=contentHeight(page,width,height),X=x=>rtl?W-x:x
 const ink=light?'#241239':'#fffaf6',font=rtl?'Noto Sans Arabic':'Open Sans',weight=rtl?700:800
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const img=(path,x,y,w,h=w)=>`<image x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" xlink:href="${asset(path)}"/>`
 const art=(id,x,y,w)=>img(id.endsWith('.svg')?id:'../assets/'+(id.includes('/')?'':'core/')+id+'.png',x,y,w)
  function skin(kind,x,y,w,h,state='normal'){
   const f=skins[theme+'/'+kind+'-'+state],e=f.edge
   const ey=f.edgeY,royal=e===44;let out=''
   const a=[0,e,f.w-e,f.w],b=[0,ey,f.h-ey,f.h],u=[0,e,w-e,w],v=[0,ey,h-ey,h]
   for(let i=0;i<3;i++)for(let j=0;j<3;j++){
     if(royal){if(j)continue;out+=`<svg x="${x+u[i]}" y="${y}" width="${u[i+1]-u[i]}" height="${h}" viewBox="${f.x+a[i]} ${f.y} ${a[i+1]-a[i]} ${f.h}" preserveAspectRatio="none" overflow="hidden"><use xlink:href="#sheet"/></svg>`;continue}
     if(a[i]===a[i+1]||b[j]===b[j+1])continue
     out+=`<svg x="${x+u[i]}" y="${y+v[j]}" width="${u[i+1]-u[i]}" height="${v[j+1]-v[j]}" viewBox="${f.x+a[i]} ${f.y+b[j]} ${a[i+1]-a[i]} ${b[j+1]-b[j]}" preserveAspectRatio="none" overflow="hidden"><use xlink:href="#sheet"/></svg>`
   }
   return out
 }

 function label(s,x,y,z,max,color=ink,limit=z,dir=t.dir){
   const len=a=>measure(a,z,font,weight)
   let lines=[s]
   while(len(s)>max){
     let words=s.split(' '),best=Infinity
     for(let i=1;i<words.length;i++){
       let pair=[words.slice(0,i).join(' '),words.slice(i).join(' ')],m=Math.max(...pair.map(len))
       if(m<best&&m<=max){lines=pair;best=m}
     }
     if(lines.length===2||z<=limit)break
     z--
   }
   if(lines.some(l=>len(l)>max+.2))throw Error([width,lang,s,max,len(s)].join(' '))
   return lines.map((l,i)=>`<text x="${x}" y="${y+z*.34+(i-(lines.length-1)/2)*z*1.28}" font-size="${z}" fill="${color}" text-anchor="middle" direction="${dir}" style="unicode-bidi:isolate;font-variant-numeric:tabular-nums">${esc(l)}</text>`).join('')
 }
 function raised(s,x,y,z,max){
   let a=label(s,x,y,z,max,'white',18)
   return `<g stroke="#1b0934" stroke-width="4" stroke-linejoin="round" aria-hidden="true" transform="translate(0 1.6)">${a}</g><g stroke="#251034" stroke-width="3.4" stroke-linejoin="round" aria-hidden="true">${a}</g>${a}`
 }
 function button(id,name,x,y,w,h,body,attrs=''){
   audit.push({id,x,y,w,h})
   return `<g role="button" tabindex="0" data-id="${id}" aria-label="${esc(name)}" ${attrs}><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>${body}</g>`
 }
 function primary(id,name,x,y,w){return button(id,name,x,y,w,68,skin('main',x,y,w,68)+raised(name,x+w/2,y+30,rtl?31:30,w-90))}
 const bg=light?'courtyard':'terrace'
 let html=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${H}" viewBox="0 0 ${width} ${H}" font-family="${font}" font-weight="${weight}" lang="${lang}">
 <defs><image id="sheet" width="660" height="660" xlink:href="${asset('../home/ui/'+theme+'@'+density+'x.png')}"/></defs>
 <image width="${width}" height="${H}" preserveAspectRatio="xMidYMid slice" xlink:href="${asset('../assets/backgrounds/'+bg+'.webp')}"/>
 <g transform="translate(${(width-W)/2} 0)">`
 const bx=X(36),tw=Math.min(W-126,316),cx=W/2
 html+=button('back',t.back,bx-26,26,52,52,skin('round',bx-26,26,52,52)+`<path d="M${bx+(rtl?-5:5)} 41l${rtl?11:-11} 11 ${rtl?-11:11} 11" stroke="${ink}" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`)
 html+=skin('daily',cx-tw/2,29,tw,61)+art('crown',cx,22,49)+raised(t[page],cx,61,wide?29:24,tw-32)
 if(page==='modes'){
   function sparkles(x,w){
     const frame=asset('daily-'+theme+'@'+density+'x.png')
     return [[0,44,x,44],[44,40,x+44,w-88],[84,44,x+w-44,44]].map(([left,size,start,span])=>
       '<svg overflow="hidden" preserveAspectRatio="none" x="'+start+'" y="138" width="'+span+'" height="76" viewBox="'+left+' 0 '+size+' 56"><image width="128" height="56" xlink:href="'+frame+'"/></svg>').join('')
   }
   const cols=wide?3:2,gap=8,cw=Math.floor((W-20-gap*(cols-1))/cols)
   const fw=Math.floor((W-28)/2)
   ;['classic','daily'].forEach((id,i)=>{
     const x=X(10+fw/2+i*(fw+8))-fw/2,mid=x+fw/2
     const title=raised(t[id],mid,172,wide?27:20,fw-(wide?96:68))
     html+=button(id,t[id],x,100,fw,114,(i?sparkles(x,fw):skin('main',x,138,fw,76))+art(i?'calendar':'queen',mid,121,57)+title)
   })
   let y=220
   const rows=wide?6:9,ch=Math.floor((H-220-92-3*37)/rows)-8
   groups.forEach((items,g)=>{
     html+='<rect x="'+(cx-101)+'" y="'+y+'" width="202" height="28" rx="14" fill="'+(light?'#fff2d7':'#251449')+'" stroke="#f5b737" stroke-width="1.5"/>'+label(t.sections[g],cx,y+14,15,182)
     y+=37
     items.forEach(([id,icon],i)=>{
       const span=i===items.length-1&&items.length%cols?cols-i%cols:1
       const w=cw*span+gap*(span-1)
       const x=X(10+w/2+i%cols*(cw+gap))-w/2,top=y+Math.floor(i/cols)*(ch+gap)
       const side=wide?54:38,ix=x+(rtl?w-side/2-9:side/2+9)
       html+=button(id,t[id],x,top,w,ch,skin(['help','lessons'].includes(id)?'daily':'small',x,top,w,ch)+art(icon,ix,top+ch/2,side)+label(t[id],x+w/2+(rtl?-1:1)*(side+1)/2,top+ch/2,wide?18:16,w-side-33,ink,12))
     })
     y+=Math.ceil(items.length/cols)*(ch+gap)
   })
   const avail=Math.min(W-8,600)-24
   let at=(W-avail-24)/2
   ;['palace','puzzle','queen','friends'].forEach((icon,i)=>{
     let w=Math.floor(avail*[.29,.24,.19,.28][i]),x=X(at+w/2)-w/2,y=H-81
     html+=button('nav'+i,t.tabs[i],x,y,w,76,skin('tab',x,y,w,76,i===1?'selected':'normal')+art(icon,x+w/2,y+21,38)+label(t.tabs[i],x+w/2,y+55,wide?16:12,w-32),i===1?'aria-current="page"':'')
     at+=w+8
   })
 }else if(page==='difficulty'){
   const w=wide?455:W-32,center=wide?X(W-255):cx,x=center-w/2
   if(wide)html+=art('royals/queen-idle',X(220),H*.52,530)
   const h=Math.floor((H-330)/5)
   t.levels.forEach((name,i)=>{
     let y=112+i*(h+10),at=d=>rtl?x+w-d:x+d,sz=i+5,grid=sz+' × '+sz
     let time=times[i]==null?t.none:[Math.floor(times[i]/60),times[i]%60].map(v=>String(v).padStart(2,'0')).join(':')
     let body=skin('tab',x,y,w,h,i===level?'selected':'normal')
     const size=54,step=size/sz
     for(let r=0;r<sz;r++)for(let c=0;c<sz;c++)body+=`<rect x="${at(43)-27+c*step}" y="${y+h/2-27+r*step}" width="${step-.6}" height="${step-.6}" rx="1.6" fill="${['#7cdefe','#8aebaa','#ffda54','#ff9681','#d7a1ff'][i]}" stroke="#38235b" stroke-width=".6" opacity="${r+c===sz-1||r===sz-1&&c<sz/2?1:.74}"/>`
     body+=art('crown',at(43),y+h/2,36)
     body+=label(name,at(130),y+h/2-12,19,108,ink,15)+label(grid,at(130),y+h/2+15,16,105,ink,16,'ltr')
     const count=solved[i]===1&&t.single?t.single:t.solved.replace('{n}',String(solved[i]))
     body+=label(t.best,at(w-84),y+h/2-23,13,110)+label(time,at(w-84),y+h/2,times[i]==null?13:20,110,ink,12,times[i]==null?t.dir:'ltr')+label(count,at(w-84),y+h/2+23,13,110,ink,12)
     if(i===level)body+=art('tools/check',at(w-23),y+h/2,32)
     html+=button('level'+i,[name,grid,t.best,time,count].join(' '),x,y,w,h,body,'aria-pressed="'+(i===level)+'"')
   })
   const y=H-153,sw=rtl?x+16:x+w-92
   html+=button('sudden',t.sudden+' '+t.risk,x,y,w,64,skin('panel',x,y,w,64)+art('heart',rtl?x+w-31:x+31,y+32,37)+label(t.sudden,center+(rtl?23:-23),y+21,16,w-151)+label(t.risk,center+(rtl?23:-23),y+44,13,w-151)+skin('switch',sw,y+12,76,40,sudden?'on':'normal'),'aria-pressed="'+sudden+'"')
   html+=primary('play',t.play,center-148,H-79,296)
 }else{
   for(let section=0;section<2;section++){
     let w=wide?(W-50)/2:W-26,x=wide?X(18+w/2+section*(w+14))-w/2:13
     let y=wide?118:section?430:106
     let h=wide?H-225:section?H-535:305
     html+=skin('panel',x,y,w,h)+skin('daily',x+w/2-96,y-6,192,45)+label(section?t.moves:t.rules,x+w/2,y+16,18,160)
     let rh=(h-49)/(section?8:4)
     for(let j=0;j<(section?8:4);j++){
       let i=section?4+j:j,cy=y+41+rh*(j+.5),ax=x+(rtl?w-64:64)
       if(j)html+=`<path d="M${x+20} ${cy-rh/2}h${w-40}" stroke="${light?'#ad6b27':'#d8b2fa'}" opacity=".45"/>`
       let prose=t.steps[i],size=wide?17:16,lines=[],line=''
       for(const word of prose.split(' ')){
         let next=line?line+' '+word:word
         if(measure(next,size,font,weight)>w-133){lines.push(line);line=word}else line=next
       }
       lines.push(line)
       if(lines.length*size*1.25>rh-2)throw Error([lang,width,prose,lines.length,rh])
       lines.forEach((s,l)=>html+=label(s,x+w/2+(rtl?-48:48),cy+(l-(lines.length-1)/2)*size*1.25,size,w-133))
       if(i>=7){
         if(i===7)html+='<rect x="'+(ax-24)+'" y="'+(cy-23)+'" width="44" height="44" rx="8" fill="#88eadf" stroke="#371641" stroke-width="3"/><circle cx="'+(ax-5)+'" cy="'+(cy-8)+'" r="10" fill="none" stroke="#216094" stroke-width="3"/>'+img('touch.svg',ax-2,cy+8,33,38)
         if(i===8){
           html+=label(t.column,ax-24,cy-19,12,20,ink,12,'ltr')+label(t.row,ax-46,cy+5,12,16,ink,12,'ltr')
           for(let col=-1;col<=1;col++)html+='<rect x="'+(ax+col*24-11)+'" y="'+(cy-6)+'" width="22" height="22" rx="4" fill="#ffdb6a"/>'+img('../assets/board/exclude.svg',ax+col*24,cy+5,29)
           html+=img('touch.svg',ax-39,cy+18,16,20)
         }
         if(i===9)html+=skin('small',ax-49,cy-22,98,44)+label(t.clear,ax,cy,15,68,ink,13)
         if(i===10)html+=art('queen',ax-10,cy,48)+art('tools/lock',ax+15,cy+6,32)
         if(i===11)for(let k=-1;k<=1;k++)html+=art('heart',ax+k*30,cy,32)
         continue
       }
       for(let k=0;k<3;k++){
         let vertical=i===1||i===3,d=vertical?Math.min(20,rh/3-1):30,px=ax+(vertical?(i===3?(k-1)*d:0):(k-1)*(i===2?34:d)),py=cy+(vertical?(k-1)*d:0)
         let color=(i===2?['#f99bd6','#7be7da','#ffe286'][k]:['#b9a4ff','#9ee6ff','#ffc65b','#ffa3b3','#d5baff','#8aebdf','#ffd683'][i])
         html+=`<rect x="${px-d/2}" y="${py-d/2}" width="${d-1}" height="${d-1}" rx="4" fill="${color}" stroke="#301447" stroke-width="1.6"/>`
         if(i===2||i===3&&k<2||[0,1,5].includes(i)&&k===1)html+=art('queen',px,py,d+3)
         if(i===4&&k===1||i===6)html+=img('../assets/board/exclude.svg',px,py,37)
       }
       if(i===3)html+=`<path d="M${ax+12} ${cy-9}l18 18m0-18-18 18" stroke="#e62946" stroke-width="5" stroke-linecap="round"/>`
       if(i>=4)html+=img('touch.svg',ax+(i===6?40:10),cy+17,22,26)
     }
   }
   html+=primary('got',t.got,cx-145,H-80,290)
 }
 return html+'</g></svg>'
}
if(nodeMode)module.exports=Object.assign(menu,{contentHeight})
