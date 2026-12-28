import * as T from 'three'
import {sharkGeometry} from './white-model.js'
export {sharkGeometry}
const {cos,sin,PI}=Math
const vertexShader=`
attribute vec3 wide,wideNormal;
attribute float zone;
uniform vec4 spine[23];
uniform float gape,bank,zoom,aspect,engage,pitch;
uniform vec2 anchor;

uniform float yaw;
varying vec3 localPoint,localNormal;
varying vec2 screen;
flat out float id;
void main(){
 float front=abs(cos(yaw));
 float blend=zone==3.?front:gape;
 vec3 point=mix(position,wide,blend);
 localPoint=point;
 localNormal=mix(normal,wideNormal,blend);
 id=zone;
 if(zone==0.)point.y+=front*(13.*(1.-gape)*smoothstep(0.,111.,270.-point.y)+10.*smoothstep(104.,160.,point.y-270.));
 point.y-=front*.059*(point.x-943.);
 vec3 p=vec3(-point.z,300.-point.y,point.x-1100.)/135.;
 // Skin the longitudinal stations on a chain of fixed-length links.
 // The caudal fin keeps its chord length even during the return stroke.
 float u=clamp(2.*p.z+17.,0.,21.999);
 int k=int(u);
 vec4 bone=mix(spine[k],spine[k+1],fract(u));
 vec2 tangent=normalize(bone.zw);
 vec2 side=vec2(tangent.y,-tangent.x);
 mat2 roll=mat2(cos(bank),sin(bank),-sin(bank),cos(bank));
 p.xy=roll*p.xy;
 p.xz=bone.xy+side*p.x;

 // Bank into the center and level out before the bite.
 mat2 climb=mat2(cos(pitch),-sin(pitch),sin(pitch),cos(pitch));
 p.yz=climb*p.yz;

 vec2 projected=(p.xy*zoom/(1.-(p.z+.52)*.0529*tangent.y*tangent.y)+anchor)*vec2(1./aspect,1.);
 screen=.5+.5*projected*vec2(1.,-1.);
 // During the lunge the throat stays behind the gathered school at z=-3.
 // The teeth and lips travel in front of it, closing over the fish.
 float depth=mix(.76-.02*p.z,clamp(-.17-.14*(p.z-1.29),-.48,.96),engage);
 gl_Position=vec4(projected,depth,1.);
}`

