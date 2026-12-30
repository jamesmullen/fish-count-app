import {playChomp} from "./chomp.js"
import fs from 'node:fs'
import * as T from 'three'
import assert from 'node:assert/strict'
import {habitat,direction,shafts} from './ocean.js'
const code=fs.readFileSync('game.js','utf8')
const part=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b,code.indexOf(a)))
const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
const {scene:ocellaris}=await new GLTFLoader().parseAsync(fs.readFileSync('Ocellaris.glb').buffer,'')
const model=new Function('ocellaris','T','direction','shafts',`
 const {sin,cos,PI,random}=Math
 const reef={beams:[]}
 const renderer={domElement:{height:844}}
 ${part('const scene=', 'const {scene:ocellaris}')}
 ${part('const waterTime=', 'function layout')}
 return {fish,scene,camera,places,project,glint,glints,pulses,reef}
`)(ocellaris,T,direction,shafts)
const {fish,scene,camera,places,project}=model
const tris=fish.geometry.index.count/3
assert(tris===2958&&fish.isInstancedMesh)
const attrs=fish.geometry.attributes
for(const key of ['normal','pigment','joint']){
 assert.equal(attrs[key].count,attrs.position.count)
 assert(attrs[key].array.every(Number.isFinite))
}
assert.deepEqual(new Set(Array.from(attrs.joint.array).filter((_,i)=>i%3===2)),new Set([0,1,2,3]))
assert.equal(fish.geometry.groups.length,0)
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
 const top=(w<=h?118:60)+8,bottom=h*(w<=h?.81:.87)-8
 for(const longBody of [false,true])for(let n=1;n<=14;n++){
 project(w,h)
 const origin=new T.Vector3().project(camera)
 const unit=new T.Vector3(1,1,0).project(camera).sub(origin)
 assert(Math.abs(unit.x*w-unit.y*h)<1e-6)
 const slots=places(w,h,top,bottom,n,longBody)
 assert.equal(slots.length,n)
 const rows=new Map()
 for(const slot of slots)rows.set(slot.y,(rows.get(slot.y)??0)+1)
 const widths=[...rows.values()]
 const ys=[...rows.keys()].map(y=>(5-y)*h/10)
 assert(Math.abs(ys[0]+ys.at(-1)-top-bottom)<1e-6)
 assert(ys.slice(1).every((y,i)=>y>ys[i]&&y-ys[i]<=slots[0].size*(longBody?1.42:2.2)*h/10+1e-6))
 assert(widths.slice(0,-1).every(k=>k===widths[0]))
 assert(widths.at(-1)<=widths[0])
 if(w<h){
  const single=longBody&&(bottom-top)/(1.42*n+.63)>=Math.min(.92*w/6.36,.108*h,130,w*.19)
  assert.equal(rows.size,single?n:Math.ceil(n/2))
  if(n===5&&!single)assert.deepEqual(widths,[2,2,1])
  if(n%2)assert(Math.abs(slots.at(-1).x)<1e-6)
 }
 for(let i=1;i<slots.length;i++){
  const a=slots[i-1],b=slots[i]
  if(a.y===b.y)assert(Math.abs((b.x-b.range)-(a.x+a.range)-1.94*a.size)<1e-6)
 }
 const rx=1.81,ry=longBody?.64:.96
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
console.log('336 projected layouts passed')
const checkTap=new Function('T','assert','places',`
const current=null,done=false,mistakes=0
const {sin,cos,PI,random}=Math
for(const [innerWidth,innerHeight] of [[1159,865],[390,844],[320,568],[430,932],[844,390]]){
 let callback,heard=0,school,count,clock
 const wake=[]
 function dartSound(z){assert(z<=0&&z>=-7);heard++}
 const window={addEventListener(_,fn){callback=fn}}
 const performance={now:()=>clock*1000}
 ${part('function lane','let previous=')}
 const key=f=>[f.x,f.y].join(',')
 function tap(f){
  const p=f.root.position
  callback({target:{closest:()=>false},clientX:innerWidth/2+p.x*innerHeight/10,clientY:innerHeight/2-p.y*innerHeight/10})
 }
 for(const longBody of [false,true])for(count=1;count<=14;count++){
  for(let index=0;index<count;index++){
   clock=2;wake.length=0;heard=0
   school=places(innerWidth,innerHeight,innerHeight*.18,innerHeight*.82,count,longBody)
   const slots=school.map(key).sort()
   school.forEach((f,i)=>{
    Object.assign(f,{root:new T.Object3D(),phase:i*4.31+.32,speed:Math.PI/(9.5+3.2*((i*.618)%1)),bend:0,beat:0,forward:new T.Vector3()})
    swim(f,clock,1)
   })
   const f=school[index],goal=escapeCorner(f),nearest=Math.min(...school.map(g=>distance(g,goal)))
   const atTap=f.root.position.clone()
   tap(f)
   assert.equal(heard,1)
   assert.equal(distance(f,goal),nearest)
   const landing=f.trip.inbound.v3
   assert(Math.abs(landing.x-goal.x)<=Math.abs(f.x-goal.x)+1e-6)
   assert(pointAt(f,f.trip.t+f.trip.duration).distanceTo(landing)<1e-6)
   assert.deepEqual(school.map(key).sort(),slots)
   assert(pointAt(f,clock).distanceTo(atTap)<1e-6)
   const corner=f.trip.outbound.v3
   assert((corner.x-atTap.x)*atTap.x<=0)
   assert((corner.y-atTap.y)*(atTap.y-(f.upper+f.lower)/2)<=0)
   for(let i=1;i<=160;i++){
    clock=2+i/60
    for(const g of school){
     swim(g,clock,1/60)
     const p=g.root.position,k=g.size*20/(20-p.z)
     assert(Math.abs(p.x)+1.66*k<5*innerWidth/innerHeight)
     assert(p.y+.84*k<g.upper&&p.y-.84*k>g.lower)
     assert(Number.isFinite(g.bend))
    }
   }
   assert(school.every(g=>!g.trip))
   assert(f.root.position.distanceTo(patrol(f,clock))<1e-6)
   assert(wake.length>=6&&wake.every(p=>p.r>=.004&&p.r<=.011))
   for(let i=0;i<6;i++){
    tap(school[(i+index)%count])
    clock+=.26
    for(const g of school)swim(g,clock,.06)
    assert.deepEqual(school.map(key).sort(),slots)
   }
   const {run}=lane(f)
   assert(2*run*Math.PI/f.speed>8)
   const turn=(Math.PI/2-f.phase)/f.speed
   f.trip=null
   for(const boundary of [run,1-run,1,1+run,2-run]){
    const at=(boundary*Math.PI-f.phase)/f.speed
    assert(patrol(f,at-.001).distanceTo(patrol(f,at+.001))<.01)
   }
   const mid=-f.phase/f.speed
   swim(f,mid,1)
   assert(Math.abs(f.root.rotation.z)<.055)
   const before=patrol(f,turn-.45),after=patrol(f,turn+.45)
   assert(before.z-after.z>f.size*.1)
   assert(Math.abs(before.x-after.x)<1e-5)
  }
 }
}
`)
checkTap(T,assert,places)
console.log('1050 nearest-slot escapes, repeated taps and curved turns passed')
// Check the tap envelope and mute path independently from background music.
const soundTest=new Function('playChomp','assert','saved',`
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
 ${part('let effectsBus','function wakeAudio')}
 ${part('let waterNoise','function pop')}
 dartSound(3);dartSound(-2);chomp()
 assert.equal(starts,saved==='false'?0:9)
 assert.equal(buffers,saved==='false'?0:2)
`)
for(const saved of [null,'true','false'])soundTest(playChomp,assert,saved)
console.log('Tap sound scheduling and saved mute passed')

// Hold a shoulder in the centre of a shaft. Pulse only once until re-entry.
project(390,844)
model.reef.beams.push(new T.Vector4(.5,0,.1,1))
const subject={root:new T.Object3D()}
function sample(t,x){
 subject.root.matrix.makeTranslation(x-.36,-.38,0)
 model.glints.setDrawRange(0,0)
 model.glint(subject,t)
 return model.glints.drawRange.count?model.pulses.getX(0):0
}
assert.equal(sample(1,1),0)
sample(1.1,0)
assert(sample(1.25,0)>.8)
assert.equal(sample(1.41,0),0)
assert.equal(sample(3,0),0)
sample(3.1,1)
sample(3.2,0)
assert(sample(3.35,0)>.8)
assert.equal(sample(3.36,1),0)
console.log('Beam entry, pulse duration, re-entry and exit passed')

// The music preference is independent of effects. A fast restart must
// also cancel a loss cue that is still decoding.
await new Function('assert',`
return (async()=>{
 let playing=false,starts=0,stops=0,resumes=0,ctx
 const over={showModal(){}}
 const music={pause(){this.paused=true},play(){resumes++;return Promise.resolve()}}
 const fetch=async()=>({arrayBuffer(){return new ArrayBuffer(1)}})
 class AudioContext{
  resume(){}
  decodeAudioData(){return {}}
  createGain(){return {gain:{},connect(){}}}
  createBufferSource(){return {connect(n){return n},start(){starts++},stop(){stops++}}}
 }
 const window={AudioContext}
 const approaching=false,stopApproach=()=>{}
 ${part('let endingTrack','updateSound();reflect')}
 prepareLoss();showLoss()
 assert(!endingTrack&&!starts)
 playing=true
 prepareLoss();showLoss()
 await lossBuffer
 assert.equal(starts,1)
 assert(music.paused)
 resumeReef()
 assert.equal(stops,1)
 showLoss();resumeReef()
 await lossBuffer
 assert.equal(starts,1)
 assert.equal(resumes,2)
})()
`)(assert)
console.log('Game-over music, mute and replay passed')
await new Function('assert',`
return (async()=>{
 let ctx,enabled=false,started=1,mode='count',plays=0
 class AudioContext {
  resume(){}
  decodeAudioData(){return {}}
  createGain(){return {gain:{},connect(){}}}
  createBufferSource(){return {connect(n){return n},start(){plays++}}}
 }
 const window={AudioContext}
 const fetch=async url=>{assert.equal(url,'miss.mp3');return {arrayBuffer(){return new ArrayBuffer(1)}}}
 ${part('let effectsBus','function wakeAudio')}
 ${part('let missBuffer','function pop(')}
 mistakeSound()
 assert.equal(plays,0)
 enabled=true
 mistakeSound()
 await missBuffer
 assert.equal(plays,1)
 mistakeSound()
 started++
 await missBuffer
 assert.equal(plays,1)
})()
`)(assert)
console.log('Wrong-answer sample, mute and stale playback checks passed')
new Function('assert',`
let playing=false,starts=0
const music={pause(){this.paused=true},play(){this.paused=false;return Promise.resolve()}}
class Audio {play(){starts++;return Promise.resolve()} pause(){this.paused=true}}
${part('const approach=new Audio','updateSound();reflect')}
playApproach()
assert.equal(starts,0)
playing=true
playApproach()
assert.equal(starts,1)
assert(music.paused&&approach.loop)
startMusic()
assert(music.paused)
stopApproach()
assert(approach.paused && approach.currentTime===0 && !music.paused)
`)(assert)

new Function('assert',`
let goal=5,score=3,enabled=true,disconnected=0
const row={setAttribute(k,v){this[k]=v}},$=()=>row
const hits=[]
const window={AudioContext:true},ctx={
 currentTime:0,resume(){},
 createGain(){return {connect(){return this},disconnect(){disconnected++},gain:{
  setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}}},
 createOscillator(){return {frequency:{},connect(x){return x},start(t){hits.push(t)},stop(){}}}
}
const effectsOutput=()=>ctx.destination
${part('let starBus','let sparkleBus')}
showWinStars()
assert.equal(row['aria-label'],'3 of 5 stars earned')
assert.equal(row.innerHTML.match(/class="earned"/g).length,3)
assert.equal(new Set(hits).size,3)
clearWinStars()
assert.equal(disconnected,1)
assert.equal(row.innerHTML,'')
score=0
showWinStars()
assert(!row.innerHTML.includes('earned'))
goal=score=4
enabled=false
showWinStars()
assert.equal(row.innerHTML.match(/<svg/g).length,4)
assert.equal(hits.length,6)
`)(assert)
console.log('Win stars, chime timing, mute and cleanup passed')
await new Function('assert',`
return (async()=>{
 let playing=true,enabled=false,celebrating=true,resumed=0,plays=0,stops=0
 const window={AudioContext:true},document={hidden:false},unlock={hidden:false}
 const discovery={pause(){}},fetch=async()=>({arrayBuffer:async()=>new ArrayBuffer(1)})
 const ctx={state:'interrupted',resume(){resumed++;this.state='running';return Promise.resolve()},
  decodeAudioData:async()=>({}),createGain:()=>({gain:{},connect(){}}),
  createBufferSource:()=>({connect:g=>g,start(){plays++},stop(){stops++}})}
 ${part('function wakeAudio','function restoreAudio')}
 ${part('let discoveryBuffer','const victory=')}
 prepareDiscovery()
 assert.equal(resumed,1)
 playDiscovery()
 stopDiscovery()
 await discoveryBuffer
 assert.equal(plays,0)
 playDiscovery()
 await discoveryBuffer
 assert.equal(plays,1)
 stopDiscovery()
 assert.equal(stops,1)
})()
`)(assert)
console.log('Interrupted audio, effects-muted chest music and early open passed')
const statsEnabled=new Function('window',part('const localStats=', 'const fps=')+'return localStats')
for(const hostname of ['localhost','127.0.0.1','[::1]'])assert(statsEnabled({location:{hostname}}))
assert(!statsEnabled({location:{hostname:'play-reef-count.resolutebook32.chatgpt.site'}}))

// Simulate returning from screen lock, including late interruptions and a frozen clock.
await new Function('assert',`
return (async()=>{
 const document={hidden:false},window={AudioContext:true}
 let playing=true,enabled=true,mode='count',celebrating=false,endingTrack=false
 let retries=0,check,effectsBus
 const setTimeout=fn=>{check=fn},clearTimeout=()=>{check=null}
 const track=()=>({paused:true,pause(){this.paused=true},async play(){this.paused=false}})
 const music=track(),approach=track(),victory=track(),discovery=track(),unlock={hidden:true}
 const startMusic=()=>{if(music.paused)music.play()}
 let ctx={state:'running',currentTime:4,async suspend(){this.state='suspended'},
  async resume(){retries++;this.state='running'}}
 ${part('function wakeAudio',"document.addEventListener('pointerdown'")}
 music.play()
 document.hidden=true
 pauseForLock()
 assert(music.paused&&ctx.state==='suspended')
 checkAfterUnlock()
 assert.equal(retries,0)
 document.hidden=false
 checkAfterUnlock()
 assert(!music.paused&&ctx.state==='running')
 ctx.state='interrupted'
 check()
 assert.equal(retries,2)
 checkAfterUnlock()
 check()
 await Promise.resolve()
 assert.equal(ctx.state,'running')
 assert.equal(retries,3)
 ctx.state='interrupted'
 gestureAudio()
 assert.equal(retries,4)
 pauseForLock()
 playing=enabled=false
 checkAfterUnlock()
 gestureAudio()
 assert(music.paused&&ctx.state==='suspended')
 playing=celebrating=endingTrack=true
 victory.play()
 pauseForLock()
 checkAfterUnlock()
 assert(music.paused&&!victory.paused)
})()
`)(assert)
console.log('Screen lock, delayed interruption, stalled clock, mute and victory resume passed')
