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
const run=new Function('T','ocellaris','hybridReef','reefSource','direction','shafts','innerWidth','innerHeight',`
const devicePixelRatio=2,els={},Audio=class{},localStorage={getItem:()=>"false",setItem(){}}
const window={addEventListener(k,fn){this[k]=fn}}
const document={body:{append(){}},addEventListener(){},fonts:{ready:{then(){}}},
 createElement(){return {showModal(){this.open=true},close(){this.open=false},style:{},children:[],append(el){this.children.push(el)},setAttribute(){},getAttribute(){return ''},getBoundingClientRect(){return {bottom:105,top:innerHeight*.81}}}},
 querySelector(key){return els[key]??=this.createElement()}}
const renderer={domElement:{},render(){},setAnimationLoop(){},setPixelRatio(){},
 setSize(w,h){this.domElement.height=h},getDrawingBufferSize(v){return v.set(innerWidth,innerHeight)}}
const backdrop=new T.Texture()
${game.slice(game.indexOf('const $='),game.indexOf('const {scene:ocellaris}'))}
${game.slice(game.indexOf('const reef=hybridReef'))}
return {scene,window,animate,school,pad,next,fish,els,reef,wake}
`)
for(const [width,height] of [[390,844],[844,390],[430,932],[1280,720]]){
 const {scene,window,animate,school,pad,next,fish,els,reef,wake}=run(T,ocellaris,hybridReef,reefSource,direction,shafts,width,height)
 const quad=scene.children.find(x=>x.renderOrder===-4)
 assert.equal(quad.material.fragmentShader,reefSource)
 assert.deepEqual(quad.material.uniforms.resolution.value.toArray(),[width,height])
 const counts=new Set()
 for(let round=0;round<10;round++){
  const ms=performance.now()
  animate(ms+500)
  counts.add(fish.count)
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
 const marks=els['#mistakes'],over=els['#over']
 function wrong(){
  animate(performance.now()+500)
  return pad.children.filter((_,i)=>i+1!==fish.count)
 }
 const first=wrong()
 first[0].onclick();first[0].onclick()
 assert.equal(marks.textContent,'✕')
 first[1].onclick()
 assert.equal(marks.textContent,'✕✕')
 pad.children[fish.count-1].onclick()
 assert.equal(els['#stars'].textContent,10)
 next.onclick()
 assert.equal(marks.textContent,'')
 const second=wrong()
 second[0].onclick();second[1].onclick()
 assert(!over.open)
 second[2].onclick()
 assert.equal(marks.textContent,'✕✕✕')
 assert(over.open)
 assert.equal(els['#result'].textContent,'Answer: '+fish.count+' · 10 stars')
 window.onkeydown({key:'Enter'})
 pad.children[fish.count-1].onclick()
 assert(over.open && next.hidden)
 els['#again'].onclick()
 assert(!over.open && !pad.hidden)
 assert.equal(els['#stars'].textContent,0)
 assert.equal(marks.textContent,'')
 assert(pad.children.every(b=>!b.disabled))
}
console.log('40 rounds passed with hybrid reef, tapping, scoring and next-round controls')