const fragmentShader=`
varying vec3 localPoint,localNormal;
flat in float id;
uniform float yaw,gape;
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

 vec3 p=localPoint,n=localNormal;
 float opening=gape,tilt=0.;
 float viewAngle=asin(clamp(abs(cos(yaw)),0.,1.));
 vec3 N=normalize(n);if(dot(N,vec3(p.x-850.,p.y-290.,p.z)*vec3(.01,1,1))<0.)N=-N;
 float x=p.x,y=p.y,l=-N.y; 
 float b=292.+29.*smoothstep(396.,505.,x)-6.*smoothstep(510.,565.,x)+10.*smoothstep(565.,610.,x)-9.*smoothstep(611.,670.,x)+28.*smoothstep(668.,746.,x)-6.*smoothstep(738.,790.,x)+6.*smoothstep(844.,895.,x)-16.*smoothstep(1050.,1110.,x)-22.*smoothstep(1145.,1205.,x)+4.*smoothstep(1201.,1230.,x)-12.*smoothstep(1220.,1285.,x)-11.*smoothstep(1300.,1410.,x);
 b+=smoothstep(310.,478.,x)*(1.-smoothstep(1210.,1325.,x))*(1.4*sin(x*.107)+.95*sin(x*.28)+.7*sin(x*.47)+.33*sin(x*.89)+.3*sin(x*1.63));
 if(id==0.)l=mix(l,clamp((294.-y)/max(36.,129.-.295*(x-1100.)),-1.,1.)*.82,smoothstep(1150.,1370.,x));
 vec3 c=mix(vec3(.13,.29,.43),vec3(.22,.404,.57),.56+.42*l);
 c=mix(c,vec3(1.,.91,.8),smoothstep(.52,1.,l));
 if(id==0.){
 c=mix(c,mix(vec3(.21,.37,.5),vec3(.90,.905,.92),smoothstep(-1.05,-.17,l-.05)),smoothstep(b-2.8,b+2.8,y)*smoothstep(287.,404.,x));
 for(int i=0;i<3;i++){
 float q=y-300.,dx=x-1065.-30.*float(i)-q*q*.004;
 float f=1.-smoothstep(28.,77.,abs(q));
 c*=1.-.76*exp(-abs(dx)*.52)*f;
 c+=.082*exp(-abs(dx-6.)*.16)*f;
 }}
 if(id==1.||id==2.)c=mix(vec3(.12,.27,.415),vec3(.73,.82,.92),pow(1.-abs(N.z),.84));
 if(id==3.)c=mix(vec3(.14,.32,.47),vec3(.79,.86,.95),smoothstep(.0,1.,(y-325.)/215.+(x-950.)*.0024+.045*l));
 if(id==4.)c=vec3(.035,.064,.10)+.09*max(l,0.)-.05*smoothstep(.7,.95,abs(N.z));
 if(id==8.||id==9.)c=vec3(1.,.93,.81)*(.91+.115*l-.08*abs(N.z))*(id==9.?.78:1.);

 if(id==6.)c=vec3(.12,.26,.36);
 if(id==7.){float r=length(vec2(p.z/(67.+20.*opening),(y-337.+9.*opening)/(9.+(y>317.?41.:64.)*opening)));c=mix(vec3(.165,.065,.108),vec3(.64,.285,.29),smoothstep(.79,1.05,r));}
 if(id==0.){c=mix(c,vec3(.135,.285,.425),1.-smoothstep(253.,385.,x));c*=1.-.39*exp(-pow(abs((x-975.)*.011),2.)-pow(abs((y-371.)*.022),2.));c*=1.-.65*exp(-length(vec2(x-1305.,y-265.))*.082);}
 if(id==2.)c+=.09*smoothstep(0.,110.,abs(y-285.));
 if(id==0.){c*=1.-.38*exp(-length(vec2(x-1247.,2.4*(y-336.)))*.055);c+=.085*exp(-abs(y-271.)*.12)*smoothstep(1380.,1436.,x);}
 if(id==1.||id==2.)c+=.16*max(l,0.);
 if(id==0.&&x>1180.)c=mix(c,vec3(.88,.89,.898),smoothstep(339.,365.,y)*(1.-smoothstep(365.,403.,y))*smoothstep(1180.,1340.,x));
 if(id==0.){
  float z=abs(p.z), by=289.-opening*61.+(.18+.22*opening)*(sqrt(144.+z*z)-12.)+.00086*z*z+14.*smoothstep(109.,130.,z)+1.7*sin(z*.32)*smoothstep(48.,103.,z);
  float q=length(vec2(z,(y-294.)*.94));
  vec3 face=mix(vec3(.205,.375,.53),vec3(.98,.87,.77),(1.-smoothstep(151.-opening*5.,293.-opening*9.,y+z*z*.0071-opening*.049*(x-1050.)))*1.03);
  vec3 jaw=mix(vec3(.79,.826,.851),vec3(.18,.34,.5),smoothstep(311.+opening*72.,463.,y+z*z*.001));
  face=mix(face,jaw,smoothstep(by-3.,by+3.,y));
  face*=1.-.036*smoothstep(88.,136.,q);
  face+=vec3(.115,.135,.155)*smoothstep(117.+opening*11.,139.+opening*11.,q);
  face*=1.-.21*exp(-length(vec2(z-74.,y-266.+29.*opening))*.083);
  face+=vec3(.061,.074,.083)*smoothstep(95.,135.,q)*(1.-smoothstep(263.,340.,y));
  float r=length(vec2(z/(67.+20.*opening),(y-337.+9.*opening)/(9.+(y>317.?41.:64.)*opening)));
  float mouthR=length(vec2(z/(67.+20.*opening),(y-337.+8.*opening)/(9.+(y>327.?55.:63.)*opening)));
  face*=1.-.34*exp(-abs(mouthR-1.)*mix(1.1,6.,opening));
  face+=vec3(.10,.085,.062)*exp(-abs(mouthR-1.3)*mix(.35,6.,opening))*(1.-smoothstep(82.,110.,z));
  face+=.085*exp(-abs(z-90.)*.04)*(1.-smoothstep(195.,285.,y));
  face*=1.-.28*exp(-abs(z-80.)*.14-abs(y-271.+30.*opening)*.072);
  c=mix(c,face,smoothstep(660.,890.,x)*abs(sin(viewAngle)));
 }
 if(id==3.){
  float span=abs(p.z);
  float edge=smoothstep(.0,1.,clamp((p.x-810.)/235.+.85*(span-120.)/245.,0.,1.));
  vec3 fin=mix(vec3(.07,.18,.325),vec3(.39,.56,.734),edge*.55+.21*span/370.);
  fin+=vec3(.54,.46,.41)*pow(1.-abs(N.y),1.6);
  fin*=.64+.36*smoothstep(92.,209.,span);
  c=mix(c,fin,.85*max(abs(sin(viewAngle)),abs(sin(tilt))));
 }
 if(id==0.&&abs(tilt)>1.)c=mix(vec3(.115,.27,.41),vec3(.91,.82,.75),exp(-p.z*p.z/2250.)*smoothstep(490.,1480.,x));
 if(id==0.&&abs(tilt)>1.)c+=.15*pow(1.-abs(N.y),1.6);
 if(id==4.)c=vec3(.03,.04,.055)+vec3(.085,.11,.15)*smoothstep(-.4,1.,l);
 if(id==1.&&abs(sin(viewAngle))>.9)c=mix(vec3(.11,.26,.415),vec3(.67,.76,.84),.2+.63*pow(1.-abs(N.z),1.6));
 if(id==10.)c=mix(vec3(.16,.06,.085),vec3(.69,.36,.335),smoothstep(1220.,1350.,x));
 if(id==4.)c+=vec3(.08,.09,.12)*smoothstep(.38,.97,l);
 if(id==4.)c+=vec3(.07,.08,.09)*smoothstep(.42,1.,abs(N.x));
 if(id==11.)c=mix(vec3(.38,.105,.115),vec3(.76,.35,.30),smoothstep(-1.,1.,l));
 if(id==4.)c*=.85+.15*smoothstep(-.6,.9,l);
 if(id==7.)c=mix(vec3(.162,.061,.102),vec3(.32,.15,.185),smoothstep(1245.,1355.,x));
 if(id==10.)c*=vec3(.94,.98,.99);
 if(id==0.&&x>1170.)c*=1.-.17*exp(-length(vec2((x-1250.)*.6,y-336.))*.062)*(1.-abs(sin(viewAngle)));
 if(id==3.&&viewAngle<.1&&tilt==0.)c=mix(vec3(.145,.33,.49),vec3(.72,.81,.905),smoothstep(.015,1.04,(p.y-329.)/188.+.0033*(x-945.)+.022*(1.-l)));
 if(id==0.&&tilt==0.&&viewAngle<.1)c=mix(c,vec3(.12,.28,.435),.84*exp(-abs(y-158.)*.056)*smoothstep(767.,820.,x)*(1.-smoothstep(947.,1000.,x)));
 if(id==0.&&tilt==0.&&viewAngle<.1)c*=1.-.18*exp(-pow(abs((x-981.)*.009),2.)-pow(abs((y-385.)*.019),2.));
 if(id==1.&&abs(tilt)>.9)c=mix(vec3(.16,.33,.51),vec3(.66,.75,.84),pow(max(l,0.),1.5));
 if(id==0.&&abs(tilt)>.9){
  float stripe=abs(fract((x-1065.-.004*pow(abs(y-300.),2.))/30.+.5)-.5);
  if(x>1050.&&x<1150.)c*=1.-.55*exp(-stripe*10.)*smoothstep(82.,118.,abs(p.z));
 }
 if(id==3.&&abs(tilt)>.9)c+=vec3(.38,.37,.35)*pow(1.-abs(N.y),1.35);
 if(id==0.&&viewAngle>1.)c+=vec3(.05,.035,.015)*exp(-abs(y-339.-opening*30.)*.06);
 // Surface-bound nares follow the widening snout without clipping into it.
 if(id==0.&&x>1350.){
  float dz=abs(p.z)-48.+1.*opening;
  float dy=y-297.+52.*opening;
  float r=length(vec2((dz+.20*dy)/3.35,dy/4.4));
  float mask=smoothstep(1346.,1366.,x);
  c+=vec3(.092,.10,.11)*mask*exp(-abs(r-1.13)*4.)*smoothstep(-3.,4.,dy);
  c=mix(c,mix(vec3(.022,.042,.066),vec3(.096,.16,.22),smoothstep(-3.,5.,dy)),mask*(1.-smoothstep(.67,1.06,r)));
 }
 if(id==4.){
  float dist=length(vec2((x-1305.)/15.5,(y-265.+22.*opening)/15.5));
  c+=vec3(.085,.118,.15)*exp(-abs(dist-.70)*8.)*(1.-abs(sin(viewAngle)));
  c*=1.-.6*smoothstep(.8,1.,dist)*(1.-abs(sin(viewAngle)));
 }
 if(id==0.&&abs(tilt)<.1&&viewAngle<.1){
  c=mix(c,vec3(.125,.284,.44),.58*exp(-abs(y-161.)*.047)*smoothstep(766.,823.,x)*(1.-smoothstep(934.,1003.,x)));
  c+=vec3(.1,.098,.08)*smoothstep(1140.,1340.,x)*exp(-abs(y-245.-(x-1340.)*.38)*.045);
  c*=1.-.32*exp(-length(vec2(.45*(x-1260.),y-337.))*.075);
 }
 if(abs(tilt)<.1&&abs(viewAngle)<.1){
  if(id==3.) {
   float d=length(vec2((x-948.)/108.,(y-353.)/55.));
   c*=1.-.18*exp(-abs(d-1.)*5.)*(1.-smoothstep(329.,370.,y));
   c+=vec3(.015,.018,.022)*smoothstep(368.,522.,y);
  }
  if(id==2.||id==0.){
   vec3 joint=mix(vec3(.087,.206,.335),vec3(.17,.33,.48),smoothstep(0.,42.,abs(y-291.)));
   c=mix(c,joint,smoothstep(160.,251.,x)*(1.-smoothstep(263.,340.,x))*(1.-smoothstep(15.,59.,abs(y-291.))));
  }
  if(id==1.&&x<600.&&y>315.)c=mix(vec3(.09,.22,.36),vec3(.65,.77,.84),smoothstep(336.,385.,y));
  if(id==1.&&y<182.)c+=vec3(.10,.095,.085)*pow(max(0.,l),1.4);
  if(id==0.)c+=vec3(.068,.080,.10)*exp(-abs(y-302.)*.023)*smoothstep(670.,920.,x)*(1.-smoothstep(992.,1080.,x));
 }
 if(id==0.&&viewAngle<.1&&tilt==0.){
  c=mix(c,vec3(.93,.92,.905),.48*exp(-pow(abs((x-1215.)*.008),2.)-pow(abs((y-349.)*.027),2.)));
  c*=1.-.26*exp(-length(vec2(.42*(x-1250.),y-337.))*.137);
  c*=1.-.32*exp(-pow(abs((x-1033.)*.019),2.)-pow(abs((y-364.)*.032),2.));
 }
 if(id==3.&&viewAngle<.1&&tilt==0.)c+=vec3(.14,.135,.123)*exp(-abs(y+(.72*(x-951.))-436.)*.092);
 if(id==0.&&viewAngle<.1&&tilt==0.){
  float soft=exp(-pow(abs((x-1268.)*.013),2.)-pow(abs((y-325.)*.062),2.));
  c=mix(c,vec3(.87,.86,.855),.6*soft);
  c*=1.-.29*exp(-length(vec2((x-1243.)*.56,y-337.))*.1);
  c+=vec3(.13,.12,.12)*exp(-abs(y-347.)*.095)*smoothstep(1240.,1340.,x);
 }
 if(id==1.&&viewAngle<.1&&tilt==0.&&x>730.&&y<185.)c+=vec3(.23,.2,.18)*smoothstep(820.,956.,x)*smoothstep(.15,.97,l);
 if(id==4.){
  vec3 V=normalize(vec3(sin(viewAngle),-sin(tilt),cos(viewAngle)*cos(tilt)));
  vec3 H=normalize(V+normalize(vec3(.85,-.83,.82*sign(p.z))));
  vec3 eye=vec3(1305.,270.-28.*opening,sign(p.z)*76.54);
  eye.z*=1.+opening*.107;
  eye.y+=opening*(-5.+.098*(eye.y-300.)+14.);
  vec3 radial=(p-eye)/vec3(14.4,13.8,8.);
  vec3 eyeN=normalize(mix(N,normalize(radial),.69));
  float gloss=pow(max(0.,dot(eyeN,H)),mix(58.,36.,abs(sin(viewAngle))));
  c=mix(c,vec3(1.,.972,.866),smoothstep(.095,.375,gloss));
 }
 
 if(id==12.) {
  float lip=length(vec2(p.z/87.,(p.y-325.)/(p.y<325.?72.:65.)));
  c=mix(vec3(.32,.105,.114),vec3(.81,.815,.825),smoothstep(.93,1.09,lip));
  if(opening<.001)discard;
 }
 if(id==3.&&viewAngle>.95){
  float t=(abs(p.z)-135.)/139.;
  float edge=(392.+33.*t+56.*t*t+2.*pow(abs(t),6.)-7.*exp(-7.*max(-.23,t))-p.y)/max(1.,34.*sqrt(max(0.,1.-t*t))*(1.-.32*t)+3.*exp(-6.*max(-.23,t)));
  c=mix(vec3(.125,.266,.407),vec3(.405,.56,.737),.5*max(t,0.)+.39*smoothstep(-.73,.95,edge));
  c+=vec3(.60,.55,.50)*pow(clamp(edge,0.,1.),4.5);
 }
 if(id==0.&&abs(viewAngle)<.1&&abs(tilt)<.1){
   float tip=exp(-pow(abs(x-1340.)*.022,2.)-pow(abs(y-351.)*.064,2.));
   c+=vec3(.03,.027,.022)*tip;
 }
 if(id==5.)c=mix(vec3(.12,.26,.4),vec3(.62,.74,.83),smoothstep(377.,433.,y)+.13*pow(1.-abs(N.z),2.));
 if(id==0.&&viewAngle>1.)c+=vec3(.07,.075,.08)*smoothstep(119.,136.,abs(p.z))*(1.-smoothstep(349.,405.,y));
 if(id==0.&&viewAngle>1.)c=mix(c,vec3(.108,.19,.27),.23*exp(-abs(y-331.)*.106)*exp(-abs(abs(p.z)-69.)*.055)*(1.-opening));

 float sun=max(l,0.);
 float belly=smoothstep(292.,343.,y);
 c=pow(max((c+.055)/1.055,vec3(0.)),vec3(2.4));
 // Distant blue silhouette with just enough side light to pick out a gill,
 // the pale underside and the shoulder as it crosses the central beam.
 float shaft=1.-smoothstep(.04,.22,abs(screen.x-.718+.383*screen.y));
 vec3 distant=mix(vec3(.0009,.048,.105),vec3(.002,.108,.171),.58*sun+.35*belly);
 distant+=shaft*vec3(.0005,.023,.028);
 if(id==4.)distant*=.58;
 gl_FragColor=vec4(mix(c,distant,fog),1.-.57*smoothstep(.65,.98,fog));
 #include <colorspace_fragment>
}`
const ease=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
const mix=T.MathUtils.lerp
const clamp=T.MathUtils.clamp

