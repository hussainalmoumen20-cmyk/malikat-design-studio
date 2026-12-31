const nodeMode=typeof module!=='undefined'
const skins=nodeMode?require('../home/ui/frames'):frames
const words=nodeMode?require('./messages'):puzzleText
const boards=nodeMode?require('./boards'):examples
function sample(page,level=1,lesson=2,variant=0,clean=false){
 if(page==='guided'){
   const [colors,solution,queens,xs,answers]=boards.lessons[lesson]
   return {colors,solution,answers,n:solution.length,marks:colors.map((_,i)=>queens.includes(i)?2:xs.includes(i)?1:0)}
 }
 const [colors,solution]=boards.sizes[level][(variant+({classic:0,daily:1}[page]||0))%4]
 const n=solution.length,placed=clean?0:2
 const fixed=solution.slice(0,placed)
 const marks=colors.map((v,i)=>fixed.includes(i)?2:fixed.some(j=>Math.floor(i/n)===Math.floor(j/n)||i%n===j%n||colors[j]===v||Math.abs(i%n-j%n)===1&&Math.abs(Math.floor(i/n)-Math.floor(j/n))===1)&&(i+Math.floor(i/n)*2)%4===1?1:0)
 return {colors,solution,n,marks}
}
function puzzle({page='classic',width=390,height=844,lang='en',theme='dark',lesson=2,level=1,board=sample(page,level,lesson),hearts=3,seconds=page==='daily'?72:28,streak=4,choose=false,gift=null,rank=null,players=128,champion=null,mistakes=0,hints=0,verdict=null,focusCell=-1,complete=[0,1],measure,asset=x=>x,audit=[],density=2}={}){
 const t=words[lang],rtl=t.dir==='rtl',light=theme==='light',wide=width>=800
 const W=Math.min(width,wide?960:490),H=Math.max(height,wide?800:page==='daily'?940:page==='guided'?980:page==='classic'&&gift?.sender?.trim()?884:800),X=x=>rtl?W-x:x
 const isGuide=page==='guided',isDaily=page==='daily'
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
 const bg=light?'courtyard':page==='lessons'?'library':page==='daily'?'festival':'terrace'
 let html=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${H}" viewBox="0 0 ${width} ${H}" font-family="${font}" font-weight="${weight}" lang="${lang}">
 <defs><image id="sheet" width="660" height="660" xlink:href="${asset('../home/ui/'+theme+'@'+density+'x.png')}"/></defs>
 <image width="${width}" height="${H}" preserveAspectRatio="xMidYMid slice" xlink:href="${asset('../assets/backgrounds/'+bg+'.webp')}"/>
 <g transform="translate(${(width-W)/2} 0)">`
 const bx=X(36),tw=Math.min(W-126,316),cx=W/2
 html+=button('back',t.back,bx-26,26,52,52,skin('round',bx-26,26,52,52)+`<path d="M${bx+(rtl?-5:5)} 41l${rtl?11:-11} 11 ${rtl?-11:11} 11" stroke="${ink}" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`)
 html+=skin('daily',cx-tw/2,29,tw,61)+art('crown',cx,22,49)+raised(isGuide?t.lesson_title.replace('{n}',lesson+1).replace('{name}',t.titles[lesson]):t[page],cx,61,isGuide?18:wide?29:24,tw-32)

 const {n,colors,solution,marks}=board,placed=marks.filter(x=>x===2).length
 const panel=(x,y,w,h,kind='panel')=>skin(kind,x,y,w,h)
 const mid=wide?X(W-214):cx,bw=wide?384:Math.min(W-20,420),left=mid-bw/2
 const pos=d=>left+(rtl?bw-d:d)
 function chip(id,name,x,y,w,icon='',h=56,kind='small',size=16){
   const side=icon?Math.min(34,w*.28):0
   let inner=skin(kind,x,y,w,h)
   if(icon)inner+=art(icon,x+(rtl?w-10-side/2:10+side/2),y+h/2,side)
   inner+=label(name,x+w/2+(rtl?-1:1)*side/2,y+h/2,size,w-side-32,ink,12)
   return button(id,name,x,y,w,h,inner)
 }
 function cta(id,name,y,w=Math.min(bw-16,318),kind='main',z=25){
   const x=mid-w/2
   return button(id,name,x,y,w,68,skin(kind,x,y,w,68)+raised(name,mid,y+30,z,w-92))
 }
 if(page==='lessons'){
   const x=wide?X(246):cx,y=wide?H*.50:198
   html+=art('book',x,y+22,wide?342:196)+art('queen',x,y-(wide?101:60),wide?156:86)
   const top=wide?155:307,step=Math.floor((H-top-99)/4)
   t.titles.forEach((name,i)=>{
     const row=top+step*i,h=step-10,cy=row+h/2,done=complete.includes(i)
     let card=skin('tab',left,row,bw,h,i===lesson?'selected':'normal')
     card+=art('tools/star',pos(43),cy,60)+label(String(i+1),pos(43),cy+1,21,32,'#251238')
     card+=label(name,mid,cy-19,18,bw-142,ink,15)+label(t.topics[i],mid,cy+13,15,bw-132,ink,12)
     card+=done?art('tools/check',pos(bw-40),cy,44):'<path d="M'+pos(bw-46)+' '+(cy-11)+' l'+(rtl?-12:12)+' 11 '+(rtl?12:-12)+' 11" fill="none" stroke="'+ink+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
     html+=button('lesson'+i,t.lesson+' '+(i+1)+' '+name+' '+t.topics[i]+(done?' '+t.completed:''),left,row,bw,h,card)
   })
   html+=cta('continue',t.continue,H-86)
 }else{
   const size=wide?Math.min(W-bw-60,502):Math.min(W-20,H-(isDaily?562:isGuide?578:gift?.sender?.trim()?482:418))
   const center=wide?X(16+size/2):cx,top=wide?(H-size)/2:isGuide?416:isDaily?172:226
   const bx0=center-size/2
   const y=wide?Math.floor((H-525)/2):102
   const finished=placed===n||!hearts
   const fmt=v=>[Math.floor(v/60),v%60].map(k=>String(k).padStart(2,'0')).join(':')
   const fitName=(v,max)=>{let a=Array.from(String(v));while(a.length&&measure(a.join('')+'…',16,font,weight)>max)a.pop();return a.length===Array.from(String(v)).length?v:a.join('')+'…'}
   const sender=gift?.sender?.trim()
   if(isGuide){
     const ty=y,h=300
     html+=panel(left,ty,bw,h,'daily')+art('royals/queen-think',pos(49),ty+49,86)
     html+=label(t.topics[lesson],pos(bw/2+36),ty+49,18,bw-123,ink,15)
     function paragraph(str,max,sz,centerY){
       let lines=['']
       for(const word of str.split(' ')){
         const i=lines.length-1,next=(lines[i]+' '+word).trim()
         if(measure(next,sz,font,weight)>max)lines.push(word);else lines[i]=next
       }
       if(lines.length*sz*1.28>(sz===16?148:65))throw Error('Lesson overflow '+lesson+lang)
       lines.forEach((line,j)=>html+=label(line,mid,ty+centerY+(j-(lines.length-1)/2)*sz*1.28,sz,max))
     }
     paragraph(t.guide[lesson],bw-38,16,165)
     html+='<path d="M'+(left+20)+' '+(ty+237)+'h'+(bw-40)+'" stroke="#d5a558"/>'
     paragraph(t.lesson_task,bw-38,15,267)
   }else{
     if(!isDaily)html+=button('difficulty',t.change+' '+t.levels[level],left,y,bw,56,skin('daily',left,y,bw,56)+label(t.levels[level]+'   '+n+' × '+n,mid,y+28,18,bw-90)+'<path d="M'+(pos(bw-27)-7)+' '+(y+24)+'l7 7 7-7" stroke="'+ink+'" fill="none" stroke-width="4" stroke-linecap="round"/>')
     const sy=y+(isDaily?0:65)
     html+=panel(left,sy,bw,49)
     for(let i=0;i<hearts;i++)html+=art('heart',pos(24+i*27),sy+24,30)
     if(isDaily)html+=art('tools/streak',pos(108),sy+24,27)+label(streak+' '+t.streak,pos(150),sy+24,13,60,ink,12)
     html+=(isDaily?'':art('tools/watch',pos(bw*.41),sy+24,31))+'<g id="elapsed">'+label(fmt(seconds),pos(isDaily?(bw+88)/2:bw*.41+48),sy+24,17,68,ink,15,'ltr')+'</g>'
     html+=art('crown',pos(bw-72),sy+24,34)+label(placed+'/'+n,pos(bw-34),sy+24,17,44,ink,15,'ltr')
   }
   html+=panel(bx0,top,size,size,'bar')
   const d=(size-48)/n,l=bx0+32,u=top+32
   const palette=['#c5a5fc','#ffab97','#80ddc0','#ffda77','#8ecafa','#f69ccc','#c5e689','#ffae69','#d6dbea']
   function hit(id,name,body){return '<g tabindex="0" role="button" data-id="'+id+'" aria-label="'+esc(name)+'">'+body+'</g>'}
   for(let i=0;i<n;i++){
     const xx=l+(i+.5)*d,yy=u+(i+.5)*d
     html+=hit('c'+i,t.letters[i],'<rect x="'+(xx-d/2)+'" y="'+top+'" width="'+d+'" height="32" fill="transparent"/>'+label(t.letters[i],xx,top+18,14,26))
     html+=hit('r'+i,t.rows[i],'<rect x="'+bx0+'" y="'+(yy-d/2)+'" width="32" height="'+d+'" fill="transparent"/>'+label(t.rows[i],bx0+18,yy,14,26))
   }
   let border=''
   colors.forEach((color,i)=>{
     const r=Math.floor(i/n),c=i%n,x=l+c*d,y=u+r*d,mx=x+d/2,my=y+d/2
     let tile=`<rect x="${x}" y="${y}" width="${d}" height="${d}" fill="${palette[color]}" stroke="#352045" stroke-opacity=".34" stroke-width="1"/><path d="M${x+2} ${y+d-2}V${y+2}H${x+d-2}" stroke="white" opacity=".4" stroke-width="2" fill="none"/>`
     if(i===focusCell)tile+=`<rect x="${x+3}" y="${y+3}" width="${d-6}" height="${d-6}" rx="5" stroke="#fff400" fill="#fff9ab" stroke-width="4"/>`
     if(marks[i]===2)tile+=art('queen',mx,my,d*.88)+art('tools/lock',mx+d*.26,my+d*.24,d*.36)
     if(marks[i]===1)tile+=img('../assets/board/exclude.svg',mx,my,d)
     if(r===0||color!==colors[i-n])border+='M'+x+' '+y+'h'+d
     if(c===0||color!==colors[i-1])border+='M'+x+' '+y+'v'+d
     html+=hit('cell'+i,t.letters[c]+t.rows[r]+' '+[t.empty,t.cross,t.queen+' '+t.locked][marks[i]],tile)
   })
   html+=`<path pointer-events="none" d="${border}M${l} ${u+n*d}h${n*d}v-${n*d}" stroke="#29193f" fill="none" stroke-width="2.7"/>`
   let by=wide?y+(isGuide?318:isDaily?63:143):top+size+12
   if(isGuide){
     html+=cta('hint',t.show,by,bw-24,'main',23)
     html+=chip('lessons',t.lessons,left,by+80,bw,'book')
   }else{
     if(!isDaily||!finished){
       const step=(bw+8)/3
       ;['undo','clear','hint'].forEach((id,i)=>html+=chip(id,t[id],pos(step*i+(step-8)/2)-(step-8)/2,by,step-8,'',56,i===2?'daily':'small'))
       by+=68
     }
     if(isDaily){
       if(finished)html=html.replace(/data-id="(cell|r|c)[0-9]+"/g,'aria-disabled="true"')
       const result=placed===n?t.done:!hearts?t.daily_lost:t.daily_one_try
       html+=panel(left,by,bw,179)
       html+=label(result,pos(bw*.28),by+23,16,bw*.51,ink,12)
       html+=label(t.score,pos(bw*.64),by+23,15,68,ink,12)
       html+='<g id="score">'+label(fmt(seconds+15*mistakes+30*hints),pos(bw-49),by+23,20,80,ink,17,'ltr')+'</g>'
       html+=label(t.calculation,mid,by+53,14,bw-32,ink,12)
       html+=label(t.mistakes+' '+mistakes+'   ·   '+t.hints+' '+hints,mid,by+79,14,bw-32)
       html+=label(rank!=null?t.daily_rank.replace('{rank}',rank):t.rankWait,pos(bw*.25),by+108,15,bw/2-14,ink,12)
       html+=label(t.daily_players.replace('{n}',players),pos(bw*.75),by+108,15,bw/2-14,ink,12)
       html+='<path d="M'+(left+16)+' '+(by+128)+'h'+(bw-32)+'" stroke="#d5a558"/>'
       html+=art('trophy',pos(29),by+151,35)+label(t.champion,pos(bw*.38),by+151,14,bw*.5,ink,12)
       html+=label(fitName(champion||t.sampleWinner,bw*.31),pos(bw*.81),by+151,16,bw*.32,ink,12)
       by+=189
       html+=chip('archive',t.archive,left,by,bw,'calendar',52,'small',16)
     }else{
       if(sender&&!finished){
         const msg=t.gift_use.replace('🎁 ','').replace('{name}',fitName(sender,bw-190))
         html+=chip('gift',msg,left,by,bw,'chest',54,'daily',17);by+=64
       }
       html+=cta('fresh',t.fresh,by+10)
     }
   }
   if((!isDaily&&(choose||finished))||verdict){
     const x=cx-Math.min(332,W-24)/2,w=(cx-x)*2,h=choose?425:210,y0=(H-h)/2
     audit.splice(0)
     html=html.replace(/<g role="button"|<g tabindex="0" role="button"/g,'<g aria-hidden="true"').replaceAll('tabindex="0"','tabindex="-1"').replaceAll('data-id=','data-off=')
     html+='<rect x="'+((W-width)/2)+'" width="'+width+'" height="'+H+'" fill="#100d2d" opacity=".95"/>'+panel(x,y0,w,h)
     html+=label(choose?t.change:isGuide?(verdict==='right'?t.lesson_right.slice(2):t.lesson_wrong.slice(2)):hearts?t.done:t.again,cx,y0+38,22,w-32)
     if(choose)t.levels.forEach((s,i)=>html+=chip('level'+i,s+'   '+(i+5)+' × '+(i+5),x+16,y0+65+i*58,w-32,'',50,i===level?'daily':'small'))
     html+=primary(choose?'cancel':isGuide?(verdict==='right'?'next':'retry'):'fresh',choose?t.back:isGuide?(verdict==='right'?t.lesson_next:t.lesson_retry):t.fresh,x+16,y0+h-80,w-32)
   }
 }
 return html+'</g></svg>'
}
if(nodeMode)module.exports={puzzle,sample}

