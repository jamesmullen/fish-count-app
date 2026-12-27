import * as T from 'three'
const {sin,cos,PI,abs,max,min,floor}=Math
const tau=2*PI
export function geometry(width,height){
 let seed=831,fronds=[],motion=null
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const pick=a=>a[floor(rand()*a.length)]
 const lens=height*1.06,sites=[],positions=[],normals=[],colors=[],moves=[],indices=[]
 function vertex(x,y,z,i,j,k){return {x,y,z,i,j,k}}
 function face(a,b,c,ink){
  for(const v of [a,b,c]){
   if(v.index===undefined||v.ink!==ink){
    v.index=positions.length/3;v.ink=ink
    positions.push(v.x,v.y,-v.z)
    const l=Math.hypot(v.i,v.j,v.k)||1
    normals.push(v.i/l,v.j/l,v.k/l)
    const kind=motion?3:ink===0xbadfd2?1:ink&0x4000000?4:ink>0xffffff?2:0
    colors.push((ink>>16)&255,(ink>>8)&255,ink&255,kind)
    if(motion){
     const f=max(0,(v.y-motion.y)/motion.L)
     moves.push(f*f*motion.L*(motion.fern?.158:.083),motion.phase,motion.fern?.91:.68)
    }else moves.push(0,0,0)
   }
   indices.push(v.index)
  }
 }
 function finish(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  g.setAttribute('pigment',new T.Uint8BufferAttribute(colors,4,true))
  g.setAttribute('motion',new T.Float32BufferAttribute(moves,3))
  g.setIndex(indices)
  return g
 }
 function strip(a,b,ink){
  for(let i=0;i<a.length;i++){
   const j=(i+1)%a.length
   face(a[i],b[i],b[j],ink);face(a[i],a[j],b[j],ink)
  }
 }
 const rockGeo=[1,2,4].map(n=>new T.IcosahedronGeometry(1,n).attributes.position)
 function rock(x,y,z,w,h){
  const ink=pick([0x245779,0x285a79,0x284e72,0x2e6887,0x2a5575])
  const geo=rockGeo[z>20?0:z>12?1:2],points=[]
  for(let i=0;i<geo.count;i++){
   const a=geo.getX(i),b=geo.getY(i),c=geo.getZ(i)
   // Intersect a rough ellipsoid with sloping planes to expose ledges.
   const tilt=.26*sin(x+z),side=.135*cos(x*4)
   const planes=[[a+tilt*b,.83,1,tilt,0],[-a+.24*c,.79,-1,0,.24],
    [b+side*a+.105*c,.69,side,1,.105],[-c-.32*b,.84,0,-.32,-1],
    [.67*a+.71*b-.42*c,.82,.67,.71,-.42]]
   let f=1+.057*sin(6*a+x)*cos(7*b+z),I=a,J=b,K=c
   for(const [dot,limit,U,V,Q] of planes)if(dot*f>limit){
    f=limit/dot;I=U;J=V;K=Q
   }
   const p=new T.Vector3(x+w*f*(a+.14*b),y+h*b*f,z+w*c*f*.63)
   points[i%3]={p,n:new T.Vector3(I/w,(J-.14*I)/h,K/(w*.63)).normalize()}
   if(i%3===2){
    const [P,Q,S]=points.map(v=>v.p)
    const normal=Q.clone().sub(P).cross(S.clone().sub(P)).normalize()
    face(...points.map(({p,n})=>{
     n.lerp(normal,.49)
     return vertex(p.x,p.y,p.z,n.x,n.y,-n.z)
    }),ink)
   }
  }
 }
 function plates(x,y,z,size){
  const ink=0xd56587
  const count=z>18?2:z>12?4:6,steps=z>18?20:z>12?44:96
  for(let j=0;j<count;j++){
   const phase=j*2.4+x,radius=size*(.91-.72*j/count)
   function point(a,f){
    const fold=4*a+phase+.72*f,lip=7*a-phase
    const r=radius*(.06+.94*f)*(1+.165*sin(fold)+.059*sin(lip)+.018*f*cos(13*a+phase))
    const rise=size*(f*f*(.56+.54*j/count+.095*cos(fold)+.041*sin(lip)+.012*sin(13*a+phase))+.27*f*sin(a)+.13*f)
    return new T.Vector3(x+r*cos(a),y+rise-.11*size,z+r*sin(a))
   }
   let prev
   for(const f of (z>16?[0,.5,.82,.95,1]:[0,.25,.47,.64,.76,.84,.91,.96,.991,1])){
    const row=Array.from({length:steps},(_,i)=>{
     const a=tau*i/steps,p=point(a,f)
     const tangent=point(a+.003,f).sub(point(a-.003,f))
     const radial=point(a,f+.002).sub(point(a,f-.002))
     const n=tangent.cross(radial).normalize()
     // Visible side of the thin sheet, followed by a rolled crown.
     if(n.z*p.z+n.x*p.x+n.y*p.y>0)n.negate()
     const lip=max(0,(f-.94)/.06)
     n.y+=lip*2.6
     return vertex(p.x,p.y,p.z,n.x,n.y,-n.z)
    })
    if(prev)strip(prev,row,(f===1?0xf3d5a6:ink)|0xa000000|(f===1?0x4000000:0))
    prev=row
   }
  }
 }
 function coral(x,y,z,size){
  const ink=width<height?0xff923c:x< -width*z/lens*.32?0xfa5681:x>0?0xee4775:0xf78f50
  const sides=z>16?4:z>10?7:12
  function stem(x,y,z,dx,dy,dz,r,n,joint){
   const axis=new T.Vector3(dx,dy,dz).normalize()
   const U=new T.Vector3(axis.y,-axis.x,0).normalize(),V=U.clone().cross(axis)
   const rings=z>16?[[ -.15,1],[.38,.9],[.83,.73],[1,.49],[1.1,.01]]:[[-.17,1.13],[.27,.98],[.52,.91],[.77,.82],[.94,.69],[1,.55],[1.075,.32],[1.1,.01]]
   // Both daughters start on the parent ring, with shared positions and normals.
   let prev=joint
   for(const [t,k] of rings){
    if((joint&&t<0)||(n&&t>1))continue
    const row=Array.from({length:sides},(_,i)=>{
     const a=tau*i/sides,side=U.clone().multiplyScalar(cos(a)).addScaledVector(V,sin(a))
     const offset=side.clone().multiplyScalar(r*(n?.99-.21*t:k))
     const normal=side.addScaledVector(axis,!n&&t>.94?1.6:.17)
     return vertex(x+dx*t+offset.x+.22*r*sin(t*PI),y+dy*t+offset.y,z+dz*t+offset.z,normal.x,normal.y,-normal.z)
    })
    if(prev)strip(prev,row,(!n&&t>=1?0xffe5be:ink)|0x3000000)
    prev=row
   }
   if(n)for(let sign of [-1,1])stem(x+dx,y+dy,z+dz,dx*.36+sign*dy*(.19+rand()*.62),dy*(.54+rand()*.42),dz*.33+(rand()-.5)*dy,r*.79,n-1,prev)
  }
  for(let j=-2;j<=2;j++)stem(x,y,z,j*size*.151,size*(.38+.18*rand()),size*(rand()-.5)*.52,.094*size,z>18?1:2)
 }
 // Rings in local radius/height coordinates. Tilt the crowns toward the viewer.
 function colony(x,y,z,size,kind){
  const lod=z>16?8:z>11?12:20
  function grow(cx,cz,s,lean,tilt,rings,sides=lod){
   let prev
   for(let j=0;j<rings.length;j++){
    const [r,h,ink]=rings[j],before=rings[max(0,j-1)],after=rings[min(rings.length-1,j+1)]
    const dh=after[1]-before[1],dr=after[0]-before[0]
    const row=Array.from({length:sides},(_,i)=>{
     const a=tau*i/sides,c=cos(a),b=sin(a)
     const R=r*(1+.052*cos(5*a+cx)+.023*sin(9*a))
     const root=kind==="table"?min(1,max(0,(h+.08)*2.5)):1
     return vertex(x+size*(cx*root+s*(R*c+h*lean)),y+size*s*(h+tilt*R*b),z+size*(cz*root+s*R*b),
      dh*c,-dr-lean*c*dh,-dh*b-tilt*dr)
    })
    if(prev)strip(prev,row,ink|0x2000000)
    prev=row
   }
  }
  if(kind==='table'){
   for(const [cx,cz,s] of [[-.22,.19,.79],[.39,-.28,.51],[-.48,-.32,.38]]){
    grow(cx,cz,s,.04,.13,[[.32,-.22],[.24,.04,0x95414c],[.15,.32,0x994952],[.62,.51,0xb75856],[1,.59,0xe98157],[.99,.66,0xffdb96],[.65,.7,0xffa463],[.001,.72,0xffa463]],lod*3)
    for(let i=0;i<lod*2;i++){
     const a=i*2.4,d=.91*Math.sqrt(i/(lod*2))
     grow(cx+s*(.03+d*cos(a)),cz+s*d*sin(a),s,0,0,[[.065,.58+.13*d*sin(a)],[.052,.75+.13*d*sin(a)-.05*d,0xffaf75],[.01,.79+.13*d*sin(a)-.05*d,0xffdf9d]],5)
    }
   }
  }else if(kind==='finger'){
   for(let i=0;i<16;i++){
    const a=i*2.4,d=Math.sqrt(i/16)
    grow(.58*d*cos(a),.56*d*sin(a),1.13-.37*d+.16*cos(i*4),.32*d*cos(a),0,
     [[.23,-.42],[.21,.36,0x7854bc],[.164,.78,0x9761d5],[.16,.92,0xaf7aed],[.115,1.02,0xc99dfc],[.003,1.06,0xe4ceff]])
   }
  }else{
   for(let i=0;i<10;i++){
    const a=i*2.4,d=Math.sqrt(i/10)
    grow(.65*d*cos(a),.77*d*sin(a),1.1-.34*d+.16*sin(a),.29*d*cos(a),.48,
     [[.13,-.48],[.115,.46,0x256681],[.27,.65,0x199d91],[.33,.82,0x31b599],[.29,.94,0x65dcb9],[.18,.96,0x9ef7d5],[.108,.87,0x3dd7ab],[.001,.84,0x136f72]])
   }
  }
 }
 function mushroom(x,y,z,size){
  const ink=0xf18a44
  const rad=size*.69,segments=z>17?60:128
  // Seat the underside below the sampled rock, with a raised, ribbed oral disc.
  let prev
  for(const [f,h] of [[.001,-.19],[.68,-.19],[.94,-.02],[.993,.115],[1,.202],[.98,.295],[.92,.46],[.81,.64],[.65,.8],[.45,.91],[.26,.97],[.12,.94],[.001,.82]]){
   const row=Array.from({length:segments},(_,i)=>{
    const a=tau*i/segments,r=f*rad*(1+.023*cos(5*a)),ridge=(i%2?.23:-.23)*f
    return vertex(x+r*cos(a),y+rad*(h+.055+.023*(i%2)*f+.095*f*sin(a)),z+r*sin(a),
     cos(a)*f-sin(a)*ridge,max(.08,h),.09-sin(a)*f-cos(a)*ridge)
   })
   if(prev)strip(prev,row,(f<.01?0x802936:h===.202?0xffdf9a:ink)|0x12000000)
   prev=row
  }
 }
 function halimeda(x,y,z,size){
  for(let b=-2;b<=2;b++){
   let X=x,Y=y,Z=z
   for(let j=0;j<4;j++){
    const a=b*.29+.21*sin(j*3+b),r=size*(.145+.06*rand()),dx=sin(a)*r,dy=cos(a)*r
    const ink=pick([0x83bd39,0x71c341,0xb2d945,0x419238])
    const yaw=.86*sin(b*4+j*2.4+x),cy=cos(yaw),sy=sin(yaw)
    let prev
    // Cupped, scalloped segments with a rolled lip and a closed back.
    for(const [f,thick,side] of [[.001,-.24,1],[.49,-.19,1],[.9,-.14,1],[1,0,0],[.91,.14,-1],[.001,.19,-1]]){
     const row=Array.from({length:z>12?12:24},(_,i)=>{
      const t=tau*i/(z>12?12:24),u=cos(t)*f*(.83+.22*sin(t))*(1+.065*cos(7*t)),v=sin(t)*f
      const off=thick-.32*u*u+.13*u*v
      const U=u*cy+off*sy,H=.82*u+side*(-.64*u+.13*v),V=v*.72+.13*side*u
      const normalX=H*cy-side*sy
      return vertex(X+dx+dy*U+dx*v,Y+dy-dx*U+dy*v,Z+r*(off*cy-u*sy),
       (dy*normalX+dx*V)/r,(dy*V-dx*normalX)/r,side*cy+H*sy)
     })
     if(prev)strip(prev,row,(side===0?0xb0d952:ink)|0x2000000)
     prev=row
    }
    X+=dx*1.82;Y+=dy*1.82;Z+=b*.045
   }
  }
 }
 function grass(x,y,z,size){
  for(let i=0;i<12;i++)fronds.push({x:x+rand()*.5,y,z:z+rand()*.33,L:size*(.43+.7*rand()),bend:rand()*1.32-.66,phase:rand()*tau,ink:pick([0x20ac82,0x80bd52,0x2ea678,0x1a8671,0x91c563])})
 }
  const phone=width<height
  // Coordinates are projected shelf centres, depth, screen half-width and height.
  // Keep the far ridge behind the swimming area and the central sand uninterrupted.
  const ledges=phone?[
   [.10,.44,31,.32,3],[.88,.49,32,.37,2.7],[.44,.51,27,.24,2],
   [.22,.53,22,.24,1.7],[.77,.55,23,.31,1.8],[.02,.50,18,.23,2],
   [.08,.54,15,.22,1.5],[.275,.575,14,.17,1.12],[.06,.602,13,.21,1.2],
   [.13,.648,12.4,.20,1.12],[.239,.682,12.1,.126,.78],[.025,.70,11.7,.151,.68],
   [.89,.60,17,.25,1.6],[.77,.634,15,.20,1.4],[.96,.649,14,.20,1],
   [.742,.68,13,.16,.87],[.92,.69,12.6,.215,1],[.685,.704,12,.082,.61],
   [.957,.742,11,.19,.71],[.04,.786,10.5,.181,.75],[.18,.804,10,.112,.61],
   [.11,.835,9.4,.32,.74],[.86,.818,9.6,.30,.97],[.57,.864,9,.30,.72]
  ]:[
   [.10,.26,32,.22,6],[.28,.42,30,.18,3.9],[.46,.54,32,.12,2.6],
   [.96,.41,29,.26,4],[.72,.50,27,.16,3],[.58,.56,25,.13,2.5],
   [.12,.46,23,.24,3.6],[.90,.56,22,.25,2.7],[.36,.58,22,.14,2.4],
   [.46,.63,19,.105,1.7],[.63,.62,19,.108,1.8],
   [.01,.32,15,.165,4.3],[.12,.40,14,.14,3.35],[.21,.48,13.2,.109,2.8],
   [.054,.50,13,.17,2.2],[.144,.558,12,.154,2.05],[.318,.607,12.3,.118,1.86],
   [.092,.667,10.9,.165,1.53],[.215,.71,10.7,.128,1.1],[.035,.759,9.95,.13,1.05],
   [.80,.623,14,.146,1.5],[.93,.637,13.2,.135,1.48],[.675,.696,12.6,.124,1.22],
   [.858,.74,11.75,.168,1.06],[.985,.76,11,.10,.9],[.615,.77,11,.068,.82],
   [.95,.869,9,.102,.6],[.20,.969,7.3,.15,.7],[.02,.95,7.8,.127,.6]
  ]
  for(const [u,v,d,w,h] of ledges){
   const X=(u-.5)*width*d/lens,Y=(.41-v)*height*d/lens
   const radius=min(w*width*d/lens,d*.27)
   // Stack smaller foundation rocks under high ledges instead of stretching their faces.
   if(Y>-3.6)rock(X-.08,Y-h*.54-2.3,d+.25,radius*1.08,2.8)
   rock(X,Y-h*.7,d,radius,h)
  }
  grass(0,-4.57,7.4,1.7)

  // Ray tests run only on layout changes. They select rock anchors, never pixels.
  const terrain=finish(),stone=new T.Mesh(terrain,new T.MeshBasicMaterial({side:T.DoubleSide}))
  const ray=new T.Raycaster(),origin=new T.Vector3(),down=new T.Vector3(0,-1,0)
  function hit(x,y){
   ray.set(origin,new T.Vector3((x-width*.5)/lens,(height*.41-y)/lens,-1).normalize())
   return ray.intersectObject(stone,false)[0]
  }
  function rockHeight(x,z){
   ray.set(new T.Vector3(x,10,-z),down)
   return ray.intersectObject(stone,false)[0]?.point.y??-10
  }
  const colonyScale=min(1,width/height*.92)
  function plant(species,u,v,r){
   const radius=r*height*colonyScale
   for(let i=0;i<110;i++){
    const a=i*2.4,d=Math.sqrt(i)*.16*radius
    const x=u*width+cos(a)*d,y=v*height+sin(a)*d
    if(x<radius*.5||x>width-radius*.5||sites.some(s=>Math.hypot(s.x-x,s.y-y)<(radius+s.radius)*.49))continue
    const h=hit(x,y)
    if(!h||abs(h.face.normal.y)<.44||h.point.z< -20)continue
    const {x:X,y:Y,z}=h.point,D=-z
    if(rockHeight(X,D)>Y+.08)continue
    const site={species,X,Y,D,size:radius*D/lens,x,y,radius}
    sites.push(site)
    return site
   }
  }
  const table=(...p)=>colony(...p,'table')
  const finger=(...p)=>colony(...p,'finger')
  const trumpet=(...p)=>colony(...p,'trumpet')
  // Large mixed outcrops with smaller colonies growing around their bases.
  let algae
  if(phone){
   plant(coral,.213,.539,.162)
   plant(finger,.085,.551,.117)
   plant(plates,.129,.638,.126)
   plant(table,.322,.583,.134)
   algae=plant(halimeda,.705,.626,.142)
   plant(trumpet,.88,.642,.13)
   plant(mushroom,.862,.666,.137)
   plant(mushroom,.681,.681,.077)
   plant(halimeda,.617,.641,.061)
  }else{
   plant(coral,.074,.337,.086)
   plant(finger,.121,.391,.079)
   plant(coral,.222,.473,.103)
   plant(plates,.126,.553,.107)
   plant(table,.306,.605,.145)
   plant(trumpet,.11,.695,.087)
   algae=plant(halimeda,.222,.698,.093)
   plant(finger,.785,.628,.095)
   plant(coral,.862,.623,.105)
   plant(table,.963,.648,.093)
   plant(trumpet,.682,.696,.103)
   plant(mushroom,.873,.732,.12)
   plant(mushroom,.764,.751,.075)
  }
  // Place tufts on the visible sand plane only. Reproject each root
  // and reject it if a rock, coral or the edge of the viewport covers it.
  const candidates=fronds
  fronds=[]
  // Keep each feather clump attached to the sampled foreground shelf.
  for(const u of (phone?[.104]:[.106])){
   const z=phone?10.55:7.96
   const spread=3
   for(let k=-spread;k<=spread;k++){
    const x=(u-.5)*width*z/lens+.098*k
    const y=rockHeight(x,z)
    if(sites.some(c=>Math.hypot(c.X-x,c.D-z)<.71*c.size))continue
    fronds.push({fern:true,x,y:max(-4.44,y-.11),z,L:(phone?1.29:1.76)*(.94+.16*cos(k*3)),bend:k*.127+.20,phase:k*.38,ink:0x8fc848})
   }
  }
  for(const {species,X,Y,D,size} of sites)if(Y>-9){
   species(X,Y,D,size)
  }
  const roots=[]
  for(let trial=0;trial<1200&&roots.length<(phone?4:9);trial++){
   const col=floor(rand()*width),row=floor(height*(.63+(phone?.176:.36)*rand()))
   if(abs(col/width-.49)<(phone?.042:.124))continue
   if(!phone&&algae&&abs(col-algae.x)<algae.radius*1.12&&row<algae.y+height*.18)continue

   if(roots.some(([u,v])=>Math.hypot(u-col,v-row)<height*(phone?.041:.067)))continue
   const Z=4.4*lens/(row-.41*height),X=(col-width*.5)*Z/lens
   if((hit(col,row)?.distance??Infinity)<Math.hypot(X,Z,4.4)||rockHeight(X,Z)>-4.4)continue
   roots.push([col,row])
   for(let k=0;k<9;k++){
    const blade=candidates[(trial*14+k)%candidates.length]
    const x=X+(rand()-.5)*(phone?.35:.62),z=Z+(rand()-.5)*.36
    const u=Math.round(width*.5+lens*x/z),v=Math.round(height*.41+lens*4.4/z)
    if(u<1||u>=width-1||v>=height)continue

    fronds.push({...blade,x,y:-4.4,z,L:(phone?.51:.72)*(.78+.55*rand())})
   }
  }

  terrain.dispose();stone.material.dispose()
  const sand=[[-130,5],[130,5],[130,45],[-130,45]].map(([x,z])=>vertex(x,-4.4,z,0,1,0))
  face(sand[0],sand[1],sand[2],0xbadfd2);face(sand[0],sand[2],sand[3],0xbadfd2)
  for(const {x,y,z,L,bend,phase,ink,fern} of fronds){
   if(abs(x)>width*z/(2*lens)+L||y+L<-.59*height*z/lens)continue
   motion={y,L,phase,fern}
   if(fern){
    const n=z<8?20:z<12?14:8

    let last
    for(let i=0;i<=n;i++){
     const f=i/n,dx=L*f*(bend),X=x+dx,Y=y+L*f*(1-bend*bend*.35)
     const row=[-1,1].map(k=>vertex(X+k*.014*L,Y,z,k*.24,.32,1))
     if(last){
      face(last[0],last[1],row[0],ink);face(last[1],row[1],row[0],ink)
      const reach=L*.095*Math.pow(sin(PI*(.03+.94*f)),.59)
      for(let j=0;j<2;j++){
       const side=j*2-1,U=X+side*reach,V=Y+.068*L
       const tip=vertex(U,V,z+.04*side,side*.58,.75,1)
       const ridge=vertex(.5*(U+X),V-.046*L,z-.048,side*.27,.16,1)
       face(last[j],ridge,tip,0x439238)
       face(last[j],row[j],ridge,ink)
       face(ridge,row[j],tip,0xadd348)
      }
     }
     last=row
    }
    continue
   }
   let prev
   const steps=z<8?10:z>12?3:5
   for(let i=0;i<=steps;i++){
    const f=i/steps,a=phase+f*3,b=bend*f
    const X=x+L*f*b,Y=y+L*f*(1-.47*b*b),Z=z+.23*L*f*cos(phase)
    const w=.043*L*(1-.52*f)*(i===steps?.27:1)
    const row=[-1,0,1].map(q=>vertex(X+q*w*cos(a),Y-b*q*w,Z+q*w*sin(a)+q*q*w*.32,sin(a)+q*.49,.31-b*sin(a),cos(a)-q*.48))
    if(prev)for(let k=0;k<2;k++){
     face(prev[k],row[k],row[k+1],ink);face(prev[k],row[k+1],prev[k+1],ink)
    }
    prev=row
   }
  }

 const result=finish()
 result.userData.colonies=sites.length
 return result
}
export function direction(){
 const x=.36,z=.31
 return [x,Math.sqrt(1-x*x-z*z),z]
}

