import * as T from 'three'

const {cos,sin,PI}=Math
// z points towards the nose. Both jaw poses share the same topology.
export function sharkGeometry(){
 const positions=[],open=[],zones=[],index=[]
 function strip(rows,n,point,kind=0){
  const offset=zones.length
  for(let r=0;r<rows;r++)for(let j=0;j<n;j++){
   const a=2*PI*j/n
   positions.push(...point(r,a,0));open.push(...point(r,a,1));zones.push(kind)
   if(r){
    const b=offset+r*n+j,c=offset+r*n+(j+1)%n
    index.push(b-n,c-n,c,b-n,c,b)
   }
  }
 }
 // Tail stock through skull to the rim of the mouth.
 const rings=[[-6.95,.01,.01,0],[-6.45,.16,.21,0],[-6,.19,.25,0],
 [-5,.32,.45,-.03],[-4,.5,.69,-.04],[-3,.68,.88,-.04],[-2,.81,1,-.03],
 [-1,.91,1.06,0],[0,.98,1.04,.015],[.7,.97,.96,.02],[1.2,.9,.83,.04],
 [1.62,.80,.68,.05],[1.9,.73,.52,.045],[2.12,.675,.335,.01],
 [2.21,.635,.176,-.075],[2.18,.61,.049,-.135]]
 function skin(r,a,o){
  const [z,w,h,y]=rings[r],q=Math.max(0,(r-10)/5)
  const s=sin(a),c=cos(a)
  return [(w+.095*q*o)*c,y+h*s+Math.sqrt(q)*o*(.435*s-.066),
    z-q*(.38*c*c+.27*Math.max(0,-s))-.16*q*o]
 }
 strip(rings.length,32,skin)
 // Concave throat and inner gums.
 strip(5,32,(r,a,o)=>{
  const [x,y,z]=skin(15,a,o),t=r/4
  return [x*(1-t*t),y*(1-t*t)-(.135+.066*o)*t*t,z-t*.8]
 },1)
 function oval(x,y,z,w,h,d,zone){
  strip(7,10,(r,a)=>{
   const b=PI*(r/6-.5)
   return [x+w*cos(a)*cos(b),y+h*sin(a)*cos(b),z+d*sin(b)]
  },zone)
 }
 for(const s of [-1,1]){
  oval(.695*s,.266,1.762,.093,.105,.094,2)
  oval(.674*s,.306,1.841,.022,.022,.021,3)
  oval(.442*s,.128,2.024,.026,.019,.031,2)
 }
 // A tooth grows inward from its own point on the moving gum line.
 for(const [upper,total,rear] of [[true,8,false],[false,7,false],[false,8,true]]){
  for(let k=0;k<total;k++){
   const u=(k-(total-1)/2)/(total/2),a=Math.acos(u*.944)*(upper?1:-1)
   strip(4,6,(r,b,o)=>{
    const [x,y,z]=skin(15,a,o)
    const size=[.87,.94,.39,.04][r],f=[-.06,.12,.82,1][r]
    const len=(.032+.141*o)*(1-.37*u*u)*(rear?.84:1)
    return [x*(rear?.89:.98)+.072*size*cos(b)-.022*f*u,
     y+(upper?-1:1)*(len*f+(rear?.008+.117*o:0)),
     z-(rear?.115:.038)+.032*size*sin(b)+.02*f]
   },rear?5:4)
  }
 }
 // Fin cross sections are swept from root to tip.
 function fin(points,lateral=false){
  strip(points.length,8,(r,a)=>{
   const [x,y,z,length,thick]=points[r]
   return [x+(lateral?0:thick*sin(a)),y+(lateral?thick*sin(a):0),z+length*cos(a)]
  },6)
 }
 fin([[0,.81,-1.25,.86,.17],[0,1.1,-1.28,.61,.12],[0,1.42,-1.53,.36,.085],[0,1.74,-1.79,.15,.05],[0,1.87,-2,.01,.01]])
 fin([[0,.32,-4.88,.47,.11],[0,.59,-4.94,.19,.062],[0,.76,-5.18,.01,.01]])
 for(const s of [-1,1]){
  fin([[s*.64,-.28,.33,.81,.16],[s*1.06,-.42,.05,.63,.13],[s*1.48,-.65,-.38,.4,.09],[s*1.84,-.92,-1,.16,.05],[s*2,-1.04,-1.33,.012,.01]],true)
  fin([[s*.33,-.7,-2.16,.5,.1],[s*.54,-1.08,-2.45,.23,.06],[s*.61,-1.2,-2.7,.01,.01]],true)
  fin([[0,0,-6.67,.58,.15],[0,s*.24,-6.85,.57,.14],[0,s*.68,-7.16,.44,.1],[0,s*1.12,-7.63,.24,.07],[0,s*1.39,-8.08,.012,.01]])
 }
 const g=new T.BufferGeometry()
 g.setIndex(index)
 for(const [data,name] of [[open,'wide'],[positions,'rest']]){
  g.setAttribute('position',new T.Float32BufferAttribute(data,3))
  g.computeVertexNormals()
  if(name==='wide'){
   g.setAttribute('wide',g.attributes.position)
   g.setAttribute('wideNormal',g.attributes.normal)
   g.deleteAttribute('normal')
  }
 }
 g.setAttribute('zone',new T.Float32BufferAttribute(zones,1))
 return g
}

