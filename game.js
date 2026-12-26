import * as T from 'three'
const $=s=>document.querySelector(s), {sin,cos,PI,random}=Math
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,60)
camera.position.z=20
const renderer=document.createElement("canvas").getContext("webgl2") ? new T.WebGLRenderer({antialias:true}) : software()
document.body.append(renderer.domElement)
const clock={value:0},ratio={value:1}
const water=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:{t:clock,a:ratio},depthWrite:false,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 varying vec2 v;uniform float t,a;
 float cell(vec2 p){
 vec2 i=floor(p),f=fract(p);float m=2.,n=2.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
 vec2 b=vec2(float(x),float(y)),h=i+b;
 vec2 q=b+.5+.42*sin(t*.7+vec2(dot(h,vec2(37.,71.)),dot(h,vec2(89.,43.))))-f;
 float d=length(q);n=min(n,max(d,m));m=min(m,d);}
 return 1.-smoothstep(.0,.11,n-m);}
 void main(){
 float y=v.y,x=(v.x-.5)*a;
 vec3 c=mix(vec3(.01,.22,.51),vec3(.01,.73,.83),y);
 float u=x/(1.6-y)+.33*y+.025*sin(.44*t);
 float r=.5+.5*sin(24.*u+sin(9.*u+t*.34)+.55*sin(43.*u-t*.23));
 c+=vec3(.24,.29,.23)*(pow(r,3.)*.52+.1*sin(80.*u+t*.3)+.4)*y;
 c+=vec3(.43,.29,.18)*pow(y,5.);
 if(y>.86)c+=.22*smoothstep(.86,1.,y)*cell(vec2(x*6.,y*48.+t*.23));
 float shore=.235+.022*sin(6.*x+t*.15);
 if(y<shore){
 float z=shore-y;
 vec2 p=vec2(x*5.,y*18.)/(.55+z*3.);
 c=mix(vec3(.06,.63,.74),vec3(.72,.94,.81),smoothstep(0.,.23,z));
 c+=.18*cell(p+.24*sin(p.yx+t*.5))+.025*sin(y*136.+sin(x*10.));}
 gl_FragColor=vec4(c,1.);}`}))
water.renderOrder=-5;water.frustumCulled=false;scene.add(water)
const group=p=>{let g=new T.Group();p.add(g);return g}
const ball=new T.SphereGeometry(1,32,20)
function paint(color,body=false){
 return new T.ShaderMaterial({uniforms:{ink:{value:new T.Color(color)},t:clock},vertexShader:`
 varying vec3 n,p;void main(){p=position;n=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 ink;uniform float t;varying vec3 n,p;
 void main(){vec3 N=normalize(n),c=ink;
 ${body?`float stripe=min(min(abs(p.x-.32-.1*p.y*p.y)-.116,abs(p.x+.26+.16*p.z*p.z)-.145),abs(p.x+.84)-.074);
 if(stripe<.044)c=vec3(.017,.022,.053);if(stripe<0.)c=vec3(1.,.98,.91);`:''}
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
const bodyGeo=ball.clone(),pos=bodyGeo.attributes.position
for(let i=0;i<pos.count;i++){
 let x=pos.getX(i),s=.93+.23*x-.23*Math.max(0,-x)
 pos.setY(i,pos.getY(i)*s);pos.setZ(i,pos.getZ(i)*s)
}
bodyGeo.computeVertexNormals()
paints.set('stripe',paint(0xff720e,true))
function clown(){
 let root=group(scene),tail=group(root),fins=[]
 const dark=0x241c32,orange=0xff7b13
 oval(root,'stripe',0,0,0,1,.64,.47,0,bodyGeo)
 tail.position.x=-.85
 function fin(g,x,y,z,w,h,angle){
 oval(g,dark,x,y,z,w,h,.087,angle)
 oval(g,orange,x+.035,y*.91,z,w*.92,h*.83,.099,angle)
 }
 fin(tail,-.32,0,0,.36,.39,0)
 fin(root,-.19,.46,0,.54,.235,.19)
 fin(root,-.42,-.38,0,.32,.17,-.25)
 for(let side of [-1,1]){
 let f=group(root);f.position.set(.14,-.075,.426*side);fins.push(f)
 fin(f,-.21,-.06,0,.304,.184,.31)
 oval(root,0xffe69b,.65,.13,.333*side,.192,.212,.108)
 oval(root,0x131932,.674,.126,.382*side,.159,.18,.098)
 oval(root,0xffffff,.725,.197,.473*side,.048,.052,.021)
 oval(root,0xffffff,.632,.08,.48*side,.022,.022,.012)
 oval(root,0xffa131,.68,-.125,.327*side,.1,.042,.025)
 }
 let smile=new T.CatmullRomCurve3([new T.Vector3(.833,-.116,-.242),new T.Vector3(.953,-.19,0),new T.Vector3(.833,-.116,.242)])
 root.add(new T.Mesh(new T.TubeGeometry(smile,16,.022,6),paints.get(dark)))
 return {root,tail,fins}
}
const school=Array.from({length:10},clown)
// Batch the reef by colour. Bend grass from its base in the vertex shader.
const reef=group(scene),stone=new T.SphereGeometry(1,12,9)
let W,seed
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function habitat(){
 seed=123
 for(let o of reef.children){o.dispose();o.material.dispose()}
 reef.clear()
 const pieces=new Map(),dummy=new T.Object3D()
 function add(c,x,y,z,w,h,d,r=0){
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.z=r;dummy.updateMatrix()
 if(!pieces.has(c))pieces.set(c,[])
 pieces.get(c).push(dummy.matrix.clone())
 }
 function branch(x,y,z,l,r,depth,c){
 let a=-sin(r)*l,b=cos(r)*l
 add(c,x+a*.5,y+b*.5,z,.058+l*.07,l*.65,.09,r)
 if(depth)for(let sign of [-1,1])branch(x+a,y+b,z+.01,l*.7,r+sign*(.25+rand()*.65),depth-1,c)
 }
 for(let side of [-1,1]){
 for(let i=0;i<22;i++){
 let x=side*W*rand(),h=rand()*.55+1.9*(x/W)**4
 add(0x087b9e,x,-2.92,-9,.84,h,.4)
 if(i%2)branch(x,-2.93+h,-8,.42,.2,3,0x108eaa)
 }
 for(let i=0;i<17;i++){
 let x=side*W*(.57+.48*rand()),y=-4.3+2.6*(x/W)**6
 add(i%2?0x20537a:0x236586,x,y,-5,.52+rand(),.6+rand()*.47,.55,rand())
 if(i%3===0)branch(x,y+.5,-4,.38+rand()*.35,.1,3,[0xff5971,0xff9460,0xf471ae][i%9/3])
 for(let j=0;j<4;j++)add('leaf',x,y,-4.5,.09,.45+rand()*1.25,.08,rand()-.5)
 for(let j=0;j<4;j++)add(i%2?0xa462d7:0xffb13e,x+.18*j,y+.55+rand()*.3,-3,.18,.26+rand()*.29,.2,(1-j)*.23)
 }
 for(let i=0;i<23;i++){
 let x=side*W*rand(),h=.36+rand()*.49
 add(0x103a63,x,-5,-2,.8,h,.35)
 if(i%4===0)branch(x,-4.8,-1,.48,rand()-.5,3,0x27c6ae)
 }
 }
 for(let [c,list] of pieces){
 let m=paint(c==='leaf'?0x21c694:c)
 m.vertexShader=m.vertexShader.replace('varying vec3','uniform float t; varying vec3').replace('normalMatrix*normal','normalMatrix*mat3(instanceMatrix)*normal').replace('gl_Position=',`vec4 q=instanceMatrix*vec4(position,1.);
 ${c==='leaf'?'q.x+=.09*(1.+position.y)*(1.+position.y)*sin(t*1.4+q.x);':''}
 gl_Position=`).replace('modelViewMatrix*vec4(position,1.)','modelViewMatrix*q')
 m.fragmentShader=m.fragmentShader.replace('vec3 N=', 'vec3 N=').replace('gl_FragColor=', 'c+=.07*pow(.5+.5*sin(p.y*9.+t+sin(p.x*5.+t)),6.);gl_FragColor=')
 let mesh=new T.InstancedMesh(stone,m,list.length)
 list.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));reef.add(mesh)
 }
}
const bubbles=[]
for(let i=0;i<68;i++){
 let b=new T.Mesh(i%3?new T.CircleGeometry(.012,6):new T.RingGeometry(.053,.06,24),new T.MeshBasicMaterial({color:0xd4ffff,transparent:true,opacity:.22+random()*.4}))
 scene.add(b);bubbles.push(b)
}
let count=0,score=0,miss,done,bag=[],timer,started=0
function layout(){
 W=5*(ratio.value=innerWidth/innerHeight)
 camera.left=-W;camera.right=W;camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight)
 if(!reef.children.length||reef.userData.width!==W){habitat();reef.userData.width=W}
 let portrait=W<=5,H=portrait?5.65:6.1,top=portrait?2.82:3.48
 let rows=Math.min(count,Math.max(1,Math.round(Math.sqrt(count*H/(W*1.05)))))
 let columns=Math.ceil(count/rows),dy=H/rows
 school.forEach((f,i)=>{
 f.root.visible=i<count
 let row=Math.floor(i/columns),n=Math.min(columns,count-row*columns)
 let dx=W*1.82/n
 f.size=Math.min(1.27,dx/3.75,dy/1.98)
 f.x=dx*(i-(row*columns)+(1-n)/2);f.y=top-dy*(row+.5)
 f.range=dx*.5-1.37*f.size
 })
}
window.onresize=layout
function animate(ms){
 let t=clock.value=ms*.001
 bubbles.forEach((b,i)=>b.position.set(W*(2*((i*.381966)%1)-1)+.16*sin(t+i),(i*7.33+t*(.23+i%5*.08))%11-5.5,-.4))
 school.slice(0,count).forEach(({root,tail,fins,x,y,range,size},i)=>{
 let phase=t*(.37+i*.017)+i*4.31+.32,beat=t*6+i*7
 root.position.set(x+range*sin(phase),y+size*.153*sin(phase*2+i),1)
 root.rotation.y=-PI/2+1.38*Math.tanh(5*cos(phase))+.075*sin(beat)
 root.rotation.z=.09*cos(phase*2+i)
 root.rotation.x=.1*sin(phase)
 tail.rotation.y=.63*sin(beat-.85)
 fins.forEach((f,k)=>f.rotation.y=(k?1:-1)*(.43+.32*cos(beat)))
 root.scale.setScalar(size*(done?1+.05*sin(t*9+i):Math.min(1,(ms-started)/390+.15)))
 })
 renderer.render(scene,camera)
}
const music=new Audio('tide.mp3');music.loop=true;music.volume=.36
let ctx,enabled=false
function pop(freq,delay=0){
 if(!enabled)return
 const s=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.setValueAtTime(freq,s);o.frequency.exponentialRampToValueAtTime(freq*1.65,s+.11)
 g.gain.setValueAtTime(.001,s);g.gain.linearRampToValueAtTime(.08,s+.012);g.gain.exponentialRampToValueAtTime(.001,s+.19)
 o.connect(g).connect(ctx.destination);o.start(s);o.stop(s+.21)
}
$('#sound').onclick=()=>{
 ctx??=new AudioContext();ctx.resume();enabled=!enabled
 $('#sound').setAttribute('aria-pressed',enabled)
 $('#waves').setAttribute('d',enabled?'M15 8Q19 12 15 16M18 5Q25 12 18 19':'M15 9L22 16M22 9L15 16')
 if(enabled){music.play();pop(480)}else music.pause()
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
round();renderer.setAnimationLoop(animate)

// Software fallback for browsers with GPU acceleration disabled.
function software(){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
 const tile=document.createElement('canvas'),ctx=tile.getContext('2d')
 let S
 function fish(f){
 const s=Math.ceil(Math.min(130,S*f.size)),w=4*s,h=2*s
 if(tile.width!==w){tile.width=w;tile.height=h}
 const frame=ctx.createImageData(w,h),pixels=new Uint32Array(frame.data.buffer)
 const depth=new Float32Array(w*h).fill(-Infinity)
 const normal=new T.Matrix3(),p=new T.Vector3(),n=new T.Vector3()
 f.root.updateMatrixWorld()
 f.root.traverse(o=>{
 if(!o.isMesh)return
 const m=o.matrixWorld,geo=o.geometry,idx=geo.index.array,attr=geo.attributes
 const k=s/f.size,ink=o.material.uniforms.ink.value.clone().convertLinearToSRGB()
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
 else if(stripe<.044){red=30;g=26;blue=49}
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
 let t=clock.value,w=canvas.width,h=canvas.height
 let grad=c.createLinearGradient(0,0,0,h)
 ;['#84f6ef','#08b6d2','#0584b9','#035594','#53c5cc'].forEach((v,i)=>grad.addColorStop(i/4,v))
 c.fillStyle=grad;c.fillRect(0,0,w,h)
 for(let i=0;i<19;i++){
 let x=(i*.087-.3+.025*sin(t*.3+i))*w
 c.fillStyle='#e2ffff13';c.beginPath();c.moveTo(x,0);c.lineTo(x+w*.036,0);c.lineTo(x+w*.34,h);c.lineTo(x+w*.21,h);c.fill()
 }
 c.strokeStyle='#dfffff44';c.lineWidth=2
 for(let i=0;i<65;i++){
 c.beginPath();c.ellipse((i*.618%1)*w,((i*.371)%1)*h*.08+4*sin(t+i),S*(.5+.23*sin(t+i)),S*.084,0,0,PI*2);c.stroke()
 }
 const obj=new T.Object3D()
 for(let mesh of [...reef.children].sort((a,b)=>a.instanceMatrix.array[14]-b.instanceMatrix.array[14])){
 let color=mesh.material.uniforms.ink.value
 c.fillStyle='#'+color.getHexString()
 for(let i=0;i<mesh.count;i++){
 mesh.getMatrixAt(i,obj.matrix);obj.matrix.decompose(obj.position,obj.quaternion,obj.scale)
 let {x,y}=obj.position
 c.beginPath();c.ellipse((x+W)*S,(5-y)*S,obj.scale.x*S,obj.scale.y*S,-obj.rotation.z+(obj.scale.y>1&&obj.scale.x<.2?.17*sin(x+t):0),0,PI*2);c.fill()
 }
 }
 for(let b of bubbles){
 c.beginPath();c.arc((W+b.position.x)*S,(5-b.position.y)*S,b.geometry.type==='RingGeometry'?5:1.2,0,7);c.stroke()
 }
 school.slice(0,count).forEach(fish)
 }
 return {domElement:canvas,setPixelRatio(){},setSize(w,h){canvas.width=w;canvas.height=h;S=h/10},render,setAnimationLoop(fn){function loop(t){fn(t);requestAnimationFrame(loop)}requestAnimationFrame(loop)}}
}
