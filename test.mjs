import fs from 'node:fs'
import * as T from 'three'
import assert from 'node:assert/strict'
import {habitat,direction} from './ocean.js'
const code=fs.readFileSync('game.js','utf8')
const part=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b,code.indexOf(a)))
const model=new Function('T','direction',`
 const {sin,cos,PI,random}=Math
 ${part('const scene=', 'const renderer=')}
 ${part('const waterTime=', 'function layout')}
 return {fish,scene,camera,places,project}
`)(T,direction)
const {fish,scene,camera,places,project}=model
const tris=fish.geometry.index.count/3
assert(tris<1500&&fish.isInstancedMesh)
console.log(tris,'triangles per fish, one shared geometry')
const mock={domElement:{height:844,addEventListener(){}},render(){this.calls++},calls:0,setRenderTarget(){}}
const reef=habitat(scene,mock)
for(const [w,h] of [[390,844],[1159,865],[844,390],[320,568]]){
 reef.resize(w,h)
 const g=scene.children.find(o=>o.renderOrder===-3).geometry
 assert(g.userData.colonies===(w<h?9:13))
 for(const a of Object.values(g.attributes))assert(a.array.every(Number.isFinite))
 const before=mock.calls
 reef.draw(0,[]);reef.draw(1,[])
 assert.equal(mock.calls-before,2)
}
for(const [w,h] of [[1159,865],[1159,867],[320,568],[390,820],[768,1024],[1024,768],[844,390],[900,600],[1365,936],[1920,1080],[3840,2160],[320,320]]){
 const top=Math.max(h*.15,w<=h?118:60),bottom=h*(w<=h?.69:.77)
 for(let n=1;n<=10;n++){
 project(w,h)
 const origin=new T.Vector3().project(camera)
 const unit=new T.Vector3(1,1,0).project(camera).sub(origin)
 assert(Math.abs(unit.x*w-unit.y*h)<1e-6)
 const slots=places(w,h,top,bottom,n)
 assert.equal(slots.length,n)
 const rx=1.81,ry=.96
 assert.equal(new Set(slots.map(f=>f.z)).size,n)
 assert.equal(new Set(slots.map(f=>f.size)).size,1)
 for(const {x,y,size,range,z} of slots){
 assert(size>0&&range>=0)
 for(const sign of [-1,1]){
 const screen=new T.Vector3((x+sign*range)*(20-z)/20+sign*rx*size,y*(20-z)/20+sign*ry*size,z).project(camera)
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
const checkTap=new Function('assert',`
const {sin,cos,PI,random}=Math,wake=[]
for(const [innerWidth,innerHeight] of [[1159,865],[390,844],[320,568],[430,932]]){
let callback,heard=0
function dartSound(z){assert(z<=0&&z>=-7);heard++}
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
 assert((f.to-f.x)*f.x<=0)
 assert((f.toY-f.y)*(f.y-(f.upper+f.lower)/2)<=0)
 f.phase=0
 for(let step=0;step<=140;step++){
  f.root.position.x=f.x;f.root.position.y=f.y
  escapeFish(f,step/60,step/60)
  assert(Math.abs(f.root.position.x)+1.7*f.size*20/(20-f.z)<5*innerWidth/innerHeight)
  assert(f.root.position.y>f.lower&&f.root.position.y<f.upper)
  if(step===36){
   assert(Math.abs(f.root.position.x-f.to)<1e-6)
   assert(Math.abs(f.root.position.y-f.toY)<1e-6)
  }
 }
 assert.equal(f.burst,undefined)
 assert(Math.abs(f.root.position.x-f.x)<1e-6)
 assert(wake.length>=6&&wake.every(p=>p.r>=.004&&p.r<=.011))
 wake.length=0
 }
}
}
`.replace('const window=', 'let school,count;const window='))
checkTap(assert)
console.log('220 tap targets passed')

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
