const vm=require('vm'),fs=require('fs'),assert=require('assert')
const ctx=require('@napi-rs/canvas').createCanvas(1,1).getContext('2d')
const measure=(s,z,f,w)=>{ctx.font=w+' '+z+'px "'+f+'"';return ctx.measureText(s).width}
const {sample,puzzle}=require('./puzzles')
const examples=require('./boards')
for(const [colors,sol] of [...examples.lessons,...examples.sizes.flat()]){
 const n=sol.length
 for(const values of [sol.map(i=>colors[i]),sol.map(i=>i%n),sol.map(i=>Math.floor(i/n))])assert.equal(new Set(values).size,n)
 for(let i of sol)for(let j of sol)if(i!==j)assert(Math.abs(i%n-j%n)>1||Math.abs(Math.floor(i/n)-Math.floor(j/n))>1)
}
let count=0
for(let width of [360,390,1366])for(let theme of ['dark','light'])for(let lang of ['en','ar']){
 for(let page of ['classic','daily','guided'])for(let level=0;level<5;level++)for(let extra of [{},{gift:{sender:'Noor'}},{choose:true},{hearts:0},{gift:false}]){
   const opts={width,lang,theme,page,level,lesson:level%4,measure,...extra}
   let output=puzzle(opts)
   assert(!output.includes('NaN'));count++
 }
}
const mock={querySelector:()=>null,append(){},replaceChildren(){},dispatchEvent(){}}
const sandbox={measure,document:{querySelector:()=>mock,documentElement:{clientWidth:360},createElement:()=>({...mock,dataset:{},setAttribute(){}}),fonts:{load(){}}},addEventListener(){},setInterval(){},devicePixelRatio:2,innerHeight:800,window:{scrollTo(){}},performance,assert}
let js=['messages.js','boards.js','../home/ui/frames.js','puzzles.js','preview.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;\n')
vm.runInNewContext(js+`
openPage('classic');act('difficulty');act('level2');assert.equal(state.board.n,7)
act('cell0');act('clear');assert.equal(state.board.marks[0],0)
const before=JSON.stringify(state.board.colors);act('fresh');assert.equal(state.variant,1);assert.notEqual(JSON.stringify(state.board.colors),before)
state.gift={sender:'Noor'};paint();assert(main.innerHTML.includes("Use Noor's hint"))
act('gift');assert(!state.gift);assert(state.focusCell>=0)
assert(!main.innerHTML.includes('data-id="gift"'))
openPage('daily')
assert(!main.innerHTML.includes('data-id="gift"'))
assert(!main.innerHTML.includes('data-id="difficulty"'))
assert(!main.innerHTML.includes('data-id="fresh"'))
state.gift={sender:'Noor'};paint();assert(!main.innerHTML.includes('data-id="gift"'))
state.hints=1;state.mistakes=1;paint();assert(main.innerHTML.includes('01:57'))
state.hearts=0;paint();act('fresh');openPage('lessons');openPage('daily');assert.equal(state.hearts,0)
for(let i=0;i<4;i++){
 openPage('lessons');act('lesson'+i);assert.equal(state.page,'guided');act('hint')
 const k=state.board.answers[0]
 assert.equal(k,state.focusCell);act('cell'+k);act('cell'+k);assert.equal(state.verdict,'right')
}
`,sandbox)
console.log('Passed '+count+' layout cases, lesson answer, score, gift and attempt checks')
