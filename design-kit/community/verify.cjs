const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const main={querySelectorAll:()=>[],querySelector:()=>null},nav={}
const {paint,pages,ui}=vm.runInNewContext(['messages.js','../puzzles/boards.js','results.js','traitor.js','groups.js','multiplayer.js','preview.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+';({pages,paint,ui})',{document:{documentElement:{},querySelector:k=>k==='main'?main:nav}})
for(const lang of ['en','ar'])for(const theme of ['dark','light']){
 const t=ui[lang]
 for(const page of Object.keys(pages)){
  paint({page,lang,theme})
  const h=main.innerHTML
  assert(!h.includes('undefined'),page)
  assert.equal(h.includes('data-id="admin"'),page==='owner')
  assert.equal(h.includes(t.auth_invite),page==='signup')
  for(const key of ({login:['auth_guest_note'],signup:['auth_user_hint','auth_pass_hint','auth_invite_hint'],password:['pw_note']}[page]||[]))assert(h.includes(t[key]))
  if(page==='friends'){
   for(const id of ['watch0','duel0','duel1','remove0','remove1','person0','person1'])assert(h.includes('data-id="'+id+'"'))
   for(const s of ['watch1','7–3','4–6',t.challenge_button.slice(3),t.gift_give.slice(3)])assert(!h.includes(s))
   for(const time of ['01:42','02:08'])assert(h.includes('<bdi dir="ltr">'+time+'</bdi>'))
  }
  if(page==='card')for(const [person,score] of ['7–3','4–6'].entries()){
   paint({page,person})
   assert(main.innerHTML.includes('<bdi dir="ltr">'+score+'</bdi>'))
   assert(main.innerHTML.includes('data-id="visit"'))
  }
  if(page==='stats')for(const key of ['stats_points','stats_level','stats_streak','stats_solved','stats_perfect'])assert(h.split('<table>')[0].includes(t[key]))
  if(lang==='ar')for(const hit of h.matchAll(/\d+[–:/]\d+/g)){
   const before=h.slice(0,hit.index)
   assert(before.endsWith('<bdi dir="ltr">'),hit[0]+' '+page)
  }
 }
}

for(const lang of ['en','ar'])for(const theme of ['dark','light']){
 const t=ui[lang]
 const view=(page,opts={})=>{paint({page,lang,theme,...opts});const h=main.innerHTML
 assert(!/◀|▶|Restart|room code|رمز الغرفة|undefined|\{name\}/i.test(h),page)
 return h}
 const board=view('rankings')
 for(const id of ['person0','person1','person2','person3','profile'])assert(board.includes('data-id="'+id+'"'))
 for(let person=0;person<4;person++){
 const h=view('card',{person})
 for(const k of ['ach_title','profile_streak','profile_best_streak','profile_solved','profile_perfect','profile_crowns','profile_puzzle_rating','profile_rush_best'])assert(h.includes(t[k].split(' ')[0]),k)
 assert.equal(h.includes('data-id="watch'),person===0)
 assert(h.includes(person<2?t.friend_remove:t.friend_add.replace(/^[^\p{L}]+/u,"")))
 }
 for(let difficulty=0;difficulty<5;difficulty++){
 const h=view('setup',{difficulty})
 assert(h.includes(t.duel_handicap_note))
 assert.equal((h.match(/aria-pressed="true"/g)||[]).length,1)
 assert.equal((view('solved').match(/board\/queen.svg/g)||[]).length,difficulty+5)
 for(const page of ['race','left','eliminated']){
 const race=view(page)
 for(const v of [2,3])assert(race.includes('dir="ltr">'+v+'/'+(difficulty+5)+'</bdi>'))
 assert.equal(race.includes(t.duel_gone),page==='left')
 assert.equal(race.includes(t.duel_lost),page==='eliminated')
 }
 }
 for(const [p,key] of Object.entries({waiting:'duel_waiting',lost:'lost_title',invite:'invite_join',challenge:'challenge_copy_hint'}))assert(view(p).includes(t[key]))
 for(const tick of [3,2,1])assert(view('countdown',{tick}).includes(t.duel_starts.replace('{n}',tick)))
 for(const p of ['owl','queen','outpaced'])assert.equal(view(p).includes('data-id="nextRival"'),p==='owl')
 for(const p of ['won','defeat','queen','outpaced','challenge','waiting','solved','invite'])view(p)
}
console.log(Object.keys(pages).length*4+' localized views and profile, difficulty, race, invite and rival checks passed')
for(const lang of ['en','ar'])for(const theme of ['dark','light']){
 const t=ui[lang]
 const draw=page=>{paint({lang,theme,page,difficulty:2});const h=main.innerHTML;assert(!/◀|▶|undefined|NaN|>bdi dir/.test(h),page);return h}
 for(const page of ['race','left','eliminated','rivalRace']){
  const h=draw(page)
  for(const id of ['undo','clear'])assert(h.includes('data-id="'+id+'"'))
  assert(!h.includes('data-id="hint"'));assert(h.includes('01:12')&&h.includes('❤️❤️❤️'))
 }
 for(const page of ['won','defeat']){const h=draw(page);assert(h.includes(t.ov_view)&&h.includes('returnResult')===false&&!h.includes(t.ov_retry))}
 for(const page of ['joinParty','hostParty','tvLobby','tvPlay','tvStart','tvScore','tvEnd','phoneRank','phoneDone','phoneIn','phonePlay','need','host','guestRoom'])assert(!draw(page).includes('difficulty-'))
 assert(draw('joinParty').includes('maxlength="4"'));assert(draw('hostParty').includes(t.party_host_login))
 assert(draw('host').includes('data-id="teamRole"'));assert(!draw('guestRoom').includes('data-id="teamRole"'))
 assert(draw('need').includes('disabled'))
 for(const page of ['teamBoard','spyBoard','whoPick','whoAnswer']){
  const h=draw(page);assert.equal((h.match(/class="conflict/g)||[]).length,2);assert.equal((h.match(/target /g)||[]).length,page==='spyBoard'?7:0)
  assert.equal(h.includes('dir="ltr">A1'),page==='whoAnswer')
 }
 for(const ending of ['solved','escaped','caught'])for(const outcome of ['Win','Loss'])assert(draw(ending+outcome).includes(t[outcome==='Win'?'traitor_you_won':'traitor_you_lost']))
}
