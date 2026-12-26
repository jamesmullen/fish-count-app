import * as T from 'three'
const $=s=>document.querySelector(s), {sin,cos,PI,random}=Math
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,5,-5,.1,60)
camera.position.z=20
const renderer=document.createElement("canvas").getContext("webgl2") ? new T.WebGLRenderer({alpha:true,antialias:true}) : software()
document.body.append(renderer.domElement)
import {seabed,direction} from './ocean.js'
const surface=()=>document.createElement('canvas')
const bg=surface(),skyContext=bg.getContext('2d'),buffer=surface(),reef=seabed(),renderBuffer=buffer.getContext('2d')
document.body.insertBefore(bg,renderer.domElement)
let recycled,worker,ready=false,busy=false,dirty=true
const fps=document.createElement('output')
fps.style.cssText='position:fixed;bottom:3px;left:6px;background:#06263ddd;color:white;font:12px monospace;border-radius:6px;padding:3px 7px;pointer-events:none'
fps.setAttribute('aria-live','off')
fps.textContent='FPS …'
document.body.append(fps)
let frames=0,reefFrames=0,since=performance.now()
function present(data){
 reefFrames++
 if(buffer.width!==data.width||buffer.height!==data.height){buffer.width=data.width;buffer.height=data.height}
 renderBuffer.putImageData(data,0,0);ready=true
}
function fallback(){
 worker?.terminate();worker=null
 if(bg.width)reef.build(bg.width,bg.height)
}
if(typeof Worker!=='undefined'){
 try{
  worker=new Worker('current.js?v=18')
  worker.onmessage=({data})=>{if(!data.data?.[(Math.floor(data.height*.83)*data.width+Math.floor(data.width*.5))*4+3]){fallback();return}present(data);recycled=data.data.buffer;busy=false}
  worker.onerror=fallback;setTimeout(()=>{if(worker&&!ready)fallback()},8000)
 }catch{worker=null}
}
function habitat(){
 bg.width=innerWidth;bg.height=innerHeight;dirty=true
 if(!worker)reef.build(bg.width,bg.height)
}
// Cache a procedural scattering profile, with a wider penumbra at depth.
const shaft=surface()
shaft.width=144;shaft.height=384
{
 const c=shaft.getContext('2d'),f=c.createImageData(144,384)
 for(let y=0;y<384;y++)for(let x=0;x<144;x++){
  const d=y/383,u=(x-72)/(40+27*d),j=4*(y*144+x)
  f.data[j]=225-70*d;f.data[j+1]=255;f.data[j+2]=226+25*d
  f.data[j+3]=255*(1-d)**1.55*(.76/(1+Math.pow(u*1.61,14))+.24*Math.exp(-1.9*u*u))
 }
 c.putImageData(f,0,0)
}
let litAt=-1
const wake=[]
function backdrop(t){
 const w=bg.width,h=bg.height,c=skyContext
 const sky=c.createLinearGradient(0,0,0,h)
 ;['#72dfd6','#1d99aa','#096588','#084364','#052c47'].forEach((color,i)=>sky.addColorStop([0,.18,.445,.71,1][i],color))
 c.fillStyle=sky;c.fillRect(0,0,w,h)
 if(worker){
  if(!busy){
   busy=true;litAt=t
   worker.postMessage({width:dirty?w:0,height:h,t,recycled},recycled?[recycled]:[])
   recycled=undefined
   dirty=false
  }
  if(ready)c.drawImage(buffer,0,0,w,h)
 }else{
  if(t-litAt>.016){present(reef.draw(t));litAt=t}
  c.drawImage(buffer,0,0,w,h)
 }
 c.save()
 c.globalCompositeOperation='screen'
 // Irregular gaps in the surface, each with a different width and reach.
 const openings=[[.034,.028,.48],[.133,.084,.75],[.186,.017,.53],[.34,.226,.99],[.421,.038,.8],[.444,.012,.6],[.675,.064,.57],[.836,.158,.91],[.911,.026,.64],[.949,.046,.81]]
 for(const [i,[center,spread,reach]] of openings.entries()){
  const phase=i*2.399
  const x=w*center+Math.min(15,h*.018)*sin(t*(.27+.024*i)+phase)
  const radius=Math.min(w,h)*spread*(1+.13*sin(.42*t+phase))
  const tilt=(w<h?-.123:-.31)+.15*(center-.5)+.015*sin(.31*t+phase)
  c.setTransform(1,0,tilt,1,x,0)
  c.globalAlpha=.13+.042*sin(t*(.31+i*.015)+phase)+.026*cos(.67*t+2*phase)
  c.drawImage(shaft,-radius,0,2*radius,h*reach)
 }
 c.restore()
 for(let i=0;i<100;i++){
 const x=w*(i*.382%1)+h*.018*sin(t+i),y=h*(1-(i*.723+t*(i%11?.012+i%5*.006:.073+i%4*.015))%1)
 if(i%11){c.fillStyle='#ceffff65';c.fillRect(x,y,1.45,1.45);continue}
 const r=Math.min(17,(.006+.011*(.5+.5*cos(i*3.7)))*h)
 bubble(c,x,y,r,t,i)
 }
 for(let i=wake.length-1;i>=0;i--){
  const p=wake[i],age=t-p.t
  if(age>=.91){wake.splice(i,1);continue}
  c.globalAlpha=Math.max(0,1-age/.91)
  bubble(c,w/2+h*.1*(p.x+.05*sin(age*6+i)),h*(.5-.1*(p.y+age*p.speed)),p.r*h,t,i)
 }
 c.globalAlpha=1
}
function bubble(c,x,y,r,t,i){
 c.save();c.translate(x,y);c.rotate(.18*sin(t*3+i));c.scale(1+.06*sin(t*4+i),.88)
 const shell=c.createRadialGradient(0,-r*.24,r*.13,0,0,r)
 ;[[0,'#1b7e9c12'],[.54,'#04446152'],[.76,'#63ddfc66'],[.91,'#e3ffffc4'],[1,'#0757766e']].forEach(([k,v])=>shell.addColorStop(k,v))
 c.fillStyle=shell;c.beginPath();c.arc(0,0,r,0,PI*2);c.fill()
 c.fillStyle='#f1ffffed';c.beginPath();c.ellipse(-.32*r,-.56*r,r*.33,r*.15,-.52,0,PI*2);c.fill()
 c.fillStyle='#baffffd0';c.beginPath();c.ellipse(.25*r,.59*r,r*.25,r*.094,-.3,0,PI*2);c.fill();c.restore()
 }

