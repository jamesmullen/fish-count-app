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
uniform float gape,yaw,phase,zoom,aspect;
uniform vec2 anchor;
varying vec3 N,P;
varying float part;
void main(){
 vec3 p=mix(position,wide,gape);
 P=p;part=zone;
 vec3 n=mix(normal,wideNormal,gape);
 float tail=max(0.,-p.z);
 p.x+=tail*tail*.022*(.19+.81*abs(sin(yaw)))*sin(phase+.61*p.z);
 mat2 rot=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw));
 p.xz=rot*p.xz;n.xz=rot*n.xz;
 N=n;
 // Reserve a depth slice between the reef and the school, so the moving
 // jaws can pass behind every fish without reaching the camera near plane.
 gl_Position=vec4((p.xy*zoom/(1.+max(0.,-p.z)*.113*cos(yaw)*cos(yaw))+anchor)*vec2(1./aspect,1.),.76-p.z*.02,1.);
}`
const fragmentShader=`
varying vec3 N,P;
varying float part;
uniform float fog;
void main(){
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
 gl_FragColor=vec4(mix(c,vec3(.002,.076,.14),fog),1.);
 #include <colorspace_fragment>
}`
const ease=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
export function greatWhite(scene){
 const uniforms={}
 for(const key of ['gape','yaw','phase','zoom','aspect','fog'])uniforms[key]={value:0}
 uniforms.anchor={value:new T.Vector2()}
 const mesh=new T.Mesh(sharkGeometry(),new T.ShaderMaterial({
  uniforms,vertexShader,fragmentShader,side:T.DoubleSide
 }))
 mesh.frustumCulled=false
 mesh.renderOrder=-2
 mesh.visible=false
 scene.add(mesh)
 let warning=null,attack=null,origin=null,bitten=false,ended=false
 const u=uniforms
 return {
  mesh,
  reset(){warning=attack=null;mesh.visible=bitten=ended=false},
  warn(t){warning=t},
  strike(t){
   attack=t
   origin={x:u.anchor.value.x,y:u.anchor.value.y,yaw:u.yaw.value,zoom:u.zoom.value}
  },
  update(t,aspect,onBite,onEnd){
   if(warning===null)return null
   mesh.visible=true
   u.aspect.value=aspect
   const size=Math.min(aspect,.87)
   const age=t-warning
   u.phase.value=age*2.5
   if(attack===null){
    const a=age*.46
    u.anchor.value.set(.56*aspect*sin(a),.105+.045*sin(a*1.8))
    u.yaw.value=1.57*Math.tanh(4*cos(a))
    u.zoom.value=.114*size*ease(age,0,.64)
    u.fog.value=.999
    u.gape.value=0
    return null
   }
   const s=t-attack,turn=ease(s,0,.68),rush=ease(s,.48,1.68)
   u.anchor.value.set(origin.x*(1-turn),origin.y*(1-turn)+.105*turn)
   u.yaw.value=origin.yaw*(1-turn)
   u.zoom.value=T.MathUtils.lerp(origin.zoom,.115*size,turn)+size*.75*rush*rush
   u.gape.value=ease(s,.64,1.39)*(1-ease(s,1.61,1.82))
   u.fog.value=.999*(1-ease(s,.45,1.52))
   if(s>=1.745&&!bitten){bitten=true;onBite()}
   if(s>=2.26&&!ended){ended=true;onEnd()}
   return {pull:ease(s,.76,1.69),scale:1-ease(s,1.32,1.75),gone:bitten,
    y:5*(.105-.201*u.zoom.value)}
  }
 }
}
