const squareBoard=(level,count,mode)=>{
 const [regions,answer]=examples.sizes[level][0],n=answer.length
 const hidden=mode==='secret',team=hidden||mode==='team'
 const placed=answer.slice(0,count)
 const conflict=answer[0]===0?1:0
 const base=mosaic(level,count)
 let index=0
 const cells=base.replace(/<i style="([^"]*)">.*?<\/i>/g,(_,style)=>{
 const i=index++,coord='ABCDEFGHI'[i%n]+(Math.floor(i/n)+1)
 const bad=team&&(i===conflict||i===answer[0]),crowned=placed.includes(i)||bad
 const ring=hidden&&answer.includes(i),mark=!team&&!crowned&&state.marks.includes(i)
 const cell=`<i ${i<n?'data-col="'+coord[0]+'"':''} ${i%n===0?'data-row="'+coord[1]+'"':''} data-cell="${i}" data-coord="${coord}" class="${bad?'conflict ':''}${ring?'target ':''}${mark?'marked':''}" style="${style}">${crowned?'<img src="../assets/core/queen.png" alt="">'+(team?'':'<img class="locked" src="../assets/tools/lock.png" alt="">'):mark?'<img src="../assets/board/exclude.svg" alt="✕">':''}</i>`
 return cell
 })
 return `<div class="matrix" dir="ltr" data-mode="${mode}" style="--n:${n}">${cells}</div>`
}
function multiplayerAction(id,b){
 if(traitorAction(id)||partyAction(id))return true
 if(id==='clear'||id==='undo'){const next=id==='undo'?state.history.pop():[];if(id==='clear')state.history.push(state.marks);paint({marks:next||state.marks});return true}
 if(id==='reviewBoard'){paint({page:'duelBoard',fromResult:state.page});return true}
 if(id==='returnResult'){paint({page:state.fromResult||'won'});return true}
 if(id==='rematch'||id==='nextRival'){paint({page:'rivalRace',opponent:id==='nextRival'?4:state.page==='queen'?8:3});return true}
 return false
}