const waterTime={value:0}
const sun=new T.Vector3()
const group=p=>{let g=new T.Group();p.add(g);return g}
const ball=new T.SphereGeometry(1,32,20)
function paint(color,body=false){
 return new T.ShaderMaterial({uniforms:{ink:{value:new T.Color(color)},sun:{value:sun},t:waterTime},vertexShader:`
 varying float haze;varying vec3 n,p;void main(){haze=clamp((3.-modelMatrix[3].z)/5.,0.,1.);p=position;n=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying float haze;uniform vec3 ink;uniform vec3 sun;uniform float t;varying vec3 n,p;
 void main(){vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.),c=ink;
 ${body?`float stripe=min(min(abs(p.x-.48+.085*p.y-.89*p.y*p.y)-.102,abs(p.x+.238-.107*exp(-26.*p.y*p.y))-.132),abs(p.x+.824)-.092);
 if(stripe<.032)c=vec3(.017,.022,.053);if(stripe<0.)c=vec3( .87,.96,1.);`:''}
 float d=dot(N,sun);
 float shimmer=.92+.08*sin(p.x*4.+t*1.9+p.y*2.);
 c*=vec3(.98,1.,1.1)*(.72+.51*max(d,0.))*shimmer;c*=mix(vec3(.52,.41,.66),vec3(.96,.94,1.),smoothstep(-.08,-.05,d));
 c+=vec3(.14,.12,.06)*smoothstep(.76,.8,d)+vec3(.06,.16,.21)*pow(1.-abs(N.z),3.);
 gl_FragColor=vec4(mix(c,vec3(.014,.33,.48),.086*haze),1.);
 #include <colorspace_fragment>
 }`})
}
const paints=new Map()
function oval(root,c,x,y,z,w,h,d,angle=0,geo=ball){
 if(!paints.has(c))paints.set(c,paint(c))
 let o=new T.Mesh(geo,paints.get(c));root.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=angle;return o
}
// Elliptical cross sections along the spine, from caudal peduncle to snout.
const profile=new T.SplineCurve([[-1,.02],[-.96,.115],[-.79,.168],[-.54,.346],[-.24,.47],[.18,.508],[.49,.457],[.76,.337],[.95,.187],[1,.052],[1.005,0]].map(([x,y])=>new T.Vector2(x,y)))
const bodyGeo=new T.SphereGeometry(1,56,32),pos=bodyGeo.attributes.position
for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),u=(x+1)/2
 let lo=0,hi=1
 for(let k=0;k<14;k++){let mid=(lo+hi)/2;if(profile.getPoint(mid).x<x)lo=mid;else hi=mid}
 const radius=profile.getPoint(hi).y/Math.sqrt(Math.max(1e-7,1-x*x))
 pos.setXYZ(i,x,pos.getY(i)*radius+.018*u**5,pos.getZ(i)*radius*.64)
}
bodyGeo.computeVertexNormals()
paints.set('stripe',paint(0xff7913,true))
// Each fin is a curved membrane spanning a series of diverging rays.
// The root is buried inside the body so the outer edge alone has a margin.
const finsCache=new Map()
function fan(parent,id,origin,outline,rays,edge=.84){
 if(!finsCache.has(id)){
  const curve=new T.CatmullRomCurve3(outline.map(([x,y])=>new T.Vector3(x,y,0)))
  const layers=[]
  for(const [a,b,color] of [[.01,edge,0xf47e20],[edge,.968,0x201c2b],[.968,1,0x536076]]){
   const vertices=[],indices=[]
   for(let i=0;i<=rays*2;i++){
    const tip=curve.getPoint(i/(2*rays))
    for(const f of [a,(a+b)/2,b]){
     const k=f*(i%2?.987:1)
     vertices.push(origin[0]+k*(tip.x-origin[0]),origin[1]+k*(tip.y-origin[1]),.032*sin(f*PI)+.008*f*(i%2))
    }
    if(i)for(let j=0;j<2;j++){
     const n=i*3+j
     indices.push(n-3,n,n+1,n-3,n+1,n-2)
    }
   }
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
   geo.setIndex(indices);geo.computeVertexNormals()
   layers.push([geo,color])
  }
  finsCache.set(id,layers)
 }
 for(const [geo,color] of finsCache.get(id)){
  const o=oval(parent,color,0,0,0,1,1,1,0,geo)
  o.material.side=T.DoubleSide
  o.userData.membrane=true
 }
}
function clown(){
 const root=group(scene),tail=group(root),fins=[]
 oval(root,'stripe',0,0,0,1,1,1,0,bodyGeo)
 tail.position.x=-.88
 fan(tail,'tail',[.13,0],[[.06,-.132],[-.33,-.33],[-.55,-.343],[-.66,-.149],[-.66,.16],[-.54,.35],[-.34,.33],[.05,.13]],20,.82)
 fan(root,'spinous',[.16,.25],[[.41,.34],[.31,.628],[.09,.695],[-.084,.65],[-.205,.46],[-.28,.35]],12,.9)
 fan(root,'soft',[-.48,.21],[[-.24,.34],[-.43,.49],[-.63,.48],[-.79,.37],[-.77,.17],[-.66,.12]],15)
 fan(root,'anal',[-.46,-.19],[[-.69,-.11],[-.75,-.32],[-.61,-.53],[-.36,-.54],[-.18,-.32]],13)
 for(const side of [-1,1]){
  const f=group(root);f.position.set(.30,-.068,.328*side);fins.push(f)
  fan(f,'pectoral',[0,0],[[.01,-.04],[-.225,-.29],[-.41,-.239],[-.463,-.02],[-.394,.153],[-.22,.18],[.015,.028]],15)
  const pelvic=group(root);pelvic.position.set(.30,-.31,.116*side)
  fan(pelvic,'pelvic',[.04,.06],[[-.24,.02],[-.26,-.15],[-.16,-.298],[-.025,-.276],[.109,-.078],[.105,.06]],10,.82)
  oval(root,0xad5615,.738,.126,.204*side,.078,.078,.032)
  oval(root,0x111123,.744,.127,.226*side,.056,.056,.028)
  oval(root,0xfff5d9,.76,.15,.252*side,.014,.014,.006)
  const curve=new T.CatmullRomCurve3([[.934,.004,.093],[.98,.01,.06],[1.006,.002,0]].map(([x,y,z])=>new T.Vector3(x,y,z*side)))
  oval(root,0x93300d,0,0,0,1,1,1,0,new T.TubeGeometry(curve,10,.008,5))
 }
 return {root,tail,fins}
}
const school=Array.from({length:10},clown)
let count=0,score=0,miss,done,bag=[],timer,started=0
let W
function places(width,height,upper,lower,total){
 const unit=height/10,span=width*.92/unit,H=(lower-upper)/unit
 let best=0,rows=1
 for(let r=1;r<=total;r++){
 const fit=Math.min(span/Math.ceil(total/r)/4.35,H/r/1.98)
 if(fit>best){rows=r;best=fit}
 }
 const size=Math.min(best,.74,80/unit,width*.106/unit),dy=H/rows
 const result=[]
 for(let row=0;row<rows;row++){
 const n=Math.ceil((total-result.length)/(rows-row)),dx=span/n
 for(let j=0;j<n;j++){
 // Cycle through near, far and middle, shifting the order every three fish.
 const index=result.length,layer=(2*index+Math.floor(index/3))%3
 const bodySize=size*[1,.82,.65][layer]
 result.push({size:bodySize,z:3-2.5*layer,x:dx*(j+.5-n/2),y:5-upper/unit-dy*(row+.5),range:Math.min(dx*.5-1.77*size,4.6*size)})}
 }
 return result
}
function project(width,height){
 W=5*width/height
 camera.left=-W;camera.right=W;camera.updateProjectionMatrix();camera.updateMatrixWorld()
}
function layout(){
 project(innerWidth,innerHeight)
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight)
 if(bg.width!==innerWidth||bg.height!==innerHeight)habitat()
 const upper=Math.max($('header').getBoundingClientRect().bottom+8,innerHeight*.15)
 const lower=Math.min($('footer').getBoundingClientRect().top-8,innerHeight*.78)
 const slots=places(innerWidth,innerHeight,upper,innerWidth<innerHeight?Math.min(lower,Math.max(upper+100,innerHeight*.57)):lower,count)
 wake.length=0
 school.forEach((f,i)=>{f.root.visible=i<count;if(i<count)Object.assign(f,slots[i],{burst:undefined,heading:undefined})})
}
window.onresize=layout
window.addEventListener('pointerdown',event=>{
 if(event.target.closest('button,header,footer'))return
 const x=(event.clientX-innerWidth*.5)*10/innerHeight,y=5-event.clientY*10/innerHeight
 const hit=school.slice(0,count).sort((a,b)=>b.z-a.z).find(f=>{
  const p=f.root.position,k=f.size
  const minRadius=22*10/innerHeight
  return ((x-p.x)/Math.max(minRadius,k*1.51+.09))**2+((y-p.y)/Math.max(minRadius,k*.64+.09))**2<=1
 })
 if(!hit)return
 const start=hit.root.position.x,limit=5*innerWidth/innerHeight-1.8*hit.size
 let dir=x<=start?1:-1
 if(limit-dir*start<Math.min(3*hit.size,limit))dir=-dir
 hit.from=start;hit.dir=dir
 hit.to=start+dir*Math.min(limit-dir*start,Math.max(4.6*hit.size,.87*limit))
 hit.yaw=hit.root.rotation.y
 hit.burst=performance.now()
 hit.nextPuff=.12
 dartSound(hit.z)
})
function escapeFish(f,age,t){
 const p=f.root.position,home=p.x
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 const out=ease((age-.065)/.52),back=ease((age-.65)/1.65)
 const end=f.from+(f.to-f.from)*out
 p.x=end+(home-end)*back
 const returning=Math.tanh((home-f.to)/f.size*2)
 const turn=ease((age-.49)/.31),settle=ease((age-1.92)/.38)
 const facing=f.dir+(returning-f.dir)*turn
 f.heading=-PI/2+1.43*(facing*(1-settle)+Math.tanh(5*cos(f.phase))*settle)
 if(age>=f.nextPuff&&age<.59){
  f.nextPuff=age+.039
  wake.push({x:p.x-f.dir*f.size*1.32,y:p.y+f.size*(random()-.5)*.32,t,r:.002+random()*.004,speed:.38+.55*random()})
 }
 if(back===1)f.burst=f.heading=undefined
}
let previous=0
function animate(ms){
 const dt=Math.max(0,Math.min(.08,(ms-previous)*.001));previous=ms
 let t=ms*.001;waterTime.value=t;sun.set(...direction(t));backdrop(t)
 school.slice(0,count).forEach(({root,tail,fins,x,y,range,size},i)=>{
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
 root.rotation.z=.09*cos(phase*2+i)
 root.rotation.x=.1*sin(phase)
 tail.rotation.y=.63*sin(beat-.85)
 fins.forEach((f,k)=>f.rotation.y=(k?1:-1)*(.42+.27*cos(beat)))
 root.scale.setScalar(size*(done?1+.05*sin(t*9+i):Math.min(1,Math.max(.1,(ms-started)/390+.15))))
 })
 renderer.render(scene,camera)
 frames++
 const elapsed=ms-since
 if(elapsed>=1000){
  fps.textContent=Math.round(frames*1000/elapsed)+' FPS · Reef '+Math.round(reefFrames*1000/elapsed)+' FPS'
  frames=reefFrames=0;since=ms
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
 const t=ctx.currentTime,volume=.74+.26*(z+2)/5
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

// Software fallback for browsers with GPU acceleration disabled.
function software(){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
 const tile=document.createElement('canvas'),ctx=tile.getContext('2d')
 let S,frame,pixels,depth
 function fish(f){
 const s=Math.ceil(Math.min(150,1.4*S*f.size)),w=4*s,h=2*s
 if(!frame||tile.width!==w){tile.width=w;tile.height=h;frame=ctx.createImageData(w,h);pixels=new Uint32Array(frame.data.buffer);depth=new Float32Array(w*h)}
 pixels.fill(0);depth.fill(-Infinity)
 const normal=new T.Matrix3(),p=new T.Vector3(),n=new T.Vector3()
 f.root.updateMatrixWorld()
 f.root.traverse(o=>{
 if(!o.isMesh)return
 const m=o.matrixWorld,geo=o.geometry,idx=geo.index.array,attr=geo.attributes
 const k=s/f.root.scale.x,ink=o.material.uniforms.ink.value.clone().convertLinearToSRGB()
 normal.getNormalMatrix(m)
 const data=geo.userData.scratch??=new Float32Array(attr.position.count*5)
 for(let i=0,j=0;i<attr.position.count;i++,j+=5){
 p.fromBufferAttribute(attr.position,i)
 data[j+4]=Math.min(Math.abs(p.x-.48+.085*p.y-.89*p.y*p.y)-.102,Math.abs(p.x+.238-.107*Math.exp(-26*p.y*p.y))-.132,Math.abs(p.x+.824)-.092)
 p.applyMatrix4(m).sub(f.root.position)
 n.fromBufferAttribute(attr.normal,i).applyNormalMatrix(normal)
 data[j]=2*s+p.x*k;data[j+1]=s-p.y*k;data[j+2]=p.z
 data[j+3]=n.dot(sun)*(o.userData.membrane&&n.z<0?-1:1)
 }
 for(let i=0;i<idx.length;i+=3){
 const a=idx[i]*5,b=idx[i+1]*5,d=idx[i+2]*5
 const x=data[a],y=data[a+1],u=data[b]-x,v=data[b+1]-y,r=data[d]-x,l=data[d+1]-y,det=u*l-v*r
 if(o.userData.membrane?Math.abs(det)<.00001:det>=0)continue
 const right=Math.min(w-1,x+Math.max(0,u,r)),bottom=Math.min(h-1,y+Math.max(0,v,l))
 for(let Y=Math.max(0,Math.ceil(y+Math.min(0,v,l)));Y<=bottom;Y++)
 for(let X=Math.max(0,Math.ceil(x+Math.min(0,u,r)));X<=right;X++){
 const B=((X-x)*l-(Y-y)*r)/det,D=((Y-y)*u-(X-x)*v)/det,A=1-B-D
 if(A<-.00001||B<-.00001||D<-.00001)continue
 const j=Y*w+X,z=A*data[a+2]+B*data[b+2]+D*data[d+2]
 if(z<=depth[j])continue
 depth[j]=z
 let red=ink.r*255,g=ink.g*255,blue=ink.b*255
 if(geo===bodyGeo){
 const stripe=A*data[a+4]+B*data[b+4]+D*data[d+4]
 if(stripe<0){red=232;g=248;blue=255}
 else if(stripe<.032){red=30;g=26;blue=49}
 }
 const light=A*data[a+3]+B*data[b+3]+D*data[d+3]
 const gloss=(.87+.26*Math.max(0,light))*(.96+.04*sin(X/s*4+waterTime.value*1.9));red*=gloss;g*=gloss;blue*=gloss*1.1;if(light<-.07){red*=.82;g*=.65;blue*=.83}
 if(light>.78){red+=24;g+=24;blue+=15}
 const haze=.018*(3-f.z);red+=(19-red)*haze;g+=(153-g)*haze;blue+=(184-blue)*haze
 pixels[j]=0xff000000|(Math.min(255,blue)<<16)|(Math.min(255,g)<<8)|Math.min(255,red)
 }
 }
 })
 ctx.putImageData(frame,0,0)
 let scale=S*f.root.scale.x
 c.drawImage(tile,(W+f.root.position.x)*S-2*scale,(5-f.root.position.y)*S-scale,4*scale,2*scale)
 }
 function render(){
 c.clearRect(0,0,canvas.width,canvas.height)
 school.slice(0,count).sort((a,b)=>a.z-b.z).forEach(fish)
 }
 return {domElement:canvas,setPixelRatio(){},setSize(w,h){canvas.width=w;canvas.height=h;S=h/10},render,setAnimationLoop(fn){function loop(t){fn(t);requestAnimationFrame(loop)}requestAnimationFrame(loop)}}
}