// A racetrack in X/Z. Stations sample distance along it in body units,
// so the nose rounds each bend before the trunk, peduncle and tail.
function patrol(age,aspect,s,u){
 const size=Math.min(aspect,.87)
 const radius=4.55,zoom=.108*size
 const straight=.91*aspect/zoom-radius
 const half=2*straight+PI*radius
 const speed=half/7.8
 function path(s){
  // Approach along the left tangent before joining the patrol circuit.
  if(s < -straight)return {x:s,a:PI*.5}
  const lap=Math.floor((s+straight)/half)
  const local=s-lap*half,dir=lap%2?-1:1
  const angle=Math.max(0,(local-straight)/radius)
  return {x:dir*(Math.min(local,straight)+radius*sin(angle)),a:.5*PI+PI*lap+angle}
 }
 const start=age*speed-aspect/zoom-3.1
 // Ease out of the patrol along its tangent. Sample the original path at
 // strike time so a skipped frame cannot change which way the shark turns.
 const pose=path(start)
 const coast=.22*(1-Math.exp(-s/.22))
 const glide=path(start+speed*coast)
 const center=ease(s,.12,1.64)
 const x=glide.x*zoom
 const y=.157+.038*sin((age+coast)*.86)+.048*clamp(x/aspect,-1,1)
 u.anchor.value.set(x*(1-center),y*(1-center))
 u.zoom.value=zoom*(.91+.09*cos(PI*(age+coast)/7.8))
 u.fog.value=.984
 u.pitch.value=u.gape.value=u.engage.value=0

 // Steer toward the middle, then face the player. Keep all stations on
 // the same angular branch when a strike starts halfway through a U-turn.
 const inward=-Math.atan(3*pose.x*zoom/aspect)
 const facing=Math.round((pose.a-inward)/(2*PI))*2*PI
 function heading(z){
  const local=Math.max(0,s+.055*z)
  const from=path(start+speed*coast+z).a
  const target=facing+inward*(1-ease(local,.87,1.64))
  return mix(from,target,ease(local,0,.65)*ease(s,0,.18))
 }
 const rush=ease(s,1.76,2.59)
 u.yaw.value=heading(0)
 u.bank.value=clamp((heading(1.5)-heading(-2))*.32,-.24,.24)
 u.pitch.value=-.12*sin(PI*center)
 poseSpine(u.spine.value,heading,age*3.9+s*7.6,1-.96*rush)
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
 for(const key of ['gape','yaw','zoom','aspect','fog','clock','bank','engage','pitch'])u[key]={value:0}
 u.anchor={value:new T.Vector2()}
 u.spine={value:Array.from({length:23},()=>new T.Vector4())}
 // A depth prepass keeps translucent fog from revealing back faces or
 // the inside of the mouth through the head. Blend against the actual reef.
 const material=new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader,
  side:T.DoubleSide,depthFunc:T.EqualDepth,depthWrite:false,
  blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,
  blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor})
 const mesh=new T.Mesh(sharkGeometry(),material)
 const depth=new T.Mesh(mesh.geometry,new T.ShaderMaterial({
  uniforms:u,vertexShader,fragmentShader,side:T.DoubleSide,colorWrite:false
 }))
 depth.frustumCulled=false
 depth.renderOrder=-3
 mesh.add(depth)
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
   mesh.visible=true
   patrol((attack??t)-warning,aspect,s,u)
   if(attack===null||s<1.64)return null
   // The shark has reached center. Accelerate straight toward the school.
   const size=Math.min(aspect,.87)
   const rush=ease(s,1.76,2.59),recoil=ease(s,2.77,3.25)
   const lift=.139*rush-.045*recoil
   u.anchor.value.y=lift
   u.zoom.value=mix(u.zoom.value,size*.9,rush*rush)-size*.13*recoil
   u.gape.value=ease(s,1.72,2.41)*(1-ease(s,2.52,2.81))
   u.fog.value=.984*(1-ease(s,1.68,2.41))
   u.engage.value=ease(s,2.40,2.59)
   if(s>=2.78&&!bitten){bitten=true;onBite()}
   if(s>=3.26&&!ended){ended=true;onEnd()}
   return {pull:ease(s,1.77,2.75),scale:1-.51*ease(s,2.12,2.68),depth:-3,gone:bitten,
    y:5*(lift-(.157-.05*u.gape.value)*u.zoom.value)}
  }
 }
}