const vertexShader=`
attribute vec3 wide,wideNormal;
attribute float zone;
uniform vec4 spine[23];
uniform float gape,bank,zoom,aspect,engage;
uniform vec2 anchor;
varying vec3 N,P;
varying vec2 screen;
varying float part;
void main(){
 vec3 p=mix(position,wide,gape);
 P=p;part=zone;
 vec3 n=mix(normal,wideNormal,gape);
 // Skin the longitudinal stations on a chain of fixed-length links.
 // The caudal fin keeps its chord length even during the return stroke.
 float u=clamp(2.*p.z+17.,0.,21.999);
 int k=int(u);
 vec4 bone=mix(spine[k],spine[k+1],fract(u));
 vec2 tangent=normalize(bone.zw);
 vec2 side=vec2(tangent.y,-tangent.x);
 mat2 roll=mat2(cos(bank),sin(bank),-sin(bank),cos(bank));
 p.xy=roll*p.xy;n.xy=roll*n.xy;
 p.xz=bone.xy+side*p.x;
 n.xz=mat2(side,tangent)*n.xz;
 N=n;
 vec2 projected=(p.xy*zoom/(1.+max(0.,-p.z)*.124*tangent.y*tangent.y)+anchor)*vec2(1./aspect,1.);
 screen=.5+.5*projected*vec2(1.,-1.);
 // During the lunge the throat stays behind the gathered school at z=-3.
 // The teeth and lips travel in front of it, closing over the fish.
 float depth=mix(.76-.02*p.z,clamp(-.17-.14*(p.z-1.58),-.48,.96),engage);
 gl_Position=vec4(projected,depth,1.);
}`
const fragmentShader=`
varying vec3 N,P;
varying float part;
varying vec2 screen;
uniform float fog,aspect,clock;
bool behindShelf(){
 // Match garden() and reefPoint() in reef.glsl, including the shelf's drift.
 float x=screen.x*max(1.,aspect/.59);
 float y=screen.y;
 if(x>.18||y<.4||y>.55)return false;
 float shelf=1.-smoothstep(.49,.54,y);
 float drift=.1+.34*shelf+.90*smoothstep(.48,.539,y);
 x=(x-.5)*922.+470.5+8.*sin(clock)*drift;
 y=(y-.5)*1655.+836.+3.4*sin(clock+.75)*drift;
 float top=702.+.207*x+.15*max(0.,x-83.)+.36*max(0.,x-139.);
 float bottom=min(909.-.78*x,958.-1.21*x);
 return x<157.&&y>=top&&y<=bottom;
}
void main(){
 if(fog>.6&&behindShelf())discard;
 vec3 n=normalize(N);
 if(n.z<0.)n=-n;
 float sun=max(0.,dot(n,normalize(vec3(.27,.92,.35))));
 float edge=pow(1.-n.z,3.);
 float border=-.12+.33*smoothstep(1.03,2.09,P.z)+.024*sin(11.*P.z+P.x*6.)+.015*sin(26.*P.z);
 float belly=1.-smoothstep(border-.035,border+.035,P.y);
 vec3 c=mix(vec3(.044,.154,.295),vec3(.87,.91,.96),belly);
 if(part>5.5)c=vec3(.056,.18,.315);
 if(part<.5 && abs(P.x)>.83 && P.z>-.6 && P.z<.58){
  float cut=P.z-.44*P.y*P.y;
  float grooves=abs(fract(cut*5.+.5)-.5);
  c*=1.-.58*(1.-smoothstep(.018,.123,grooves))*(1.-smoothstep(.2,.51,abs(P.y)))*step(-.48,cut)*step(cut,.48);
 }
 c*=vec3(.27,.37,.51)+sun*vec3(.84,.71,.56);
 if(part<.5)c+=belly*vec3(.36,.33,.3)*smoothstep(-1.,-.04,n.y);
 c+=vec3(.71,.55,.35)*pow(sun,12.)+edge*vec3(.08,.15,.21);
 if(part>.5&&part<1.5)c=mix(vec3(.019,.003,.011),vec3(.24,.038,.055),smoothstep(1.28,2.16,P.z));
 if(part>1.5&&part<2.5)c=vec3(.004,.009,.019)+.045*edge;
 if(part>2.5&&part<3.5)c=vec3(1.,.96,.83);
 if(part>3.5&&part<5.5)c=vec3(1.,.84,.65)*(.57+.43*sun)*(part>4.5?.61:1.);
 // Distant blue silhouette with just enough side light to pick out a gill,
 // the pale underside and the shoulder as it crosses the central beam.
 float shaft=1.-smoothstep(.04,.22,abs(screen.x-.718+.383*screen.y));
 vec3 distant=mix(vec3(.0009,.048,.105),vec3(.002,.108,.171),.58*sun+.35*belly);
 distant+=shaft*vec3(.0005,.023,.028);
 if(part>1.5&&part<3.5)distant*=.58;
 gl_FragColor=vec4(mix(c,distant,fog),1.);
 #include <colorspace_fragment>
}`
const ease=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
const mix=T.MathUtils.lerp
const clamp=T.MathUtils.clamp

