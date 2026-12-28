import {treasure} from './treasure.js'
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
const run=new Function('treasure','deck','exercise','equationLayout','playChomp','prepareChomp','greatWhite','species','buildSpecies','T','ocellaris','hybridReef','reefSource','direction','shafts','innerWidth','innerHeight',`
const devicePixelRatio=2,els={},Audio=class{constructor(url){els[url]=this;this.paused=true} play(){this.paused=false;return Promise.resolve()} pause(){this.paused=true}},localStorage={getItem:()=>"false",setItem(){}}
const window={addEventListener(k,fn){this[k]=fn}}
const options=['count','add','subtract','small','large'].map(mode=>({dataset:{mode}}))
const document={querySelectorAll(){return options},body:{append(){}},addEventListener(){},fonts:{ready:{then(){}}},
 createElement(){return {focus(){},click(){this.onclick()},showModal(){this.open=true},close(){this.open=false},style:{setProperty(){}},removeAttribute(){},children:[],append(el){this.children.push(el)},setAttribute(){},getAttribute(){return ''},getBoundingClientRect(){return {bottom:105,top:innerHeight*.81}}}},
 querySelector(key){return els[key]??=this.createElement()}}
const renderer={domElement:{},render(){},setAnimationLoop(){},setPixelRatio(){},
 setSize(w,h){this.domElement.height=h},getDrawingBufferSize(v){return v.set(innerWidth,innerHeight)}}
const atlas=new T.Texture(),backdrop=new T.Texture()
${game.slice(game.indexOf('const $='),game.indexOf('const {scene:ocellaris}'))}
${game.slice(game.indexOf('const reef=hybridReef'))}
if(els['#modes'].hidden)throw Error('menu missing')
els['#chooseCount'].onclick()
if(els['#ranges'].hidden||!els['#games'].hidden)throw Error('count ranges missing')
els['#back'].onclick()
if(!els['#ranges'].hidden||els['#games'].hidden)throw Error('back button failed')
els['#chooseCount'].onclick()
options[0].onclick()
function mixedCase(target,other,total){
 mode='mixed';answer=total/2;count=total
 order=Array.from({length:count},(_,i)=>i)
 current=configure(fish,target);secondary=configure(otherFish,other)
 layout()
 return school.slice(0,total)
}
return {mixedCase,options,thirdFish,otherFish,state:()=>({mode,problem,count,answer}),shark,scene,window,animate,school,pad,next,fish,els,reef,wake}
`)
const barracuda=species.findIndex(k=>k.name==='barracuda')
assert(barracuda>=0)
const clown=species.length,short=species.findIndex(k=>k.name!=='barracuda')
for(const [width,height] of [[390,844],[844,390]]){
 const {mixedCase,window,animate}=run(treasure,deck,exercise,equationLayout,playChomp,prepareChomp,greatWhite,species,buildSpecies,T,ocellaris,hybridReef,reefSource,direction,shafts,width,height)
 const metrics=f=>[f.size,f.z]
 for(const n of [6,10,14]){
  const normal=mixedCase(clown,short,n).map(metrics)
  const long=mixedCase(barracuda,barracuda,n).map(metrics)
  for(const pair of [[barracuda,clown],[short,barracuda]]){
   for(const index of [0,n-1]){
    const group=mixedCase(...pair,n)
    const expected=group.map((f,i)=>pair[+f.other]===barracuda?long[i]:[Math.min(normal[i][0],long[i][0]),normal[i][1]])
    assert.deepEqual(group.map(metrics),expected)
    // Tap a lane centre independent of the time-dependent patrol phase.
    for(const f of group)f.root.position.set(f.x,f.y,f.z)
    const hit=group[index]
    window.pointerdown({clientX:width/2+hit.x*height/10,clientY:height/2-hit.y*height/10,target:{closest:()=>false}})
    assert(hit.trip?.outbound)
    animate(performance.now()+4000)
    assert.equal(hit.trip,null)
    assert.deepEqual(group.map(metrics),expected)
   }
  }
 }
}
console.log('Mixed barracuda size, depth and taps passed in both roles')
for(const [width,height] of [[390,844],[844,390],[430,932],[1280,720]]){
 const {shark,scene,window,animate,school,pad,next,fish,els,reef,wake}=run(treasure,deck,exercise,equationLayout,playChomp,prepareChomp,greatWhite,species,buildSpecies,T,ocellaris,hybridReef,reefSource,direction,shafts,width,height)
 const quad=scene.children.find(x=>x.renderOrder===-4)
 assert.equal(quad.material.fragmentShader,reefSource)
 assert.deepEqual(quad.material.uniforms.resolution.value.toArray(),[width,height])
 const counts=new Set(),kinds=new Set()
 let previousName
 for(let round=0;round<10;round++){
  const ms=performance.now()
  animate(ms+500)
  assert(!counts.has(fish.count))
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
  assert.equal(els['#stars'].textContent,round%5+1)
  assert.equal(next.hidden,false)
  if(round%5===4)els["#music"].onclick()
  next.onclick()
  if(round%5===4){
   assert.equal(counts.size,5)
   assert(els['#over'].open)
   assert.equal(els['#ending'].textContent,'You win!')
   assert(!els['#unlock'].hidden)
   animate(performance.now()+900)
   assert(!els["discovery.mp3"].paused)
   els['#unlock'].click()
   assert(els["discovery.mp3"].paused && !els["victory.mp3?v=3"].paused)
   els["#music"].onclick()
   animate(performance.now()+1900)
   assert(!els['#again'].hidden&&els['#unlock'].hidden)
   counts.clear()
   els['#again'].onclick()
  }
 }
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
 assert.equal(els['#stars'].textContent,0)
 assert.equal(els['#completed'].textContent,'1/5')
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
 assert.equal(els['#result'].textContent,'Answer: '+answer+' · 0 stars')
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
 const {animate,fish,pad,next,els,shark}=run(treasure,deck,exercise,equationLayout,playChomp,prepareChomp,greatWhite,species,buildSpecies,T,ocellaris,hybridReef,reefSource,direction,shafts,390,844)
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
   if(els['#over'].open)els['#again'].onclick()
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
 hunter.warn(0);frame(0)
 const u=hunter.mesh.material.uniforms
 assert(u.zoom.value>0&&u.anchor.value.x+3*u.zoom.value<-.462)
 frame(1);assert(u.anchor.value.x<0&&u.anchor.value.x+2*u.zoom.value>-.462)
 frame(6)
 const x=hunter.mesh.material.uniforms.anchor.value.x
 frame(14)
 assert(x>0&&hunter.mesh.material.uniforms.anchor.value.x<0)
 hunter.strike(14)
 for(let i=0;i<235;i++)frame(14+i/60)
 assert.equal(bites,1);assert.equal(ends,1)
}
// Strikes during entry, either straight and both bends retain the patrol
// pose, stay visible, then reach center before the forward lunge.
{
 const hunter=greatWhite(new T.Scene())
 const u=hunter.mesh.material.uniforms
 for(const aspect of [390/844,844/390]){
  for(let age=0;age<32;age+=.125){
   hunter.reset()
   hunter.warn(0)
   hunter.update(age,aspect)
   const start=u.anchor.value.clone(),zoom=u.zoom.value
   const pose=u.spine.value.map(b=>b.clone())
   hunter.strike(age)
   hunter.update(age,aspect)
   assert(u.anchor.value.equals(start))
   assert(pose.every((b,i)=>b.equals(u.spine.value[i])))
   for(let i=1;i<=51;i++){
    hunter.update(age+i/30,aspect)
    assert(hunter.mesh.visible)
    assert(Math.abs(u.anchor.value.x)<=Math.max(aspect,Math.abs(start.x))+.00001)
    assert(Math.abs(u.zoom.value-zoom)<.002)
   }
   assert(u.anchor.value.length()<1e-5)
   assert(Math.cos(u.yaw.value)>.999)
   hunter.update(age+2.4,aspect)
   assert(u.zoom.value>zoom*3&&u.anchor.value.x===0)
  }
 }
}
console.log('Eight species cycles, patrol reversal, single chomp and restart passed')
for(const [width,height] of [[390,844],[844,390],[320,568]]){
 const app=run(treasure,deck,exercise,equationLayout,playChomp,prepareChomp,greatWhite,species,buildSpecies,T,ocellaris,hybridReef,reefSource,direction,shafts,width,height)
 const {els,animate,options,state,fish,otherFish,thirdFish,pad,next,school}=app
 for(const [b,mixed] of [...options.slice(1).map(b=>[b,false]),...options.slice(-2).map(b=>[b,true])]){
  els['#home'].onclick()
  animate(performance.now())
  assert(!els['#modes'].hidden && !fish.visible && !otherFish.visible)
  const selected=b.dataset.mode
  if(selected==='small'||selected==='large'){
   els[mixed?'#chooseMixed':'#chooseCount'].onclick()
   assert.equal(els['#fullRange'].hidden,mixed)
  }
  const [min,max]={small:[1,5],large:[5,10],add:[2,5],subtract:[0,4]}[selected]
  const low=selected==='add'?1:min
  b.onclick()
  const seen=new Set()
  const goal=selected==='add'?4:5
  assert.equal(els['#completed'].textContent,'0/'+goal)
  for(let i=0;i<goal;i++){
   const entering=school.slice(0,state().count)
   const entryTime=Math.min(...entering.map(f=>f.entrance.start))
   animate(entryTime)
   for(const f of entering)assert(Math.abs(f.root.position.x)>5*width/height+f.size)
   animate(entryTime+320)
   for(const f of entering)assert(Math.abs(f.root.position.x)<Math.abs(f.entrance.edge))
   const beats=entering.map(f=>f.beat)
   for(let elapsed=336;elapsed<=800;elapsed+=16)animate(entryTime+elapsed)
   assert(entering.every((f,i)=>f.entrance&&f.stroke>.9&&f.beat-beats[i]>3))
   animate(entryTime+1700)
   assert(entering.every(f=>!f.entrance&&f.stroke===0))
   const {mode,problem,count,answer}=state()
   assert.equal(mode==='mixed',mixed)
   assert(answer>=min&&answer<=max&&!seen.has(answer));seen.add(answer)
   if(!problem){
    const active=school.slice(0,count)
    const centers=active.map(f=>(5-f.y)*height/10)
    assert(Math.abs((Math.min(...centers)+Math.max(...centers))/2-(105+height*.81)/2)<.001)
    for(const f of active){
     const y=(5-f.root.position.y)*height/10
     const margin=.84*f.size*height/10
     assert(y-margin>105&&y+margin<height*.81)
    }
   }
   assert.deepEqual(pad.children.filter(k=>!k.hidden).map(k=>+k.textContent).sort((a,b)=>a-b),
    Array.from({length:max-low+1},(_,i)=>low+i))
   for(const k of pad.children.filter(k=>k.hidden))k.click()
   assert(pad.children.every(k=>!k.disabled)&&next.hidden)
   if(problem){
    assert.equal(fish.count,problem.left+problem.right)
    assert.equal(answer,mode==='add'?problem.left+problem.right:problem.left-problem.right)
    assert(answer>=0&&answer<=5&&problem.left<=5&&problem.right<=5)
    assert.equal(els['#operator'].textContent,problem.sign)
    assert(!els['#equals'].hidden)
   }else if(mode==='mixed'){
    assert(count-answer>=2&&count-answer<=4)
    assert.equal(fish.count,answer)
    assert(otherFish.count>0&&otherFish.geometry!==fish.geometry)
    if(thirdFish.count)assert(new Set([fish.geometry,otherFish.geometry,thirdFish.geometry]).size===3)
    assert.equal(fish.count+otherFish.count+thirdFish.count,count)
   }else{
    assert.equal(fish.count,answer)
    assert.equal(count,answer)
    assert(!otherFish.visible&&!thirdFish.visible)
   }
   app.window.onkeydown({key:String(answer%10)})
   animate(performance.now()+800)
   assert(!next.hidden)
   if(problem){
    assert.equal(fish.count,count+answer)
    assert.equal(els['#zeroResult'].hidden,answer!==0)
    for(const f of school.slice(count,count+answer))assert(f.root.position.y<5-10*parseFloat(els['#equals'].style.top)/100)
   }
   assert.equal(els['#completed'].textContent,(i+1)+'/'+goal)
   next.onclick()
   assert.equal(!!els['#over'].open,i+1===goal)
  }
  assert.equal(els['#ending'].textContent,'You win!')
  els['#again'].onclick()
  assert.equal(els['#completed'].textContent,'0/'+goal)
  pad.children.filter(k=>!k.hidden&&+k.textContent!==state().answer).slice(0,3).forEach(k=>k.click())
  animate(performance.now()+3600)
  assert(els['#over'].open&&!fish.visible&&!otherFish.visible)
  els['#again'].onclick()
 }
}
console.log('Count ranges, mixed counts, operands, result groups, zero, controls and game over passed')
// Check every legal equation, including full twenty-instance rounds.
for(const [w,h] of [[320,568],[390,844],[844,390],[1280,720]]){
 const top=Math.max(h*.15,w<h?108:64),bottom=h*.77
 for(let left=1;left<=10;left++)for(let right=1;right<=10;right++){
  for(const sign of ['+','−']){
   const result=sign==='+'?left+right:left-right
   if(result<0||result>10)continue
   const {slots,equalY,signSize}=equationLayout(w,h,top,bottom,{left,right,sign},result)
   assert.equal(slots.length,left+right+result)
   assert(slots.length<=20)
   for(const [i,{x,y,size,direction}] of slots.entries()){
    const px=w/2+(x-.2*direction*size)*h/10,py=h/2-y*h/10
    const extent=size*h/10
    assert(px-1.37*extent>0&&px+1.37*extent<w)
    assert(py-extent>top&&py+extent<bottom)
    if(i<left+right){
     assert(py+extent<equalY-.56*signSize)
     assert(i<left?px+1.37*extent<w/2-.56*signSize:px-1.37*extent>w/2+.56*signSize)
    }else assert(py-extent>equalY+.56*signSize)
   }
  }
 }
}
console.log('400 equation layouts passed')
for(const aspect of [320/568,390/844,844/390]){
 const scene=new T.Scene(),box=treasure(scene,reefSource)
 const camera=new T.PerspectiveCamera(2*Math.atan(.25)*180/Math.PI,aspect,16,60)
 camera.position.z=20;camera.updateMatrixWorld()
 box.show(0);box.draw(1,aspect)
 const [root,...flashes]=scene.children
 const lid=root.children[0]
 const cloud=scene.children.find(o=>o.isPoints)
 const settled=root.position.y
 box.draw(.45,aspect)
 assert(cloud.visible&&root.position.y<settled&&cloud.position.y===settled)
 box.draw(1,aspect)
 assert.equal(root.children[1].children.filter(o=>o.geometry.type==="LatheGeometry").length,4)
 assert(root.visible&&lid.rotation.x===0)
 box.open(1)
 for(const age of [0,.45,.78,1.2]){
  box.draw(1+age,aspect)
  if(age===.78)assert(flashes.some(f=>f.visible))
  root.traverse(m=>{
   if(!m.isMesh||m.material.transparent)return
   const attr=m.geometry.attributes.position
   for(let i=0;i<attr.count;i++){
    const p=new T.Vector3().fromBufferAttribute(attr,i).applyMatrix4(m.matrixWorld).project(camera)
    assert(Math.abs(p.x)<1&&Math.abs(p.y)<1&&Math.abs(p.z)<1)
   }
  })
 }
 assert(lid.rotation.x< -1)
 assert(!cloud.visible)
 box.draw(4,aspect)
 const spill=root.getObjectByName("Spilled treasure")
 assert(root.getObjectByName("Golden rays").visible)
 assert(spill.children.length===9&&spill.children.every(o=>o.visible&&o.position.y<.16))
 box.hide()
 assert(scene.children.every(m=>!m.visible))
}
console.log('Chest bounds, hinge, sparkles and cleanup passed')
