import * as T from 'three'
import {habitat,direction} from './ocean.js'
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
 const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{sun:{value:sun},time:waterTime},
 vertexShader:`
 attribute vec3 part;attribute float beat;
 varying vec3 n,p,fin;varying float haze;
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
  p=q;n=normalMatrix*mat3(instanceMatrix)*N;
  haze=clamp(-instanceMatrix[3].z/8.,0.,1.);
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(q,1.);
 }`,
 fragmentShader:`
 uniform vec3 sun;uniform float time;
 varying vec3 n,p,fin;varying float haze;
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
 result.push({size,z,upper:5-upper/unit,lower:5-lower/unit,x:dx*(j+.5-n/2),y:5-upper/unit-dy*(row+.5),range:Math.min(dx*.5-1.77*size,4.6*size)})}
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
  Object.assign(school[i],slots[i],{lower:5-10*lower/innerHeight,burst:undefined,heading:undefined})
 }
}
window.onresize=layout
window.addEventListener('pointerdown',event=>{
 if(event.target.closest('button,header,footer'))return
 const x=(event.clientX-innerWidth*.5)*10/innerHeight,y=5-event.clientY*10/innerHeight
 const hit=school.slice(0,count).sort((a,b)=>b.z-a.z).find(f=>{
  const p=f.root.position,k=f.size*20/(20-f.z)
  const minRadius=22*10/innerHeight
  return ((x-p.x)/Math.max(minRadius,k*1.51+.09))**2+((y-p.y)/Math.max(minRadius,k*.64+.09))**2<=1
 })
 if(!hit)return
 const start=hit.root.position
 const radius=hit.size*20/(20-hit.z)
 const limit=5*innerWidth/innerHeight-1.98*radius
 const margin=1.86*radius
 hit.dir=start.x>0?-1:1
 hit.from=start.x;hit.fromY=start.y
 hit.to=hit.dir*limit
 hit.toY=start.y>(hit.upper+hit.lower)/2?hit.lower+margin:hit.upper-margin
 hit.yaw=hit.root.rotation.y
 hit.burst=performance.now()
 hit.nextPuff=.12
 dartSound(hit.z)
})
function escapeFish(f,age,t){
 const p=f.root.position,home=p.x,homeY=p.y
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 const out=ease((age-.065)/.52),back=ease((age-.65)/1.65)
 const end=f.from+(f.to-f.from)*out
 p.x=end+(home-end)*back
 const endY=f.fromY+(f.toY-f.fromY)*out
 p.y=endY+(homeY-endY)*back
 const tilt=Math.atan2(f.toY-f.fromY,Math.abs(f.to-f.from))
 f.pitch=tilt*f.dir*(1-back)*ease(age/.22)
 const returning=Math.tanh((home-f.to)/f.size*2)
 const turn=ease((age-.49)/.31),settle=ease((age-1.92)/.38)
 const facing=f.dir+(returning-f.dir)*turn
 f.heading=-PI/2+1.43*(facing*(1-settle)+Math.tanh(5*cos(f.phase))*settle)
 if(age>=f.nextPuff&&age<.59){
  f.nextPuff=age+.039
  const offset=1.29*f.size*20/(20-f.z)
  wake.push({x:p.x-f.dir*offset*cos(tilt),y:p.y-offset*sin(tilt)+f.size*(random()-.5)*.32,
   t,r:.004+random()*.007,speed:.38+.55*random()})
 }
 if(back===1)f.burst=f.heading=undefined
}
let previous=0
function animate(ms){
 const dt=Math.max(0,Math.min(.08,(ms-previous)*.001));previous=ms
 let t=ms*.001;waterTime.value=t;reef.draw(t,wake)
 school.slice(0,count).forEach(({root,x,y,range,size},i)=>{
 const f=school[i],speed=Math.min(.48,.95*size/range)+i*.008
 f.phase??=i*4.31+.32
 const elapsed=Math.max(0,ms-(f.burst??-5000))*.001
 const rush=Math.exp(-elapsed*4.8)
 f.phase+=dt*speed
 const phase=f.phase,beat=t*6+i*7+4*PI*(1-rush)
 root.position.set(x+range*sin(phase),y+size*.126*sin(phase*2+i),school[i].z??1)
 if(school[i].burst!=null)escapeFish(school[i],elapsed,t)
 const yaw=school[i].heading??(-PI/2+1.43*Math.tanh(5*cos(phase))+.075*sin(beat))
 root.rotation.y=yaw+((school[i]?.yaw??yaw)-yaw)*Math.max(0,1-((ms-(school[i]?.burst??-5000))/155))
 root.rotation.order="ZYX"
 root.rotation.z=.09*cos(phase*2+i)
 root.rotation.x=.1*sin(phase)
 if(f.burst!=null)root.rotation.z=f.pitch
 root.scale.setScalar(size*Math.min(1,Math.max(.1,(ms-started)/390+.15)))
 root.updateMatrix()
 // Unproject the centre only. The mesh itself is never scaled by depth.
 const depthFactor=(20-f.z)/20
 root.matrix.elements[12]*=depthFactor
 root.matrix.elements[13]*=depthFactor
 fish.setMatrixAt(i,root.matrix)
 fish.geometry.attributes.beat.setX(i,beat)
 })
 fish.count=count;fish.instanceMatrix.needsUpdate=true;fish.geometry.attributes.beat.needsUpdate=true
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
 for(const f of school)f.burst=undefined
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