// A racetrack in X/Z. Stations sample distance along it in body units,
// so the nose rounds each bend before the trunk, peduncle and tail.
function patrol(age,aspect,depart,u){
 const size=Math.min(aspect,.87)
 const radius=4.55,zoom=.108*size
 const straight=.91*aspect/zoom-radius
 const half=2*straight+PI*radius
 const speed=half/7.8
 function path(s){
  const lap=Math.floor((s+straight)/half)
  const local=s-lap*half,dir=lap%2?-1:1
  const angle=Math.max(0,(local-straight)/radius)
  return {x:dir*(Math.min(local,straight)+radius*sin(angle)),a:.5*PI+PI*lap+angle}
 }
 const start=age*speed+2.9
 const pivot=path(start+2.25)
 const dir=sin(pivot.a)>=0?1:-1
 const angle=dir*PI*.5
 const turn=Math.atan2(sin(angle-pivot.a),cos(angle-pivot.a))
 // Continue on a tangent if already broadside, otherwise finish a
 // constant-radius redirect before clearing the nearer edge of the frame.
 function route(z){
  const d=z-2.25
  if(d<=0)return path(start+z)
  const length=radius*Math.abs(turn)
  const a=pivot.a+turn*Math.min(1,d/Math.max(.0001,length))
  const arc=radius*Math.sign(turn)*(cos(pivot.a)-cos(a))
  return {a,x:pivot.x+arc+dir*Math.max(0,d-length)}
 }
 const exitDistance=aspect/zoom+11-dir*pivot.x+radius*Math.abs(turn)
 const travel=speed*depart+(exitDistance-1.12*speed)*(depart/1.12)**2
 const pose=route(travel)
 u.anchor.value.set(pose.x*zoom,.157+.038*sin(age*.86)+.048*clamp(pose.x*zoom/aspect,-1,1))
 u.zoom.value=zoom*(.91+.09*cos(PI*age/7.8))*ease(age+depart,0,.55)
 u.fog.value=.984
 u.gape.value=u.engage.value=0
 u.yaw.value=pose.a
 const ahead=route(travel+1.5).a,behind=route(travel-2).a
 u.bank.value=clamp((ahead-behind)*.32,-.24,.24)
 poseSpine(u.spine.value,z=>route(travel+z).a,(age+depart)*3.9+depart*depart*4.8,1)
}

