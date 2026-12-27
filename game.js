import * as T from 'three'
import {habitat,direction,shafts} from './ocean.js'
const $=s=>document.querySelector(s), {sin,cos,PI,random}=Math
// At z=0 the vertical field spans ten world units. Screen-space swim
// coordinates are unprojected at each fish's depth before rendering.
const scene=new T.Scene(),camera=new T.PerspectiveCamera(2*Math.atan(.25)*180/PI,1,16,60)
camera.position.z=20
const renderer=createRenderer()
function createRenderer(){
 const canvas=document.createElement('canvas')
 const context=canvas.getContext('webgl2',{antialias:true,alpha:false})
 if(!context){
  const msg=document.createElement('p')
  msg.textContent='Reef Count needs WebGL 2. Open it in a browser with graphics acceleration enabled.'
  document.body.replaceChildren(msg)
  throw new Error('WebGL 2 unavailable')
 }
 return new T.WebGLRenderer({canvas,context,antialias:true})
}
document.body.append(renderer.domElement)
const reef=habitat(scene,renderer),wake=[]
const fps=document.createElement('output')
fps.style.cssText='position:fixed;bottom:3px;left:6px;background:#06263ddd;color:white;font:12px monospace;border-radius:6px;padding:3px 7px;pointer-events:none'
fps.setAttribute('aria-live','off')
document.body.append(fps)
let frames=0,since=performance.now()
const waterTime={value:0}
const sun=new T.Vector3(...direction())
function makeFish(){
 const positions=[],indices=[],parts=[]
 function add(x,y,z,id,r=0,ray=0){
  positions.push(x,y,z);parts.push(id,r,ray)
 }
 // Elliptical rings compress toward the nose. The seam shares vertices.
 const profile=[[-1,.028],[-.96,.115],[-.85,.145],[-.75,.19],[-.65,.268],[-.54,.346],[-.39,.426],[-.24,.47],[0,.503],[.18,.508],[.35,.493],[.49,.457],[.64,.399],[.76,.337],[.85,.28],[.93,.213],[.97,.153],[.994,.09],[1.005,.022]]
 const sides=18
 for(let j=0;j<profile.length;j++){
  const [x,r]=profile[j]
  for(let k=0;k<sides;k++){
   const a=k*2*PI/sides
   add(x,cos(a)*r+.018*((x+1)/2)**5,sin(a)*r*.64,0)
   if(j){
    const i=j*sides+k,l=j*sides+(k+1)%sides
    indices.push(i-sides,l-sides,i,i,l-sides,l)
   }
  }
 }
 const end=(profile.length-1)*sides
 for(let k=1;k<sides-1;k++)indices.push(0,k+1,k,end,end+k,end+k+1)
 // Shape each membrane once. The GPU shades the rays and bends the fins.
 function fin(id,origin,outline,rays,edge=.84){
  const curve=new T.CatmullRomCurve3(outline.map(([x,y])=>new T.Vector3(x,y,0)))
  const steps=Math.ceil(rays*.9)
  for(let i=0;i<=steps;i++){
   const tip=curve.getPoint(i/steps)
   for(const f of [.01,.58,1]){
    const x=origin[0]+f*(tip.x-origin[0]),y=origin[1]+f*(tip.y-origin[1])
    const n=positions.length/3
    add(x,y,.03*sin(f*PI),id,f/edge,rays*i/steps)
    if(i&&f!==.01)indices.push(n-4,n-1,n,n-4,n,n-3)
   }
  }
 }
 fin(1,[.13,0],[[.06,-.132],[-.33,-.33],[-.55,-.343],[-.66,-.149],[-.66,.16],[-.54,.35],[-.34,.33],[.05,.13]],20,.82)
 fin(4,[.16,.25],[[.41,.34],[.31,.628],[.09,.695],[-.084,.65],[-.205,.46],[-.28,.35]],12,.9)
 fin(4,[-.48,.21],[[-.24,.34],[-.43,.49],[-.63,.48],[-.79,.37],[-.77,.17],[-.66,.12]],15)
 fin(4,[-.46,-.19],[[-.69,-.11],[-.75,-.32],[-.61,-.53],[-.36,-.54],[-.18,-.32]],13)
 fin(2,[0,0],[[.01,-.04],[-.225,-.29],[-.41,-.239],[-.463,-.02],[-.394,.153],[-.22,.18],[.015,.028]],15)
 fin(-2,[0,0],[[.01,-.04],[-.225,-.29],[-.41,-.239],[-.463,-.02],[-.394,.153],[-.22,.18],[.015,.028]],15)
 fin(3,[.04,.06],[[-.24,.02],[-.26,-.15],[-.16,-.298],[-.025,-.276],[.109,-.078],[.105,.06]],10,.82)
 fin(-3,[.04,.06],[[-.24,.02],[-.26,-.15],[-.16,-.298],[-.025,-.276],[.109,-.078],[.105,.06]],10,.82)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('part',new T.Float32BufferAttribute(parts,3))
 g.setAttribute('beat',new T.InstancedBufferAttribute(new Float32Array(10),1))
 g.setIndex(indices);g.computeVertexNormals()
 g.setAttribute('bend',new T.InstancedBufferAttribute(new Float32Array(10),1))
 const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{sun:{value:sun},time:waterTime},
 vertexShader:`
 attribute vec3 part;attribute float beat,bend;
 varying vec4 clip;varying vec3 n,p,fin;varying float haze;
 void main(){
  vec3 q=position,N=normal;fin=part;
  float angle=0.;
  if(part.x==1.)angle=.63*sin(beat-.85);
  if(abs(part.x)==2.)angle=sign(part.x)*(.42+.27*cos(beat));
  mat2 turn=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
  q.xz=turn*q.xz;N.xz=turn*N.xz;
  if(part.x==1.)q.x-=.88;
  if(abs(part.x)==2.)q+=vec3(.30,-.068,.328*sign(part.x));
  if(abs(part.x)==3.)q+=vec3(.30,-.31,.116*sign(part.x));
  p=q;
  // Bend around the spine, keeping markings in the undeformed coordinates.
  float curve=bend*q.x;
  float mid=.5*curve;
  q.xz=mat2(cos(mid),-sin(mid),sin(mid),cos(mid))*q.xz;
  N.xz=mat2(cos(curve),-sin(curve),sin(curve),cos(curve))*N.xz;
  n=normalMatrix*mat3(instanceMatrix)*N;
  haze=clamp(-instanceMatrix[3].z/8.,0.,1.);
  clip=gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(q,1.);
 }`,
 fragmentShader:shafts+`
 uniform vec3 sun;uniform float time;
 varying vec4 clip;varying vec3 n,p,fin;varying float haze;
 void main(){
  vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
  vec3 c=vec3(1.,.19,.006);
  if(abs(fin.x)<.5){
   float stripe=min(min(abs(p.x-.48+.085*p.y-.89*p.y*p.y)-.102,abs(p.x+.238-.107*exp(-26.*p.y*p.y))-.132),abs(p.x+.824)-.092);
   float aa=clamp(fwidth(stripe)*.55,.002,.022);
   c=mix(vec3(.015,.012,.029),c,smoothstep(.032-aa,.032+aa,stripe));
   c=mix(c,vec3(.92,.96,1.),1.-smoothstep(-aa,aa,stripe));
   vec2 eye=p.xy-vec2(.738,.126);
   float r=length(eye),e=clamp(fwidth(r)*.5,.003,.02);
   c=mix(c,vec3(.43,.096,.009),1.-smoothstep(.082-e,.082+e,r));
   c=mix(c,vec3(.006,.005,.016),1.-smoothstep(.057-e,.057+e,r));
   c+=vec3(1.)*(1.-smoothstep(.009,.024,length(eye-vec2(.017,.023))));
   float lip=abs(p.y-.003-.105*(p.x-.99));
   c=mix(c,vec3(.19,.02,.005),smoothstep(.918,.963,p.x)*(1.-smoothstep(.004,.016,lip)));
  }else{
   float rib=.91+.09*cos(fin.z*6.283);
   c=mix(vec3(.96,.205,.012)*rib,vec3(.016,.012,.027),smoothstep(.975,1.025,fin.y));
  }
  float d=dot(N,sun);
  c*=vec3(.98,1.,1.1)*(.72+.51*max(d,0.))*(.92+.08*sin(p.x*4.+time*1.9+p.y*2.));
  c*=mix(vec3(.52,.41,.66),vec3(.96,.94,1.),smoothstep(-.08,-.05,d));
  c+=vec3(.14,.12,.06)*smoothstep(.76,.8,d)+vec3(.06,.16,.21)*pow(max(0.,1.-abs(N.z)),3.);
  float lit=sunlight(.5+.5*clip.xy/clip.w)*smoothstep(-.15,.8,d);
  c+=lit*(c*vec3(.46,.54,.34)+vec3(.105,.069,.021));
  gl_FragColor=vec4(mix(c,vec3(.014,.33,.48),.086*haze),1.);
  #include <colorspace_fragment>
 }`})
 const fish=new T.InstancedMesh(g,material,10)
 fish.frustumCulled=false
 fish.instanceMatrix.setUsage(T.DynamicDrawUsage)
 return fish
}
const fish=makeFish()
scene.add(fish)
fish.material.uniforms.beams={value:reef.beams}
// One short glint per crossing, attached to the moving shoulder.
const glints=new T.BufferGeometry()
const anchors=new T.BufferAttribute(new Float32Array(30),3)
const pulses=new T.BufferAttribute(new Float32Array(10),1)
glints.setAttribute('position',anchors)
glints.setAttribute('pulse',pulses)
const stars=new T.Points(glints,new T.ShaderMaterial({
 transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
 vertexShader:`attribute float pulse;varying float a;
 void main(){a=pulse;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 gl_PointSize=1.+a*33.;}`,
 fragmentShader:`varying float a;
 void main(){
  vec2 p=abs(gl_PointCoord*2.-1.);
  float r=length(p);
  float star=1.-smoothstep(.76,1.,r+13.*p.x*p.y);
  gl_FragColor=vec4(1.,.96,.77,a*(star+.46*exp(-5.*r*r)));
 }`
}))
stars.frustumCulled=false;stars.renderOrder=3;scene.add(stars)
const shoulder=new T.Vector3(),screen=new T.Vector3()
let nextGlint=0
function glint(f,t){
 shoulder.set(.42,.36,0).applyMatrix4(f.root.matrix)
 screen.copy(shoulder).project(camera)
 const x=.5+.5*screen.x,y=.5-.5*screen.y
 const inside=reef.beams.some(b=>Math.abs(x-b.x-y*b.y)<.53*b.z*(.72+.62*y))
 if(inside&&!f.inBeam&&t>nextGlint&&t-started*.001>.45){
  f.flash=t;nextGlint=t+.86
 }
 f.inBeam=inside
 const age=(t-(f.flash??-1))/.3
 if(inside&&age>=0&&age<1){
  anchors.setXYZ(glints.drawRange.count,shoulder.x,shoulder.y,shoulder.z)
  pulses.setX(glints.drawRange.count++,sin(PI*age)*Math.min(1,renderer.domElement.height/1000))
 }
}
const school=Array.from({length:10},()=>({root:new T.Object3D()}))
let count=0,score=0,miss,done,bag=[],timer,started=0
function places(width,height,upper,lower,total){
 const unit=height/10,span=width*.92/unit,H=(lower-upper)/unit
 let best=0,rows=1
 for(let r=1;r<=total;r++){
 const fit=Math.min(span/Math.ceil(total/r)/4.35,H/r/1.98)
 if(fit>best){rows=r;best=fit}
 }
 const size=Math.min(best*.83,.58,62/unit,width*.082/unit),dy=H/rows
 const result=[]
 for(let row=0;row<rows;row++){
 const n=Math.ceil((total-result.length)/(rows-row)),dx=span/n
 for(let j=0;j<n;j++){
 // One scale and one mesh. Depth alone determines apparent size.
 const z=-7*((result.length*.61803399+.08)%1)
 // Extend only the ends facing another fish. Keep the outer screen clearance.
 const left=dx*(j-n/2)+(j===0?1.77:1.25)*size
 const right=dx*(j+1-n/2)-(j===n-1?1.77:1.25)*size
 result.push({size,z,upper:5-upper/unit,lower:5-lower/unit,
  x:(left+right)/2,y:5-upper/unit-dy*(row+.5),range:(right-left)/2})
 }
 }
 return result
}
function project(width,height){
 camera.aspect=width/height;camera.updateProjectionMatrix();camera.updateMatrixWorld()
}
function layout(){
 project(innerWidth,innerHeight)
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight)
 reef.resize(innerWidth,innerHeight)
 const upper=Math.max($('header').getBoundingClientRect().bottom+8,innerHeight*.15)
 const lower=Math.min($('footer').getBoundingClientRect().top-8,innerHeight*.78)
 const slots=places(innerWidth,innerHeight,upper,innerWidth<innerHeight?Math.min(lower,Math.max(upper+100,innerHeight*.57)):lower,count)
 wake.length=0
 for(let i=0;i<count;i++){
  Object.assign(school[i],slots[i],{
   lower:5-10*lower/innerHeight,trip:null,phase:i*4.31+.32,
   speed:Math.PI/(9.5+3.2*((i*.618)%1)),
   forward:new T.Vector3(),bend:0,beat:i*7
  })
  const f=school[i],t=performance.now()*.001
  f.root.position.copy(patrol(f,t))
  f.forward.copy(patrol(f,t+.01)).sub(f.root.position).normalize()
  f.root.rotation.set(0,Math.atan2(-f.forward.z,f.forward.x),0,'YZX')
 }
}
window.onresize=layout
// A slot is an anchor, not a fish identity. A closed oval in X/Z gives
// each turn a swimming radius even where horizontal screen speed is zero.
function lane(f){
 // Reserve most of the lane for swimming broadside, even in a crowded row.
 const r=Math.min(.65*f.size,.32*f.range)
 const turn=1.16*f.speed/Math.PI
 return {r,straight:f.range-r,turn,run:(1-turn)/2}
}
function patrol(f,t){
 const {r,straight,turn,run}=lane(f)
 const phase=f.phase+t*f.speed
 const leg=Math.floor(phase/Math.PI)
 const sign=leg%2===0?1:-1
 const u=phase/Math.PI-leg
 let x,z
 if(u<run){x=straight*u/run;z=r}
 else if(u>1-run){x=straight*(1-u)/run;z=-r}
 else{
  // Blend the straight-line speed into a short, rounded U-turn.
  const v=(u-run)/turn
  const slope=Math.min(1,straight*turn/(run*Math.PI*r))
  const angle=Math.PI*v*(slope+(1-slope)*v*(3-2*v))
  x=straight+r*sin(angle);z=r*cos(angle)
 }
 return new T.Vector3(f.x+sign*x,f.y+f.size*(.055*sign*z/r+.036*sin(phase*2)),f.z+sign*z)
}
function joinPhase(f,corner,arrival){
 // Enter on the closest part of the straight, already facing into the lane.
 const {straight,run}=lane(f)
 const offset=T.MathUtils.clamp((corner.x-f.x)/straight,-1,1)
 const phase=(offset>0?Math.PI:0)-Math.abs(offset)*run*Math.PI
 return phase-f.speed*arrival
}
function slot(f){return {x:f.x,y:f.y,range:f.range}}
function distance(a,b){return Math.hypot(b.x-a.x,b.y-a.y)}
function assignDestination(hit,group,corner){
 const target=group.reduce((a,b)=>distance(corner,a)<=distance(corner,b)?a:b)
 if(target===hit)return [hit]
 // Move the vacancy towards the destination using nearby fish along
 // the route. Each assignment consumes one slot and frees exactly one.
 const chain=[hit]
 let last=hit
 while(last!==target){
  let next=target
  const remaining=distance(last,target)
  for(const f of group){
   if(distance(f,target)>=remaining||distance(last,f)>=distance(last,next))continue
   if(distance(last,f)+distance(f,target)<=remaining*1.24)next=f
  }
  chain.push(next);last=next
 }
 const destination=slot(target)
 for(let i=chain.length-1;i>0;i--)Object.assign(chain[i],slot(chain[i-1]))
 Object.assign(hit,destination)
 return chain
}
function escapeCorner(f){
 const start=f.root.position.clone()
 const side=5*innerWidth/innerHeight
 const radius=f.size*20/(20-start.z)
 const xLimit=side-1.94*radius
 const upper=f.upper-1.85*radius,lower=f.lower+1.85*radius
 return new T.Vector3(start.x>0?-xLimit:xLimit,start.y>(upper+lower)*.5?lower:upper,f.z)
}
function plan(f,t,cornerPoint){
 const dart=!!cornerPoint
 const start=f.root.position.clone()
 const side=5*innerWidth/innerHeight
 const radius=f.size*20/(20-start.z)
 const target=cornerPoint??new T.Vector3(f.x,f.y,f.z)
 // Use a shared tangent on both sides of the corner. The fish banks
 // through it in depth instead of stopping to rotate at the waypoint.
 const outward=target.clone().sub(start).normalize()
 const tangent=new T.Vector3(-outward.y*.23,outward.x*.23,start.z< -3?1:-1).normalize()
 const corner=tangent.multiplyScalar(.92*f.size)
 const split=dart?.87:0
 const duration=dart?split+Math.min(1.45,.64+.21*distance(target,f)):Math.min(2.05,1.1+.13*distance(start,f))
 if(dart)f.phase=joinPhase(f,target,t+duration)
 const end=patrol(f,t+duration)
 const arrival=patrol(f,t+duration+.01).sub(end).multiplyScalar((duration-split)/.03)
 const lead=f.forward.clone().multiplyScalar(1.12*f.size)
 const control=start.clone().add(lead)
 // When reversing, lead into the diagonal on an arc rather than
 // doubling back over the incoming tangent.
 if(f.forward.dot(outward)<-.15)control.z+=Math.sign(-start.z-.4)*1.55*f.size
 // Keep outward pointing handles inside the water when tapping mid-turn.
 control.x=T.MathUtils.clamp(control.x,-side+1.8*radius,side-1.8*radius)
 control.y=T.MathUtils.clamp(control.y,f.lower+1.07*radius,f.upper-1.07*radius)
 const outbound=dart?new T.CubicBezierCurve3(start,control,target.clone().sub(corner),target):null
 const entry=dart?target.clone().addScaledVector(corner,(duration-split)/split):control
 // Give a fish changing rows some clearance from its neighbours.
 if(!dart)entry.z+=f.size*(f.z< -3?1:-1)
 const inbound=new T.CubicBezierCurve3(dart?target:start,entry,end.clone().sub(arrival),end)
 f.trip={t,split,duration,outbound,inbound,nextPuff:.1}
}
function pointAt(f,t){
 const m=f.trip
 if(!m||t>=m.t+m.duration)return patrol(f,t)
 const age=Math.max(0,t-m.t)
 if(age<m.split)return m.outbound.getPoint(age/m.split)
 return m.inbound.getPoint((age-m.split)/(m.duration-m.split))
}
function swim(f,t,dt){
 const m=f.trip,age=m?t-m.t:Infinity
 if(m&&age>=m.duration)f.trip=null
 const p=f.root.position
 p.copy(pointAt(f,t))
 // Look ahead along the curve. The snout anticipates the heading,
 // while the trunk eases into the turn and the tail trails behind.
 const path=pointAt(f,t+.06).sub(pointAt(f,t-.045)).normalize()
 const ahead=pointAt(f,t+.24).sub(pointAt(f,t+.06)).normalize()
 const desired=Math.atan2(-path.z,path.x)
 const wrap=a=>Math.atan2(sin(a),cos(a))
 const yaw=f.root.rotation.y+wrap(desired-f.root.rotation.y)*(1-Math.exp(-dt*19))
 const slope=Math.atan2(path.y,Math.hypot(path.x,path.z))
 const pitch=f.trip?slope:.05*Math.tanh(13*slope)
 f.root.rotation.set(.04*sin(t*2+f.phase),yaw,T.MathUtils.lerp(f.root.rotation.z,pitch,1-Math.exp(-dt*17)),'YZX')
 f.forward.copy(path)
 const bend=T.MathUtils.clamp(wrap(Math.atan2(-ahead.z,ahead.x)-yaw)*.55,-.72,.72)
 f.bend=T.MathUtils.lerp(f.bend,bend,1-Math.exp(-dt*14))
 if(m&&age>=m.nextPuff&&age<m.split){
  m.nextPuff=age+.039
  const offset=1.29*f.size*20/(20-p.z)
  wake.push({x:p.x-path.x*offset,y:p.y-path.y*offset+f.size*(random()-.5)*.32,
   t,r:.004+random()*.007,speed:.38+.55*random()})
 }
 f.beat+=dt*(6+(m&&m.outbound?18*Math.exp(-age*2.7):m?3:0))
}
window.addEventListener('pointerdown',event=>{
 if(event.target.closest('button,header,footer'))return
 const x=(event.clientX-innerWidth*.5)*10/innerHeight,y=5-event.clientY*10/innerHeight
 const group=school.slice(0,count)
 const hit=group.slice().sort((a,b)=>b.root.position.z-a.root.position.z).find(f=>{
  const p=f.root.position,k=f.size*20/(20-p.z)
  const minRadius=22*10/innerHeight
  return ((x-p.x)/Math.max(minRadius,k*1.51+.09))**2+((y-p.y)/Math.max(minRadius,k*.64+.09))**2<=1
 })
 if(!hit)return
 const t=performance.now()*.001
 const corner=escapeCorner(hit)
 for(const f of assignDestination(hit,group,corner))plan(f,t,f===hit?corner:null)
 dartSound(hit.z)
})
let previous=0
function animate(ms){
 const dt=Math.max(0,Math.min(.08,(ms-previous)*.001));previous=ms
 let t=ms*.001;waterTime.value=t;reef.draw(t,wake)
 glints.setDrawRange(0,0)
 school.slice(0,count).forEach((f,i)=>{
 const {root,size}=f
 swim(f,t,dt)
 root.scale.setScalar(size*Math.min(1,Math.max(.1,(ms-started)/390+.15)))
 root.updateMatrix()
 // Unproject the centre only. The mesh itself is never scaled by depth.
 const depthFactor=(20-root.position.z)/20
 root.matrix.elements[12]*=depthFactor
 root.matrix.elements[13]*=depthFactor
 glint(f,t)
 fish.setMatrixAt(i,root.matrix)
 fish.geometry.attributes.beat.setX(i,f.beat)
 fish.geometry.attributes.bend.setX(i,f.bend)
 })
 fish.count=count;fish.instanceMatrix.needsUpdate=true;fish.geometry.attributes.beat.needsUpdate=true;fish.geometry.attributes.bend.needsUpdate=true
 if(glints.drawRange.count)anchors.needsUpdate=pulses.needsUpdate=true
 renderer.render(scene,camera)
 frames++
 const elapsed=ms-since
 if(elapsed>=1000){
  fps.textContent=Math.round(frames*1000/elapsed)+' FPS · WebGL 2'
  frames=0;since=ms
 }
}
const habitats={reef:{score:'tide.mp3'}}
const music=new Audio(habitats.reef.score);music.loop=true;music.volume=.36
function preference(key){
 try{const value=localStorage.getItem('reef.'+key);return value===null?key==='sound':value==='true'}catch{return key==='sound'}
}
function reflect(id,on){
 const button=$('#'+id)
 button.setAttribute('aria-pressed',String(on))
 button.title=button.getAttribute('aria-label')+(on?' on':' off')
 try{localStorage.setItem('reef.'+id,String(on))}catch{}
}
let ctx,enabled=preference('sound'),playing=preference('music')
function updateSound(){
 reflect('sound',enabled)
 $('#waves').setAttribute('d',enabled?'M15 8Q19 12 15 16M18 5Q25 12 18 19':'M15 9L22 16M22 9L15 16')
}
function startMusic(){
 if(playing&&music.paused)music.play().catch(error=>{
 if(error.name==='NotSupportedError'){playing=false;reflect('music',false)}
 })
}
updateSound();reflect('music',playing)
document.addEventListener('click',event=>{
 if(!event.target.closest('#music'))startMusic()
},true)
$('#music').onclick=()=>{
 playing=!playing;reflect('music',playing)
 if(playing)startMusic();else music.pause()
}
// A filtered rush of water under three short air-pocket chirps.
let waterNoise
function dartSound(z){
 if(!enabled||!window.AudioContext)return
 ctx??=new AudioContext()
 ctx.resume()
 if(!waterNoise){
  waterNoise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.39),ctx.sampleRate)
  const samples=waterNoise.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=random()*2-1
 }
 const t=ctx.currentTime,volume=.98+.03*z
 const rush=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
 rush.buffer=waterNoise
 filter.type='bandpass';filter.Q.value=.85
 filter.frequency.setValueAtTime(420,t)
 filter.frequency.exponentialRampToValueAtTime(1550,t+.073)
 filter.frequency.exponentialRampToValueAtTime(235,t+.36)
 gain.gain.setValueAtTime(0,t)
 gain.gain.linearRampToValueAtTime(.28*volume,t+.049)
 gain.gain.exponentialRampToValueAtTime(.0001,t+.365)
 rush.connect(filter).connect(gain).connect(ctx.destination)
 rush.start(t)
 for(const [offset,pitch,level] of [[0,340,.068],[.082,570,.044],[.185,810,.024]]){
  const at=t+offset,o=ctx.createOscillator(),g=ctx.createGain()
  const hz=pitch*(.93+random()*.14)
  o.frequency.setValueAtTime(hz,at)
  o.frequency.exponentialRampToValueAtTime(hz*1.84,at+.058)
  g.gain.setValueAtTime(0,at)
  g.gain.linearRampToValueAtTime(level*volume,at+.006)
  g.gain.exponentialRampToValueAtTime(.0001,at+.108)
  o.connect(g).connect(ctx.destination)
  o.start(at);o.stop(at+.11)
 }
}
function pop(freq,delay=0){
 if(!enabled)return
 ctx??=new AudioContext();ctx.resume()
 const s=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.setValueAtTime(freq,s);o.frequency.exponentialRampToValueAtTime(freq*1.65,s+.11)
 g.gain.setValueAtTime(.001,s);g.gain.linearRampToValueAtTime(.08,s+.012);g.gain.exponentialRampToValueAtTime(.001,s+.19)
 o.connect(g).connect(ctx.destination);o.start(s);o.stop(s+.21)
}
$('#sound').onclick=()=>{
 enabled=!enabled;updateSound()
 if(enabled)pop(480)
 else ctx?.suspend()
}
const pad=$('#pad'),next=$('#next'),prompt=$('h1')
function round(){
 clearTimeout(timer);done=miss=false;started=performance.now()
 if(!bag.length){
 bag=Array.from({length:10},(_,i)=>i+1)
 for(let i=9;i;i--){let j=Math.floor(random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
 if(bag[9]===count)bag.reverse()
 }
 count=bag.pop()
 next.hidden=true;pad.hidden=false
 for(let b of pad.children)b.disabled=false
 prompt.textContent='How many clownfish?'
 layout()
}
function pick(n,b){
 if(done||b.disabled)return
 if(n!==count){miss=true;b.disabled=true;pop(130);prompt.textContent='Try again!';return}
 done=true;pad.hidden=true;next.hidden=false
 prompt.textContent='Yes! '+count+' clownfish!'
 if(!miss)$('#stars').textContent=++score
 ;[430,620,880].forEach((f,i)=>pop(f,.13*i))
 timer=setTimeout(round,4200)
}
for(let i=1;i<=10;i++){
 let b=document.createElement('button');b.textContent=i;b.onclick=()=>pick(i,b);pad.append(b)
}
next.onclick=round
$('#reset').onclick=()=>{$('#stars').textContent=score=0;bag=[];round()}
window.onkeydown=e=>{
 if(e.repeat)return
 if(/^\d$/.test(e.key))pad.children[(+e.key||10)-1].click()
 if(done&&e.key==='Enter'){e.preventDefault();round()}
}
document.fonts.ready.then(layout);round();renderer.setAnimationLoop(animate)
