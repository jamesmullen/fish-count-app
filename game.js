import {treasure} from './treasure.js'
import {deck,exercise,equationLayout} from './rounds.js'
import {playChomp,prepareChomp} from './chomp.js'
import {greatWhite} from './shark.js'
import {species,buildSpecies} from './school.js'
import {hybridReef} from './hybrid.js'
import reefSource from './reef.glsl'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import modelBytes from './Ocellaris.glb'
import * as T from 'three'
import {direction,shafts} from './ocean.js'
const $=s=>document.querySelector(s), {sin,cos,PI,random}=Math
// At z=0 the vertical field spans ten world units. Screen-space swim
// coordinates are unprojected at each fish's depth before rendering.
const scene=new T.Scene(),camera=new T.PerspectiveCamera(2*Math.atan(.25)*180/PI,1,16,60)
camera.position.z=20
const {scene:ocellaris}=await new GLTFLoader().parseAsync(modelBytes.buffer,'')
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
const [backdrop,atlas]=await Promise.all(['reef.png','school.png'].map(path=>new T.TextureLoader().loadAsync(path)))
atlas.colorSpace=T.SRGBColorSpace
const reef=hybridReef(scene,renderer,reefSource,backdrop),wake=[]
const shark=greatWhite(scene)
const chest=treasure(scene,reefSource)
let celebrating=false
const localStats=['localhost','127.0.0.1','[::1]'].includes(window.location?.hostname)
const fps=localStats?document.createElement('output'):null
if(fps){
 fps.style.cssText='position:fixed;bottom:3px;left:6px;background:#06263ddd;color:white;font:12px monospace;border-radius:6px;padding:3px 7px;pointer-events:none'
 fps.setAttribute('aria-live','off')
 document.body.append(fps)
}
let frames=0,since=0
const waterTime={value:0}
const sun=new T.Vector3(...direction())
function makeFish(){
 // Flatten the approved GLB into body space. Preserve authored fin pivots,
 // hard colour seams and transformed normals without per-material draws.
 const positions=[],normals=[],pigments=[],joints=[],indices=[]
 const body=ocellaris.children[0]
 body.updateMatrixWorld(true)
 const inverse=body.matrixWorld.clone().invert()
 ocellaris.traverse(node=>{
  if(!node.isMesh)return
  const geom=node.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,node.matrixWorld))
  const pivot=node.parent.position,name=node.parent.name
  const joint=name==='Caudal'?1:name.startsWith('Pectoral')?2:name.startsWith('Pelvic')?3:0
  const offset=positions.length/3
  for(const index of geom.index.array)indices.push(offset+index)
  const {position,normal}=geom.attributes
  for(let i=0;i<position.count;i++){
   positions.push(position.getX(i),position.getY(i),position.getZ(i))
   normals.push(normal.getX(i),normal.getY(i),normal.getZ(i))
   const {r,g,b}=node.material.color
   pigments.push(r,g,b)
   joints.push(pivot.x,pivot.z,joint)
  }
  geom.dispose()
 })
 const g=new T.BufferGeometry()
 for(const [name,data] of Object.entries({position:positions,normal:normals,pigment:pigments,joint:joints}))
  g.setAttribute(name,new T.Float32BufferAttribute(data,3))
 g.setIndex(indices)
 g.setAttribute('beat',new T.InstancedBufferAttribute(new Float32Array(20),1))
 g.setAttribute('bend',new T.InstancedBufferAttribute(new Float32Array(20),1))
 const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{tailSwing:{value:.63},sun:{value:sun},time:waterTime},
 vertexShader:`
 varying vec2 mapped;
 uniform float tailSwing;
 attribute vec3 pigment,joint;attribute float beat,bend;
 varying vec4 clip;varying vec3 n,p,albedo;varying float haze;
 void main(){
  mapped=uv;vec3 q=position,N=normal;albedo=pigment;
  float angle=0.;
  if(joint.z==1.)angle=tailSwing*sin(beat-.85);
  if(joint.z==2.)angle=sign(joint.y)*.24*cos(beat);
  if(joint.z==3.)angle=sign(joint.y)*.09*sin(beat-.35);
  mat2 turn=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
  q.xz=joint.xy+turn*(q.xz-joint.xy);
  N.xz=turn*N.xz;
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
 varying vec2 mapped;
 uniform sampler2D markings;
 uniform bool textured,slender;
 uniform vec3 sun;uniform float time;
 varying vec4 clip;varying vec3 n,p,albedo;varying float haze;
 void main(){
  vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
  vec3 base=albedo;
  if(textured){
   vec4 texel=texture2D(markings,mapped);
   if(texel.a<.46) discard;
   base=texel.rgb;
  }
  vec3 c=base;
  float d=dot(N,sun);
  // A soft shadow wraps around the belly, with a little water bounce.
  float sky=smoothstep(-.22,.81,d);
  float back=smoothstep(-.36,.45,p.y);
  float ray=clamp(sunlight(.5+.5*clip.xy/clip.w),0.,1.);
  float light=sky*(.46+.54*back);
  c*=mix(vec3(.125,.158,.215),vec3(.88,.91,.95),light);
  c+=vec3(.006,.028,.043)*pow(1.-min(abs(N.z),1.),3.);
  // Restrict the brightest light to the curved shoulder, away from the fins.
  vec2 offset=(p.xy-vec2(.25,.39))*vec2(2.15,3.6);
  float shoulder=exp(-dot(offset,offset))*smoothstep(.28,.97,d);
  float key=light*(.16+ray);
  c+=key*(base*vec3(.83,.57,.24)+vec3(.13,.059,.009));
  c+=shoulder*(.24+ray*1.38)*vec3(1.,.68,.24)*smoothstep(.06,.52,base.r);
  vec2 underFin=(p.xy-vec2(.1,-.17))*vec2(3.9,7.);
  c*=1.-.38*exp(-dot(underFin,underFin))*(1.-smoothstep(.33,.43,abs(p.z)));
  if(textured){
   // Keep the pattern legible in shadow. Focus overhead light on the
   // round shoulder independently of the hue of the painted markings.
   float heightScale=slender?2.45:1.;
   float facing=smoothstep(.05,.88,d);
   vec2 delta=(vec2(p.x,p.y*heightScale)-vec2(.26,.38))*vec2(1.9,3.55);
   float focus=exp(-dot(delta,delta))*facing;
   float pigmentLight=smoothstep(.015,.28,max(max(base.r,base.g),base.b));
   c=mix(c,base,.085);
   c*=mix(.82,1.24,smoothstep(-.1,.91,d));
   c+=pigmentLight*focus*(.36+.68*ray)*vec3(1.,.84,.56);
  }
  c*=1.-.23*haze;
  gl_FragColor=vec4(mix(c,vec3(.008,.21,.29),.14*haze),1.);
  #include <colorspace_fragment>
 }`})
 const fish=new T.InstancedMesh(g,material,20)
 fish.frustumCulled=false
 fish.instanceMatrix.setUsage(T.DynamicDrawUsage)
 return fish
}
const fish=makeFish()
const original=fish.geometry
let current=null
scene.add(fish)
fish.material.uniforms.beams={value:reef.beams}
// One short glint per crossing, attached to the moving shoulder.
const glints=new T.BufferGeometry()
const anchors=new T.BufferAttribute(new Float32Array(60),3)
const pulses=new T.BufferAttribute(new Float32Array(20),1)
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
const mouth=new T.Vector3(),shoulder=new T.Vector3(),screen=new T.Vector3()
let nextGlint=0
function glint(f,t){
 shoulder.set(.36,f.kind?.name==="barracuda" ? .14 : .38,0).applyMatrix4(f.root.matrix)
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
const school=Array.from({length:20},()=>({root:new T.Object3D()}))
let mode=null,problem=null,answer=0,order=[],resultAt=0
let count=0,score=0,mistakes=0,done,bag=[],timer,started=0
function places(width,height,upper,lower,total,longBody=false){
 const unit=height/10,span=width*.92/unit,H=(lower-upper)/unit
 // Fill two lanes across a phone before starting another row. Wider
 // screens can fit more lanes. Always center the last, partial row.
 const singleLane=longBody&&H/(1.42*total+.63)>=Math.min(span/6.36,1.08,130/unit,width*.19/unit)
 const minColumns=singleLane?1:Math.min(2,total)
 const maxColumns=width<height||singleLane?minColumns:total
 let best=0,columns=minColumns
 for(let c=minColumns;c<=maxColumns;c++){
  const rows=Math.ceil(total/c)
  const fit=longBody?Math.min(span/(c===1?4.65:3.18*c),H/(1.42*rows+.63)):
   Math.min(span/c/4.35,H/rows/1.98)
  if(fit>=best){columns=c;best=fit}
 }
 const rows=Math.ceil(total/columns)
 const size=longBody?Math.min(best,1.08,130/unit,width*.19/unit):
  Math.min(best*.83,.58,62/unit,width*.082/unit)
 const inset=longBody?.315*size:0
 const dy=Math.min((H-2*inset)/rows,size*(longBody?1.42:2.2))
 const result=[]
 for(let row=0;row<rows;row++){
 const n=Math.min(columns,total-result.length),dx=span/n
 for(let j=0;j<n;j++){
 // One scale and one mesh. Depth alone determines apparent size.
 const z=(longBody?-3.2:-7)*((result.length*.61803399+.08)%1)
 // Extend only the ends facing another fish. Keep the outer screen clearance.
 const left=dx*(j-n/2)+(j===0?1.77:.97)*size
 const right=dx*(j+1-n/2)-(j===n-1?1.77:.97)*size
 result.push({size,z,upper:5-upper/unit,lower:5-lower/unit,
  x:(left+right)/2,y:5-(upper+lower)/(2*unit)+dy*((rows-1)/2-row),range:(right-left)/2})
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
 if(celebrating)return
 // Measure after updating the question and the visible number keys. The
 // answer pad can occupy one or two rows, depending on range and orientation.
 const upper=$('header').getBoundingClientRect().bottom+8
 const lower=$('footer').getBoundingClientRect().top-8
 const mixedLong=mode==='mixed'&&[current,secondary,third].some(kind=>kind?.name==='barracuda')
 const longBody=mixedLong||(!problem&&current?.name==='barracuda')
 let slots
 for(const id of ['#equals','#operator','#zeroResult'])$(id).hidden=true
 if(problem){
  const result=done&&mistakes<3?answer:null
  const math=equationLayout(innerWidth,innerHeight,upper,lower,problem,result)
  slots=math.slots
  count=slots.length
  const sign=(id,text,y)=>{
   const el=$(id)
   el.hidden=false;el.textContent=text
   el.setAttribute("data-symbol",text)
   el.style.setProperty('--sign-size',math.signSize+'px')
   el.style.top=y/innerHeight*100+'%';el.style.left='50%'
  }
  if(mistakes<3){
   sign('#operator',problem.sign,math.signY)
   sign('#equals','=',math.equalY)
  }
  if(result===0)sign('#zeroResult','0',math.resultY)
 }else{
  slots=places(innerWidth,innerHeight,upper,lower,count,longBody)
  if(mixedLong){
   // Reserve room for the longest swimmer even after a tap swaps slots.
   // Keep each shorter fish at its usual size and depth for this count.
   const regular=places(innerWidth,innerHeight,upper,lower,count)
   slots.forEach((slot,i)=>{
    const kind=kindAt(i)
    if(kind?.name==='barracuda')return
    slot.size=Math.min(slot.size,regular[i].size)
    slot.z=regular[i].z
   })
  }
 }
 wake.length=0
 for(let i=0;i<count;i++){
  Object.assign(school[i],{hover:false},slots[i],{
   trip:null,phase:i*4.31+.32,
   speed:Math.PI/(9.5+3.2*((i*.618)%1)),
   forward:new T.Vector3(),bend:0,beat:i*7
  })
  const f=school[i],t=performance.now()*.001
  f.poke=null;f.inBeam=false;f.flash=-1
  f.other=mode==='mixed'&&order[i]>=answer
  f.kind=kindAt(i)
  if(f.hover){
   f.root.position.set(f.x,f.y,f.z)
   continue
  }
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
 f.beat+=dt*(f.kind?.rate??1)*(6+(m&&m.outbound?18*Math.exp(-age*2.7):m?3:0))
}
window.addEventListener('pointerdown',event=>{
 if(!count||(done&&mistakes===3)||event.target.closest('button,header,footer,dialog'))return
 const x=(event.clientX-innerWidth*.5)*10/innerHeight,y=5-event.clientY*10/innerHeight
 const group=school.slice(0,count)
 const hit=group.slice().sort((a,b)=>b.root.position.z-a.root.position.z).find(f=>{
  const p=f.root.position,k=f.size*20/(20-p.z)
  const minRadius=22*10/innerHeight
  return ((x-p.x)/Math.max(minRadius,k*1.51+.09))**2+((y-p.y)/Math.max(minRadius,k*.64+.09))**2<=1
 })
 if(!hit)return
 const t=performance.now()*.001
 if(hit.hover){hit.poke=t;dartSound(hit.z);return}
 const corner=escapeCorner(hit)
 for(const f of assignDestination(hit,group,corner))plan(f,t,f===hit?corner:null)
 dartSound(hit.z)
})
let previous=0
function animate(ms){
 const dt=Math.max(0,Math.min(.08,(ms-previous)*.001));previous=ms
 let t=ms*.001;waterTime.value=t;reef.draw(t,wake)
 chest.draw(t,camera.aspect)
 const bite=shark.update(t,camera.aspect,chomp,showLoss)
 glints.setDrawRange(0,0)
 fish.count=otherFish.count=thirdFish.count=0
 school.slice(0,count).forEach((f,i)=>{
 const {root,size}=f
 if(f.hover){
  const wave=t*1.6+f.phase
  const bump=Math.max(0,1-(t-(f.poke??-10))/.4)
  root.position.set(f.x+.055*size*sin(wave),f.y+size*(.075*cos(wave)+.18*sin(PI*bump)),0)
  root.rotation.set(0,(f.direction===1?0:PI)+.08*sin(wave),.032*cos(wave),'YZX')
  f.beat+=dt*(4+10*bump)
 }else swim(f,t,dt)
 const appear=problem&&i>=problem.left+problem.right?resultAt:started
 root.scale.setScalar(size*Math.min(1,Math.max(.1,(ms-appear)/390+.15)))
 if(bite){
  root.position.z=T.MathUtils.lerp(root.position.z,bite.depth,bite.pull)
  // Preserve a compact school until the lips close over the fish.
  const radius=.43*Math.min(camera.aspect,.88)*Math.sqrt((i+.5)/count)
  const spread=radius*bite.pull
  root.position.x=root.position.x*(1-bite.pull)+spread*cos(2.4*i)
  root.position.y=T.MathUtils.lerp(root.position.y,bite.y,bite.pull)+.58*spread*sin(2.4*i)
  root.scale.multiplyScalar(Math.max(.001,bite.scale))
 }
 root.updateMatrix()
 // Unproject the centre only. The mesh itself is never scaled by depth.
 const depthFactor=(20-root.position.z)/20
 root.matrix.elements[12]*=depthFactor
 root.matrix.elements[13]*=depthFactor
 if(!bite)glint(f,t)
 if(!bite&&t>=(f.nextBreath??0)){
  if(f.nextBreath&&!f.trip){
   mouth.set(f.kind?1.1:1.43,-.08,0).applyMatrix4(root.matrix).project(camera)
   reef.bubble(.5+.5*mouth.x,.5+.5*mouth.y,t)
  }
  f.nextBreath=t+2+random()*(4+count)
 }
 const batch=!f.other?fish:threeKinds&&f.kind===third?thirdFish:otherFish
 const index=batch.count++
 batch.setMatrixAt(index,root.matrix)
 batch.geometry.attributes.beat.setX(index,f.beat)
 batch.geometry.attributes.bend.setX(index,f.bend)
 })
 for(const batch of [fish,otherFish,thirdFish]){
  if(bite?.gone)batch.count=0
  batch.visible=batch.count>0
  if(!batch.visible)continue
  batch.instanceMatrix.needsUpdate=true
  batch.geometry.attributes.beat.needsUpdate=true
  batch.geometry.attributes.bend.needsUpdate=true
 }
 if(glints.drawRange.count)anchors.needsUpdate=pulses.needsUpdate=true
 renderer.render(scene,camera)
 if(!fps)return
 if(!since)since=ms
 frames++
 const elapsed=ms-since
 if(elapsed>=1000){
  fps.textContent=Math.round(frames*1000/elapsed)+' FPS'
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
const approach=new Audio('patrol.mp3')
let approaching=false
approach.volume=.48
approach.loop=true
function stopApproach(resume=true){
 if(!approaching)return
 approaching=false
 approach.pause?.()
 approach.currentTime=0
 if(resume)startMusic()
}

function playApproach(){
 approaching=true
 if(!playing)return
 music.pause()
 approach.play().catch(e=>{if(e.name!=="AbortError"&&e.name!=="NotAllowedError")stopApproach()})
}
let endingTrack=false,lossBuffer,lossSource
function prepareLoss(){
 if(!playing||!window.AudioContext)return
 ctx??=new AudioContext()
 ctx.resume()
 lossBuffer??=fetch('game-over.mp3').then(r=>r.arrayBuffer())
  .then(data=>ctx.decodeAudioData(data)).catch(()=>{lossBuffer=null})
}
function showLoss(){
 stopApproach(false)
 over.showModal()
 if(!playing||!lossBuffer)return
 endingTrack=true
 music.pause()
 lossBuffer.then(buffer=>{
  if(!endingTrack||!playing||!buffer)return
  lossSource=ctx.createBufferSource()
  lossSource.buffer=buffer
  const gain=ctx.createGain()
  gain.gain.value=.55
  lossSource.connect(gain).connect(ctx.destination)
  lossSource.start()
 })
}
function resumeReef(){
 if(!endingTrack)return
 endingTrack=false
 lossSource?.stop()
 lossSource=null
 startMusic()
}
function startMusic(){
 if(endingTrack||globalThis.document?.hidden)return
 if(approaching){if(playing&&approach.paused)playApproach();return}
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
 if(playing){prepareDiscovery();startMusic()}else {pausedTrack=null;approach.pause();music.pause();stopDiscovery();victory.pause()}
}
// A filtered rush of water under three short air-pocket chirps.
let effectsBus
function effectsOutput(){
 if(!effectsBus){
  effectsBus=ctx.createGain()
  effectsBus.connect(ctx.destination)
 }
 return effectsBus
}
function wakeAudio(){
 if(!window.AudioContext||(!playing&&!enabled)||document.hidden)return
 if(ctx?.state==='closed'){
  effectsBus=null
  ctx=null
 }
 ctx??=new AudioContext()
 if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})
}
let recoveryTimer,pausedTrack,returning=false
function pauseForLock(){
 clearTimeout(recoveryTimer)
 returning=true
 for(const track of [music,approach,victory,discovery]){
  if(!track.paused&&!track.ended){
   pausedTrack=track
   track.pause()
  }
 }
 if(ctx?.state==='running')ctx.suspend().catch(()=>{})
}
function restoreAudio(){
 if(document.hidden)return
 if(ctx)wakeAudio()
 if(!playing){pausedTrack=null;return}
 if(!endingTrack){
  if(mode||pausedTrack)startMusic()
  pausedTrack=null
  return
 }
 // One-shot tracks must only resume if interrupted on the same screen.
 const track=pausedTrack
 if(!celebrating||track!==(unlock.hidden?victory:discovery)||track.ended){
  pausedTrack=null
  return
 }
 track.play().then(()=>{if(pausedTrack===track)pausedTrack=null}).catch(()=>{})
}
function checkAfterUnlock(){
 if(document.hidden)return
 restoreAudio()
 clearTimeout(recoveryTimer)
 const audio=ctx,clock=audio?.currentTime
 recoveryTimer=setTimeout(()=>{
  if(document.hidden)return
  // Some interruptions leave a running context whose clock no longer advances.
  if(audio&&ctx===audio&&audio.state==='running'&&audio.currentTime===clock&&(enabled||playing)){
   audio.suspend().then(()=>{if(ctx===audio&&!document.hidden)wakeAudio()}).catch(()=>{})
  }
  restoreAudio()
 },500)
}
function gestureAudio(){
 if(document.hidden)return
 wakeAudio()
 if(returning||pausedTrack){
  returning=false
  restoreAudio()
 }
}
document.addEventListener('pointerdown',gestureAudio,true)
document.addEventListener('pointerup',gestureAudio,true)
document.addEventListener('keydown',gestureAudio,true)
document.addEventListener('visibilitychange',()=>document.hidden?pauseForLock():checkAfterUnlock())
window.addEventListener('pagehide',pauseForLock)
window.addEventListener('pageshow',checkAfterUnlock)
window.addEventListener('focus',checkAfterUnlock)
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
 rush.connect(filter).connect(gain).connect(effectsOutput())
 rush.start(t)
 for(const [offset,pitch,level] of [[0,340,.068],[.082,570,.044],[.185,810,.024]]){
  const at=t+offset,o=ctx.createOscillator(),g=ctx.createGain()
  const hz=pitch*(.93+random()*.14)
  o.frequency.setValueAtTime(hz,at)
  o.frequency.exponentialRampToValueAtTime(hz*1.84,at+.058)
  g.gain.setValueAtTime(0,at)
  g.gain.linearRampToValueAtTime(level*volume,at+.006)
  g.gain.exponentialRampToValueAtTime(.0001,at+.108)
  o.connect(g).connect(effectsOutput())
  o.start(at);o.stop(at+.11)
 }
}
function chomp(){
 if(!enabled||!window.AudioContext)return
 ctx??=new AudioContext()
 ctx.resume()
 playChomp(ctx,effectsOutput())
}
let missBuffer
function prepareMiss(){
 if(!enabled||!window.AudioContext)return
 ctx??=new AudioContext()
 ctx.resume()
 missBuffer??=fetch('miss.mp3').then(r=>r.arrayBuffer()).then(data=>ctx.decodeAudioData(data)).catch(()=>{missBuffer=null})
}
function mistakeSound(){
 if(!enabled||!window.AudioContext)return
 ctx??=new AudioContext()
 ctx.resume()
 prepareMiss()
 const question=started
 missBuffer.then(buffer=>{
  if(!buffer||!enabled||question!==started||!mode)return
  const sound=ctx.createBufferSource(),gain=ctx.createGain()
  sound.buffer=buffer
  gain.gain.value=.7
  sound.connect(gain).connect(effectsOutput())
  sound.start()
 })
}
function pop(freq,delay=0){
 if(!enabled||!window.AudioContext)return
 ctx??=new AudioContext();ctx.resume()
 const s=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.setValueAtTime(freq,s);o.frequency.exponentialRampToValueAtTime(freq*1.65,s+.11)
 g.gain.setValueAtTime(.001,s);g.gain.linearRampToValueAtTime(.08,s+.012);g.gain.exponentialRampToValueAtTime(.001,s+.19)
 o.connect(g).connect(effectsOutput());o.start(s);o.stop(s+.21)
}
$('#sound').onclick=()=>{
 enabled=!enabled;if(!enabled)sparkleBus?.disconnect();updateSound()
 if(enabled){prepareMiss();pop(480)}
 else if(effectsBus){effectsBus.disconnect();effectsBus=null}
}
const pad=$('#pad'),next=$('#next'),prompt=$('h1')
const over=$('#over')
const meshes=species.map((_,i)=>buildSpecies(i))
const uniforms=fish.material.uniforms
uniforms.markings={value:atlas}
uniforms.textured={value:false}
uniforms.slender={value:false}
function extraBatch(){
const otherMaterial=fish.material.clone()
otherMaterial.uniforms={...uniforms,textured:{value:false},slender:{value:false},tailSwing:{value:.63}}
const otherFish=new T.InstancedMesh(original,otherMaterial,20)
otherFish.frustumCulled=false
otherFish.instanceMatrix.setUsage(T.DynamicDrawUsage)
scene.add(otherFish)
 return otherFish
}
const otherFish=extraBatch(),thirdFish=extraBatch()
let third=null,threeKinds=false
function kindAt(i){
 if(mode!=="mixed"||order[i]<answer)return current
 return threeKinds&&(order[i]-answer)%2?third:secondary
}
let previousKind=-1,kinds=[],secondary=null
function configure(batch,k){
 const entry=species[k]??null,u=batch.material.uniforms
 batch.geometry=meshes[k]??original
 u.textured.value=!!entry
 u.slender.value=entry?.name==='barracuda'
 u.tailSwing.value=entry?.tail??.63
 return entry
}
function chooseSpecies(){
 if(!kinds.length)kinds=deck(0,species.length,previousKind)
 previousKind=kinds.pop()
 current=configure(fish,previousKind)
 if(mode==='mixed'){
  const k=(previousKind+1+Math.floor(random()*species.length))%(species.length+1)
  secondary=configure(otherFish,k)
  third=null
  threeKinds=random()<.4
  if(threeKinds){
   const choices=Array.from({length:species.length+1},(_,i)=>i).filter(i=>i!==k&&i!==previousKind)
   third=configure(thirdFish,choices[Math.floor(random()*choices.length)])
  }
 }
}
const answerRanges={
 count:[1,10],small:[1,5],large:[5,10],add:[2,5],subtract:[0,4]
}
let bounds,completed,goal
const guide=$('#scoreGuide')
$('#scoreHelp').onclick=()=>{
 clearTimeout(timer)
 $('#guideProgress').textContent=completed+'/'+goal+' means you’ve solved '+completed+' out of '+goal+' questions.'
 guide.showModal()
}
$('#closeGuide').onclick=()=>guide.close()
guide.onclose=()=>{
 if(done&&!next.hidden&&mode&&!over.open)timer=setTimeout(advance,4200)
}
function showProgress(){
 $('#completed').textContent=completed+'/'+goal
 $('#progress').setAttribute('aria-label',completed+' of '+goal+' questions completed')
}
const discovery=new Audio("discovery.mp3")
discovery.volume=.5
let discoveryBuffer,discoverySource,discoveryId=0
function prepareDiscovery(){
 if(!playing||!window.AudioContext)return
 wakeAudio()
 if(!ctx)return
 discoveryBuffer??=fetch('discovery.mp3').then(r=>r.arrayBuffer())
  .then(bytes=>ctx.decodeAudioData(bytes)).catch(()=>{discoveryBuffer=null})
}
function playDiscovery(){
 if(!playing)return
 prepareDiscovery()
 const id=++discoveryId
 if(!discoveryBuffer){discovery.play().catch(()=>{});return}
 discoveryBuffer.then(buffer=>{
  if(id!==discoveryId||!celebrating||!playing||unlock.hidden)return
  if(!buffer){discovery.play().catch(()=>{});return}
  discoverySource=ctx.createBufferSource()
  discoverySource.buffer=buffer
  const gain=ctx.createGain()
  gain.gain.value=.5
  discoverySource.connect(gain).connect(ctx.destination)
  discoverySource.start()
 })
}
function stopDiscovery(){
 discoveryId++
 discoverySource?.stop()
 discoverySource=null
 discovery.pause?.()
 discovery.currentTime=0
}
const victory=new Audio('victory.mp3?v=3')
victory.volume=.56
let starBus
function showWinStars(){
 const row=$('#winStars')
 row.setAttribute('aria-label',score+' of '+goal+' stars earned')
 const shape='M12 1 15.3 8 23 9 17.4 14.5 18.7 22 12 18.4 5.3 22 6.6 14.5 1 9 8.7 8Z'
 const delay=i=>.25+i*.23
 row.innerHTML=Array.from({length:goal},(_,i)=>
  `<svg aria-hidden="true" viewBox="0 0 24 24" style="--wait:${delay(i)}s">
   <path d="${shape}" fill="#073e69" fill-opacity=".56" stroke="#c9fff6" stroke-opacity=".66"/>
   ${i<score?`<g class="earned"><path d="${shape}" fill="url(#winGold)" stroke="#fff1a4"/>
   <path d="M12 2.3 12 12 8.9 8.5ZM12 12 21.6 9.5 17 14.2ZM12 12 6 21 7.1 14.2Z" fill="#fff9bc" opacity=".48"/></g>`:''}
  </svg>`).join('')
 if(!score||!enabled||!window.AudioContext)return
 ctx??=new AudioContext()
 ctx.resume()
 starBus=ctx.createGain()
 starBus.connect(effectsOutput())
 // Pair each star's arrival with a short glassy ping and a softer overtone.
 const start=ctx.currentTime
 for(let i=0;i<score;i++){
  const at=start+delay(i)+.13
  for(const partial of [1,2.01]){
   const tone=ctx.createOscillator(),volume=ctx.createGain()
   tone.frequency.value=880*2**(i/6)*partial
   volume.gain.setValueAtTime(0,at)
   volume.gain.linearRampToValueAtTime(partial===1?.075:.015,at+.006)
   volume.gain.exponentialRampToValueAtTime(.0001,at+.36)
   tone.connect(volume).connect(starBus)
   tone.start(at);tone.stop(at+.37)
  }
 }
}
function clearWinStars(){
 starBus?.disconnect()
 starBus=null
 $('#winStars').innerHTML=''
}
let sparkleBus
function sparkleSound(delay){
 if(!enabled||!window.AudioContext)return
 ctx??=new AudioContext()
 ctx.resume()
 sparkleBus=ctx.createGain()
 sparkleBus.connect(effectsOutput())
 const start=ctx.currentTime+delay
 for(const [i,hz] of [1480,2210,1830,3180,2560,3910,2930,4360].entries()){
  const osc=ctx.createOscillator(),env=ctx.createGain(),at=start+i*.093+.024*sin(i*4)
  osc.frequency.value=hz
  env.gain.setValueAtTime(0,at)
  env.gain.linearRampToValueAtTime(.047-i*.003,at+.004)
  env.gain.exponentialRampToValueAtTime(.0001,at+.49)
  osc.connect(env).connect(sparkleBus)
  osc.start(at);osc.stop(at+.5)
 }
}
const unlock=$('#unlock')
unlock.onclick=()=>{
 if(!celebrating||unlock.hidden)return
 unlock.hidden=true
 stopDiscovery()
 sparkleSound(chest.open(performance.now()*.001)+.37)
 $('#result').textContent=goal+' of '+goal+' complete'
 $('#again').hidden=$('#menuReturn').hidden=false
 $('#again').focus()
 if(playing)victory.play().catch(()=>{if(celebrating&&unlock.hidden)pausedTrack=victory})
}
function leaveVictory(){
 if(!celebrating)return
 celebrating=false
 pausedTrack=null
 clearWinStars()
 sparkleBus?.disconnect();sparkleBus=null
 victory.pause?.()
 victory.currentTime=0
 chest.hide()
 over.removeAttribute('data-win')
 unlock.hidden=true
 stopDiscovery()
 $('#again').hidden=$('#menuReturn').hidden=false
}
function advance(){
 if(!done||next.hidden||over.open)return
 if(completed<goal)return round()
 clearTimeout(timer)
 celebrating=true
 count=0
 wake.length=0
 for(const id of ['#equals','#operator','#zeroResult'])$(id).hidden=true
 chest.show(performance.now()*.001)
 endingTrack=true
 music.pause?.()
 playDiscovery()
 over.setAttribute('data-win','')
 $('#again').hidden=$('#menuReturn').hidden=true
 unlock.hidden=false
 $('.crosses').hidden=true
 $('#ending').textContent='You win!'
 $('#result').textContent='Tap the chest to open it'
 over.showModal()
 showWinStars()
 unlock.focus()
}
function round(){
 stopApproach();shark.reset()
 mistakes=0
 clearTimeout(timer);done=false;started=performance.now()
 const [min,max]=bounds
 if(!bag.length)bag=deck(min,max,answer)
 answer=bag.pop()
 problem=exercise(mode,answer)
 count=answer
 if(mode==='mixed'){
  count+=2+Math.floor(random()*3)
  order=deck(0,count-1,-1)
 }
 next.hidden=true;pad.hidden=false
 // Keep 1 as a possible guess for addition, even with two positive operands.
 const first=mode==='add'?1:min
 pad.setAttribute('data-keys',max-first+1)
 for(const b of pad.children){
  b.disabled=false
  b.hidden=+b.textContent<first||+b.textContent>max
 }
 chooseSpecies()
 if(mode==='mixed'){
  prompt.setAttribute('data-target',String(previousKind))
  prompt.style.setProperty('--species',previousKind)
 }else prompt.removeAttribute('data-target')
 prompt.textContent=problem?(mode==='add'?'How many altogether?':'How many are left?'):
  'How many '+(current?.plural??'clownfish')+'?'
 layout()
}
function pick(n,b){
 if(!mode||done||b.disabled||b.hidden)return
 if(n!==answer){
  b.disabled=true
  mistakes++
  mistakeSound()
  if(mistakes===2){
   prepareLoss()
   playApproach()
   shark.warn(performance.now()*.001)
   if(enabled&&ctx)prepareChomp(ctx)
  }
  if(mistakes<3)return
  done=true
  $('.crosses').hidden=false
  $('#ending').textContent='Game over'
  $('#result').textContent='Answer: '+answer+' · '+score+(score===1?' star':' stars')
  $('#operator').hidden=$('#equals').hidden=true
  prepareLoss()
  shark.strike(performance.now()*.001)
  return
 }
 stopApproach();shark.reset()
 done=true;pad.hidden=true;next.hidden=false
 completed++
 showProgress()
 next.textContent=completed===goal?'Finish':'Next →'
 prompt.removeAttribute('data-target')
 if(problem){
  prompt.textContent=problem.left+' '+problem.sign+' '+problem.right+' = '+answer
  resultAt=performance.now()
  layout()
 }else prompt.textContent='Yes! '+answer+' '+(current?(answer===1?current.name:current.plural):'clownfish')+'!'
 if(!mistakes)$('#stars').textContent=++score
 ;[430,620,880].forEach((f,i)=>pop(f,.13*i))
 timer=setTimeout(advance,4200)
}
for(const i of [1,2,3,4,5,6,7,8,9,10,0]){
 let b=document.createElement('button');b.textContent=i;b.onclick=()=>pick(i,b);pad.append(b)
}
next.onclick=advance
let mixedMenu=false
function showRanges(open,mixed=false){
 mixedMenu=mixed
 $('#games').hidden=open
 $('#ranges').hidden=!open
 $('#fullRange').hidden=mixed
 $('#menuPrompt').textContent=!open?'Choose a game':mixed?'Mixed fish · Count one kind':'Choose a counting range'
 if(open)$('#ranges button').focus()
}
$('#chooseCount').onclick=()=>showRanges(true)
$('#chooseMixed').onclick=()=>showRanges(true,true)
$('#back').onclick=()=>{
 const origin=mixedMenu?'#chooseMixed':'#chooseCount'
 showRanges(false)
 $(origin).focus()
}
function selectMode(value){
 leaveVictory()
 clearTimeout(timer)
 bounds=answerRanges[value]
 mode=mixedMenu&&value?'mixed':value
 stopApproach();shark.reset()
 $('#modes').hidden=!!mode
 $('header').hidden=$('footer').hidden=!mode
 if(mode)restart()
 else{
  showRanges(false)
  problem=null;count=0;done=false
  layout()
 }
}
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>selectMode(b.dataset.mode)
$('#home').onclick=()=>selectMode(null)
function restart(){
 prepareDiscovery()
 leaveVictory()
 prepareMiss()
 resumeReef()
 if(over.open)over.close()
 completed=0
 goal=Math.min(5,bounds[1]-bounds[0]+1)
 showProgress()
 $('#stars').textContent=score=0
 bag=[]
 round()
}
$('#menuReturn').onclick=()=>{over.close();resumeReef();selectMode(null)}
over.oncancel=e=>e.preventDefault()
$('#again').onclick=$('#reset').onclick=restart
window.onkeydown=e=>{
 if(!mode||e.repeat||over.open||guide.open||(e.key==='Enter'&&e.target===$('#scoreHelp')))return
 if(/^\d$/.test(e.key))pad.children[(+e.key||(mode==='subtract'?11:10))-1].click()
 if(done&&!next.hidden&&e.key==='Enter'){e.preventDefault();advance()}
}
document.fonts.ready.then(layout);selectMode(null);renderer.setAnimationLoop(animate)
