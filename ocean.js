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
    bladeColor[j]=pack(ink,shadeBand(d)+.045*A,.03)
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
  const ink=pick([0x246076,0x3a747a,0x326383,0x427d82,0x315875])
  const geo=rockGeo[z>20?0:z>12?1:2],points=[]
  for(let i=0;i<geo.count;i++){
   const a=geo.getX(i),b=geo.getY(i),c=geo.getZ(i)
   // Intersect a rough ellipsoid with sloping planes to expose ledges.
   const tilt=.26*sin(x+z),side=.32*cos(x*4)
   const planes=[[a+tilt*b,.83,1,tilt,0],[-a+.24*c,.79,-1,0,.24],
    [b+side*a+.18*c,.69,side,1,.18],[-c-.32*b,.84,0,-.32,-1],
    [.67*a+.71*b-.42*c,.82,.67,.71,-.42]]
   let f=1+.057*sin(6*a+x)*cos(7*b+z),I=a,J=b,K=c
   for(const [dot,limit,U,V,Q] of planes)if(dot*f>limit){
    f=limit/dot;I=U;J=V;K=Q
   }
   const p=new T.Vector3(x+w*f*(a+.14*b),y+h*b*f,z+w*c*f*.84)
   points[i%3]={p,n:new T.Vector3(I/w,(J-.14*I)/h,K/(w*.84)).normalize()}
   if(i%3===2){
    const [P,Q,S]=points.map(v=>v.p)
    const normal=Q.clone().sub(P).cross(S.clone().sub(P)).normalize()
    face(...points.map(({p,n})=>{
     n.lerp(normal,.68)
     return vertex(p.x,p.y,p.z,n.x,n.y,-n.z)
    }),ink)
   }
  }
 }
 function plates(x,y,z,size){
  const ink=pick([0xde684a,0xcc6b87,0xb7a443,0x49b798,0x956ca9])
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
    if(prev)strip(prev,row,(f===1?0xf3d5a6:ink)|0x2000000|(f===1?0x4000000:0))
    prev=row
   }
  }
 }
 function coral(x,y,z,size){
  const ink=pick([0xff7942,0xff4668,0xffaa2e,0xc65edb])
  const sides=z>16?4:z>10?7:12
  function stem(x,y,z,dx,dy,dz,r,n){
   const axis=new T.Vector3(dx,dy,dz).normalize()
   const U=new T.Vector3(axis.y,-axis.x,0).normalize(),V=U.clone().cross(axis)
   const rings=z>16?[[-.15,1],[.83,.73],[1,.49],[1.1,.01]]:[[-.17,1.13],[.27,.98],[.52,.91],[.77,.82],[.94,.69],[1,.55],[1.075,.32],[1.1,.01]]
   let prev
   for(const [t,k] of rings){
    const row=Array.from({length:sides},(_,i)=>{
     const a=tau*i/sides,side=U.clone().multiplyScalar(cos(a)).addScaledVector(V,sin(a))
     const offset=side.clone().multiplyScalar(r*k*(1+.08*cos(5*a+8*t)))
     const normal=side.addScaledVector(axis,t>.94?1.6:.17)
     return vertex(x+dx*t+offset.x+.22*r*sin(t*PI),y+dy*t+offset.y,z+dz*t+offset.z,normal.x,normal.y,-normal.z)
    })
    if(prev)strip(prev,row,(!n&&t>=1?0xffe5be:ink)|0x1000000)
    prev=row
   }
   // Short radial corallites along the branch, culled on distant colonies.
   if(z<15&&n>0)for(let i=0;i<5;i++){
    const angle=i*2.4+x,t=.2+i*.135
    const dir=U.clone().multiplyScalar(cos(angle)).addScaledVector(V,sin(angle))
    const P=new T.Vector3(x+dx*t,y+dy*t,z+dz*t).addScaledVector(dir,.75*r)
    const B=dir.clone().cross(axis)
    let last
    for(const [h,w] of [[0,.31],[.47,.23],[.56,.01]]){
     const row=Array.from({length:6},(_,k)=>{
      const v=B.clone().multiplyScalar(cos(k*tau/6)).addScaledVector(axis,sin(k*tau/6))
      const p=P.clone().addScaledVector(dir,r*h).addScaledVector(axis,r*h*.66).addScaledVector(v,r*w)
      v.addScaledVector(dir,h*2)
      return vertex(p.x,p.y,p.z,v.x,v.y,-v.z)
     })
     if(last)strip(last,row,(h>.5?0xffc889:ink)|0x1000000)
     last=row
    }
   }
   if(n)for(let sign of [-1,1])stem(x+dx,y+dy,z+dz,dx*.36+sign*dy*rand()*.74,dy*(.54+rand()*.42),dz*.33+(rand()-.5)*dy,r*.79,n-1)
  }
  for(let j=-2;j<=2;j++)stem(x,y,z,j*size*.135,size*(.27+.26*rand()),size*(rand()-.5)*.52,.103*size,z>16?1:z>10?2:3)
 }
 function mushroom(x,y,z,size){
  const ink=pick([0xfc8840,0xfa5269,0xe8ba52])
  const rad=size*.65,segments=z>12?44:112
  // Seat the underside below the sampled rock, with a raised, ribbed oral disc.
  let prev
  for(const [f,h] of [[.001,-.19],[.44,-.12],[.94,.16],[1,.23],[.94,.32],[.65,.49],[.32,.55],[.12,.51],[.001,.38]]){
   const row=Array.from({length:segments},(_,i)=>{
    const a=tau*i/segments,r=f*rad*(1+.023*cos(5*a)),ridge=i%2?.69:-.69
    return vertex(x+r*cos(a),y+rad*(h+.045*(i%2)*f+.39*f*sin(a)),z+r*sin(a),
     cos(a)*f-sin(a)*ridge,.91,.39-sin(a)*f-cos(a)*ridge)
   })
   if(prev)strip(prev,row,(f<.01?0x802936:h===.23?0xffdf9a:ink)|0x2000000)
   prev=row
  }
 }
 function halimeda(x,y,z,size){
  for(let b=-2;b<=2;b++){
   let X=x,Y=y,Z=z
   for(let j=0;j<4;j++){
    const a=b*.34+.22*sin(j*3+b),r=size*(.145+.06*rand()),dx=sin(a)*r,dy=cos(a)*r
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
     if(prev)strip(prev,row,side===0?0xb0d952:ink)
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
  const scale=min(1,1280/w,960/h)
  width=Math.round(w*scale);height=Math.round(h*scale)
  lens=height*1.06
  // Resolution is independent of the CSS viewport.
  frame=new ImageData(width,height);pixels=new Uint32Array(frame.data.buffer)
  const buf=()=>new Float32Array(width*height)
  depth=buf().fill(Infinity);color=new Uint32Array(depth.length);nx=buf();ny=buf();nz=buf()
  sw=Math.ceil(width/2);sh=Math.ceil(height/2)
  mask=new Float32Array(sw*sh);raw=mask.slice();scratch=mask.slice();
  worldX=buf();worldY=buf();fog=buf();protectedArea=new Uint8Array(depth.length)
  const sites=[],caps=[],branches=[];
  top=new Float32Array(M*M).fill(-10)
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   const j=y*width+x,z=4.4*lens/(y-height*.41)
   if(z>0&&z<45){depth[j]=z;ny[j]=1;color[j]=0xb5d6b5}
  }
  for(const Z of [36,24,16,11,8]){
   const span=width*Z/lens*.5
   for(let x=-span-1;x<span+2;){
    let z=Z+rand()*1.5,w=(.95+rand())*Z**.28
    const rise=.45+.45*sin(x*.59+Z)+.27*cos(x*1.24)
    const y=-4.4+(Z>20?1.9+rise*3.2:Z===16?1+rise*2:Z===11?.56+rise*1.36:.35+rise*.8)
    rock(x,y-2.4,z,w,2.4)
    for(let k=-1;k<=1;k++){
     const X=x+w*k*.54,Y=y-.38+rand()*.24,D=z-w*.37
     rock(X,Y-.58,D,w*.53,.74)
     if(Z<30){
      const species=Z>16?pick([plates,coral]):pick([plates,coral,mushroom,halimeda])
      const site={species,X,Y,D,size:.64+rand()*.71}
      if(species===coral)branches.push(site)
      else if(k===0||Z===8&&k===-1)sites.push(site)
     }
     if(Z<17&&rand()<.64)grass(X,Y-.36,D-.54,1.04+rand()*.85)
    }
    x+=w*1.39
   }
  }
  for(let x=-width*4/lens;x<width*4/lens;x+=1.15)grass(x,-4.57,7.4,1.2+rand()*1.25)
  for(const side of [-1,1])grass(side*.435*width*6.6/lens-.25,-4.42,6.6,2.1)
  // Two focal colonies leave a quiet middle for counting.
  for(const side of [-1,1]){
   const target=side*width/lens*.315
   const rank=s=>abs(s.X/s.D-target)+abs(s.D-12)*.018
   const focal=branches.filter(s=>s.X*side>0&&abs(s.X/s.D)<width/lens*.46).sort((a,b)=>rank(a)-rank(b))[0]
   if(focal)sites.push({...focal,size:1.69})
  }
  // Keep some segmented algae among the quieter rock ledges.
  const ledge=branches.find(b=>b.D>13&&abs(b.X/b.D)<.16)
  if(ledge)sites.push({...ledge,species:halimeda,size:.84})
  // Sample before drawing any coral so only rock surfaces can support discs.
  for(const site of sites){
   const {X,D,size}=site
   site.Y=top[Math.round(D*R)*M+Math.round(X*R+M/2)]
   if(site.Y>-9&&site.species===mushroom)caps.push(site)
  }
  // Caulerpa, with paired pinnules and a flexible central rachis.
  for(const [offset,z] of [[-.21,7.2],[.28,9.1],[.42,12.6],[-.14,11.8],[.18,15]]){
   for(let i=-2;i<=2;i++){
    const x=offset*z*width/lens+i*.1
    const bottom=top[Math.round(z*R)*M+Math.round(x*R+M/2)]
    if(bottom<-5||sites.some(c=>Math.hypot(c.X-x,c.D-z)<(c.species===plates?1.3:.75)*c.size+.22))continue
    fronds.push({fern:true,x,y:max(-4.4,bottom-.16),z,L:1.88+.43*cos(i*4+z),phase:z+i*.18,bend:i*.19,ink:0x8ec941})
   }
  }
  for(const {species,X,Y,D,size} of sites)if(Y>-9){
   const hero=species===plates&&D<13&&abs(X/D)>.19*width/lens
   species(X,Y,D,hero?size*1.46:size)
  }
  // Place tufts on the visible sand plane only. Reproject each root
  // and reject it if a rock, coral or the edge of the viewport covers it.
  const candidates=fronds
  fronds=[]
  const roots=[]
  for(let trial=0;trial<1200&&roots.length<12;trial++){
   const col=floor(rand()*width),row=floor(height*(.63+.366*rand()))
   const idx=row*width+col
   if(color[idx]!==0xb5d6b5||roots.some(([u,v])=>Math.hypot(u-col,v-row)<height*.067))continue
   const Z=depth[idx],X=(col-width*.5)*Z/lens
   if(top[Math.round(Z*R)*M+Math.round(X*R+M/2)]>-4.4)continue
   roots.push([col,row])
   for(let k=0;k<14;k++){
    const blade=candidates[(trial*14+k)%candidates.length]
    const x=X+(rand()-.5)*.62,z=Z+(rand()-.5)*.36
    const u=Math.round(width*.5+lens*x/z),v=Math.round(height*.41+lens*4.4/z)
    if(u<1||u>=width-1||v>=height||color[v*width+u]!==0xb5d6b5)continue
    if(top[Math.round(z*R)*M+Math.round(x*R+M/2)]>-4.4)continue
    fronds.push({...blade,x,y:-4.4,z,L:min(blade.L,z<10?1.65:1.04)})
   }
  }
  for(let j=0;j<depth.length;j++){
   const z=depth[j];if(!isFinite(z))continue
   worldX[j]=(j%width-width*.5)*z/lens;worldY[j]=(height*.41-floor(j/width))*z/lens
   fog[j]=min(.94,max(.025,(z-7)*.034))
   protectedArea[j]=(color[j]>>>25)&1
  }
  fronds.sort((a,b)=>b.z-a.z)
  bake(N)
  lightAt(0)
  top=nx=ny=nz=raw=scratch=mask=worldX=worldY=null
 }
 let sx,sy,sz
 function shadeBand(d){
  return .49+.16*d+.32*min(1,max(0,(d-.14)*10))+.23*min(1,max(0,(d-.68)*11))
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
   let d=max(0,sx*nx[j]+sy*ny[j]+sz*nz[j]),beam=0
   if(d>.03){
    d*=1-.63*mask[(floor(j/width)>>1)*sw+((j%width)>>1)]
    if(ny[j]>.18&&d>.18){
     const u=floor((X-Y*px)*N/3.6+N*100)%N,v=floor((z+Y*pz)*N/3.6+N*10)%N
     receivers[used]=j;uv[used]=v*N+u;gain[used++]=d*ny[j]*(color[j]&0x1000000?.28:1)
    }
   }
   let band=shadeBand(d)
   if(color[j]&0x7000000){
    // World-space pore clusters and fine grain are baked once, without image maps.
    const u=(X+.43*z)*14,v=(Y-.61*z)*14
    const a=u+.17*sin(v*3)+.43*floor(v),b=v+.13*cos(u*4)
    const radius=Math.hypot(a-floor(a)-.5,b-floor(b)-.5)
    const pores=.063*Math.exp(-390*(radius-.24)**2)-.078*Math.exp(-50*radius*radius)
    const grain=.027*sin(u*13+sin(v*8))*cos(v*11)+.026*sin(u*1.6+v)
    band+=(pores+grain)*min(1,10/z)
    if(color[j]&0x4000000)band=.85+.14*band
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
   const b=min(.92,intensity*.31)*gain[k]*(1-fog[j])
   pixels[j]=0xff000000|min(255,(rgb&255)+b*((ink>>16)&255))|(min(255,((rgb>>8)&255)+b*((ink>>8)&255))<<8)|(min(255,((rgb>>16)&255)+b*(ink&255))<<16)
  }
  // Limit the slowly swaying grass to 12 updates/sec. Composite only occupied pixels.
  if(t-lastGrass>=1/12||t<lastGrass){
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
    const sway=.094*sin(t*.76+phase)
    let last
    for(let i=0;i<=n;i++){
     const f=i/n,dx=L*f*(bend+f*sway),X=x+dx,Y=y+L*f*(1-bend*bend*.35)
     const row=[-1,1].map(k=>vertex(X+k*.014*L,Y,z,k*.24,.32,1))
     if(last){
      triangle(last[0],last[1],row[0],ink,true);triangle(last[1],row[1],row[0],ink,true)
      const reach=L*.105*Math.pow(sin(PI*(.03+.94*f)),.59)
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
    const f=i/steps,a=phase+f*3+.052*sin(t*.42+phase),b=bend*f+.047*f*sin(t*.56+phase*.3+f*2)
    const X=x+L*f*b,Y=y+L*f*(1-.47*b*b),Z=z+.23*L*f*cos(phase)
    const w=.034*L*(1-.52*f)*(i===steps?.27:1)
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

// Accumulate a grid of refracted rays displaced by the slopes of travelling waves.
// Folds concentrate energy in narrow, moving ribbons.

const N=320,energy=new Float32Array(N*N)
let loop
function caustics(t){
 energy.fill(0)
 const wave=Array.from({length:5},(_,j)=>Float32Array.from({length:N},(_,i)=>sin(i*2*PI/N+t*[1,-2,2,-3,3][j])))
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
 const a=wave[0][(3*x+y)%N],b=wave[1][(4*y+N-x)%N],d=wave[2][(3*x+N*3-3*y)%N],e=wave[3][(x+2*y)%N],f=wave[4][(5*x+4*y)%N]
 const X=x+N+2*(8*a-2*b+4*d+3*e+1.5*f),Y=y+N+2*(2*a+7*b-4*d+6*e+1.2*f)
 const i=X|0,j=Y|0,u=X-i,v=Y-j
 for(let k=0;k<2;k++){
 const row=((j+k)%N)*N,p=k?v:1-v
 energy[row+i%N]+=p*(1-u);energy[row+(i+1)%N]+=p*u
 }
 }
}

// Bake periodic refraction fields once per session. Interpolate for smooth playback.
function lightAt(t){
 const frames=160
 if(!loop){
  loop=new Uint8Array(frames*N*N)
  for(let f=0;f<frames;f++){
   caustics(tau*f/frames)
   for(let j=0;j<energy.length;j++){
    const left=j%N===0?j+N-1:j-1,right=(j+1)%N===0?j-N+1:j+1
    const vertical=energy[(j+N)%energy.length]+energy[(j+energy.length-N)%energy.length]
    loop[f*energy.length+j]=min(255,Math.round(energy[j]*36+(vertical+energy[left]+energy[right])*7))
   }
  }
 }
 const time=t*10,index=floor(time),blend=time-index
 const a=index%frames*energy.length,b=(index+1)%frames*energy.length
 for(let j=0;j<energy.length;j++)energy[j]=(loop[a+j]*(1-blend)+loop[b+j]*blend)/64
 return energy
}
