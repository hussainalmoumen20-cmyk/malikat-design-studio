const sharp=require('sharp'),frames=require('../home/ui/frames')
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
 s+='</g>'
 return {w:128,h:56,edge:44,fg:gold?'23123e':'ffffff',color:gold?'ffbe00':'6817b9',data:svg(128,56,s)}
}
;(async()=>{
 for(const theme of ['dark','light'])for(const scale of [2,3]){
  const file=theme+'@'+scale+'x.png'
  const {data,info}=await sharp('../home/ui/'+file).ensureAlpha().raw().toBuffer({resolveWithObject:true})
  for(const state of ['normal','pressed','disabled','loading','hover','focus']){
   const {x,y,w,h}=frames[theme+'/secondary-'+state]
   const image=await sharp(royal(theme,'secondary',state).data,{density:72*scale}).ensureAlpha().raw().toBuffer()
   for(let j=0;j<h*scale;j++)image.copy(data,4*((y*scale+j)*info.width+x*scale),4*j*w*scale,4*(j+1)*w*scale)
  }
  await sharp(data,{raw:info}).png().toFile(file)
 }
})()