// Integrate angular displacement rather than translating the tail sideways.
// A travelling wave builds toward the caudal peduncle and flicks the fluke.
function poseSpine(bones,heading,phase,amplitude){
 for(let i=0;i<23;i++){
  const z=(i-17)*.5
  const force=.075+.52*ease(-z,.6,6.3)+.36*ease(-z,6.1,7.9)
  const a=heading(z)+amplitude*force*sin(phase+.77*z)
  bones[i].set(0,0,sin(a),cos(a))
 }
 for(const dir of [-1,1]){
  for(let i=17+dir;i>=0&&i<23;i+=dir){
   const prev=bones[i-dir],b=bones[i]
   const scale=.5*dir/Math.hypot(prev.z+b.z,prev.w+b.w)
   b.x=prev.x+(prev.z+b.z)*scale
   b.y=prev.y+(prev.w+b.w)*scale
  }
 }
}

export function greatWhite(scene){
 const u={}
 for(const key of ['gape','yaw','zoom','aspect','fog','clock','bank','engage'])u[key]={value:0}
 u.anchor={value:new T.Vector2()}
 u.spine={value:Array.from({length:23},()=>new T.Vector4())}
 const mesh=new T.Mesh(sharkGeometry(),new T.ShaderMaterial({
  uniforms:u,vertexShader,fragmentShader,side:T.DoubleSide
 }))
 mesh.frustumCulled=false
 mesh.renderOrder=-2
 mesh.visible=false
 scene.add(mesh)
 let warning=null,attack=null,bitten=false,ended=false
 return {
  mesh,
  reset(){warning=attack=null;mesh.visible=bitten=ended=false},
  warn(t){warning=t},
  strike(t){attack=t},
  update(t,aspect,onBite,onEnd){
   if(warning===null)return null
   u.aspect.value=aspect
   u.clock.value=(t%24)*PI/6
   const s=attack===null?0:Math.max(0,t-attack)
   if(s<1.26){
    mesh.visible=s<1.12
    if(mesh.visible)patrol(t-s-warning,aspect,s,u)
    return null
   }
   mesh.visible=true
   const rush=ease(s,1.26,2.59),recoil=ease(s,2.77,3.25)
   const size=Math.min(aspect,.87)
   const lift=.105+.034*ease(s,2.42,2.72)-.045*recoil
   u.anchor.value.set(0,lift)
   u.yaw.value=u.bank.value=0
   poseSpine(u.spine.value,()=>0,s*8.5,.45-.41*rush)
   u.zoom.value=size*(.86*rush*rush+.04*ease(s,1.26,1.49)-.13*recoil)
   u.gape.value=ease(s,1.72,2.41)*(1-ease(s,2.52,2.81))
   u.fog.value=.986*(1-ease(s,1.36,2.36))
   u.engage.value=ease(s,2.40,2.59)
   if(s>=2.78&&!bitten){bitten=true;onBite()}
   if(s>=3.26&&!ended){ended=true;onEnd()}
   return {pull:ease(s,1.77,2.75),scale:1-.51*ease(s,2.12,2.68),depth:-3,gone:bitten,
    y:5*(lift-(.135+.066*u.gape.value)*u.zoom.value)}
  }
 }
}