// One WebGL context draws the reef and fish. The background uses its own
// perspective projection inside the far portion of the shared depth range.
const ripples=`
uniform sampler2D cells;
float ribbons(vec2 uv,float t){
 vec4 w=sin(6.2831853*vec4(2.*uv.x+uv.y,3.*uv.y-uv.x,5.*uv.x-3.*uv.y,uv.x+5.*uv.y)+t*vec4(1.,-2.,2.,-1.));
 uv+=vec2(dot(w,vec4(11.,-6.,3.,1.6)),dot(w,vec4(4.,9.,-2.,3.)))/320.;
 return texture2D(cells,uv).r;
}`
const quadVertex=`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.99999,1.);}`
const cellShader=`
varying vec2 st;
void main(){
 vec2 p=st*5.;
 float a=10.,b=10.,c=10.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  vec2 cell=floor(p)+vec2(float(i),float(j));
  float k=dot(mod(cell,5.),vec2(1.,5.));
  vec2 diff=p-cell-.5-vec2(.32*sin(k*13.91),.34*cos(k*8.51));
  float d=dot(diff,diff);
  c=min(c,max(b,d));b=min(b,max(a,d));a=min(a,d);
 }
 float edge=(sqrt(b)-sqrt(a))/(1.+.95*exp(-9.*(c-a)));
 gl_FragColor=vec4(vec3(.84*exp(-324.*edge*edge)+.16*exp(-46.*edge*edge)),1.);
}`
const skyShader=ripples+`
varying vec2 st;uniform float time,aspect;
void main(){
 float y=1.-st.y;
 vec3 col=mix(vec3(.45,.87,.84),vec3(.114,.60,.67),smoothstep(-.05,.22,y));
 col=mix(col,vec3(.034,.396,.53),smoothstep(.15,.49,y));
 col=mix(col,vec3(.024,.17,.28),smoothstep(.44,1.,y));
 if(aspect<1.&&y<.05)col+=.38*ribbons(vec2(st.x*(.92+4.6*y),.125+6.56*y),time*.393)*pow(1.-20.*y,2.);
 gl_FragColor=vec4(col,1.);
}`
const shadowSpace=`
uniform vec3 sun;
vec2 projectLight(vec3 p){return (p.xz-p.y*sun.xz/sun.y+vec2(0.,13.))/vec2(42.,28.);}
`
const reefVertex=shadowSpace+`
uniform float time,aspect;
attribute vec4 pigment;attribute vec3 motion;
varying vec3 point,dir;varying vec4 tone;
void main(){
 point=position;
 point.x+=motion.x*sin(time*motion.z+motion.y);
 dir=normal;tone=pigment;
 float d=-point.z;
 gl_Position=vec4(2.12*point.x/aspect,2.12*point.y+.18*d,.99*d-2.5,d);
}`
const reefShader=ripples+shadowSpace+`
uniform sampler2D heights;uniform float time;
varying vec3 point,dir;varying vec4 tone;
void main(){
 vec3 n=normalize(dir);
 float kind=floor(tone.a*255.+.5);
 float d=dot(n,sun);
 if(kind==3.)d=abs(d);
 vec2 shadowUV=.5+.5*projectLight(point);
 float cover=0.;
 for(int i=0;i<4;i++){
  vec2 offset=vec2(float(i%2),float(i/2))-.5;
  float roof=texture2D(heights,shadowUV+offset/1024.).r*20.-10.;
  cover+=.25*smoothstep(.06,.33,roof-point.y);
 }
 d=max(0.,d)*(1.-.63*cover);
 float band=.52+.16*d+.28*smoothstep(.22,.304,d)+.25*smoothstep(.7,.78,d);
 if(kind==1.)band=.69+.26*d;
 if(kind==3.)band*=1.13;
 if(kind==4.)band=.49+.48*band;
 vec3 rgb=tone.rgb*(vec3(band)+vec3(0.,0.,.14));
 if(kind<1.5&&n.y>.27&&d>.18){
  float glow=ribbons((point.xz-point.y*sun.xz/sun.y)/(kind==1.?5.9:3.65),time*.393);
  rgb+=tone.rgb*max(0.,glow-.05)*d*n.y*(kind==1.?.85:1.);
 }
 gl_FragColor=vec4(mix(rgb,vec3(.02,.435,.56),clamp((-point.z-14.)*.056,.014,.97)),1.);
}`
const beamVertex=`
attribute vec4 opening;attribute float phase;uniform float time,aspect;
varying vec2 local;varying float strength;
void main(){
 float y=uv.y*opening.z;
 float x=opening.x+opening.w*y+.017*sin(time*.3+phase);
 x+=position.x*opening.y*min(1.,1./aspect)*(.52+.45*uv.y)*(1.+.13*sin(time*.42+phase));
 local=vec2(position.x,uv.y);
 strength=.135+.047*sin(time*.35+phase)+.024*cos(time*.67+phase*2.);
 gl_Position=vec4(2.*x-1.,1.-2.*y,.46,1.);
}`
const beamFragment=`
varying vec2 local;varying float strength;
void main(){
 float x=abs(local.x);
 float a=(.76*(1.-smoothstep(.32,.51,x))+.24*exp(-4.*x*x))*pow(max(0.,1.-local.y),1.55);
 gl_FragColor=vec4(.67,.93,.85,a*strength);
}`
const particleVertex=`
attribute vec4 drift;uniform float time,aspect,resolution;
varying float opacity,particle;
void main(){
 vec2 p=position.xy;
 if(drift.x<0.){
  p.y=fract(p.y+time*drift.y);p.x+=.018*sin(time+drift.z)/aspect;
 }
 gl_Position=vec4(p*2.-1.,.45,1.);
 gl_PointSize=max(1.,position.z*resolution);
 opacity=drift.w;particle=position.z;
}`
const particleFragment=`
varying float opacity,particle;
void main(){
 vec2 p=gl_PointCoord*2.-1.;
 p.y*=1.1;
 float r=length(p);
 if(r>1.)discard;
 if(particle<.003){gl_FragColor=vec4(.79,1.,1.,.36);return;}
 float rim=smoothstep(.42,.94,r);
 vec3 c=mix(vec3(.03,.25,.35),vec3(.73,.98,1.),rim);
 float gleam=1.-smoothstep(.11,.32,length((p+vec2(.3,.57))*vec2(1.,1.7)));
 gl_FragColor=vec4(mix(c,vec3(1.),gleam),opacity*(.14+.63*rim+gleam)*(1.-smoothstep(.91,1.,r)));
}`
export function habitat(scene,renderer){
 const target=new T.WebGLRenderTarget(512,512,{depthBuffer:false,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping})
 const shadow=new T.WebGLRenderTarget(1024,1024)
 const uniforms={time:{value:0},sun:{value:new T.Vector3(...direction())},aspect:{value:1},resolution:{value:1},cells:{value:target.texture},heights:{value:shadow.texture}}
 const pass=new T.Scene(),camera=new T.Camera(),plane=new T.PlaneGeometry(2,2)
 const generate=new T.ShaderMaterial({vertexShader:quadVertex,fragmentShader:cellShader,depthTest:false})
 const light=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{sun:uniforms.sun},vertexShader:shadowSpace+`
  varying float h;void main(){h=.5+position.y/20.;gl_Position=vec4(projectLight(position),-position.y/10.,1.);}`,
  fragmentShader:'varying float h;void main(){gl_FragColor=vec4(vec3(h),1.);}'})
 function layer(g,vertexShader,fragmentShader,order,options={},Class=T.Mesh){
  const mesh=new Class(g,new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,...options}))
  mesh.renderOrder=order;mesh.frustumCulled=false;scene.add(mesh);return mesh
 }
 layer(plane,quadVertex,skyShader,-4,{depthWrite:false,depthTest:false})
 const reef=layer(new T.BufferGeometry(),reefVertex,reefShader,-3,{side:T.DoubleSide})
 const beams=new T.InstancedBufferGeometry().copy(plane)
 const openings=[[.034,.028,.48],[.133,.084,.75],[.186,.017,.53],[.34,.226,.99],[.421,.038,.8],[.444,.012,.6],[.675,.064,.57],[.836,.158,.91],[.911,.026,.64],[.949,.046,.81]]
 beams.instanceCount=openings.length
 beams.setAttribute('opening',new T.InstancedBufferAttribute(new Float32Array(openings.flatMap(a=>[...a,-.205+.14*(a[0]-.5)])),4))
 beams.setAttribute('phase',new T.InstancedBufferAttribute(new Float32Array(openings.map((_,i)=>i*2.399)),1))
 layer(beams,beamVertex,beamFragment,1,{transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,blending:T.AdditiveBlending})
 const g=new T.BufferGeometry(),xyz=new T.BufferAttribute(new Float32Array(240*3),3),drift=new T.BufferAttribute(new Float32Array(240*4),4)
 g.setAttribute('position',xyz);g.setAttribute('drift',drift)
 layer(g,particleVertex,particleFragment,2,{transparent:true,depthWrite:false},T.Points)
 let width,height,dirty=true
 renderer.domElement.addEventListener('webglcontextrestored',()=>{dirty=true})
 function bake(){
  const mesh=new T.Mesh(plane,generate);mesh.frustumCulled=false;pass.add(mesh)
  renderer.setRenderTarget(target);renderer.render(pass,camera)
  mesh.geometry=reef.geometry;mesh.material=light
  renderer.setRenderTarget(shadow);renderer.render(pass,camera)
  renderer.setRenderTarget(null);pass.remove(mesh);dirty=false
 }
 return {
  resize(w,h){
   if(width===w&&height===h)return
   width=w;height=h;uniforms.aspect.value=w/h
   uniforms.resolution.value=renderer.domElement.height
   reef.geometry.dispose();reef.geometry=geometry(w,h);dirty=true
   for(let i=0;i<100;i++){
    xyz.setXYZ(i,i*.382%1,i*.723%1,i%11?1.6/h:min(34/h,.023+.011*cos(i*3.7)))
    drift.setXYZW(i,-1,i%11?.012+i%5*.006:.073+i%4*.015,i,1)
   }
  },
  draw(t,wake){
   if(dirty)bake()
   uniforms.time.value=t
   let n=100
   for(let i=wake.length-1;i>=0;i--){
    const p=wake[i],age=t-p.t
    if(age>=.91){wake.splice(i,1);continue}
    if(n>=xyz.count)continue
    xyz.setXYZ(n,.5+.1*(p.x+.05*sin(age*6+i))*height/width,.5+.1*(p.y+age*p.speed),2*p.r)
    drift.setXYZW(n++,0,0,0,1-age/.91)
   }
   g.setDrawRange(0,n);xyz.needsUpdate=drift.needsUpdate=true
  }
 }
}
