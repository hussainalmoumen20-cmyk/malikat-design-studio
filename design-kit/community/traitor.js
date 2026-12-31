const traitorViews={
 need:'27-Need',host:'34-Host',guestRoom:'34-Guest',spyRole:'35-Secret',teamRole:'36-Team',
 teamBoard:'37-Team',spyBoard:'37-Secret',whoPick:'38-Pick',whoAnswer:'38-Private',
 vote:'39-Vote',voted:'39-Voted',
 solvedWin:'41-Solved-Win',solvedLoss:'41-Solved-Loss',caughtWin:'41-Caught-Win',caughtLoss:'41-Caught-Loss',escapedWin:'42-Escaped-Win',escapedLoss:'42-Escaped-Loss'
}
const plural=(forms,n,ar)=>fill(forms[new Intl.PluralRules(ar?'ar':'en').select(n)]??forms.other,{n})
function traitorView(p,t,ar){
 const list=players(ar),me=list[1],host=p==='host'||p==='need'
 const people=list.slice(0,p==='need'?2:6)
 const badge=(item)=>row(`<span class="emoji">${item.icon}</span><span class="grow">${name(item.name)}</span>`)
 if(host||p==='guestRoom'){
 const status=fill(p==='need'?t.traitor_need:host?t.traitor_lobby_host:t.traitor_lobby,{n:people.length,min:3})
 return panel(roomCode('DUSK')+`<p>${t.traitor_intro}</p>`+featureLine(status))+panel(people.map(badge).join(''))+(host?btn('teamRole',plain(t.party_start),'main',people.length<3?'disabled':''):'')
 }
 if(p==='spyRole'||p==='teamRole'){
 const spy=p==='spyRole'
 return `<img class="hero" src="../assets/${spy?'core/mask':'tools/shield'}.png" alt="">`+panel(badge(me)+featureLine(plain(spy?t.traitor_you_are:t.traitor_you_team)))
 }
 if(['teamBoard','spyBoard','whoPick','whoAnswer'].includes(p)){
 const spy=p==='spyBoard',inspection=state.inspections[p]||{left:p==='whoAnswer'?1:2,pick:p==='whoPick',cell:p==='whoAnswer'?'A1':null}
 const note=inspection.pick?t.traitor_spot_pick:inspection.cell?fill(t.traitor_spot_who.replace('🔦 ',''),{cell:ltr(inspection.cell),name:list[2].name}):spy?t.traitor_play_traitor:t.traitor_play_team
 return panel(row(art('tools/watch',36)+`<strong>${ltr('01:08')}</strong>`)+squareBoard(2,3,spy?'secret':'team')+`<p>${note}</p>`)+btn('inspect',plain(plural(t.traitor_spot,inspection.left,ar)),'secondary',!inspection.left||inspection.pick?'disabled':'')+panel(`<small>${plain(t.traitor_rule_3)}</small>`)
 }
 if(p==='vote'||p==='voted'){
 const selected=p==='voted'?state.ballot:null
 return panel(featureLine(plain(p==='vote'?t.traitor_vote_now:t.traitor_voted))+row(art('tools/watch',32)+`<strong>${ltr('00:15')}</strong>`+`<span>${plural(t.traitor_votes,p==='vote'?3:4,ar)}</span>`))+
 panel(list.map((item,i)=>i===1?badge(item):row(`<span class="emoji">${item.icon}</span><span class="grow">${name(item.name)}</span>`+tab('voteFor'+i,selected===i?plain(t.traitor_your_vote):t.traitor_vote_for,selected===i,'grow compact'))).join(''))
 }
 const win=p.endsWith('Win'),reason=p.startsWith('caught')?'caught':p.startsWith('escaped')?'escaped':'solved'
 const traitor=(reason==='escaped')===win?me:list[2]
 const verdict=plain(fill(t['traitor_end_'+reason],{name:traitor.name}))
 return `<img class="hero" src="../assets/${reason==='caught'?'core/mask':reason==='escaped'?'cast/spy':'core/queen'}.png" alt="">`+panel(featureLine(verdict)+medal(win?'core/trophy':'tools/broken-heart')+featureLine(win?t.traitor_you_won:t.traitor_you_lost))
}
function chooseCell(cell){
 const p=state.page
 if(['teamBoard','spyBoard','whoPick','whoAnswer'].includes(p)){
 const info=state.inspections[p]||{left:2,pick:p==='whoPick'}
 if(info.pick&&info.left>0){state.inspections[p]={left:info.left-1,cell:cell.dataset.coord,pick:false};paint()}
 }else if(['race','rivalRace','phonePlay'].includes(p)&&!cell.querySelector('.locked')){
 const i=Number(cell.dataset.cell)
 state.history.push(state.marks)
 paint({marks:state.marks.includes(i)?state.marks.filter(k=>k!==i):state.marks.concat(i)})
 }
}
function traitorAction(id){
 if(id==='inspect'){
 const p=state.page
 const left=state.inspections[p]?.left??(p==='whoAnswer'?1:2)
 if(left){state.inspections[p]={left,pick:true};paint()}
 return true
 }
 if(/^voteFor[0-5]$/.test(id)){paint({page:'voted',ballot:Number(id.slice(-1))});return true}
 return false
}
