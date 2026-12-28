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
const run=new Function('greatWhite','species','buildSpecies','T','ocellaris','hybridReef','reefSource','direction','shafts','innerWidth','innerHeight',`
const devicePixelRatio=2,els={},Audio=class{},localStorage={getItem:()=>"false",setItem(){}}
const window={addEventListener(k,fn){this[k]=fn}}
const document={body:{append(){}},addEventListener(){},fonts:{ready:{then(){}}},
 createElement(){return {showModal(){this.open=true},close(){this.open=false},style:{},children:[],append(el){this.children.push(el)},setAttribute(){},getAttribute(){return ''},getBoundingClientRect(){return {bottom:105,top:innerHeight*.81}}}},
 querySelector(key){return els[key]??=this.createElement()}}
const renderer={domElement:{},render(){},setAnimationLoop(){},setPixelRatio(){},
 setSize(w,h){this.domElement.height=h},getDrawingBufferSize(v){return v.set(innerWidth,innerHeight)}}
const atlas=new T.Texture(),backdrop=new T.Texture()
${game.slice(game.indexOf('const $='),game.indexOf('const {scene:ocellaris}'))}
${game.slice(game.indexOf('const reef=hybridReef'))}
return {shark,scene,window,animate,school,pad,next,fish,els,reef,wake}
`)
for(const [width,height] of [[390,844],[844,390],[430,932],[1280,720]]){
 const {shark,scene,window,animate,school,pad,next,fish,els,reef,wake}=run(greatWhite,species,buildSpecies,T,ocellaris,hybridReef,reefSource,direction,shafts,width,height)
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
  return pad.children.filter((_,i)=>i+1!==fish.count)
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
 animate(attack+1500)
 assert(shark.mesh.visible&&shark.mesh.material.uniforms.gape.value>.98&&!over.open)
 animate(attack+1900)
 assert(fish.count===0&&!over.open)
 animate(attack+2400)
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
 const {animate,fish,pad,next,els,shark}=run(greatWhite,species,buildSpecies,T,ocellaris,hybridReef,reefSource,direction,shafts,390,844)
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
 for(const b of pad.children.filter((_,i)=>i+1!==fish.count).slice(0,3))b.onclick()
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
 for(let i=0;i<190;i++)frame(9+i/60)
 assert.equal(bites,1);assert.equal(ends,1)
}
console.log('Eight species cycles, patrol reversal, single chomp and restart passed')
