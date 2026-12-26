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
let worker,ready=false,busy=false,dirty=true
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
  worker=new Worker('current.js?v=6')
  worker.onmessage=({data})=>{if(!data.data?.[(Math.floor(data.height*.83)*data.width+Math.floor(data.width*.5))*4+3]){fallback();return}present(data);busy=false}
  worker.onerror=fallback;setTimeout(()=>{if(worker&&!ready)fallback()},8000)
 }catch{worker=null}
}
function habitat(){
 bg.width=innerWidth;bg.height=innerHeight;dirty=true
 if(!worker)reef.build(bg.width,bg.height)
}
// Accumulate a grid of refracted rays displaced by the slopes of travelling waves.
// Folds concentrate energy in narrow, moving ribbons.
const N=160,energy=new Float32Array(N*N)
let last=-1
function caustics(t){
 if(t-last<.05)return
 last=t;energy.fill(0)
 const wave=Array.from({length:6},(_,j)=>Float32Array.from({length:N},(_,i)=>sin(i*2*PI/N+t*(j%2?-.8:.63)*(1+j*.15))))
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
 const a=wave[0][(3*x+y)%N],b=wave[1][(4*y+N-x)%N],d=wave[2][(3*x+N*3-3*y)%N],e=wave[3][(x+2*y)%N],f=wave[4][(5*x+4*y)%N]
 const X=x+N+8*a-2*b+4*d+3*e+1.5*f,Y=y+N+2*a+7*b-4*d+6*e+1.2*f
 const i=X|0,j=Y|0,u=X-i,v=Y-j
 for(let k=0;k<2;k++){
 const row=((j+k)%N)*N,p=k?v:1-v
 energy[row+i%N]+=p*(1-u);energy[row+(i+1)%N]+=p*u
 }
 }
}
let litAt=-1
function backdrop(t){
 const w=bg.width,h=bg.height,c=skyContext
 const sky=c.createLinearGradient(0,0,0,h)
 ;['#7befda','#089fa5','#03628a','#023951','#061e34'].forEach((color,i)=>sky.addColorStop(i*.25,color))
 c.fillStyle=sky;c.fillRect(0,0,w,h)
 caustics(t)
 if(worker){
  if(!busy&&t-litAt>.033){
   busy=true;litAt=t
   worker.postMessage({width:dirty?w:0,height:h,t,energy,N})
   dirty=false
  }
  if(ready)c.drawImage(buffer,0,0,w,h)
 }else{
  if(t-litAt>.06){present(reef.draw(t,energy,N));litAt=t}
  c.drawImage(buffer,0,0,w,h)
 }
 const ray=c.createLinearGradient(0,0,0,h*.88)
 ray.addColorStop(0,'#fffbd719');ray.addColorStop(1,'#abffe900')
 c.fillStyle=ray
 for(let i=0;i<15;i++){
 const x=w*(.45+.6*cos(i*4.8))+.003*h*sin((.13+i*.009)*t+i),r=h*(.006+.095*(.5+.5*cos(i*37))**4)
 const lean=h*(.221+.012*cos(i)+.004*sin(i*8+t*(.19+i*.012)))
 c.globalAlpha=.64+.29*sin(i*4+t*(.27+i*.013))
 c.beginPath();c.moveTo(x,0);c.lineTo(x+r,0);c.lineTo(x+1.5*r-lean,h*.88);c.lineTo(x-lean,h*.88);c.fill()
 }
 c.globalAlpha=1
 for(let i=0;i<100;i++){
 const x=w*(i*.382%1)+h*.018*sin(t+i),y=h*(1-(i*.723+t*(.019+i%5*.009))%1)
 if(i%5){c.fillStyle='#ceffff65';c.fillRect(x,y,1.45,1.45);continue}
 const r=(.003+.007*(.5+.5*cos(i*3.7)))*h
 c.save();c.translate(x,y);c.rotate(.18*sin(t*3+i));c.scale(1+.06*sin(t*4+i),.88)
 const shell=c.createRadialGradient(0,-r*.24,r*.13,0,0,r)
 ;[[0,'#1b7e9c12'],[.54,'#04446152'],[.76,'#63ddfc66'],[.91,'#e3ffffc4'],[1,'#0757766e']].forEach(([k,v])=>shell.addColorStop(k,v))
 c.fillStyle=shell;c.beginPath();c.arc(0,0,r,0,PI*2);c.fill()
 c.fillStyle='#f1ffffed';c.beginPath();c.ellipse(-.32*r,-.56*r,r*.33,r*.15,-.52,0,PI*2);c.fill()
 c.fillStyle='#baffffd0';c.beginPath();c.ellipse(.25*r,.59*r,r*.25,r*.094,-.3,0,PI*2);c.fill();c.restore()
 }
 }
