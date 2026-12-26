// Perspective mesh rasterizer with a deferred lighting pass. Cache geometry
// intersections for the fixed camera, never the lighting or final colours.
import * as T from 'three'
const {sin,cos,PI,abs,max,min,floor}=Math
const tau=2*PI
export function seabed(){
 let width,height,lens,frame,pixels,seed=78
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const pick=a=>a[floor(rand()*a.length)]
 let bladeColor,bladeIndex,bladeCount,lastGrass,base,receivers,uv,gain,used,protectedArea,worldX,worldY,fog,sw,sh,depth,nx,ny,nz,color,top,fronds,mask,raw,scratch
 const M=1536,R=24
 function triangle(a,b,c,ink,blade=false){
  const u=b.x-a.x,v=b.y-a.y,r=c.x-a.x,l=c.y-a.y,det=u*l-v*r
  if(abs(det)<1e-6)return
  const x0=max(0,Math.ceil(min(a.x,b.x,c.x))),x1=min(width-1,max(a.x,b.x,c.x))
  const y0=max(0,Math.ceil(min(a.y,b.y,c.y))),y1=min(height-1,max(a.y,b.y,c.y))
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const B=((x-a.x)*l-(y-a.y)*r)/det,C=((y-a.y)*u-(x-a.x)*v)/det,A=1-B-C
   if(min(A,B,C)<-.00001)continue
   const j=y*width+x,Z=1/(A/a.z+B/b.z+C/c.z)
   if(Z>depth[j]||blade&&protectedArea[j])continue
   const X=A*a.i+B*b.i+C*c.i,Y=A*a.j+B*b.j+C*c.j,F=A*a.k+B*b.k+C*c.k
   const k=(blade&&F<0?-1:1)/Math.sqrt(X*X+Y*Y+F*F+.000001)
   if(blade){
    const d=max(0,k*(sx*X+sy*Y+sz*F))
    if(!bladeColor[j])bladeIndex[bladeCount++]=j
    bladeColor[j]=pack(ink,shadeBand(d)*1.13,.03)
   }else{
    depth[j]=Z;nx[j]=X*k;ny[j]=Y*k;nz[j]=F*k;color[j]=ink
   }
  }
 }
 function vertex(x,y,z,i,j,k){
  return {x:width*.5+lens*x/z,y:height*.41-lens*y/z,z,i,j,k}
 }
 // Build a top-down visibility field from coral and stone triangles.
 function face(a,b,c,ink){
  triangle(a,b,c,ink)
  const ax=(a.x-width*.5)*a.z/lens*R+M/2,bx=(b.x-width*.5)*b.z/lens*R+M/2,cx=(c.x-width*.5)*c.z/lens*R+M/2
  const ay=a.z*R,by=b.z*R,cy=c.z*R,u=bx-ax,v=by-ay,r=cx-ax,l=cy-ay,det=u*l-v*r
  if(abs(det)<.0001)return
  for(let y=max(0,Math.ceil(min(ay,by,cy)));y<=min(M-1,max(ay,by,cy));y++)
  for(let x=max(0,Math.ceil(min(ax,bx,cx)));x<=min(M-1,max(ax,bx,cx));x++){
   const B=((x-ax)*l-(y-ay)*r)/det,C=((y-ay)*u-(x-ax)*v)/det,A=1-B-C
   if(min(A,B,C)<0)continue
   const Y=(height*.41*(A*a.z+B*b.z+C*c.z)-A*a.z*a.y-B*b.z*b.y-C*c.z*c.y)/lens
   top[y*M+x]=max(top[y*M+x],Y)
  }
 }
 function strip(a,b,ink){
  for(let i=0;i<a.length;i++){
   const j=(i+1)%a.length
   face(a[i],b[i],b[j],ink);face(a[i],a[j],b[j],ink)
  }
 }
 const rockGeo=[1,3,6].map(n=>new T.IcosahedronGeometry(1,n).attributes.position)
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
 function build(w,h){
  seed=831;fronds=[]
  const scale=w<h?min(1.38,800/w,1200/h):min(1,1280/w,960/h)
  width=Math.round(w*scale);height=Math.round(h*scale)
  lens=height*1.06
  // Resolution is independent of the CSS viewport.
  frame=new ImageData(width,height);pixels=new Uint32Array(frame.data.buffer)
  const buf=()=>new Float32Array(width*height)
  depth=buf().fill(Infinity);color=new Uint32Array(depth.length);nx=buf();ny=buf();nz=buf()
  sw=Math.ceil(width/2);sh=Math.ceil(height/2)
  mask=new Float32Array(sw*sh);raw=mask.slice();scratch=mask.slice();
  worldX=buf();worldY=buf();fog=buf();protectedArea=new Uint8Array(depth.length)
  const sites=[];
  top=new Float32Array(M*M).fill(-10)
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   const j=y*width+x,z=4.4*lens/(y-height*.41)
   if(z>0&&z<45){depth[j]=z;ny[j]=1;color[j]=0xbadfd2}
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
  // Snap each colony to a visible, upward-facing rock shelf before planting.
  const colonyScale=min(1,width/height*.92)
  function plant(species,u,v,r){
   let best,score=Infinity
   const radius=r*height*colonyScale
   for(let y=floor(.25*height);y<height*.84;y+=3)for(let x=3;x<width-3;x+=3){
    const j=y*width+x,D=depth[j]
    if(D>28||ny[j]<.44||color[j]===0xbadfd2)continue
    const cost=(x-u*width)**2+(y-v*height)**2+max(0,D-16)**2*height*.42
    if(cost>=score||x<radius*.52||width-x<radius*.52)continue
    const X=(x-width*.5)*D/lens,Y=top[Math.round(D*R)*M+Math.round(X*R+M/2)]
    if(abs(height*.41-Y*lens/D-y)>5)continue
    if(sites.some(s=>Math.hypot(s.x-x,s.y-y)<(radius+s.radius)*.49))continue
    score=cost
    best={species,X,Y,D,size:radius*D/lens,x,y,radius}
   }
   if(best)sites.push(best)
   return best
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
    const y=top[Math.round(z*R)*M+Math.round(x*R+M/2)]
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
   const idx=row*width+col
   if(color[idx]!==0xbadfd2||roots.some(([u,v])=>Math.hypot(u-col,v-row)<height*(phone?.041:.067)))continue
   const Z=depth[idx],X=(col-width*.5)*Z/lens
   if(top[Math.round(Z*R)*M+Math.round(X*R+M/2)]>-4.4)continue
   roots.push([col,row])
   for(let k=0;k<9;k++){
    const blade=candidates[(trial*14+k)%candidates.length]
    const x=X+(rand()-.5)*(phone?.35:.62),z=Z+(rand()-.5)*.36
    const u=Math.round(width*.5+lens*x/z),v=Math.round(height*.41+lens*4.4/z)
    if(u<1||u>=width-1||v>=height||color[v*width+u]!==0xbadfd2)continue
    if(top[Math.round(z*R)*M+Math.round(x*R+M/2)]>-4.4)continue
    fronds.push({...blade,x,y:-4.4,z,L:(phone?.51:.72)*(.78+.55*rand())})
   }
  }
  for(let j=0;j<depth.length;j++){
   const z=depth[j];if(!isFinite(z))continue
   worldX[j]=(j%width-width*.5)*z/lens;worldY[j]=(height*.41-floor(j/width))*z/lens
   fog[j]=min(.97,max(.014,(z-14)*.056))
   protectedArea[j]=(color[j]>>>25)&1
  }
  fronds.sort((a,b)=>b.z-a.z)
  bake(N)
  lightAt(0)
  top=nx=ny=nz=raw=scratch=mask=worldX=worldY=null
 }
 let sx,sy,sz
 function shadeBand(d){
  return .52+.16*d+.28*min(1,max(0,(d-.22)*12))+.25*min(1,max(0,(d-.7)*12))
 }
 function pack(ink,d,fog){
  const a=d*(1-fog)
  return 0xff000000|min(255,(ink>>16)*a+5*fog)|(min(255,((ink>>8)&255)*a+111*fog)<<8)|(min(255,(ink&255)*(a+.14*(1-fog))+143*fog)<<16)
 }
 function shadows(px,pz){

  for(let cell=0;cell<raw.length;cell++){
   const j=(cell%sw)*2+floor(cell/sw)*2*width
   const z=depth[j];if(z===Infinity)continue
   const X=worldX[j],Y=worldY[j]
    // Filter visibility comparisons, not height, so separate surfaces stay separate.
    let shade=0
    for(let h=.2;h<5;h*=1.84){
     const a=(X+h*px)*R+M/2,b=(z-h*pz)*R,i=floor(a),k=floor(b)*M+i
     if(i<0||i>=M-1||k<0||k>=top.length-M-1)continue
     const u=a-i,v=b-floor(b),y=Y+h+.035
     const p=min(1,max(0,(top[k]-y)*5)),q=min(1,max(0,(top[k+1]-y)*5))
     const r=min(1,max(0,(top[k+M]-y)*5)),s=min(1,max(0,(top[k+M+1]-y)*5))
     shade=max(shade,(p+(q-p)*u)*(1-v)+(r+(s-r)*u)*v)
     if(shade>.99)break
    }
    raw[cell]=shade

  }
  // Feather only the occlusion channel, keeping material boundaries sharp.
  for(const stride of [1,sw]){
   const src=stride===1?raw:scratch,dst=stride===1?scratch:mask
   for(let j=0;j<src.length;j++){
    if(j<3*stride||j>=src.length-3*stride){dst[j]=src[j];continue}
    dst[j]=(4*src[j]+3*(src[j-stride]+src[j+stride])+2*(src[j-stride*2]+src[j+stride*2])+src[j-stride*3]+src[j+stride*3])/16
   }
  }
 }
 // Sample visible folds in the normal hemisphere once during the lighting bake.
 function foldOcclusion(j){
  const x=j%width,y=floor(j/width),z=depth[j]
  const radius=min(.58,z*.038*min(width,height)/lens)
  let sum=0
  for(let i=0;i<48;i++){
   const r=radius*lens/z*(.05+.95*i/48)
   const u=x+Math.round(r*cos(i*2.4)),v=y+Math.round(r*sin(i*2.4))
   if(u<0||v<0||u>=width||v>=height)continue
   const k=v*width+u
   if(!(color[k]&0x8000000))continue
   const dx=worldX[k]-worldX[j],dy=worldY[k]-worldY[j],dz=z-depth[k]
   const dist=Math.hypot(dx,dy,dz)
   if(dist<.001||dist>=radius)continue
   const facing=(dx*nx[j]+dy*ny[j]+dz*nz[j])/dist
   sum+=max(0,facing-.08)*(1-dist/radius)
  }
  return min(.29,sum*.052)
 }
 function bake(N){
  ;[sx,sy,sz]=direction(0)
  const px=sx/sy,pz=sz/sy
  shadows(px,pz)
  bladeColor=new Uint32Array(depth.length);bladeIndex=bladeColor.slice();bladeCount=0;lastGrass=-1
  base=new Uint32Array(depth.length);used=0
  receivers=new Uint32Array(depth.length);uv=new Uint32Array(depth.length);gain=new Float32Array(depth.length)
  pixels.fill(0)
  for(let j=0;j<depth.length;j++){
   const z=depth[j];if(z===Infinity)continue
   const X=worldX[j],Y=worldY[j]
   let d=max(0,sx*nx[j]+sy*ny[j]+sz*nz[j])
   if(d>.03){
    d*=1-.63*mask[(floor(j/width)>>1)*sw+((j%width)>>1)]
    if(ny[j]>.27&&d>.18&&!(color[j]&0x7000000)){
     const period=color[j]===0xbadfd2?5.9:3.65
     const u=floor((X-Y*px)*N/period+N*100)%N,v=floor((z+Y*pz)*N/period+N*10)%N
     receivers[used]=j;uv[used]=v*N+u;gain[used++]=d*ny[j]*(color[j]===0xbadfd2?1:1.18)
    }
   }
   let band=shadeBand(d)
   if(color[j]===0xbadfd2)band=.69+.26*d
   if(color[j]&0x10000000)band=.59+.55*d
   if(color[j]&0x8000000){
    // Retain toon steps while letting curved surfaces catch soft fill light.
    const fill=.5+.5*ny[j]
    band=.83*band+.17*(.31+.61*d+.38*fill)
    if(color[j]&0x4000000)band=.49+.48*band
    band*=1-foldOcclusion(j)
   }
   base[j]=pack(color[j]&0xffffff,band,fog[j])
  }
 }
 function draw(t,energy=lightAt(t)){
  pixels.set(base)
  for(let k=0;k<used;k++){
   const intensity=energy[uv[k]]-.69
   if(intensity<=0)continue
   const j=receivers[k],rgb=base[j],ink=color[j]
   const b=min(.89,intensity*.26)*gain[k]*(1-fog[j])
   pixels[j]=0xff000000|min(255,(rgb&255)+b*((ink>>16)&255))|(min(255,((rgb>>8)&255)+b*((ink>>8)&255))<<8)|(min(255,((rgb>>16)&255)+b*(ink&255))<<16)
  }
  // Shallow reflected ripples at the top of the portrait viewport.
  if(width<height){
   const rows=height*.05
   for(let y=0;y<rows;y++){
    const v=floor(40+105*y/rows)*N
    const fade=(1-y/rows)**2
    for(let x=0;x<width;x++){
     const u=floor(x*N/width*(.92+y/rows*.23))
     const a=min(145,max(0,(energy[v+u%N]-.44)*fade*58))
     pixels[y*width+x]=(a<<24)|0xf0fff0
    }
   }
  }
  // Limit the slowly swaying grass to 20 updates/sec. Composite only occupied pixels.
  if(t-lastGrass>=1/20||t<lastGrass){
   lastGrass=t
   for(let k=0;k<bladeCount;k++)bladeColor[bladeIndex[k]]=0
   bladeCount=0
   grassPass(t)
  }
  for(let k=0;k<bladeCount;k++){
   const j=bladeIndex[k];pixels[j]=bladeColor[j]
  }
  return frame
 }
 function grassPass(t){
  for(const {x,y,z,L,bend,phase,ink,fern} of fronds){
   if(abs(x)>width*z/(2*lens)+L||y+L<-.59*height*z/lens)continue
   if(fern){
    const n=z<8?20:z<12?14:8
    const sway=.158*sin(t*.91+phase)
    let last
    for(let i=0;i<=n;i++){
     const f=i/n,dx=L*f*(bend+f*sway),X=x+dx,Y=y+L*f*(1-bend*bend*.35)
     const row=[-1,1].map(k=>vertex(X+k*.014*L,Y,z,k*.24,.32,1))
     if(last){
      triangle(last[0],last[1],row[0],ink,true);triangle(last[1],row[1],row[0],ink,true)
      const reach=L*.095*Math.pow(sin(PI*(.03+.94*f)),.59)
      for(let j=0;j<2;j++){
       const side=j*2-1,U=X+side*reach,V=Y+.068*L
       const tip=vertex(U,V,z+.04*side,side*.58,.75,1)
       const ridge=vertex(.5*(U+X),V-.046*L,z-.048,side*.27,.16,1)
       triangle(last[j],ridge,tip,0x439238,true)
       triangle(last[j],row[j],ridge,ink,true)
       triangle(ridge,row[j],tip,0xadd348,true)
      }
     }
     last=row
    }
    continue
   }
   let prev
   const steps=z<8?10:z>12?3:5
   for(let i=0;i<=steps;i++){
    const f=i/steps,a=phase+f*3+.052*sin(t*.42+phase),b=bend*f+.083*f*sin(t*.68+phase*.3+f*2)
    const X=x+L*f*b,Y=y+L*f*(1-.47*b*b),Z=z+.23*L*f*cos(phase)
    const w=.043*L*(1-.52*f)*(i===steps?.27:1)
    const row=[-1,0,1].map(q=>vertex(X+q*w*cos(a),Y-b*q*w,Z+q*w*sin(a)+q*q*w*.32,sin(a)+q*.49,.31-b*sin(a),cos(a)-q*.48))
    if(prev)for(let k=0;k<2;k++){
     triangle(prev[k],row[k],row[k+1],ink,true);triangle(prev[k],row[k+1],prev[k+1],ink,true)
    }
    prev=row
   }
  }
 }
 function reuse(bytes){
  frame=new ImageData(new Uint8ClampedArray(bytes),width,height)
  pixels=new Uint32Array(bytes)
 }
 return {build,draw,reuse}
}

