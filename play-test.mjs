import {deck,exercise,equationLayout} from './rounds.js'
import {playChomp,prepareChomp} from './chomp.js'
import {greatWhite} from './shark.js'
import {species,buildSpecies} from './school.js'
// Run the real scene, input, and scoring loop with a headless display adapter.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {hybridReef} from './hybrid.js'
import {direction,shafts} from './ocean.js'
const reefSource=fs.readFileSync('reef.glsl','utf8')
const {scene:ocellaris}=await new GLTFLoader().parseAsync(fs.readFileSync('Ocellaris.glb').buffer,'')
const game=fs.readFileSync('game.js','utf8')
const run=new Function('deck','exercise','equationLayout','playChomp','prepareChomp','greatWhite','species','buildSpecies','T','ocellaris','hybridReef','reefSource','direction','shafts','innerWidth','innerHeight',`
const devicePixelRatio=2,els={},Audio=class{},localStorage={getItem:()=>"false",setItem(){}}
const window={addEventListener(k,fn){this[k]=fn}}
const options=['count','mixed','add','subtract'].map(mode=>({dataset:{mode}}))
const document={querySelectorAll(){return options},body:{append(){}},addEventListener(){},fonts:{ready:{then(){}}},
 createElement(){return {click(){this.onclick()},showModal(){this.open=true},close(){this.open=false},style:{setProperty(){}},removeAttribute(){},children:[],append(el){this.children.push(el)},setAttribute(){},getAttribute(){return ''},getBoundingClientRect(){return {bottom:105,top:innerHeight*.81}}}},
 querySelector(key){return els[key]??=this.createElement()}}
const renderer={domElement:{},render(){},setAnimationLoop(){},setPixelRatio(){},
 setSize(w,h){this.domElement.height=h},getDrawingBufferSize(v){return v.set(innerWidth,innerHeight)}}
const atlas=new T.Texture(),backdrop=new T.Texture()
${game.slice(game.indexOf('const $='),game.indexOf('const {scene:ocellaris}'))}
${game.slice(game.indexOf('const reef=hybridReef'))}
if(els['#modes'].hidden)throw Error('menu missing')
options[0].onclick()
return {options,otherFish,state:()=>({mode,problem,count,answer}),shark,scene,window,animate,school,pad,next,fish,els,reef,wake}
`)
for(const [width,height] of [[390,844],[844,390],[430,932],[1280,720]]){
 const {shark,scene,window,animate,school,pad,next,fish,els,reef,wake}=run(deck,exercise,equationLayout,playChomp,prepareChomp,greatWhite,species,buildSpecies,T,ocellaris,hybridReef,reefSource,direction,shafts,width,height)
 const quad=scene.children.find(x=>x.renderOrder===-4)
 assert.equal(quad.material.fragmentShader,reefSource)
 assert.deepEqual(quad.material.uniforms.resolution.value.toArray(),[width,height])
 const counts=new Set(),kinds=new Set()
 let previousName
 for(let round=0;round<10;round++){
  const ms=performance.now()
  animate(ms+500)
  counts.add(fish.count)
  if(round<8)kinds.add(els.h1.textContent)
  assert.notEqual(els.h1.textContent,previousName)
  previousName=els.h1.textContent
  assert(fish.geometry.attributes.position.count>0)
  const p=school[0].root.position
  window.pointerdown({clientX:width/2+p.x*height/10,clientY:height/2-p.y*height/10,target:{closest:()=>false}})
  animate(performance.now()+180)
  assert(wake.length>0)
  animate(ms+750)
  assert(reef.beams.every(v=>v.toArray().every(Number.isFinite)))
  pad.children[fish.count-1].onclick()
  assert.equal(els['#stars'].textContent,round+1)
  assert.equal(next.hidden,false)
  next.onclick()
 }
 assert.equal(counts.size,10)
 assert.equal(kinds.size,8)
 const question=els.h1.textContent,over=els['#over']
 function wrong(){
  animate(performance.now()+500)
  return pad.children.filter((b,i)=>!b.hidden&&i+1!==fish.count)
 }
 const first=wrong()
 first[0].onclick();first[0].onclick()
 assert(first[0].disabled && els.h1.textContent===question)
 first[1].onclick()
 animate(performance.now()+1000)
 assert(shark.mesh.visible)
 assert(first[1].disabled && els.h1.textContent===question)
 pad.children[fish.count-1].onclick()
 assert(!shark.mesh.visible)
 assert.equal(els['#stars'].textContent,10)
 next.onclick()
 assert(pad.children.every(b=>!b.disabled))
 const second=wrong()
 const previousNameEnd=els.h1.textContent
 second[0].onclick();second[1].onclick()
 assert(!over.open)
 second[2].onclick()
 assert(second.slice(0,3).every(b=>b.disabled))
 const attack=performance.now(),answer=fish.count
 window.onkeydown({key:'Enter'})
 animate(attack+2500)
 assert(shark.mesh.visible&&shark.mesh.material.uniforms.gape.value>.98&&!over.open)
 animate(attack+2960)
 assert(fish.count===0&&!over.open)
 animate(attack+3400)
 assert(over.open)
 assert.equal(els.h1.textContent,previousNameEnd)
 assert.equal(els['#result'].textContent,'Answer: '+answer+' · 10 stars')
 window.onkeydown({key:'Enter'})
 pad.children[answer-1].onclick()
 assert(over.open && next.hidden)
 els['#again'].onclick()
 assert(!over.open && !pad.hidden && !shark.mesh.visible)
 assert.equal(els['#stars'].textContent,0)
 assert(pad.children.every(b=>!b.disabled))
 assert(pad.children.every(b=>!b.disabled))
}
console.log('40 rounds passed with hybrid reef, tapping, scoring and next-round controls')
// Eight independent species cycles span several full count cycles.
{
 const {animate,fish,pad,next,els,shark}=run(deck,exercise,equationLayout,playChomp,prepareChomp,greatWhite,species,buildSpecies,T,ocellaris,hybridReef,reefSource,direction,shafts,390,844)
 let last
 for(let cycle=0;cycle<8;cycle++){
  const seen=new Set()
  for(let round=0;round<8;round++){
   animate(performance.now()+600)
   const name=els.h1.textContent
   assert(name!==last&&!seen.has(name))
   seen.add(name);last=name
   pad.children[fish.count-1].onclick()
   next.onclick()
  }
 }
 animate(performance.now()+500)
 for(const b of pad.children.filter((b,i)=>!b.hidden&&i+1!==fish.count).slice(0,3))b.onclick()
 animate(performance.now()+750)
 els['#reset'].onclick()
 animate(performance.now()+3000)
 assert(!els['#over'].open&&!shark.mesh.visible&&fish.count>0)
}
{
 const hunter=greatWhite(new T.Scene())
 let bites=0,ends=0
 const frame=t=>hunter.update(t,.462,()=>bites++,()=>ends++)
 hunter.warn(0);frame(1)
 const x=hunter.mesh.material.uniforms.anchor.value.x
 frame(9)
 assert(x>0&&hunter.mesh.material.uniforms.anchor.value.x<0)
 hunter.strike(9)
 for(let i=0;i<235;i++)frame(9+i/60)
 assert.equal(bites,1);assert.equal(ends,1)
}
console.log('Eight species cycles, patrol reversal, single chomp and restart passed')
for(const [width,height] of [[390,844],[844,390],[320,568]]){
 const app=run(deck,exercise,equationLayout,playChomp,prepareChomp,greatWhite,species,buildSpecies,T,ocellaris,hybridReef,reefSource,direction,shafts,width,height)
 const {els,animate,options,state,fish,otherFish,pad,next,school}=app
 for(const b of options.slice(1)){
  els['#home'].onclick()
  animate(performance.now())
  assert(!els['#modes'].hidden && !fish.visible && !otherFish.visible)
  b.onclick()
  const seen=new Set()
  for(let i=0;i<(b.dataset.mode==='add'?9:10);i++){
   animate(performance.now()+700)
   const {mode,problem,count,answer}=state()
   assert(!seen.has(answer));seen.add(answer)
   if(problem){
    assert.equal(fish.count,problem.left+problem.right)
    assert.equal(answer,mode==='add'?problem.left+problem.right:problem.left-problem.right)
    assert(answer>=0&&answer<=10)
    assert.equal(els['#operator'].textContent,problem.sign)
    assert(!els['#equals'].hidden)
   }else{
    assert.equal(fish.count,answer)
    assert(otherFish.count>0&&otherFish.geometry!==fish.geometry)
    assert.equal(fish.count+otherFish.count,count)
   }
   app.window.onkeydown({key:String(answer%10)})
   animate(performance.now()+800)
   assert(!next.hidden)
   if(problem){
    assert.equal(fish.count,count+answer)
    assert.equal(els['#zeroResult'].hidden,answer!==0)
    for(const f of school.slice(count,count+answer))assert(f.root.position.y<5-10*parseFloat(els['#equals'].style.top)/100)
   }
   next.onclick()
  }
  pad.children.filter(k=>!k.hidden&&+k.textContent!==state().answer).slice(0,3).forEach(k=>k.click())
  animate(performance.now()+3600)
  assert(els['#over'].open&&!fish.visible&&!otherFish.visible)
  els['#again'].onclick()
 }
}
console.log('Mixed counts, operands, result groups, zero, controls and game over passed')
// Check every legal equation, including full twenty-instance rounds.
for(const [w,h] of [[320,568],[390,844],[844,390],[1280,720]]){
 const top=Math.max(h*.15,w<h?108:64),bottom=h*.77
 for(let left=1;left<=10;left++)for(let right=1;right<=10;right++){
  for(const sign of ['+','−']){
   const result=sign==='+'?left+right:left-right
   if(result<0||result>10)continue
   const {slots,equalY}=equationLayout(w,h,top,bottom,{left,right,sign},result)
   assert.equal(slots.length,left+right+result)
   assert(slots.length<=20)
   for(const [i,{x,y,size,direction}] of slots.entries()){
    const px=w/2+(x-.2*direction*size)*h/10,py=h/2-y*h/10
    const extent=size*h/10
    assert(px-1.37*extent>0&&px+1.37*extent<w)
    assert(py-extent>top&&py+extent<bottom)
    if(i<left+right){
     assert(py+extent<equalY)
     assert(i<left?px+1.37*extent<w/2:px-1.37*extent>w/2)
    }else assert(py-extent>equalY)
   }
  }
 }
}
console.log('400 equation layouts passed')