const waterTime={value:0}
const sun=new T.Vector3()
const group=p=>{let g=new T.Group();p.add(g);return g}
const ball=new T.SphereGeometry(1,32,20)
function paint(color,body=false){
 return new T.ShaderMaterial({uniforms:{ink:{value:new T.Color(color)},sun:{value:sun},t:waterTime},vertexShader:`
 varying vec3 n,p;void main(){p=position;n=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 ink;uniform vec3 sun;uniform float t;varying vec3 n,p;
 void main(){vec3 N=normalize(n),c=ink;
 ${body?`float stripe=min(min(abs(p.x-.39+.14*p.y-.26*p.y*p.y)-.116,abs(p.x+.29-.16*exp(-30.*p.y*p.y))-.145),abs(p.x+.84)-.074);
 if(stripe<.026)c=vec3(.017,.022,.053);if(stripe<0.)c=vec3(1.,.98,.91);`:''}
 float d=dot(N,sun);
 float shimmer=.92+.08*sin(p.x*4.+t*1.9+p.y*2.);
 c*=vec3(.86,1.,1.12)*(.58+.64*max(d,0.))*shimmer;c*=mix(vec3(.54,.39,.58),vec3(.96,.94,1.),smoothstep(-.08,-.05,d));
 c+=vec3(.14,.12,.06)*smoothstep(.76,.8,d)+vec3(.06,.16,.21)*pow(1.-abs(N.z),3.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})
}
const paints=new Map()
function oval(root,c,x,y,z,w,h,d,angle=0,geo=ball){
 if(!paints.has(c))paints.set(c,paint(c))
 let o=new T.Mesh(geo,paints.get(c));root.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=angle;return o
}
// Elliptical cross sections along the spine, from caudal peduncle to snout.
const profile=new T.SplineCurve([[-1,.02],[-.96,.13],[-.79,.146],[-.54,.255],[-.24,.38],[.18,.426],[.49,.386],[.76,.289],[.95,.147],[1,.043],[1.005,0]].map(([x,y])=>new T.Vector2(x,y)))
const bodyGeo=ball.clone(),pos=bodyGeo.attributes.position
for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),u=(x+1)/2
 let lo=0,hi=1
 for(let k=0;k<14;k++){let mid=(lo+hi)/2;if(profile.getPoint(mid).x<x)lo=mid;else hi=mid}
 const radius=profile.getPoint(hi).y/Math.sqrt(Math.max(1e-7,1-x*x))
 pos.setXYZ(i,x,pos.getY(i)*radius-.052*u**5,pos.getZ(i)*radius*.63)
}
bodyGeo.computeVertexNormals()
paints.set('stripe',paint(0xff740c,true))
function clown(){
 const root=group(scene),tail=group(root),fins=[],dark=0x191d29
 oval(root,'stripe',0,0,0,1,.92,.91,0,bodyGeo)
 tail.position.x=-.91
 function blade(parent,path){
 const shape=new T.Shape()
 shape.moveTo(...path[0])
 for(let i=1;i<path.length;i++)shape.bezierCurveTo(...path[i])
 shape.closePath()
 const geo=new T.ExtrudeGeometry(shape,{depth:.026,bevelThickness:.009,bevelSize:.009,bevelSegments:2,curveSegments:8})
 geo.translate(0,0,-.013)
 geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i))
 oval(parent,dark,0,0,0,1,1,1,0,geo)
 oval(parent,0xef660f,0,0,0,.927,.895,1.4,0,geo)
 }
 blade(tail,[[.045,.11],[-.17,.13,-.41,.4,-.54,.28],[-.66,.15,-.65,-.18,-.54,-.28],[-.41,-.39,-.21,-.14,.045,-.11]])
 blade(root,[[.5,.31],[.37,.41,.33,.48,.22,.51],[.1,.48,.05,.54,-.16,.46],[-.32,.42,-.5,.55,-.72,.17],[-.6,.16,.2,.18,.5,.31]])
 blade(root,[[-.11,-.31],[-.3,-.49,-.68,-.54,-.71,-.18],[-.56,-.22,-.24,-.27,-.11,-.31]])
 for(const side of [-1,1]){
 const f=group(root);f.position.set(.24,-.03,.246*side);fins.push(f)
 blade(f,[[0,.044],[-.18,.087,-.4,.064,-.44,-.056],[-.45,-.19,-.32,-.26,-.24,-.22],[-.14,-.17,-.051,-.093,0,-.04]])
 oval(root,0xfab451,.712,.079,.164*side,.093,.096,.036)
 oval(root,0x101521,.718,.079,.181*side,.073,.076,.037)
 oval(root,0xfffeed,.738,.108,.215*side,.018,.018,.009)
 }
 function line(points,r,color,parent=root){
 const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
 oval(parent,color,0,0,0,1,1,1,0,new T.TubeGeometry(curve,9,r,5))
 }
 for(const side of [-1,1]){
 line([[.563,.01,.194*side],[.548,-.066,.194*side],[.593,-.153,.164*side]],.009,0xbd5013)
 line([[.912,-.071,.108*side],[.969,-.09,.075*side],[.996,-.086,0]],.012,0x722d21)
 const fin=fins[side===1?1:0]
 for(let k=0;k<5;k++){
 const y=.026-k*.041
 line([[-.03,-.008,.032*side],[-.19,y*.57,.032*side],[-.345,y,.032*side]],.004,0xff9c35,fin)
 }
 for(let k=-3;k<=3;k++){
 line([[-.07,0,.032*side],[-.23,k*.032,.032*side],[-.49,k*.069,.032*side]],.004,0xffa02d,tail)
 }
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
 const size=Math.min(best,.705,73/unit,width*.106/unit),dy=H/rows
 const result=[]
 for(let row=0;row<rows;row++){
 const n=Math.ceil((total-result.length)/(rows-row)),dx=span/n
 for(let j=0;j<n;j++)result.push({size,x:dx*(j+.5-n/2),y:5-upper/unit-dy*(row+.5),range:Math.min(dx*.5-1.77*size,4.6*size)})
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
 const slots=places(innerWidth,innerHeight,upper,lower,count)
 school.forEach((f,i)=>{f.root.visible=i<count;if(i<count)Object.assign(f,slots[i])})
}
window.onresize=layout
window.addEventListener('pointerdown',event=>{
 if(event.target.closest('button,header,footer'))return
 const x=(event.clientX-innerWidth*.5)*10/innerHeight,y=5-event.clientY*10/innerHeight
 const hit=school.slice(0,count).find(f=>{
  const p=f.root.position,k=f.size
  return ((x-p.x)/(k*1.51+.09))**2+((y-p.y)/(k*.64+.09))**2<=1
 })
 if(!hit)return
 const u=Math.max(-1,Math.min(1,(hit.root.position.x-hit.x)/hit.range))
 const right=Math.abs(u)>.52?u<0:x<=hit.root.position.x
 const phase=Math.asin(u)
 hit.yaw=hit.root.rotation.y;hit.phase=right?phase:PI-phase
 hit.burst=performance.now()
 hit.boost=Math.min(1.36,2.6*hit.size/hit.range)
})
let previous=0
function animate(ms){
 const dt=Math.max(0,Math.min(.08,(ms-previous)*.001));previous=ms
 let t=ms*.001;waterTime.value=t;sun.set(...direction(t));backdrop(t)
 school.slice(0,count).forEach(({root,tail,fins,x,y,range,size},i)=>{
 const f=school[i],speed=Math.min(.48,.95*size/range)+i*.008
 f.phase??=i*4.31+.32
 const elapsed=Math.max(0,ms-(f.burst??-5000))*.001
 const rush=Math.exp(-elapsed*4.8)
 f.phase+=dt*(speed+4.8*(f.boost||0)*rush)
 const phase=f.phase,beat=t*6+i*7+4*PI*(1-rush)
 root.position.set(x+range*sin(phase),y+size*.126*sin(phase*2+i),1)
 const yaw=-PI/2+1.43*Math.tanh(5*cos(phase))+.075*sin(beat)
 root.rotation.y=yaw+((school[i]?.yaw??yaw)-yaw)*Math.max(0,1-((ms-(school[i]?.burst??-5000))/155))
 root.rotation.z=.09*cos(phase*2+i)
 root.rotation.x=.1*sin(phase)
 tail.rotation.y=.63*sin(beat-.85)
 fins.forEach((f,k)=>f.rotation.y=(k?1:-1)*(.43+.32*cos(beat)))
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
 try{return localStorage.getItem('reef.'+key)==='true'}catch{return false}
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
 data[j+4]=Math.min(Math.abs(p.x-.39+.14*p.y-.26*p.y*p.y)-.116,Math.abs(p.x+.29-.16*Math.exp(-30*p.y*p.y))-.145,Math.abs(p.x+.84)-.074)
 p.applyMatrix4(m).sub(f.root.position)
 n.fromBufferAttribute(attr.normal,i).applyNormalMatrix(normal)
 data[j]=2*s+p.x*k;data[j+1]=s-p.y*k;data[j+2]=p.z
 data[j+3]=n.dot(sun)
 }
 for(let i=0;i<idx.length;i+=3){
 const a=idx[i]*5,b=idx[i+1]*5,d=idx[i+2]*5
 const x=data[a],y=data[a+1],u=data[b]-x,v=data[b+1]-y,r=data[d]-x,l=data[d+1]-y,det=u*l-v*r
 if(det>=0)continue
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
 if(stripe<0){red=255;g=254;blue=240}
 else if(stripe<.026){red=30;g=26;blue=49}
 }
 const light=A*data[a+3]+B*data[b+3]+D*data[d+3]
 const gloss=(.75+.37*Math.max(0,light))*(.96+.04*sin(X/s*4+waterTime.value*1.9));red*=gloss*.94;g*=gloss;blue*=gloss*1.1;if(light<-.07){red*=.82;g*=.65;blue*=.83}
 if(light>.78){red+=24;g+=24;blue+=15}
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
 school.slice(0,count).forEach(fish)
 }
 return {domElement:canvas,setPixelRatio(){},setSize(w,h){canvas.width=w;canvas.height=h;S=h/10},render,setAnimationLoop(fn){function loop(t){fn(t);requestAnimationFrame(loop)}requestAnimationFrame(loop)}}
}
