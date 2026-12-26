import fs from 'node:fs'
import * as T from 'three'
import assert from 'node:assert/strict'
const code=fs.readFileSync('game.js','utf8')
const part=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b,code.indexOf(a)))
const run=new Function('T','assert',`
const {sin,cos,PI}=Math,sun=new T.Vector3(),waterTime={value:0}
${part('const scene=', 'const renderer=')}
${part('const group=', 'let count=')}
${part('let W\nfunction places','function layout')}
const model=school[0],v=new T.Vector3()
let rx=0,ry=0
for(let frame=0;frame<360;frame++){
 const i=0,t=frame*.087,phase=frame*PI/180,beat=t*6,done=true,ms=1000,started=0
 const {root,tail,fins}=model,x=0,y=0,size=1,range=0
 ${part(' root.position.set(x+range',' })\n renderer.render')}
 root.updateMatrixWorld()
 root.traverse(o=>{
 if(!o.isMesh)return
 const p=o.geometry.attributes.position
 for(let i=0;i<p.count;i++){
 v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
 rx=Math.max(rx,Math.abs(v.x));ry=Math.max(ry,Math.abs(v.y))
 }
 })
}
console.log({rx,ry})
for(const [w,h] of [[1159,865],[1159,867],[320,568],[390,820],[768,1024],[1024,768],[844,390],[900,600],[1365,936],[1920,1080],[3840,2160],[320,320]]){
 const top=Math.max(h*.15,w<=h?118:60),bottom=h*(w<=h?.69:.77)
 for(let n=1;n<=10;n++){
 project(w,h)
 const origin=new T.Vector3().project(camera)
 const unit=new T.Vector3(1,1,0).project(camera).sub(origin)
 assert(Math.abs(unit.x*w-unit.y*h)<1e-6)
 const slots=places(w,h,top,bottom,n)
 assert.equal(slots.length,n)
 const largest=Math.max(...slots.map(f=>f.size))
 assert.equal(new Set(slots.map(f=>f.z)).size,Math.min(3,n))
 assert.equal(new Set(slots.map(f=>f.size)).size,Math.min(3,n))
 for(const f of slots){
  const ratio=new Map([[3,1],[.5,.82],[-2,.65]]).get(f.z)
  assert(Math.abs(f.size/largest-ratio)<1e-6)
 }
 for(const {x,y,size,range} of slots){
 assert(size>0&&range>=0)
 for(const sign of [-1,1]){
 const screen=new T.Vector3(x+sign*(range+rx*size),y+sign*ry*size,1).project(camera)
 assert(Math.abs(screen.x)<1&&Math.abs(screen.z)<1)
 const pixelY=(1-screen.y)*h/2
 assert(pixelY>top&&pixelY<bottom)
 }
 assert((Math.abs(x)+range+rx*size)*h/10<w/2)
 assert((5-y-ry*size)*h/10>top)
 assert((5-y+ry*size)*h/10<bottom)
 }
 }
}
console.log('120 projected layouts passed')
`)
run(T,assert)

globalThis.ImageData=class{
 constructor(width,height){this.data=new Uint8ClampedArray(width*height*4)}
}
const {seabed}=await import('./ocean.js')
const reef=seabed()
reef.build(640,400)
const energy=new Float32Array(320*320)
const first=reef.draw(0,energy,320).data.slice()

const second=reef.draw(2,energy,320).data.slice()
energy.fill(3)
const lit=reef.draw(2,energy,320).data
let shifts=0,caustic=0
for(let i=0;i<lit.length;i+=4){
 if(first[i]!==second[i])shifts++
 if(lit[i]!==second[i]){caustic++;assert(second[i+3]===255)}
}
assert(shifts>0 && caustic>1000)
assert(lit[(332*640+320)*4+3]===255)
console.log({shifts,caustic})

const checkTap=new Function('assert',`
const {sin,cos,PI,random}=Math,wake=[]
for(const [innerWidth,innerHeight] of [[1159,865],[390,844],[320,568],[430,932]]){
let callback,heard=0
function dartSound(z){assert([3,.5,-2].includes(z));heard++}
const window={addEventListener(_,fn){callback=fn}}
const performance={now:()=>2000}
${part('function places','function project')}
${part("window.addEventListener('pointerdown'",'let previous=')}
for(let countTest=1;countTest<=10;countTest++){
 const schoolTest=places(innerWidth,innerHeight,innerHeight*.18,innerHeight*.57,countTest)
 school=schoolTest;count=countTest
 for(const f of school)f.root={position:{x:f.x,y:f.y},rotation:{y:0}}
 for(const f of school){
 callback({target:{closest:()=>false},clientX:innerWidth/2+f.x*innerHeight/10,clientY:innerHeight/2-f.y*innerHeight/10})
 assert.equal(heard,1);heard=0
 assert(f.burst===2000)
 f.phase=0
 for(let step=0;step<=140;step++){
  f.root.position.x=f.x
  escapeFish(f,step/60,step/60)
  assert(Math.abs(f.root.position.x)+1.7*f.size<5*innerWidth/innerHeight)
  if(step===36)assert(Math.abs(f.root.position.x-f.x)>1.8*f.size)
 }
 assert.equal(f.burst,undefined)
 assert(Math.abs(f.root.position.x-f.x)<1e-6)
 assert(wake.length>=6)
 wake.length=0
 }
}
}
`.replace('const window=', 'let school,count;const window='))
checkTap(assert)
console.log('220 tap targets passed')

const loopStart=reef.draw(0).data.slice()
const loopMid=reef.draw(5).data.slice()
assert.notDeepEqual(loopStart,loopMid)
assert.deepEqual(loopStart,reef.draw(0).data)
console.log('Baked lighting playback is deterministic')

// Exercise the worker's actual ownership handoff without a browser.
globalThis.ImageData=class {
 constructor(a,b,c){
  this.width=c?b:a;this.height=c||b
  this.data=c?a:new Uint8ClampedArray(a*b*4)
 }
}
let returned
globalThis.self={postMessage(frame,transfer){
 const received=structuredClone(frame,{transfer})
 returned=received.data.buffer
 assert.equal(returned.byteLength,received.width*received.height*4)
 assert(received.data.some(value=>value>0))
 assert.equal(frame.data.byteLength,0)
}}
await import('./current.js')
for(let i=0;i<5;i++)self.onmessage({data:{width:i===0?400:i===3?340:0,height:320,t:i/60,recycled:returned}})
console.log('Worker transfer, recycling and resize passed')

// Check the tap envelope and mute path independently from background music.
const soundTest=new Function('assert','saved',`
 const localStorage={getItem:key=>key==='reef.sound'?saved:null}
 const {random}=Math
 let starts=0,buffers=0,ctx
 const param={setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}
 const node=()=>({frequency:param,gain:param,Q:{},connect(next){return next},start(){starts++},stop(){}})
 class AudioContext{
  currentTime=0;sampleRate=44100;resume(){}
  createBuffer(_,length){buffers++;return {getChannelData:()=>new Float32Array(length)}}
  createBufferSource=node;createBiquadFilter=node;createGain=node;createOscillator=node
 }
 const window={AudioContext}
 ${part('function preference','function reflect')}
 let enabled=preference('sound')
 ${part('let waterNoise','function pop')}
 dartSound(3);dartSound(-2)
 assert.equal(starts,saved==='false'?0:8)
 assert.equal(buffers,saved==='false'?0:1)
`)
for(const saved of [null,'true','false'])soundTest(assert,saved)
console.log('Tap sound scheduling and saved mute passed')
