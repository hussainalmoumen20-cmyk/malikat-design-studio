const results={rivalRace:'30-Race',duelBoard:'40-Board',
 solved:'22-Solved',challenge:'22-Challenge',lost:'23-Hearts',setup:'25-Setup',waiting:'28-Waiting',countdown:'28-Countdown',race:'29-Duel',left:'29-Left',eliminated:'29-Hearts',won:'40-Won',defeat:'40-Noor',invite:'40-Invite',owl:'30-Won',outpaced:'30-Lost',queen:'30-Queen'
}
const fill=(s,values)=>s.replace(/\{(\w+)\}/g,(_,key)=>values[key])
const plain=s=>s.replace(/^[^\p{L}\p{N}]+/u,'')
const ltr=s=>`<bdi dir="ltr">${s}</bdi>`
const colors=['#c5a5fc','#ffab97','#80ddc0','#ffda77','#8ecafa','#f69ccc','#c5e689','#ffae69','#d6dbea']
function mosaic(level,count){
 const [regions,solution]=examples.sizes[level][0],n=solution.length
 return `<div class="mosaic" dir="ltr" data-level="${level}" data-count="${count}" style="--n:${n}">${regions.map((v,i)=>`<i style="background:${colors[v]};border-top-width:${regions[i-n]===v?1:3}px;border-left-width:${i%n&&regions[i-1]===v?1:3}px">${solution.slice(0,count).includes(i)?'<img src="../assets/board/queen.svg" alt="">':''}</i>`).join('')}</div>`
}
function resultTitles(t){
 return Object.fromEntries(Object.keys(results).map(k=>[k,k==='solved'?t.won_title:k==='lost'?t.lost_title:k==='challenge'?plain(t.challenge_button):results[k].startsWith('30')?plain(t.rivals_title):t.duel_title]))
}
function outcome(t,p,friend,other){
 const {difficulty:d,handicap,tick}=state
 const levels=t.level_names.split('|'),level=levels[d],n=examples.sizes[d][0][1].length
 const hero=id=>`<img class="hero" alt="" src="../assets/${id}.png">`
 const feature=s=>`<strong class="feature">${s}</strong>`
 const duelArt=hero('core/swords')
 const winner=hero('core/trophy')
 const versus=row(`<span class="emoji">🦊</span><span class="grow">${t.rivals_you}</span>${art('swords',44)}<span class="grow">${name(friend)}</span><span class="emoji">🐱</span>`)
 if(p==='solved'){
 const what=fill(t.won_what_level,{level})
 return panel(mosaic(d,n)+feature(fill(t.won_text,{what,time:ltr('01:42')}))+`<div>${fill(t.won_stats,{mistakes:1,hints:0})}</div>`+row(art('medal',36)+`<strong>${plain(t.won_new_best)}</strong>`))+btn('share',plain(t.share_btn),'main')+btn('challenge',plain(t.challenge_button),'secondary')
 }
 if(p==='challenge')return hero('core/friends')+panel(`<p>${t.challenge_copy_hint}</p>`+btn('copy',state.copied?t.challenge_copied:t.challenge_copy,'main')+`<p>${t.challenge_send}</p>`+[friend,other].map((s,i)=>row(`<span class="emoji">${i?'🐯':'🐱'}</span>`+btn('send'+i,state.sent.includes(i)?fill(t.challenge_sent,{name:s}):s,'tab grow'))).join(''))
 if(p==='lost')return hero('tools/broken-heart')+panel(feature(fill(t.lost_text.other,{n:3}))+btn('retry',t.ov_retry,'main')+btn('new',t.ov_new,'secondary')+btn('view',t.ov_view)+btn('levels',t.ov_levels))
 if(p==='setup')return duelArt+panel(feature(t.duel_level)+grid(levels.map((s,i)=>tab('difficulty-'+i,s,d===i)),2)+row(`<span class="grow">${plain(t.duel_handicap)}</span>`+btn('handicap','','toggle',`role="switch" aria-label="${plain(t.duel_handicap)}" aria-checked="${handicap}"`))+`<p>${t.duel_handicap_note}</p>`)+btn('waiting',plain(t.duel_create),'main')
 if(p==='waiting')return duelArt+panel(feature(t.duel_waiting)+btn('link',plain(t.duel_share),'secondary'))
 if(p==='countdown')return duelArt+panel(versus+feature(fill(t.duel_starts,{n:tick}))+(handicap?row(`<span>${name(friend)}</span><span>${fill(t.duel_delay,{n:5})}</span>`):''))
 if(['race','left','eliminated','rivalRace','duelBoard'].includes(p)){
 const rival=p==='rivalRace',review=p==='duelBoard'
 const counter=(s,i)=>{
 const count=fill(t.duel_placed,{placed:i?rival?4:2:3,n}).replace(/\d+\/\d+/,ltr)
 const status=i&&['left','eliminated'].includes(p)?`<div>${p==='left'?t.duel_gone:t.duel_lost}</div>`:''
 return panel(name(s)+`<strong>${count}</strong>`+status)
 }
 const scores=grid([counter(t.rivals_you,0),counter(rival?t['rival_'+state.opponent+'_name']:friend,1)])
 const bar=row(`<span class="emoji grow" aria-label="${fill(t.hearts_left_aria,{n:3})}">❤️❤️❤️</span>`+art('tools/watch',32)+`<strong>${ltr('01:12')}</strong>`)
 const controls=review?btn('returnResult',plain(t.duel_leave)):grid([btn('undo',plain(t.btn_undo)),btn('clear',plain(t.btn_clear_x))])
 return scores+panel(bar+squareBoard(d,3,review?'review':'race'))+controls
 }

 if(p==='invite')return `<div class="popup" role="dialog" aria-modal="true">${panel(duelArt+feature(fill(t.invite_text,{name:friend,level}))+btn('join',t.invite_join,'main')+btn('dismiss',t.invite_later,'secondary'))}</div>`
 if(p==='won'||p==='defeat')return winner+panel(`<div class="portrait emoji">${p==='won'?'🦊':'🐱'}</div>`+feature(p==='won'?plain(t.duel_you_won):fill(t.duel_other_won,{name:friend})))+btn('reviewBoard',t.ov_view,'main')+btn('rankings',plain(t.duel_leave),'secondary')
 const queen=p==='queen'
 const msg=queen?t.rivals_won_queen:fill(p==='owl'?t.rivals_won:t.rivals_lost,{name:t.rival_3_name})
 return hero(queen?'cast/queen':'cast/owl')+panel((p!=='outpaced'?medal('core/trophy'):'')+feature(plain(msg))+btn('rematch',plain(t.rivals_again),'main')+(p==='owl'?btn('nextRival',plain(t.rivals_next),'secondary'):''))
}
