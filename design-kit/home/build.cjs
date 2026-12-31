// Run from this directory with Node and sharp. Exports contain no labels.
const sharp=require('sharp'),fs=require('fs'),messages=require('./messages')
const types=['main','secondary','danger','small','round','tab','switch','panel','daily','bar']
const states=['normal','pressed','disabled','loading','hover','focus','selected','on','on-pressed','on-disabled','on-loading','on-hover','on-focus']
const defs={},rows=[]
const palette={
 dark:['ffcf33','54219d','a21336','301b63','301b63','291946','372964','25194d','0c4668','30205d'],
 light:['ffdc59','592599','ae1530','fff1ce','fff1ce','fff0ce','d0dbed','ffecca','b7ebfb','fff5dc']
}
const svg=(w,h,s)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`)
function royal(theme,type,state){
 const gold=type==='main',day=theme==='light',press=state==='pressed',off=state==='disabled'
 const grad=(id,stops)=>`<linearGradient id="${id}" x2="0" y2="1">${stops.map(([y,c])=>`<stop offset="${y}" stop-color="#${c}"/>`).join('')}</linearGradient>`
 const face=off?[[0,'aaa4b9'],[1,'5c556e']]:gold?[[0,'ffffaf'],[.12,'ffeb3b'],[.43,day?'ffca0b':'ffbf00'],[.74,'ffa100'],[1,'ffdd10']]:[[0,'bb68ff'],[.21,'9136ec'],[.6,day?'7021cc':'6612b8'],[1,'460883']]
 const bevel=off?[[0,'efecff'],[1,'7e758c']]:gold?[[0,'fffed0'],[.15,'fff323'],[.47,'ffbd00'],[.51,'dd7400'],[1,'ffb111']]:[[0,'fff7c7'],[.4,'ffb213'],[.6,'aa4600'],[1,'ffab26']]
 const rim='M24 2H104Q110 2 113 6L125 21Q128 25 125 29L114 44Q111 49 105 49H23Q17 49 14 44L3 29Q0 25 3 21L15 6Q18 2 24 2Z'
 const top='M25 6H103Q107 6 110 10L120 23Q121 25 120 27L109 41Q107 44 103 44H25Q21 44 19 41L8 27Q7 25 8 23L18 10Q21 6 25 6Z'
 let s=`<defs>${grad('glaze',face)}${grad('edge',bevel)}${grad('star',[[0,'ffffff'],[.52,'fff470'],[1,'ffa900']])}</defs>
 <path d="${rim}" transform="translate(0 5)" fill="#431331" stroke="#180936" stroke-width="2"/>
 <path d="${rim}" transform="translate(0 3.6)" fill="${gold?'#a64300':'#6b204e'}" stroke="#722137"/>
 <g transform="translate(0 ${press?3:0})"><path d="${rim}" fill="url(#edge)" stroke="${state==='focus'?'#00eaff':day?'#964b17':'#ffc455'}" stroke-width="1.3"/>
 <path d="${top}" fill="url(#glaze)" stroke="${gold?'#ffec58':'#ffc978'}" stroke-width="1"/>
 <path d="M8 25L2 25 15 7 21 7Z M120 25L126 25 113 7 107 7Z" fill="#fff" opacity=".38"/>
 <path d="M16 46L20 41 108 41 112 46 109 48 19 48Z" fill="${gold?'#c35800':'#51105d'}" opacity=".66"/>
 <path d="M19 41H109" stroke="${gold?'#fff677':'#ffb167'}" stroke-width="1.4"/>
 <path d="M12 18L19 9Q21 6 26 6H102Q107 6 109 9L116 18Q108 15 98 15H30Q20 15 12 18Z" fill="white" opacity="${press?0:state==='hover'?.42:.19}"/>
 <path d="M15 13L20 7Q22 5 26 5H102Q106 5 108 7L113 13" stroke="#fffddd" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
 for(let mirror of [false,true]){
   const star=gold?'M28 13L31 22 39 25 31 28 28 37 25 28 17 25 25 22Z':'M21 25L32 18V32Z'
   s+=`<g transform="${mirror?'translate(128 0) scale(-1 1)':'translate(0 0)'}">
   <path d="${star}" transform="translate(0 1)" fill="#953705" stroke="#8f3605" stroke-width="1.6" stroke-linejoin="round"/>
   <path d="${star}" fill="url(#star)" stroke="#ffe45e" stroke-width=".7" stroke-linejoin="round"/>
   ${gold?'<path d="M28 13V25L17 25 25 22Z" fill="white"/><path d="M28 37V25H39L31 28Z" fill="#ee8e00"/>':''}
   <path d="M22 1L23 5 29 6 23 7 22 12 21 7 16 6 21 5Z" fill="white"/></g>`
 }
 s+='</g>'
 return {w:128,h:56,edge:44,fg:gold?'23123e':'ffffff',color:gold?'ffbe00':'6817b9',data:svg(128,56,s)}
}
function art(theme,type,state){
 if(type==="main"||type==="secondary")return royal(theme,type,state)
 const light=theme==='light',round=type==='round',sw=type==='switch',on=state.startsWith('on'),tab=type==='tab',sel=state==='selected'
 let w=round?52:sw?76:128,h=round?52:sw?40:56,r=round?25:sw?19:tab?12:16
 let p=state.endsWith('pressed'),off=state.endsWith('disabled'),hover=state.endsWith('hover'),focus=state.endsWith('focus')
 let color=off?(light?'e1dfe5':'39354a'):sel||on?(light?'86ebfb':'075779'):palette[theme][types.indexOf(type)]
 let fg=off?(light?'231e37':'ffffff'):type==='main'||light&&!['secondary','danger'].includes(type)?'23123e':'ffffff'
 let rect=(i,fill,stroke='none',width=0)=>`<rect x="${i}" y="${i}" width="${w-i*2}" height="${h-2*i}" rx="${r-i}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
 let body=`<defs><linearGradient id="rim" x2="0" y2="1"><stop stop-color="#fff4b6"/><stop offset=".45" stop-color="#fea41e"/><stop offset=".8" stop-color="#ffe059"/><stop offset="1" stop-color="#a04a17"/></linearGradient></defs>`
 body+=rect(1,light?'#6e3c24':'#140929',focus?'#00cfff':'#2a1038',1.5)
 body+=rect(3,'#'+color,off?'#928ba4':'url(#rim)',3)
 body+=rect(5,'none',hover?'white':p?'#13052e':'#ffffff55',hover||p?2:1)
 if(!off&&!p)body+=`<defs><linearGradient id="light" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".32"/><stop offset=".2" stop-color="#fff" stop-opacity=".06"/><stop offset=".75" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#651338" stop-opacity=".22"/></linearGradient></defs>`+rect(5,"url(#light)")+`<path d="M${r} 6H${w-r}" stroke="#fff9d2" stroke-opacity=".75" stroke-width="2"/>`
 if(['main','secondary','danger'].includes(type))for(let x of [13,w-13])body+=`<path d="M${x} 20l5 8-5 8-5-8Z" fill="url(#rim)" stroke="#854911"/>`
 if(sw)body+=`<circle cx="${on?56:20}" cy="20" r="13" fill="${light?'#361e53':'#fff7d7'}" stroke="#f6b539" stroke-width="2"/>`
 let edge=round?26:sw?20:tab?13:20
 return {w,h,edge,fg,color,data:svg(w,h,body)}
}
async function run(){
 fs.mkdirSync('exports',{recursive:true})
 for(let theme of ['dark','light'])for(let scale of [2,3]){
 let layers=[],n=0
 for(let type of types)for(let state of states){
 if(types.indexOf(type)>=7&&state!=='normal'||state==='selected'&&type!=='tab'||state.startsWith('on')&&type!=='switch')continue
 let {w,h,edge,fg,color,data}=art(theme,type,state)
 let id=type+'-'+state,name=theme+'-'+id+'@'+scale+'x.png',x=n%5*132,y=Math.floor(n/5)*60;n++
 let input=await sharp(data,{density:72*scale}).png().toBuffer()
 fs.writeFileSync('exports/'+name,input)
 layers.push({input,left:x*scale,top:y*scale})
 defs[theme+'/'+id]={x,y,w,h,edge,edgeY:edge===44?20:edge,fg,color}
 let use={main:'Play',secondary:'Game Modes',tab:'Bottom navigation',small:'Calendar, rankings, settings',bar:'Header',panel:'Points',daily:'Daily Puzzle',round:'Icon-only controls',switch:'Preferences',danger:'Leave or delete'}[type]
 rows.push('| '+name+' | '+use+' | '+edge*scale+' × '+(edge===44?20:edge)*scale+' | '+edge+' × '+(edge===44?20:edge)+' |')
 }
 await sharp({create:{width:660*scale,height:Math.ceil(n/5)*60*scale,channels:4,background:'#0000'}}).composite(layers).png().toFile('ui/'+theme+'@'+scale+'x.png')
 }
 for(let lang of ['ar','en']){
 let title=messages[lang].logo
 let body=`<defs><linearGradient id="shine" x2="0" y2="1"><stop stop-color="#fffad3"/><stop offset=".45" stop-color="#ffde62"/><stop offset="1" stop-color="#ff930c"/></linearGradient></defs>`
 for(let layer of [1,0])body+=`<text x="160" y="${(lang==='ar'?67:64)+layer*3}" text-anchor="middle" font-size="${lang==='ar'?57:52}" font-family="${lang==='ar'?'Noto Sans Arabic':'Open Sans'}" font-weight="${lang==='ar'?700:800}" fill="url(#shine)" stroke="${layer?'#23103e':'none'}" stroke-width="8" stroke-linejoin="round">${title}</text>`
 await sharp(svg(320,96,body),{density:216}).png().toFile('ui/logo-'+lang+'.png')
 }
 fs.writeFileSync('ui/frames.js','const frames='+JSON.stringify(defs)+';if(typeof module!=="undefined")module.exports=frames')
 fs.writeFileSync('ART.md',`# Home • image inventory

- ui/logo-ar.png and ui/logo-en.png are the Arabic and English title logos, respectively.
- ui/dark@2x.png and ui/dark@3x.png contain the dark control frames. ui/light@2x.png and ui/light@3x.png contain the light equivalents. Coordinates in ui/frames.js use CSS units multiplied by density. Sizes are horizontal × vertical insets. Keep the 44 px end caps of Play and Game Modes intact and vertically centered. Only the middle column stretches. Keep round controls and switch handles fixed. A loading spinner is drawn in code.
- Individual transparent files below are committed under exports/. Regenerate by running node build.cjs with sharp installed. Home reads the matching frames directly from the four PNG sheets. Controls outside Home are reserved for later screens.
- Existing artwork comes from ../assets. backgrounds/terrace.webp and backgrounds/courtyard.webp are the dark and light scenes. royals/queen-idle.png is the hero. cast/queen.png is the avatar. core/crown.png marks the title, points and daily progress. core/calendar.png, core/trophy.png and core/settings.png are the shortcuts. core/puzzle.png and core/chest.png illustrate the daily. core/palace.png, core/puzzle.png, core/queen.png and core/friends.png are navigation icons. Simple arrows use ../assets/glyphs/back.svg and next.svg.

| Export | Use | Fixed edge in file px | Fixed CSS px |
|---|---|---:|---:|
`+rows.join('\n'))
}
run()
