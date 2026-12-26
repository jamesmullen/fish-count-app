import * as T from 'three'
const $=s=>document.querySelector(s), {sin,cos,PI,random}=Math
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,5,-5,.1,60)
camera.position.z=20
const renderer=document.createElement("canvas").getContext("webgl2") ? new T.WebGLRenderer({alpha:true,antialias:true}) : software()
document.body.append(renderer.domElement)
// Render a shared depth stack behind both 3D renderers.
const surface=()=>document.createElement('canvas')
const bg=surface(),skyContext=bg.getContext('2d'),layers=[],light=surface()
document.body.insertBefore(bg,renderer.domElement)
for(let level=0;level<3;level++){
 const img=new Image()
 img.src='reef'+level+'.webp'
 layers.push(img)
}
function habitat(){bg.width=innerWidth;bg.height=innerHeight}
// Accumulate a grid of refracted rays displaced by the slopes of travelling waves.
// Folds concentrate energy in narrow, moving ribbons.
const N=160,energy=new Float32Array(N*N),lc=light.getContext('2d')
light.width=light.height=N
const field=lc.createImageData(N,N)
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
 for(let i=0;i<N*N;i++)field.data.set([184,255,244,Math.max(0,(energy[i]-.75)*58)*Math.min(1,(i/N)/16,(N-i/N)/16)],i*4)
 lc.putImageData(field,0,0)
}
function backdrop(t){
 const w=bg.width,h=bg.height,c=skyContext
 const sky=c.createLinearGradient(0,0,0,h)
 ;['#7befda','#089fa5','#03628a','#023951','#061e34'].forEach((color,i)=>sky.addColorStop(i*.25,color))
 c.fillStyle=sky;c.fillRect(0,0,w,h)
 caustics(t)
 function ripples(y,scale,opacity){
 c.save();c.globalCompositeOperation='screen';c.globalAlpha=opacity
 c.translate(0,y);c.scale(scale,scale*.29);c.fillStyle=c.createPattern(light,'repeat');c.fillRect(0,0,w/scale,N);c.restore()
 }
 ripples(0,h/240,.42)
 // Keep the reef anchored during all pointer and touch input.
 const H=Math.max(h,w*.525)
 for(let i=0;i<layers.length;i++){
 const img=layers[i]
 if(!img.naturalWidth)continue
 const x=w*.5-H
 const y=h*[.59,.685,.82][i]-H*[.52,.68,.76][i]
 c.globalAlpha=[.36,.86,1][i]
 c.drawImage(img,x,y,2*H,H);c.globalAlpha=1
 
 if(i>0)ripples(h*(.47+i*.14),h/256,.19)
 if(i===2)for(let j=0;j<13;j++){
 const X=w*((j*.382)%1)+x+H-w*.5,Y=h*(.97+.06*cos(j))
 for(let k=-4;k<=4;k++){
 const length=h*(.12+.103*cos(j*8+k*.28))*(1-.028*k*k)
 const tilt=length*(k*.134+.125*sin(t*1.23+j+.18*k))
 c.beginPath();c.moveTo(X,Y)
 c.bezierCurveTo(X+tilt*.26,Y-length*.55,X+tilt-length*.12,Y-length*.81,X+tilt,Y-length)
 c.quadraticCurveTo(X+tilt*.93+length*.055,Y-length*.55,X,Y)
 c.fillStyle=['#18a39a','#08767a','#116275','#33b898'][Math.abs(k)%4];c.fill()
 }
 }
 }
 const ray=c.createLinearGradient(0,0,0,h*.88)
 ray.addColorStop(0,'#fffbd729');ray.addColorStop(1,'#abffe900')
 c.fillStyle=ray
 for(let i=0;i<21;i++){
 const x=w*(.45+.6*cos(i*4.8))+.013*h*sin(.37*t+i),r=h*(.006+.095*(.5+.5*cos(i*37))**4)
 c.beginPath();c.moveTo(x,0);c.lineTo(x+r,0);c.lineTo(x+1.5*r-h*.43,h*.88);c.lineTo(x-h*.43,h*.88);c.fill()
 }
 for(let i=0;i<92;i++){
 const x=w*(i*.382%1)+h*.018*sin(t+i),y=h*(1-(i*.723+t*(.019+i%5*.009))%1)
 c.beginPath();c.arc(x,y,i%6?1:2+i%5,0,7);c.strokeStyle='#c1ffff66';c.lineWidth=1;c.stroke()
 }
}
const group=p=>{let g=new T.Group();p.add(g);return g}
const ball=new T.SphereGeometry(1,32,20)
function paint(color,body=false){
 return new T.ShaderMaterial({uniforms:{ink:{value:new T.Color(color)}},vertexShader:`
 varying vec3 n,p;void main(){p=position;n=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 ink;uniform float t;varying vec3 n,p;
 void main(){vec3 N=normalize(n),c=ink;
 ${body?`float stripe=min(min(abs(p.x-.32-.1*p.y*p.y)-.116,abs(p.x+.26+.16*p.z*p.z)-.145),abs(p.x+.84)-.074);
 if(stripe<.026)c=vec3(.017,.022,.053);if(stripe<0.)c=vec3(1.,.98,.91);`:''}
 float d=dot(N,normalize(vec3(-.42,.88,.39)));
 c*=mix(vec3(.54,.39,.58),vec3(.96,.94,1.),smoothstep(-.08,-.05,d));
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
const profile=new T.SplineCurve([[-1,.02],[-.96,.13],[-.79,.146],[-.54,.255],[-.24,.38],[.18,.426],[.49,.386],[.76,.253],[.95,.096],[1,.043],[1.005,0]].map(([x,y])=>new T.Vector2(x,y)))
const bodyGeo=ball.clone(),pos=bodyGeo.attributes.position
for(let i=0;i<pos.count;i++){
 const x=pos.getX(i),u=(x+1)/2
 let lo=0,hi=1
 for(let k=0;k<14;k++){let mid=(lo+hi)/2;if(profile.getPoint(mid).x<x)lo=mid;else hi=mid}
 const radius=profile.getPoint(hi).y/Math.sqrt(Math.max(1e-7,1-x*x))
 pos.setXYZ(i,x,pos.getY(i)*radius-.09*u**5,pos.getZ(i)*radius*.63)
}
bodyGeo.computeVertexNormals()
paints.set('stripe',paint(0xe96310,true))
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
 blade(tail,[[.045,.11],[-.17,.13,-.52,.39,-.6,.276],[-.55,.12,-.56,-.14,-.6,-.28],[-.49,-.38,-.21,-.14,.045,-.11]])
 blade(root,[[.5,.31],[.37,.41,.33,.48,.22,.51],[.1,.48,.05,.54,-.16,.46],[-.32,.42,-.5,.55,-.72,.17],[-.6,.16,.2,.18,.5,.31]])
 blade(root,[[-.11,-.31],[-.3,-.49,-.68,-.54,-.71,-.18],[-.56,-.22,-.24,-.27,-.11,-.31]])
 for(const side of [-1,1]){
 const f=group(root);f.position.set(.24,-.03,.246*side);fins.push(f)
 blade(f,[[0,.044],[-.18,.087,-.4,.064,-.44,-.056],[-.45,-.19,-.32,-.26,-.24,-.22],[-.14,-.17,-.051,-.093,0,-.04]])
 oval(root,0xfab451,.695,.064,.157*side,.074,.075,.025)
 oval(root,0x101521,.697,.065,.17*side,.055,.057,.027)
 oval(root,0xfffeed,.717,.087,.195*side,.012,.012,.006)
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
function animate(ms){
 let t=ms*.001;backdrop(t)
 school.slice(0,count).forEach(({root,tail,fins,x,y,range,size},i)=>{
 let phase=t*(Math.min(.48,.95*size/range)+i*.008)+i*4.31+.32,beat=t*6+i*7
 root.position.set(x+range*sin(phase),y+size*.126*sin(phase*2+i),1)
 root.rotation.y=-PI/2+1.43*Math.tanh(5*cos(phase))+.075*sin(beat)
 root.rotation.z=.09*cos(phase*2+i)
 root.rotation.x=.1*sin(phase)
 tail.rotation.y=.63*sin(beat-.85)
 fins.forEach((f,k)=>f.rotation.y=(k?1:-1)*(.43+.32*cos(beat)))
 root.scale.setScalar(size*(done?1+.05*sin(t*9+i):Math.min(1,Math.max(.1,(ms-started)/390+.15))))
 })
 renderer.render(scene,camera)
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
 let S
 function fish(f){
 const s=Math.ceil(Math.min(150,1.8*S*f.size)),w=4*s,h=2*s
 if(tile.width!==w){tile.width=w;tile.height=h}
 const frame=ctx.createImageData(w,h),pixels=new Uint32Array(frame.data.buffer)
 const depth=new Float32Array(w*h).fill(-Infinity)
 const normal=new T.Matrix3(),p=new T.Vector3(),n=new T.Vector3()
 f.root.updateMatrixWorld()
 f.root.traverse(o=>{
 if(!o.isMesh)return
 const m=o.matrixWorld,geo=o.geometry,idx=geo.index.array,attr=geo.attributes
 const k=s/f.root.scale.x,ink=o.material.uniforms.ink.value.clone().convertLinearToSRGB()
 normal.getNormalMatrix(m)
 const data=new Float32Array(attr.position.count*5)
 for(let i=0,j=0;i<attr.position.count;i++,j+=5){
 p.fromBufferAttribute(attr.position,i)
 data[j+4]=Math.min(Math.abs(p.x-.32-.1*p.y*p.y)-.116,Math.abs(p.x+.26+.16*p.z*p.z)-.145,Math.abs(p.x+.84)-.074)
 p.applyMatrix4(m).sub(f.root.position)
 n.fromBufferAttribute(attr.normal,i).applyNormalMatrix(normal)
 data[j]=2*s+p.x*k;data[j+1]=s-p.y*k;data[j+2]=p.z
 data[j+3]=-.42*n.x+.88*n.y+.39*n.z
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
 if(light<-.07){red*=.82;g*=.65;blue*=.83}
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
