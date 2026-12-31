const pages={login:'13-Login',signup:'13-NewAccount',account:'13-Account',owner:'13-Owner',profile:'14-Profile',password:'13-Password',picture:'13-Picture',settings:'15-Settings',device:'15-Device',kingdom:'16-Kingdom',visit:'17-Visit',rivals:'18-Rivals',friends:'19-Friends',card:'19-Player',visitor:'20-Visitor',rankings:'20-Rankings',stats:'21-Stats',...results,...multi}
const state={page:'login',lang:'en',theme:'dark',picture:0,settings_lang:1,settings_theme:0,settings_colors:0,settings_watch:1,sound_label:true,vibrate_label:true,patterns_label:false,alerts_label:false,rank:0,person:0,contacts:[true,true,false,false],difficulty:2,handicap:true,tick:3,sent:[],copied:false,opponent:3,marks:[1,4,10,16],history:[],code:'LUNA',rounds:5,nickname:'',inspections:{},ballot:2}
const main=document.querySelector('main'),nav=document.querySelector('nav')
const art=(id,size=40)=>`<img alt="" src="../assets/${id.includes('/')?id:'core/'+id}.png" width="${size}">`
const grid=(items,n=2)=>`<div class="grid" style="--n:${n}">${items.join('')}</div>`
const row=s=>`<div class="row">${s}</div>`
const head=s=>`<h2>${s}</h2>`
const text=s=>s.replace(/^[^\p{L}]+|[^\p{L}\p{N}]+$/gu,'')
const name=s=>`<bdi class="name">${s}</bdi>`
const panel=s=>`<div class="panel frame stack">${s}</div>`
const btn=(id,s,type='small',attrs='')=>`<button class="${type} frame" data-id="${id}" ${attrs}>${s}</button>`
const tab=(id,s,on,extra='')=>btn(id,s,'tab '+extra,`aria-pressed="${on}"`)
const portrait=()=>state.picture<0?'':`<div class="portrait emoji">${ui.avatars[state.picture]}</div>`
const medal=id=>`<img alt="" class="medallion" src="../assets/${id}.png">`
function paint(opts={}){
 Object.assign(state,opts)
 const {page:p,theme,lang}=state,t=ui[lang],ar=lang==='ar',owner=p==='owner',signup=p==='signup'
 document.documentElement.lang=lang
 main.dir=ar?'rtl':'ltr'
 main.className=theme+(bigScreen(p)?' tv':'')+(results[p]||multi[p]?' outcome '+p:'')
 const player='TheBelieverOS',friend=ar?'نور':'Noor',other=ar?'عمر':'Omar'
 const people=[
  {name:friend,emoji:'🐱',live:true,daily:'01:42',wins:7,losses:3},
  {name:other,emoji:'🐯',live:false,daily:'02:08',wins:4,losses:6}]
 const roster=people.concat([{name:ar?'ليلى':'Layla',emoji:'🐼',live:false,wins:2,losses:1},{name:ar?'زيد':'Zayd',emoji:'🐬',live:false,wins:1,losses:4}])
 const index=p==='visitor'?2:state.person
 const who=roster[index]
 const titles={...resultTitles(t),...groupTitles(t),visitor:who.name,card:who.name,login:t.auth_title,signup:t.auth_title,account:player,owner:player,password:t.pw_title,profile:player,picture:t.avatar_title,settings:t.settings_title,device:t.settings_title,kingdom:text(t.kingdom_mine),visit:t.kingdom_of.replace('{name}',who.name),rivals:text(t.rivals_title),friends:text(t.friends_title),rankings:t.board_title,stats:t.stats_title}
 document.title=titles[p]
 nav.innerHTML=`<select aria-label="${document.title}">${Object.keys(pages).map(k=>`<option value="${k}" ${k===p?'selected':''}>${results[k]||multi[k]?pages[k]:pages[k].slice(0,2)} · ${titles[k]}${k==='owner'?' '+t.menu_admin:k==='device'?' '+t.settings_note_device:k==='signup'?' '+t.auth_tab_signup:k==='profile'?' '+t.stats_level:''}</option>`).join('')}</select><button data-id="lang">${ar?'English':'العربية'}</button><button data-id="theme">${theme==='dark'?t.theme_light:t.theme_dark}</button>`
 let body=''
 const field=(key,pass=false)=>`<label class="stack start">${t[key]}<span class="entry"><input dir="auto" type="${pass?'password':'text'}" autocomplete="off" aria-label="${t[key]}">${pass?`<button type="button" data-id="eye" aria-label="${t.auth_pass_show}" aria-pressed="false"><svg width="28" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M2 12Q14 -5 26 12Q14 29 2 12Z"/><circle cx="14" cy="12" r="3.5"/></svg></button>`:''}</span></label>`
 const note=k=>`<small>${t[k]}</small>`
 const tabs=(key,items,n)=>grid(items.map((s,i)=>tab(key+'-'+i,s,state[key]===i,'compact')),n)
 if(traitorViews[p])body=traitorView(p,t,ar)
 else if(partyViews[p])body=partyView(p,t,ar)
 else if(results[p])body=outcome(t,p,friend,other)
 else if(p==='login'||signup){
 body=medal('tools/shield')+panel(grid([tab('login',t.auth_tab_login,!signup),tab('signup',t.auth_tab_signup,signup)])+field('auth_user')+(signup?note('auth_user_hint'):'')+field('auth_pass',true)+(signup?note('auth_pass_hint')+field('auth_invite')+note('auth_invite_hint'):'')+btn('account',signup?t.auth_submit_signup:t.auth_submit_login,'main')+(signup?'':`<p>${t.auth_forgot}</p>${note("auth_guest_note")}`))+btn('guest',t.auth_guest,'secondary')
 }else if(p==='account'||owner){
 body=panel(portrait()+btn('picture',text(t.menu_avatar),'main')+btn('password',text(t.menu_password),'secondary')+(owner?btn('admin',text(t.menu_admin)):'')+btn('login',t.menu_logout,'danger'))
 }else if(p==='password'){
 body=medal('tools/lock')+panel(field('pw_current',true)+field('pw_new',true)+note('pw_note')+btn('account',t.pw_save,'main'))
 }else if(p==='picture'){
 body=panel(grid(ui.avatars.map((a,i)=>tab('picture-'+i,`<span class="emoji">${a}</span>`,state.picture===i,'avatar')),4)+tab('none',t.avatar_none,state.picture===-1))
 }else if(p==='profile'){
 const metrics=['stats_level','profile_streak','profile_best_streak','profile_solved','profile_perfect','profile_crowns','profile_puzzle_rating','profile_rush_best']
 const icons=['crown','tools/streak','tools/laurel','puzzle','tools/star','trophy','tools/shield','tools/watch']
 body=portrait()+panel(metrics.map((k,i)=>row(art(icons[i],32)+`<span class="start grow">${text(t[k])}</span><strong><bdi dir="ltr">${[12,7,14,128,82,3,1315,6][i]}</bdi></strong>`)).join(''))+head(t.ach_title)+grid(['ach_first_solve','ach_first_perfect','ach_all_levels','ach_streak_7'].map((k,i)=>panel(row(art(['medal','tools/star','trophy','tools/streak'][i],32)+`<small>${t[k]}</small>`))))
 }else if(p==='settings'||p==='device'){
 const block=(k,inside)=>`<div class="stack">${head(text(t[k]))+panel(inside)}</div>`
 const first=block('settings_lang',tabs('settings_lang',ui.langs.map(([l,s])=>`<bdi lang="${l}">${s}</bdi>`),3))+block('settings_theme',tabs('settings_theme',[t.theme_auto,t.theme_light,t.theme_dark].map(text),3))+block('settings_colors',['normal','calm','clear'].map((c,i)=>tab('settings_colors-'+i,`<i class="swatch ${c}"></i><span>${t['colors_'+c]}<small>${t['colors_'+c+'_note']}</small></span>`,state.settings_colors===i,'option')).join(''))
 const toggles=['sound_label','vibrate_label','patterns_label','alerts_label'].map((k,i)=>row(art(['tools/speaker','tools/vibration','puzzle','lantern'][i],34)+`<span class="start grow">${text(t[k])}</span>`+btn(k,'','toggle',`role="switch" aria-label="${text(t[k])}" aria-checked="${state[k]}"`))).join('')
 body=`<div class="columns stack"><div class="stack">${first}</div><div class="stack">${panel(toggles)+block('settings_watch',tabs('settings_watch',[t.watch_all,t.watch_friends,t.watch_none],1))+panel(p==='device'?t.settings_note_device:t.settings_note_account)}</div></div>`
 }else if(p==='kingdom'||p==='visit'){
 const mine=p==='kingdom'
 const ranks=Array.from({length:5},(_,i)=>`<span style="color:${i===(mine?3:2)?'var(--gold)':'inherit'}">${text(t['kingdom_rank_'+i])}</span>`)
 const buildings='palace house tree market tower fountain school inn trophy tent arena watch statue'.split(' ')
 const icons='town/palace town/rose-house town/palms town/market town/tower town/fountain town/library town/mansion trophy town/gazebo swords town/observatory medal'.split(' ')
 body=`<div class="scene">${['town/'+(mine?'palace':'mansion'),'town/palms','town/tower','town/fountain'].map(k=>art(k)).join('')}</div>`+panel(`<strong>${text(t['kingdom_rank_'+(mine?3:2)])}</strong><small>${ranks.join(' · ')}</small>`)+btn(mine?'visit':'rankings',mine?t.kingdom_visit:t.board_title,'main')+head(t.kingdom_buildings)+`<div class="stack cards">${buildings.map((k,i)=>panel(row(art(icons[i],52)+`<div class="start grow"><strong>${t['kingdom_b_'+k]}</strong><div>${t['kingdom_how_'+k]}</div></div>`))).join('')}</div>`
 }else if(p==='rivals'){
 body=panel(row(art('trophy')+`<strong><bdi dir="ltr">3/8</bdi> ${t.rivals_beaten}</strong>`))+`<div class="stack cards">${['🐣','🐇','🦉','⚓','🦊','🐫','🛡️','👸'].map((a,i)=>panel(row(`<span class="emoji">${a}</span><div class="start grow"><strong>${name(t['rival_'+(i+1)+'_name'])}</strong><div>${t['rival_'+(i+1)+'_style']}</div></div>`+(i===3?'':art(i<3?'tools/check':'tools/lock',30))))).join('')}</div>`
 }else if(p==='friends'){
 const person=(a,n)=>row(`<span class="emoji">${a}</span><strong>${name(n)}</strong>`)
 const cards=people.map(({name:n,emoji,live,daily},i)=>{
 const controls=[]
 if(live)controls.push(btn('watch'+i,text(t.watch_open)))
 controls.push(btn('duel'+i,text(t.friend_duel),'small',`aria-label="${t.friend_duel_aria.replace('{name}',n)}"`))
 return panel(row(`<span class="emoji">${emoji}</span>`+btn('person'+i,name(n),'tab grow'))+
 `<div>${live?t.friend_live:t.friend_today}</div><strong>${text(t.friend_daily.replace('{time}',daily)).replace(daily,'<bdi dir="ltr">'+daily+'</bdi>')}</strong>`+
 grid(controls,controls.length)+btn('remove'+i,t.friend_remove,'small compact'))
 }).join('')
 body=btn('add',text(t.friend_add),'main')+head(t.friends_list)+`<div class="cards stack">${cards}</div><div class="columns stack"><div class="stack">${head(t.friends_in)+panel(person('🐼',ar?'ليلى':'Layla')+grid([btn('accept',text(t.friend_accept)),btn('decline',t.friend_decline)]))}</div><div class="stack">${head(t.friends_out)+panel(person('🐬',ar?'زيد':'Zayd')+btn('cancel',t.friend_cancel))}</div></div>`
 }else if(p==='card'||p==='visitor'){
 const {name:n,emoji,wins,losses,live}=who
 const result=t.h2h_line.replace('{name}',n).replace('{wins}–{losses}',`<bdi dir="ltr">${wins}–${losses}</bdi>`)
 const values=[[15,9,21,154,92,5,1460,8],[10,4,12,108,61,2,1225,5],[8,3,9,86,50,1,1160,4],[6,1,6,56,31,1,980,3]][index]
 const metrics=['profile_best_streak','profile_solved','profile_perfect','profile_crowns','profile_puzzle_rating','profile_rush_best']
 const summary=panel(row(`<span class="emoji">${emoji}</span><strong>${t.chip_level.replace('{level}',values[0])}</strong>`)+row(art('tools/streak',30)+`<span class="grow">${t.profile_streak}</span><strong>${values[1]}</strong>`)+metrics.map((k,i)=>row(art(['tools/laurel','puzzle','tools/star','trophy','tools/shield','tools/watch'][i],30)+`<span class="grow">${text(t[k])}</span><strong>${values[i+2]}</strong>`)).join(''))
 const earned=head(t.ach_title)+grid(['ach_first_solve','ach_first_perfect','ach_all_levels','ach_streak_7'].slice(0,index===3?2:4).map((k,i)=>panel(row(art(['medal','tools/star','trophy','tools/streak'][i],30)+`<small>${t[k]}</small>`))))
 const record=panel(`<div class="record">${result}</div>`+[[player,wins],[n,losses]].map(([label,value])=>row(`<span class="grow">${name(label)}</span><strong><bdi dir="ltr">${value}</bdi></strong>`)).join(''))
 const controls=btn('visit',text(t.kingdom_visit_btn),'main')+(live?btn('watch'+index,text(t.watch_open),'secondary'):'')+btn('friendship',state.contacts[index]?t.friend_remove:plain(t.friend_add))
 body=`<div class="columns stack"><div class="stack">${summary+earned}</div><div class="stack">${record+controls}</div></div>`
 }else if(p==='rankings'){
 const names=[friend,other,player,ar?'ليلى':'Layla',ar?'زيد':'Zayd']
 const list=[[0,2,1,4,3],[1,0,2,3,4],[3,4,2,1,0],[0,2,1]][state.rank]
 body=grid([t.tab_today,t.board_week,t.board_all,text(t.board_friends)].map((k,i)=>tab('rank-'+i,k,i===state.rank)))+panel(row(art('trophy',56)+`<div>${t.champion_label}<strong>${name(other)}</strong></div>`)+`<div>${t.daily_winner.replace('{name}',friend)}</div>`)+list.map((v,i)=>panel(row(`<strong>${i+1}</strong><span class="emoji">${['🐱','🐯','🦊','🐼','🐬'][v]}</span>${btn(v===2?'profile':'person'+(v>2?v-1:v),name(names[v]),'tab grow')}<bdi dir="ltr">${[1460,1315,1225,1160,980][i]}</bdi>`))).join('')
 }else if(p==='stats'){
 const data=[[48,36,'00:34','01:08'],[32,21,'01:18','02:10'],[21,14,'02:45','03:37'],[18,8,'04:42','05:58'],[9,3,'07:39','10:12']]
 const metrics=[['stats_points','tools/star',1315],['stats_level','crown',12],['stats_streak','tools/streak',7],['stats_solved','puzzle',128],['stats_perfect','medal',82]]
 body=medal('tools/stats')+panel(metrics.map(([k,icon,value])=>row(art(icon,32)+`<span class="start grow">${t[k]}</span><strong><bdi dir="ltr">${value}</bdi></strong>`)).join(''))+panel(`<table><thead><tr>${['level','solved','perfect','best','avg'].map(k=>`<th>${t['stats_col_'+k]}</th>`).join('')}</tr></thead><tbody>${data.map((r,i)=>`<tr>${[t.level_names.split('|')[i],...r].map(x=>`<td><bdi dir="${/^\d/.test(x)?'ltr':'auto'}">${x}</bdi></td>`).join('')}</tr>`).join('')}</tbody></table>`)+head(t.stats_weeks_title)+panel(`<div class="graph">${[8,12,9,18,16,21,19,25].map((n,i)=>`<div>${n}<i style="height:${6*n}px"></i>${i+1}</div>`).join('')}</div><small>${t.stats_col_week}</small>`)
 }
 const wide=bigScreen(p)||['card','visitor','settings','device','kingdom','visit','friends','rivals','stats'].includes(p)
 main.innerHTML=`<section class="${wide?'wide':''}"><header>${btn('back',ar?'›':'‹','round',`aria-label="${t.screen_back}"`)}<h1 class="frame">${art('crown',50)}${titles[p]}</h1></header>${body}</section>`
 for(const el of main.querySelectorAll('.frame')){
 const kind=el.matches('h1')?'daily':el.matches('.toggle')?'switch':el.classList[0]
 const mode=el.disabled?'disabled':el.matches('.toggle[aria-checked=true]')?'on':el.matches('.tab[aria-pressed=true]')?'selected':'normal'
 const f=frames[theme+'/'+kind+'-'+mode]
 const e=f.edge,b=f.edgeY,royal=e===44
 const ax=[0,e,f.w-e,f.w],ay=[0,b,f.h-b,f.h]
 let parts=''
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 if(royal&&j)continue
 const w=ax[i+1]-ax[i],h=royal?f.h:ay[j+1]-ay[j]
 if(!w||!h)continue
 parts+=`<svg style="position:absolute;left:${[0,e+'px','calc(100% - '+e+'px)'][i]};top:${[0,b+'px','calc(100% - '+b+'px)'][j]};width:${i===1?'calc(100% - '+2*e+'px)':e+'px'};height:${royal?'100%':j===1?'calc(100% - '+2*b+'px)':b+'px'}" preserveAspectRatio="none" viewBox="${f.x+ax[i]} ${f.y+ay[j]} ${w} ${h}"><image href="../shared/${theme}@${devicePixelRatio>2?3:2}x.png" width="660" height="660"/></svg>`
 }
 el.insertAdjacentHTML('afterbegin',`<span aria-hidden="true" style="position:absolute;inset:0;z-index:-1;pointer-events:none">${parts}</span>`)
 }
}
nav.onchange=e=>{paint({page:e.target.value});scrollTo(0,0)}
document.onclick=e=>{
 const cell=e.target.closest('[data-cell]');if(cell){chooseCell(cell);return}
 const b=e.target.closest('[data-id]')
 if(!b)return
 const id=b.dataset.id,t=ui[state.lang]
 if(multiplayerAction(id,b))return
 if(id==='eye'){
 const input=b.previousElementSibling,on=input.type==='password'
 input.type=on?'text':'password';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?t.auth_pass_hide:t.auth_pass_show)
 b.querySelector('svg').style.opacity=on?.55:1;return
 }
 if(id==='join'||id==='link'){
   paint({page:'countdown',tick:3})
   const timer=setInterval(()=>{if(state.page!=='countdown'||state.tick<=1){clearInterval(timer);if(state.page==='countdown')paint({page:'race'});return}paint({tick:state.tick-1})},1000)
   return
 }
 if(id==='dismiss'){paint({page:'friends'});return}
 if(id==='copy'){paint({copied:true});return}
 if(/^send[01]$/.test(id)){paint({sent:[...state.sent,Number(id.slice(-1))]});return}
 if(/^duel[01]$/.test(id)){paint({page:'setup'});return}
 if(id==='back'&&results[state.page]){paint({page:({challenge:'solved',waiting:'setup',race:'setup',countdown:'setup',invite:'friends'})[state.page]||'rankings'});return}
 if(id==='lang')paint({lang:state.lang==='ar'?'en':'ar',settings_lang:state.lang==='ar'?1:0})
 else if(id==='theme')paint({theme:state.theme==='dark'?'light':'dark'})
 else if(/^person[0-3]$/.test(id)){paint({page:'card',originList:state.page,person:Number(id.slice(-1))});scrollTo(0,0)}
 else if(id==='friendship'){const i=state.page==='visitor'?2:state.person;state.contacts[i]=!state.contacts[i];paint()}
 else if(id==='back'&&['card','visitor'].includes(state.page))paint({page:state.page==='visitor'?'rankings':state.originList||'friends'})
 else if(id==='back'&&state.page==='visit')paint({page:state.visitOrigin||'kingdom'})
 else if(id==='back'||id==='guest')paint({page:['picture','password'].includes(state.page)?state.origin||'account':'login'})
 else if(Object.hasOwn(pages,id)){if(id==='visit'){state.visitOrigin=state.page;if(state.page==='kingdom')state.person=0;if(state.page==='visitor')state.person=2}if(['picture','password'].includes(id))state.origin=state.page;paint({page:id});scrollTo(0,0)}
 else if(id==='none')paint({picture:-1})
 else if(id.includes('-')){
 const [k,v]=id.split('-')
 if(k==='settings_theme')state.theme=['auto','light','dark'][v]==='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):['auto','light','dark'][v]
 if(k==='settings_lang'&&v<2)state.lang=ui.langs[v][0]
 paint({[k]:+v})
 }else if(typeof state[id]==='boolean')paint({[id]:!state[id]})
 main.querySelector('[data-id="'+id+'"]')?.focus({preventScroll:true})
}
paint()
