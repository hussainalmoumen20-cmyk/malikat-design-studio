const partyViews={joinParty:'26-Join',hostParty:'26-Host',tvLobby:'31-TV-Lobby',tvStart:'32-TV-Countdown',tvPlay:'32-TV-Live',tvScore:'33-TV-Standings',tvEnd:'33-TV-Finale',phoneIn:'31-Phone-Lobby',phonePlay:'32-Phone-Board',phoneDone:'32-Phone-Done',phoneRank:'33-Phone-Rank'}
const bigScreen=p=>p.startsWith('tv')||p==='hostParty'
const featureLine=s=>`<strong class="feature">${s}</strong>`
const roomCode=s=>`<bdi dir="ltr" class="roomcode">${s}</bdi>`
const groupField=(title,id,value,attrs='')=>`<label class="stack">${title}<span class="entry"><input id="${id}" aria-label="${title}" autocomplete="off" ${attrs} value="${value}"></span></label>`
const split=(a,b)=>`<div class="columns stack"><div class="stack">${a}</div><div class="stack">${b}</div></div>`
function players(ar){
 const names=ar?['ليلى','نور','عمر','زيد','ريم','سارة']:['Layla','Noor','Omar','Zayd','Reem','Sara']
 return names.map((name,i)=>({name,icon:['🐼','🐱','🐯','🐬','🐝','🦊'][i],points:[385,340,285,260,180,120][i]}))
}
function groupTitles(t){
 return Object.fromEntries(Object.keys(multi).map(p=>[p,partyViews[p]?plain(t.party_title):plain(t.traitor_title)]))
}
function partyView(p,t,ar){
 const list=players(ar),code=state.code,me=state.nickname||list[1].name,round=2,rounds=state.rounds
 list[1].name=me
 const words=k=>fill(t[k],{round,rounds,n:k==='party_scores'?8:k==='party_ready'?3:6,time:ltr('00:48'),done:4,score:340,rank:2,name:me})
 const launch=btn('joinParty',plain(t.party_leave),'danger')
 const partyArt=medal('core/lantern')
 if(p==='joinParty')return partyArt+panel(featureLine(plain(t.party_join_title))+groupField(t.party_code,'room',code,'dir="ltr" maxlength="4" pattern="[A-Za-z]{4}" required')+groupField(t.party_name,'nickname',me,'dir="auto" maxlength="20" required')+btn('enterParty',t.party_join,'main'))
 if(p==='hostParty')return split(panel(partyArt+featureLine(plain(t.party_host_title))+`<p>${t.party_host_login}</p>`),panel(groupField(t.party_rounds,'rounds',rounds,'type="number" min="1" required dir="ltr"')+btn('createParty',plain(t.party_create),'main')))
 if(p==='phoneIn')return partyArt+panel(`<div class="portrait emoji">🐱</div>`+featureLine(plain(words('party_you_in'))))+launch
 if(p==='phoneDone')return medal('tools/check')+panel(featureLine(plain(fill(t.party_done_wait,{time:ltr('01:12')})))+featureLine(words('party_you_rank')))+launch
 if(p==='phoneRank')return medal('core/medal')+panel(featureLine(words('party_you_rank'))+btn('phonePlay',plain(t.party_back_round),'main'))+launch
 if(p==='phonePlay')return panel(row(`<span class="grow">${fill(t.party_round,{round,rounds}).replace(round+'/'+rounds,ltr(round+'/'+rounds))}</span>`+art('tools/watch',30)+`<strong>${ltr('00:48')}</strong>`)+squareBoard(2,3,'phone'))+launch
 const lobby=p==='tvLobby',end=p==='tvEnd',play=p==='tvPlay',start=p==='tvStart'
 const status=lobby?t.party_tv_join:start?words('party_ready'):play?words('party_playing'):end?plain(t.party_end):words('party_scores')
 const standings=list.map(({name:s,icon,points},i)=>{
 const value=play?(i<4?['01:04','01:12','01:19','01:23'][i]:['5/7','3/7'][i-4]):points
 return row((lobby?'':`<strong>${i+1}</strong>`)+`<span class="emoji">${icon}</span><span class="grow">${name(s)}</span>`+(lobby?'':`<strong>${ltr(value)}</strong>`))
 }).join('')
 const action=lobby?btn('tvStart',plain(t.party_start),'main'):end?btn('tvLobby',plain(t.party_again),'main'):p==='tvScore'?btn('tvStart',plain(t.party_skip),'main'):''
 const left=panel(medal(lobby?'core/lantern':play||start?'tools/watch':'core/trophy')+featureLine(status)+(lobby?roomCode(code):''))+action
 return split(left,panel(standings))
}
const multi={...partyViews,...traitorViews}
function partyAction(id){
 if(id==='enterParty'||id==='createParty'){
  const inputs=[...main.querySelectorAll('input')]
  if(inputs.some(el=>!el.reportValidity()))return true
  if(id==='enterParty'){
   const [code,nick]=inputs.map(i=>i.value.trim())
   if(!nick)return true
   paint({code:code.toUpperCase(),nickname:nick.replace(/[<>&"']/g,''),page:'phoneIn'})
  }else paint({rounds:Number(inputs[0].value),page:'tvLobby'})
  return true
 }
 return false
}
