const lib=typeof module!=='undefined'
const labels=lib?require('./messages'):messages
const skins=lib?require('./ui/frames'):frames
function home({lang='en',theme='dark',width=390,height=844,player={level:12,points:1315,progress:.63},density=2,asset=x=>x,measure,override={},states={},audit=[]}={}){
 const t={...labels[lang],...override},rtl=t.dir==='rtl',light=theme==='light',wide=width>=800
 const W=wide?Math.min(width,1100):Math.min(width,480),H=Math.max(800,height),dx=(width-W)/2
 const X=x=>rtl?W-x:x
 const fg=light?'#251343':'#fff',font=rtl?'Noto Sans Arabic':'Open Sans',weight=rtl?700:800
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const src=x=>esc(asset(x)),icon=(id,x,y,w,h=w)=>`<image x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" xlink:href="${src(id)}"/>`
 const art=(name,x,y,w)=>icon('../assets/'+(name.includes('/')?'':'core/')+name+'.png',x,y,w)
 const text=(s,x,y,size,c=fg)=>`<text x="${x}" y="${y+size*.34}" direction="${t.dir}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${c}" style="unicode-bidi:isolate;font-variant-numeric:tabular-nums">${esc(s)}</text>`
 const num=v=>'\u2066'+new Intl.NumberFormat(lang).format(v)+'\u2069'
 const sheet='ui/'+theme+'@'+density+'x.png'
 function skin(kind,x,y,w,h,state='normal'){
   const f=skins[theme+'/'+kind+'-'+state],e=f.edge
   const ey=f.edgeY,royal=e===44;let out=''
   const a=[0,e,f.w-e,f.w],b=[0,ey,f.h-ey,f.h],u=[0,e,w-e,w],v=[0,ey,h-ey,h]
   for(let i=0;i<3;i++)for(let j=0;j<3;j++){
     if(royal&&(i!==1||h===68||h===60)){if(j)continue;out+=`<svg x="${x+u[i]}" y="${y}" width="${u[i+1]-u[i]}" height="${h}" viewBox="${f.x+a[i]} ${f.y} ${a[i+1]-a[i]} ${f.h}" preserveAspectRatio="none" overflow="hidden"><use xlink:href="#sheet"/></svg>`;continue}
     if(a[i]===a[i+1]||b[j]===b[j+1])continue
     out+=`<svg x="${x+u[i]}" y="${y+v[j]}" width="${u[i+1]-u[i]}" height="${v[j+1]-v[j]}" viewBox="${f.x+a[i]} ${f.y+b[j]} ${a[i+1]-a[i]} ${b[j+1]-b[j]}" preserveAspectRatio="none" overflow="hidden"><use xlink:href="#sheet"/></svg>`
   }
   return out
 }
 const length=(s,z)=>measure(s,z,font,weight)
 function action(id,kind,key,cx,y,w,h,z,ic='',max=w,selected=false){
   let title=t[key],state=states[id]||(selected?'selected':'normal'),color='#'+skins[theme+'/'+kind+'-'+state].fg
   const pad=kind==='main'||kind==='secondary'?45:16
   const need=length(title,z)
   if(pad!==45)w=Math.min(max,Math.max(w,Math.ceil(need*1.4)+2*pad))
   let lines=[title]
   for(;;){
     if(length(title,z)<=w-pad*2)break
     let words=title.split(' '),pair
     for(let j=1;j<words.length;j++){
       let candidate=[words.slice(0,j).join(' '),words.slice(j).join(' ')]
       if(candidate.every(s=>length(s,z)<=w-pad*2)){pair=candidate;break}
     }
     if(pair){lines=pair;break}
     if(z===12)break
     z--
   }
   let x=Math.round(X(cx)-w/2),cy=y+h/2,sz=kind==='tab'?34:36
   audit.push({id,x,y,w,h,z,lines,fit:lines.every(s=>length(s,z)<=w-pad*2)})
   if(ic&&lines.length>1)sz=24
   let body=skin(kind,x,y,w,h,state)
   if(ic)body+=art(ic,x+w/2,y+sz/2+5,sz)
   cy=ic?y+(sz+5+h)/2-1:cy
   if(state==='loading')body+=`<circle cx="${x+w/2}" cy="${y+h/2}" r="10" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="47 16"><animateTransform attributeName="transform" type="rotate" from="0 ${x+w/2} ${y+h/2}" to="360 ${x+w/2} ${y+h/2}" dur="1s" repeatCount="indefinite"/></circle>`
   else if(pad===45){
     const outline=kind==='main'?4.6:3.2
     const face=lines.map((s,i)=>text(s,x+w/2,cy-4+(i-(lines.length-1)/2)*z*1.22+(state==='pressed'?3:0),z,'#fffefa')).join('')
     body+='<g aria-hidden="true" transform="translate(0 2)" stroke="#1b0934" stroke-width="'+outline+'" stroke-linejoin="round">'+face+'</g><g aria-hidden="true" stroke="#231038" stroke-width="'+outline+'" stroke-linejoin="round">'+face+'</g>'+face
   }else body+=lines.map((s,i)=>text(s,x+w/2,cy+(i-(lines.length-1)/2)*z*1.22+(state==='pressed'?1:0),z,color)).join('')
   return `<g role="button" aria-label="${esc(state==='loading'?t.busy:title)}" aria-disabled="${['loading','disabled'].includes(state)}" tabindex="0" data-id="${id}">${body}</g>`
 }
 const scene=wide?W*.56:W,center=wide?scene/2:W/2
 const right=wide?scene+(W-scene)/2:W/2,actions=wide?Math.min(388,W-scene-20):W-24
 const top=wide?H/2-122:H-357,hero=wide?Math.min(H-210,scene*1.16):Math.min(W*1.17,top-8)
 const sy=wide?H/2-104:Math.max(178,top-238)
 const nav=wide?Math.min(656,W-12):W-8
 const tabWidths=wide?[158,158,158,158]:[.29,.24,.19,.28].map(v=>Math.floor(v*(nav-24)))
 let nx=(W-tabWidths.reduce((a,b)=>a+b)-24)/2
 let html=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${H}" viewBox="0 0 ${width} ${H}" lang="${lang}" font-family="${font}">
 <defs><image id="sheet" width="660" height="660" xlink:href="${src(sheet)}"/><clipPath id="hero"><rect x="0" y="64" width="${W}" height="${wide?H-152:top-52}"/></clipPath>
 <linearGradient id="base" x2="0" y2="1"><stop stop-color="${light?'#fff6cc':'#6830aa'}"/><stop offset="1" stop-color="${light?'#ffc780':'#120d35'}"/></linearGradient></defs>
 <image width="${width}" height="${H}" preserveAspectRatio="xMidYMid slice" xlink:href="${src('../assets/backgrounds/'+(light?'courtyard':'terrace')+'.webp')}"/>
 <g transform="translate(${dx} 0)">
 <g clip-path="url(#hero)"><g transform="${rtl?'translate('+W+' 0) scale(-1 1)':''}">${art('royals/queen-idle',center+(wide?42:35),wide?H*.584:top-hero*.115,hero)}</g></g>
 ${wide?'':`<rect y="${top+6}" width="${W}" height="360" fill="url(#base)"/><ellipse cx="${center}" cy="${top+6}" rx="${center-3}" ry="14" stroke="#ffcf54" stroke-width="3" fill="${light?'#ffedba':'#482383'}"/>`}
 ${skin('bar',4,4,W-8,60)}
 ${art('cast/queen',X(36),34,59)}
 ${text(t.level+' '+num(player.level),X(125),25,16)}
 <rect x="${X(125)-51}" y="41" width="102" height="10" rx="5" fill="#130e36"/>
 <rect x="${X(125)-50+(rtl?100*(1-player.progress):0)}" y="42" width="${100*player.progress}" height="8" rx="4" fill="#11e2ff"/>
 ${skin('panel',X(W-87)-78,10,156,48)}
 ${art('crown',X(W-144),34,37)}
 ${text(num(player.points)+' '+t.points,X(W-69),34,16)}
 ${art('crown',X(center),wide?99:87,wide?79:55)}
 ${icon('ui/logo-'+(lang==='ar'?'ar':'en')+'.png',X(center),wide?145:132,wide?350:302,wide?105:91)}
 ${['calendar','rank','settings'].map((id,i)=>action(id,'small',id,51,sy+i*78,94,70,12,['calendar','trophy','settings'][i])).join('')}
 ${skin('daily',X(right)-actions/2,top,actions,95)}
 ${text(t.daily,X(right),top+23,18)}
 ${art('puzzle',X(right-actions*.35),top+57,62)}
 ${[0,1,2].map(i=>art('crown',X(right+(i-1)*43),top+61,40)).join('')}
 ${art('chest',X(right+actions*.35),top+56,65)}
 ${action('play','main','play',right,top+110,actions-20,68,41,'',actions)}
 ${action('modes','secondary','modes',right,top+190,actions-48,60,24,'',actions)}
 ${['kingdom','games','play','friends'].map((key,i)=>{let w=tabWidths[i],a=action('nav'+i,'tab',key,nx+w/2,H-81,w,76,wide?16:12,['palace','puzzle','queen','friends'][i],w,i===2);nx+=w+8;return a}).join('')}
 </g></svg>`
 return html
}
if(lib)module.exports=home
