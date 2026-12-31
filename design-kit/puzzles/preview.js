const main=document.querySelector('main'),nav=document.querySelector('nav')
const state={page:'lessons',lang:'en',theme:'dark',lesson:2,level:1,variant:0,complete:[0,1]}
let historyStack=[],lastTap,gesture
const dailyKey='malikat-review-day-'+new Date().toISOString().slice(0,10)
let classicGift=window.classicGift?.sender?.trim()?{sender:window.classicGift.sender}:null
let dailyRecord
try{dailyRecord=JSON.parse(localStorage.getItem(dailyKey))}catch{}
function persist(){
 if(state.page!=='daily')return
 let {board,seconds,hearts,focusCell,hints,mistakes,rank}=state
 dailyRecord={board,seconds,hearts,focusCell,hints,mistakes,rank,history:historyStack}
 try{localStorage.setItem(dailyKey,JSON.stringify(dailyRecord))}catch{}
}
function reset(clean=false){
 const s=state
 Object.assign(s,{verdict:null,hints:0,mistakes:0,rank:null,gift:s.page==='classic'?classicGift:null,choose:false,hearts:3,focusCell:-1,seconds:clean?0:s.page==='daily'?72:28,board:sample(s.page,s.level,s.lesson,s.variant,clean)})
 historyStack=[];lastTap=null
}
function openPage(page){
 persist()
 state.page=page;state.variant=0
 reset()
 if(page==='daily'){
   if(dailyRecord){
     Object.assign(state,dailyRecord,{gift:null})
     historyStack=dailyRecord.history
   }else{
     state.board=sample('daily',1)
   }
 }
 window.scrollTo(0,0);paint()
}
function paint(focus){
 persist()
 const t=words[state.lang]
 document.title=t[state.page];document.documentElement.lang=state.lang
 main.dir=nav.dir=t.dir
 const options=[['lang',['en','ar']],['theme',['dark','light']],['page',['lessons','guided','classic','daily']]]
 nav.replaceChildren()
 for(let [field,keys] of options)for(let key of keys){
   let b=document.createElement('button')
   b.lang=words[key]?key:state.lang
   b.textContent=words[key]?.lang||t[key]
   b.dataset.key=key
   b.setAttribute('aria-pressed',key===state[field])
   b.onclick=()=>{if(field==='page')openPage(key);else{state[field]=key;paint()}nav.querySelector('[data-key="'+key+'"]').focus()}
   nav.append(b)
 }
 main.innerHTML=puzzle({...state,measure,width:document.documentElement.clientWidth,height:innerHeight,density:devicePixelRatio>2?3:2})
 if(focus)main.querySelector('[data-id="'+focus+'"]')?.focus({preventScroll:true})
}
function remember(){
 historyStack.push([...state.board.marks])
}
function clearCell(i){
 if(state.board.marks[i]===1){remember();state.board.marks[i]=0}
 lastTap=null
}
function act(id,keyboard=false){
 if(!id)return
 const s=state,{marks,solution,n}=s.board
 if(id==='back'){
   if(s.page==='guided')return openPage('lessons')
   location.href='../menus/index.html';return
 }
 if(id==='lessons')return openPage('lessons')
 if(/^lesson\d/.test(id)||id==='continue'||id==='next'){
   if(id==='next'&&s.lesson===3)return openPage('lessons')
   if(id==='next')s.lesson++
   if(id.startsWith('lesson'))s.lesson=Number(id.slice(6))
   return openPage('guided')
 }
 if(id==='archive'){
   main.dispatchEvent(new CustomEvent('menu-action',{bubbles:true,detail:{id:'archive'}}))
   return
 }
 if(s.page==='daily'&&(!s.hearts||solution.every(i=>marks[i]===2)||/^(fresh|difficulty|level)/.test(id)))return
 if(id==='retry'&&s.page==='guided'){reset();paint();return}
 if(id==='difficulty'&&s.page==='classic')s.choose=true
 else if(id==='cancel')s.choose=false
 else if(id.startsWith('level')){
   let next=Number(id.slice(5))
   s.choose=false
   if(next!==s.level){s.level=next;s.variant=0;reset(true)}
 }
 else if(id==='fresh'){s.variant=(s.variant+1)%4;reset(true)}
 else if(id==='undo'&&historyStack.length){
   const old=historyStack.pop()
   marks.forEach((v,i)=>{if(v!==2)marks[i]=old[i]})
   s.focusCell=-1
 }else if(id==='clear'){remember();marks.forEach((v,i)=>{if(v===1)marks[i]=0});lastTap=null}
 else if(id==='hint'||id==='gift'&&s.page==='classic'&&s.gift){
   s.focusCell=s.board.answers?.[0]??solution.find(i=>marks[i]!==2)
   if(id==='gift')s.gift=classicGift=null;else s.hints++
 }else if(/^[cr]\d/.test(id)){
   remember()
   const num=Number(id.slice(1))
   marks.forEach((v,i)=>{if(!v&&(id[0]==='r'?Math.floor(i/n):i%n)===num)marks[i]=1})
 }else if(id.startsWith('cell')){
   const i=Number(id.slice(4))
   if(marks[i]===2)return
   const now=performance.now()
   if(lastTap?.i===i&&now-lastTap.when<360){
     if(s.page==='guided'){
       const right=s.board.answers.includes(i)
       s.verdict=right?'right':'wrong'
       if(right&&!s.complete.includes(s.lesson))s.complete.push(s.lesson)
     }else if(solution.includes(i)){
       marks[i]=2;s.focusCell=-1
       if(s.page==='daily'&&solution.every(k=>marks[k]===2))s.rank=7
     }else{s.hearts--;s.mistakes++}
     lastTap=null
   }else{remember();marks[i]=marks[i]?0:1;lastTap={i,when:now}}
 }
 paint(keyboard?id:null)
}
const target=e=>e?.closest('[data-id]')?.dataset.id
main.onclick=e=>{let id=target(e.target);if(!id?.startsWith('cell'))act(id)}
main.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();act(target(e.target),true)}}
main.oncontextmenu=e=>{const id=target(e.target);if(id?.startsWith('cell')){e.preventDefault();clearTimeout(gesture?.timer);gesture=null;clearCell(+id.slice(4));paint()}}
main.onpointerdown=e=>{
 let id=target(e.target)
 if(!id?.startsWith('cell')||e.button!==0)return
 let i=+id.slice(4)
 main.setPointerCapture(e.pointerId)
 gesture={i,cells:new Set([i]),timer:setTimeout(()=>{clearCell(i);gesture=null;paint()},520)}
}
main.onpointermove=e=>{
 if(!gesture)return
 let id=target(document.elementFromPoint(e.clientX,e.clientY))
 if(!id?.startsWith('cell'))return
 gesture.cells.add(+id.slice(4))
 if(gesture.cells.size>1)clearTimeout(gesture.timer)
}
main.onpointerup=()=>{
 if(!gesture)return
 const {cells,i,timer}=gesture;gesture=null;clearTimeout(timer)
 if(cells.size===1)return act('cell'+i)
 remember();lastTap=null
 for(let j of cells)if(!state.board.marks[j])state.board.marks[j]=1
 paint()
}
main.onpointercancel=()=>{clearTimeout(gesture?.timer);gesture=null}
setInterval(()=>{
 const timer=main.querySelector('#elapsed text')
 if(!timer||state.choose||!state.hearts||state.board.solution.every(i=>state.board.marks[i]===2))return
 const s=++state.seconds
 const fmt=v=>[Math.floor(v/60),v%60].map(x=>String(x).padStart(2,'0')).join(':')
 timer.textContent=fmt(s)
 const score=main.querySelector('#score text')
 if(score)score.textContent=fmt(s+15*state.mistakes+30*state.hints)
 persist()
},1000)
reset()
Promise.all([document.fonts.load('700 16px "Noto Sans Arabic"'),document.fonts.load('800 16px "Open Sans"')]).then(()=>paint())
addEventListener('resize',()=>paint())
