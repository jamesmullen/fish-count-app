import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

export function treasure(scene,reefSource){
 const root=new T.Group(),lid=new T.Group(),loot=new T.Group()
 root.visible=false
 scene.add(root)
 root.add(lid,loot)
 const fill=new T.HemisphereLight(0xbcefff,0x458599,1.04)
 const sun=new T.DirectionalLight(0xfff2ce,3.05)
 sun.position.set(2,7,3)
 const glow=new T.PointLight(0xffcc71,0,3)
 glow.position.set(0,1.22,0)
 root.add(fill,glow)
 scene.add(sun,sun.target)
 sun.visible=sun.target.visible=false
 const clock={value:0},ratio={value:1},bed=-2.58
 const waves=reefSource.slice(reefSource.indexOf('float beam('),reefSource.indexOf('void main()',reefSource.indexOf('float beam(')))
 function paint(color,shininess=12,specular=0x151515){
  const mat=new T.MeshPhongMaterial({color,shininess,specular})
  mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{t:clock,aspectRatio:ratio,grain:{value:mat===wood||mat===edge?1:0}})
   shader.vertexShader='varying vec3 reefPos, timber;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    reefPos=(modelMatrix*vec4(position,1.)).xyz;
    timber=position;`)
   shader.fragmentShader=`varying vec3 reefPos,timber;
    uniform float t,aspectRatio,grain;
    ${waves}
   `+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    if(reefPos.y+.08017*reefPos.z < -2.581)discard;
    if(grain>.5){
     float u=timber.x+.53*timber.z,v=timber.y+.43*timber.z;
     vec2 knot=vec2((u-.68)*.34,v-.31);
     float d=length(knot);
     float f=v+.013*sin(4.*u+9.*v)+.006*sin(8.*u-17.*v)+.045*exp(-120.*d*d);
     float veins=sin(96.*f+1.7*sin(33.*f+u))+sin(174.*f);
     diffuseColor.rgb*=1.+.064*veins+.08*sin(31.*f)-.29*exp(-900.*d*d);
    }`).replace('#include <opaque_fragment>',`
    vec2 screen=.5+vec2(reefPos.x/aspectRatio,-reefPos.y)*2./(20.-reefPos.z);
    float depth=screen.y-.05;
    float mid=.699-.383*depth+.009*sin(t)+.008*depth*cos(2.*t);
    float ray=beam(screen.x-mid,(.087+.197*screen.y)*(1.+.043*sin(2.*t)),screen.y);
    float h=reefPos.y+2.58;
    float stretch=max(1.,aspectRatio/.59);
    float z=screen.y-.76;
    vec2 p=vec2((screen.x-.44)*stretch,z*5.6)+h*vec2(-.023,.47);
    float light=caustic(p*9.2/(1.+7.5*max(-.04,z+.1*h)));
    float facing=max(0.,dot(normal,normalize(vec3(.28,1.,.46))));
    outgoingLight*=mix(vec3(.54,.8,.91),vec3(1.06,1.,.95),ray);
    outgoingLight+=(diffuseColor.rgb+.16)*light*facing*(.18+ray*.94)*vec3(1.,.93,.68);
    #include <opaque_fragment>`)
  }
  return mat
 }
 const wood=paint(0xb34e34),edge=paint(0x863622),inside=paint(0x50201b)
 const silver=paint(0xa6bbcf,36,0xeeeeff),gold=paint(0xffb32c,26,0xffde88),rim=paint(0xffcb51,38,0xffecab)
 const pearl=paint(0xffe5ed,41,0xffffff)
 function mesh(parent,geo,mat,x,y,z){
  const m=new T.Mesh(geo,mat)
  parent.add(m);m.position.set(x,y,z)
  return m
 }
 const box=(parent,w,h,d,mat,x,y,z,r=.025)=>mesh(parent,new RoundedBoxGeometry(w,h,d,2,r),mat,x,y,z)
 box(root,2,.42,1.21,wood,0,.21,0,.045)
 box(root,1.98,.08,1.19,edge,0,.42,0)
 for(const s of [-1,1]){
  box(root,2,.42,.1,wood,0,.65,s*.56)
  box(root,.1,.42,1.03,wood,.95*s,.65,0)
 }
 box(root,1.82,.08,1.02,inside,0,.56,0)
 // Half-barrel lid. Local origin runs along the rear hinge.
 lid.position.set(0,.86,-.61)
 function arch(radius,width,x,mat){
  const shape=new T.Shape()
  shape.absarc(0,0,radius,0,Math.PI,false)
  shape.closePath()
  const geo=new T.ExtrudeGeometry(shape,{depth:width,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:17})
  geo.rotateY(Math.PI/2)
  mesh(lid,geo,mat,x-width/2,.05,.61)
 }
 arch(.595,1.97,0,wood)
 for(let i=1;i<7;i++){
  const a=i*Math.PI/7
  box(lid,1.78,.016,.014,edge,0,.05+.607*Math.sin(a),.61+.607*Math.cos(a),.005).rotation.x=-a
 }
 for(const s of [-1,1]){
  arch(.621,.115,s*.94,silver)
  arch(.545,.012,s*1.017,edge)
 }
 box(lid,2.07,.105,1.265,silver,0,.043,.61)
 box(lid,1.89,.03,1.08,inside,0,-.014,.61)
 // A fluted scallop clasp with a common foot.
 const sphere=new T.SphereGeometry(1,24,16)
 for(let i=-2;i<=2;i++){
  const angle=i*.41,r=.117-.009*Math.abs(i)
  const flute=mesh(root,sphere,silver,r*Math.sin(angle),.68+r*Math.cos(angle),.638+.008*(2-Math.abs(i)))
  flute.scale.set(.065,r+.052,.044);flute.rotation.z=-angle
 }
 const disc=new T.CylinderGeometry(.216,.216,.062,40)
 const lip=new T.TorusGeometry(.207,.014,8,40)
 const shines=[]
 for(const [x,y,z,a,b] of [[-.46,.94,-.19,.23,-.32],[-.61,.855,.23,.36,.35],[.01,.86,.29,.34,-.28],[.57,.875,.19,.32,.44]]){
  const coin=mesh(loot,disc,gold,x,y,z)
  coin.rotation.set(a,0,b)
  mesh(coin,lip,rim,0,.031,0).rotation.x=Math.PI/2
  shines.push([coin,-.14,.05,.14])
 }
 const gem=mesh(loot,sphere,pearl,.23,.975,-.17)
 gem.scale.setScalar(.235)
 shines.splice(2,0,[gem,-.33,.6,.75])
 // Cut gems with a flat table, angled crown and tapered pavilion.
 const cut=new T.LatheGeometry([new T.Vector2(0,-.16),new T.Vector2(.16,0),new T.Vector2(.16,.022),new T.Vector2(.086,.105),new T.Vector2(0,.105)],8)
 for(const [x,y,z,color,angle] of [[-.32,.975,.21,0xef123d,-.38],[.35,.99,.31,0x14bddd,.22],[.66,.99,-.11,0xbc1036,-.19],[-.76,.95,-.13,0x15bc84,.34]]){
  const mat=paint(color,18,0xffffff)
  mat.flatShading=true
  const jewel=mesh(loot,cut,mat,x,y,z)
  jewel.rotation.set(.26,angle,angle)
  shines.push([jewel,.06,.1,.05])
 }
 // Project glints from the moving metal edges into camera space.
 const spill=new T.Group()
 spill.name='Spilled treasure'
 root.add(spill)
 const pieces=[]
 // Endpoints are on the tilted sand plane, in chest coordinates.
 for(const [i,[x,z]] of [[-1.35,.38],[.08,1.55],[1.4,.44],[-.59,1.14],[1.21,.98],[-1.16,.95],[.55,1.27],[.91,.84],[-.22,.91]].entries()){
  const stone=i%3===1
  const item=mesh(spill,stone?cut:disc,stone?loot.children[5+i%4].material:gold,0,0,0)
  if(!stone)mesh(item,lip,rim,0,.031,0).rotation.x=Math.PI/2
  item.scale.setScalar(stone?1:.74)
  pieces.push({item,x,z,stone})
 }
 const rays=new T.Group()
 rays.name='Golden rays'
 root.add(rays)
 rays.position.set(0,.78,.32)
 const pulse={value:0}
 const flare=new T.ShaderMaterial({
  uniforms:{pulse},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;uniform float pulse;
   void main(){
    float d=abs(v.x-.5)/(.08+.42*v.y);
    float falloff=(1.-smoothstep(.28,1.,d))*(1.-smoothstep(.06,1.,v.y));
    gl_FragColor=vec4(1.,.69,.19,pulse*falloff);
   }`
 })
 const shaft=new T.PlaneGeometry(1,1).translate(0,.5,0)
 for(const [i,a] of [-1.08,-.82,-.45,-.17,.13,.49,.7,1.03].entries()){
  const beam=mesh(rays,shaft,flare,-a*.29,0,0)
  beam.rotation.z=a
  beam.scale.set(.33+.21*Math.cos(i*4),2.32-.75*Math.abs(a)+.35*Math.sin(i*3.5),1)
 }
 function burst(elapsed){
  const age=elapsed-.36
  rays.visible=spill.visible=age>0
  if(age<=0)return
  pulse.value=T.MathUtils.smoothstep(age,0,.25)*(.29+.54*Math.exp(-2.6*Math.max(0,age-.27))+.05*Math.sin(4*age))
  rays.rotation.z=.046*Math.sin(age*2)
  pieces.forEach(({item,x,z,stone},i)=>{
   const a=age-.12-i*.043
   item.visible=a>0
   if(a<=0)return
   const u=Math.min(1,a/(.77+.055*(i%4)))
   const bounce=Math.min(1,Math.max(0,a-(.77+.055*(i%4)))/.34)
   const travel=.92*u+.08*bounce
   const floor=stone?.15:.035
   const height=.91*(1-u)+floor*u+(4.7+.47*(i%4))*u*(1-u)
   item.position.set(x*(.21+.79*travel),height+.19*Math.abs(Math.sin(2*Math.PI*bounce))*(1-bounce),.18+(z-.18)*travel)
   item.rotation.set((1-u)*Math.PI*4+.2*Math.sin(Math.PI*bounce),i+u*3,(1-u)*i+.04)
  })
 }
 const flashes=shines.map(()=>{
  const m=new T.MeshBasicMaterial({color:0xfff9dc,transparent:true,depthTest:false,depthWrite:false})
  const star=new T.Shape()
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4,r=j%2?.17:1
   star[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)
  }
  const f=mesh(scene,new T.ShapeGeometry(star),m,0,0,0)
  f.renderOrder=9;f.visible=false
  return f
 })
 const shadow=mesh(scene,new T.PlaneGeometry(3.1,2.2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  uniforms:{fade:{value:0}},fragmentShader:'uniform float fade;varying vec2 v;void main(){gl_FragColor=vec4(.025,.10,.14,.53*fade*(1.-smoothstep(.18,.5,length(v))));}'
 }),0,0,0)
 shadow.rotation.x=-Math.PI/2+.08
 shadow.visible=false
 const geo=new T.BufferGeometry(),coords=new T.BufferAttribute(new Float32Array(180*3),3)
 geo.setAttribute('position',coords)
 const sand=new T.Points(geo,new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{age:{value:0},radius:{value:1}},
  vertexShader:`uniform float age,radius;
   varying float opacity,cloud;
   void main(){
    float i=float(gl_VertexID);
    cloud=step(i,31.);
    float seed=fract(i*.618034),r=fract(i*.41317);
    float a=clamp((age-.32*r)/(.85+.85*seed),0.,1.);
    vec3 p=position;
    p.x*=1.+a*(.3+.75*r);
    p.y+=4.*a*(1.-a)*(.1+.44*r)+cloud*a*.28;
    opacity=sin(3.14159*a)*mix(.85,.24,cloud);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    gl_PointSize=radius*mix(2.+3.*seed,34.+a*78.,cloud);
   }`,
  fragmentShader:`varying float opacity,cloud;
   void main(){
    float d=length(gl_PointCoord-.5);
    gl_FragColor=vec4(mix(vec3(1.,.89,.62),vec3(.86,.75,.56),cloud),opacity*(1.-smoothstep(.0,.5,d)));
   }`
 }))
 for(let i=0;i<coords.count;i++)coords.setXYZ(i,2*((i*.754877+.31)%1)-1,0,.65+.26*Math.cos(i*13.1))
 sand.visible=false;sand.renderOrder=6
 scene.add(sand)
 let start,opened
 return {
  show(t){start=t;opened=null;root.visible=true},
  open(t){opened=Math.max(t,start+.9);return opened-t},
  hide(){root.visible=sun.visible=sun.target.visible=shadow.visible=sand.visible=false;for(const f of flashes)f.visible=false},
  draw(t,aspect){
   if(!root.visible)return
   const scale=Math.min(2.1*aspect,1.24)
   const age=t-start,rise=T.MathUtils.smoothstep(age,0,1)
   clock.value=(t%24)*Math.PI/6
   ratio.value=aspect
   root.scale.setScalar(scale)
   root.position.y=bed-(1-rise)*1.57*scale
   sun.visible=sun.target.visible=shadow.visible=true
   sun.target.position.set(0,bed,0)
   sun.position.set(2+.35*Math.sin(clock.value),bed+7,3)
   shadow.position.y=sand.position.y=bed
   shadow.scale.setScalar(scale)
   shadow.material.uniforms.fade.value=rise
   sand.visible=age<2.05
   sand.scale.setScalar(scale)
   sand.material.uniforms.age.value=age
   sand.material.uniforms.radius.value=scale
   root.rotation.set(.08,-.39,0)
   const elapsed=opened===null?-1:t-opened
   burst(elapsed)
   const amount=T.MathUtils.smoothstep(elapsed,0,.84)
   lid.rotation.x=-1.22*amount-.055*Math.sin(Math.PI*amount)
   loot.position.y=-.51*(1-amount)
   glow.intensity=amount*(.34+.06*Math.sin(3*t))
   root.updateMatrixWorld(true)
   flashes.forEach((f,i)=>{
    const phase=(elapsed-.45-i*.397)%3.6
    f.visible=phase>0&&phase<.59
    if(!f.visible)return
    const [target,x,y,z]=shines[i]
    target.localToWorld(f.position.set(x,y,z))
    const pulse=Math.sin(Math.PI*phase/.59)
    f.material.opacity=pulse
    f.scale.setScalar(scale*.125*pulse)
    f.rotation.z=phase*.65
   })
  }
 }
}
