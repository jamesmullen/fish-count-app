// Perspective mesh rasterizer with a deferred lighting pass. Cache geometry
// intersections for the fixed camera, never the lighting or final colours.
import * as T from 'three'
const {sin,cos,PI,abs,max,min,floor}=Math
const tau=2*PI
export function seabed(){
 let width,height,lens,frame,pixels,seed=78
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const pick=a=>a[floor(rand()*a.length)]
 let protectedArea,worldX,worldY,fog,sw,sh,depth,nx,ny,nz,color,top,fronds,mask,raw,scratch,shadowPhase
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
    pixels[j]=pack(ink,.58+d*.69+.07*A,.03)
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
 const rockGeo=[3,5,7].map(n=>new T.IcosahedronGeometry(1,n).attributes.position)
 function rock(x,y,z,w,h){
  const ink=pick([0x246076,0x3a747a,0x326383,0x427d82,0x315875])
  const geo=rockGeo[z>20?0:z>12?1:2],points=[]
  for(let i=0;i<geo.count;i++){
   const a=geo.getX(i),b=geo.getY(i),c=geo.getZ(i)
   // Differentiate a gently displaced sphere for continuous normals across faces.
   const u=a*5+x,v=b*5+z,q=7*c+3*b
   const f=1+.109*sin(u)*cos(v)+.042*sin(q)
   const A=.545*cos(u)*cos(v),B=-.545*sin(u)*sin(v)+.126*cos(q),C=.294*cos(q)
   const k=f+a*A+b*B+c*C,I=(a*k-A)/w
   points[i%3]=vertex(x+w*(a*f+.14*b*f),y+h*b*f,z+w*c*f*.84,I,(b*k-B-.14*w*I)/h,(C-c*k)/(w*.84))
   if(i%3===2){
    // Blend a broad facet normal into the continuous surface.
    for(const key of ['i','j','k']){
     const avg=(points[0][key]+points[1][key]+points[2][key])/3
     for(const p of points)p[key]=.68*p[key]+.32*avg
    }
    face(points[0],points[1],points[2],ink)
   }
  }
 }
 function plates(x,y,z,size){
  const ink=pick([0xe45c46,0xcb536a,0xdf9031,0x49ba98,0xb984ae])
  for(let j=0;j<7;j++){
   const angle=j*2.4,X=x+cos(angle)*.44*size,Y=y+j*.109*size,Z=z+sin(angle)*.43*size
   const rad=size*(.38+.39*rand())*(1-j*.046)
   let prev
   for(const [f,h,slope] of [[.02,-.34,0],[.53,-.1,.57],[1,.21,.62],[.96,.26,.36],[.8,.17,.39],[.38,.02,.25],[.001,0,0]]){
    const row=Array.from({length:28},(_,i)=>{
     const a=tau*i/28,r=rad*f*(1+.07*sin(a*6+angle)+.12*cos(3*a))
     return vertex(X+r*cos(a),Y+h*rad+r*(.16*cos(a+angle)+.069*sin(5*a)),Z+r*sin(a),-cos(a)*slope,1,sin(a)*slope)
    })
    if(prev)strip(prev,row,f===.96?0xffdeb0:ink)
    prev=row
   }
  }
 }
 function coral(x,y,z,size){
  const ink=pick([0xff7942,0xff4668,0xffaa2e,0xc65edb])
  function stem(x,y,z,dx,dy,dz,r,n){
   let prev
   for(const [t,k] of [[-.15,1],[.78,.84],[.97,.66],[1.09,.32],[1.11,.01]]){
    const row=Array.from({length:10},(_,i)=>{
     const a=tau*i/10
     return vertex(x+dx*t+r*k*cos(a),y+dy*t,z+dz*t+r*k*sin(a),cos(a),t>=.97?1.35:-(dx*cos(a)+dz*sin(a))/dy,-sin(a))
    })
    if(prev)strip(prev,row,(!n&&t>=.97?0xffedb1:ink)|0x1000000)
    prev=row
   }
   if(n)for(let sign of [-1,1])stem(x+dx,y+dy,z+dz,dx*.44+sign*dy*rand(),dy*(.54+rand()*.42),dz*.33+(rand()-.5)*dy,r*.79,n-1)
  }
  for(let j=-2;j<=2;j++)stem(x,y,z,j*size*.17,size*(.27+.26*rand()),size*(rand()-.5)*.52,.103*size,3)
 }
 function mushroom(x,y,z,size){
  const ink=pick([0xfc8840,0xfa5269,0xe8ba52])
  const rad=size*.65
  // Seat the underside below the sampled rock, with a raised, ribbed oral disc.
  let prev
  for(const [f,h] of [[.001,-.19],[.44,-.12],[.94,.16],[1,.23],[.94,.32],[.65,.49],[.32,.55],[.12,.51],[.001,.38]]){
   const row=Array.from({length:112},(_,i)=>{
    const a=tau*i/112,r=f*rad*(1+.023*cos(5*a)),ridge=i%2?.69:-.69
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
     const row=Array.from({length:24},(_,i)=>{
      const t=tau*i/24,u=cos(t)*f*(.83+.22*sin(t))*(1+.065*cos(7*t)),v=sin(t)*f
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
  const scale=min(1,960/w,720/h)
  width=Math.round(w*scale);height=Math.round(h*scale)
  lens=height*1.06
  // Resolution is independent of the CSS viewport.
  frame=new ImageData(width,height);pixels=new Uint32Array(frame.data.buffer)
  const buf=()=>new Float32Array(width*height)
  depth=buf().fill(Infinity);color=new Uint32Array(depth.length);nx=buf();ny=buf();nz=buf()
  sw=Math.ceil(width/2);sh=Math.ceil(height/2)
  mask=new Float32Array(sw*sh);raw=mask.slice();scratch=mask.slice();
  worldX=buf();worldY=buf();fog=buf();protectedArea=new Uint8Array(depth.length)
  const sites=[],caps=[];shadowPhase=-1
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
      sites.push({species,X,Y,D,size:.64+rand()*.71})
     }
     if(Z<17&&rand()<.64)grass(X,Y-.36,D-.54,1.04+rand()*.85)
    }
    x+=w*1.39
   }
  }
  for(let x=-width*4/lens;x<width*4/lens;x+=1.15)grass(x,-4.57,7.4,1.2+rand()*1.25)
  // Sample before drawing any coral so only rock surfaces can support discs.
  for(const site of sites)if(site.species===mushroom){
   const {X,D,size}=site
   site.Y=top[Math.round(D*R)*M+Math.round(X*R+M/2)]
   if(site.Y>-9)caps.push(site)
  }
  for(const {species,X,Y,D,size} of sites)if(Y>-9)species(X,Y,D,size)
  fronds=fronds.filter(f=>!caps.some(c=>(f.x-c.X)**2+(f.z-c.D)**2<(.69*c.size+.26+f.L*abs(f.bend)*.5)**2))
  for(let j=0;j<depth.length;j++){
   const z=depth[j];if(!isFinite(z))continue
   worldX[j]=(j%width-width*.5)*z/lens;worldY[j]=(height*.41-floor(j/width))*z/lens
   fog[j]=min(.94,max(.025,(z-7)*.034))
   protectedArea[j]=(color[j]>>>25)&1
  }
  fronds.sort((a,b)=>b.z-a.z)
 }
 let sx,sy,sz
 function pack(ink,d,fog){
  const a=d*(1-fog)
  return 0xff000000|min(255,(ink>>16)*a+5*fog)|(min(255,((ink>>8)&255)*a+111*fog)<<8)|(min(255,(ink&255)*(a+.14*(1-fog))+143*fog)<<16)
 }
 function shadows(px,pz){
  // Interleave samples after initialization to bound the per-frame cost.
  for(let cell=max(0,shadowPhase);cell<raw.length;cell+=shadowPhase<0?1:4){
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
 function draw(t,energy,N){
  ;[sx,sy,sz]=direction(t)
  const px=sx/sy,pz=sz/sy
  shadows(px,pz);shadowPhase=(shadowPhase+1)%4
  pixels.fill(0)
  for(let j=0;j<depth.length;j++){
   const z=depth[j];if(z===Infinity)continue
   const X=worldX[j],Y=worldY[j]
   let d=max(0,sx*nx[j]+sy*ny[j]+sz*nz[j]),beam=0
   if(d>.03){
    d*=1-.63*mask[(floor(j/width)>>1)*sw+((j%width)>>1)]
    if(ny[j]>.18&&d>.18){
     const u=floor((X-Y*px)*N/3.6+N*100)%N,v=floor((z+Y*pz)*N/3.6+N*10)%N
     beam=min(.92,max(0,energy[v*N+u]-.69)*.31)*d*ny[j]
    }
   }
   const toon=color[j]&0x1000000
   const band=toon?.44+.42*min(1,max(0,(d-.22)*22))+.36*min(1,max(0,(d-.71)*21)):.39+.76*d
   pixels[j]=pack(color[j]&0xffffff,band+beam*(toon?.28:1),fog[j])
  }
  for(const {x,y,z,L,bend,phase,ink} of fronds){
   if(abs(x)>width*z/(2*lens)+L||y+L<-.59*height*z/lens)continue
   let prev
   for(let i=0;i<=6;i++){
    const f=i/6,a=phase+f*3+.052*sin(t*.42+phase),b=bend*f+.047*f*sin(t*.56+phase*.3+f*2)
    const X=x+L*f*b,Y=y+L*f*(1-.47*b*b),Z=z+.23*L*f*cos(phase)
    const w=.034*L*(1-.52*f)*(i===6?.27:1)
    const row=[-1,0,1].map(q=>vertex(X+q*w*cos(a),Y-b*q*w,Z+q*w*sin(a)+q*q*w*.32,sin(a)+q*.49,.31-b*sin(a),cos(a)-q*.48))
    if(prev)for(let k=0;k<2;k++){
     triangle(prev[k],row[k],row[k+1],ink,true);triangle(prev[k],row[k+1],prev[k+1],ink,true)
    }
    prev=row
   }
  }
  return frame
 }
 return {build,draw}
}

export function direction(t){
 const x=.31+.09*sin(.28*t)+.045*sin(.47*t),z=.27+.11*cos(.33*t)
 return [x,Math.sqrt(1-x*x-z*z),z]
}