export function direction(){
 const x=.36,z=.31
 return [x,Math.sqrt(1-x*x-z*z),z]
}

// Build a seamless cell field. Near a meeting of three cells the
// highlights widen, like the bright junctions on the sandy channel.
const N=320,energy=new Float32Array(N*N)
let loop
function lattice(){
 const field=new Float32Array(N*N)
 const count=5
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const u=x*count/N,v=y*count/N
  let a=10,b=10,c=10
  for(let j=floor(v)-1;j<=floor(v)+1;j++)for(let i=floor(u)-1;i<=floor(u)+1;i++){
   const k=(i+count)%count+count*((j+count)%count)
   const dx=u-i-.5-.32*sin(k*13.91),dy=v-j-.5-.34*cos(k*8.51)
   const d=dx*dx+dy*dy
   if(d<a){c=b;b=a;a=d}else if(d<b){c=b;b=d}else if(d<c)c=d
  }
  const edge=(Math.sqrt(b)-Math.sqrt(a))/(1+.95*Math.exp(-9*(c-a)))
  field[y*N+x]=.53+2.78*Math.exp(-324*edge*edge)+.49*Math.exp(-46*edge*edge)
 }
 return field
}
function caustics(t,field){
 const wave=Array.from({length:4},(_,j)=>Float32Array.from({length:N},(_,i)=>sin(i*tau/N+t*[1,-2,2,-1][j])))
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const a=wave[0][(2*x+y)%N],b=wave[1][(3*y+N-x)%N],d=wave[2][(5*x+N*3-3*y)%N],e=wave[3][(x+5*y)%N]
  const X=x+N+11*a-6*b+3*d+1.6*e,Y=y+N+4*a+9*b-2*d+3*e
  const i=floor(X),j=floor(Y),u=X-i,v=Y-j
  const l=i%N,r=(i+1)%N,p=(j%N)*N,q=((j+1)%N)*N
  energy[y*N+x]=((1-u)*field[p+l]+u*field[p+r])*(1-v)+((1-u)*field[q+l]+u*field[q+r])*v
 }
}

// Bake periodic refraction fields once per session. Interpolate for smooth playback.
function lightAt(t){
 const frames=96
 if(!loop){
  const field=lattice()
  loop=new Uint8Array(frames*N*N)
  for(let f=0;f<frames;f++){
   caustics(tau*f/frames,field)
   for(let j=0;j<energy.length;j++){
    const left=j%N===0?j+N-1:j-1,right=(j+1)%N===0?j-N+1:j+1
    const vertical=energy[(j+N)%energy.length]+energy[(j+energy.length-N)%energy.length]
    loop[f*energy.length+j]=min(255,Math.round(energy[j]*36+(vertical+energy[left]+energy[right])*7))
   }
  }
 }
 const time=t*6,index=floor(time),blend=time-index
 const a=index%frames*energy.length,b=(index+1)%frames*energy.length
 for(let j=0;j<energy.length;j++)energy[j]=(loop[a+j]*(1-blend)+loop[b+j]*blend)/64
 return energy
}
