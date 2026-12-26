// Perspective mesh rasterizer with a deferred lighting pass. Cache geometry
// intersections for the fixed camera, never the lighting or final colours.
import * as T from 'three'
const {sin,cos,PI,abs,max,min,floor}=Math
const tau=2*PI
export function seabed(){
 let width,height,lens,frame,pixels,seed=78
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const pick=a=>a[floor(rand()*a.length)]
 let depth,nx,ny,nz,color,top,fronds
 const M=768,R=12
 function triangle(a,b,c,ink,blade=false){
  const u=b.x-a.x,v=b.y-a.y,r=c.x-a.x,l=c.y-a.y,det=u*l-v*r
  if(abs(det)<1e-6)return
  const x0=max(0,Math.ceil(min(a.x,b.x,c.x))),x1=min(width-1,max(a.x,b.x,c.x))
  const y0=max(0,Math.ceil(min(a.y,b.y,c.y))),y1=min(height-1,max(a.y,b.y,c.y))
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const B=((x-a.x)*l-(y-a.y)*r)/det,C=((y-a.y)*u-(x-a.x)*v)/det,A=1-B-C
   if(min(A,B,C)<-.00001)continue
   const j=y*width+x,Z=1/(A/a.z+B/b.z+C/c.z)
   if(Z>depth[j])continue
   const X=A*a.i+B*b.i+C*c.i,Y=A*a.j+B*b.j+C*c.j,F=A*a.k+B*b.k+C*c.k
   const k=(blade&&F<0?-1:1)/Math.sqrt(X*X+Y*Y+F*F+.000001)
   if(blade){
    const d=max(0,k*(sx*X+sy*Y+sz*F))
    pixels[j]=pack(ink,.51+d*.73+.22*A,.03)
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
 const rockGeo=new T.IcosahedronGeometry(1,2).attributes.position
 function rock(x,y,z,w,h){
  const ink=pick([0x246076,0x3a747a,0x326383,0x427d82,0x315875])
  let corners=[]
  for(let i=0;i<rockGeo.count;i++){
   const a=rockGeo.getX(i),b=rockGeo.getY(i),c=rockGeo.getZ(i)
   const f=1+.11*sin(a*7+x)*cos(b*9+z)+.06*sin(12*c+5*b)
   corners.push(new T.Vector3(x+w*(a*f+.18*b),y+h*b*f,z+w*c*f*.84))
   if(corners.length===3){
    const [p,q,r]=corners,n=q.clone().sub(p).cross(r.clone().sub(p)).normalize()
    face(...corners.map(o=>vertex(o.x,o.y,o.z,n.x+.68*(o.x-x)/w,n.y+.68*(o.y-y)/h,-n.z-.68*(o.z-z)/w)),ink)
    corners=[]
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
  const ink=pick([0xff835c,0xf65a70,0xee9c31,0xb968bb])
  function stem(x,y,z,dx,dy,dz,r,n){
   let prev
   for(const [t,k] of [[-.13,1],[.89,.76],[1,.58],[1.05,.015]]){
    const row=Array.from({length:6},(_,i)=>{
     const a=tau*i/6
     return vertex(x+dx*t+r*k*cos(a),y+dy*t,z+dz*t+r*k*sin(a),cos(a),t>=1?1:.12,-sin(a))
    })
    if(prev)strip(prev,row,!n&&t>=1?0xffdb9c:ink)
    prev=row
   }
   if(n)for(let sign of [-1,1])stem(x+dx,y+dy,z+dz,dx*.44+sign*dy*rand(),dy*(.54+rand()*.42),dz*.33+(rand()-.5)*dy,r*.79,n-1)
  }
  for(let j=-2;j<=2;j++)stem(x,y,z,j*size*.17,size*(.27+.26*rand()),size*(rand()-.5)*.52,.083*size,3)
 }
 function mushroom(x,y,z,size){
  const ink=pick([0xff9752,0xff7557,0xedcf67])
  for(let j=0;j<3;j++){
   let prev
   const rad=size*(.47-.06*j)
   for(const [f,h] of [[.01,0],[1,.09],[.87,.33],[.38,.49],[.09,.36],[0,.28]]){
    const row=Array.from({length:96},(_,i)=>{
     const a=tau*i/96,r=f*rad,flute=i%2?.64:-.64
     return vertex(x+j*.41*size+r*cos(a),y+.22*size+rad*(h+.052*(i%2)-f*.33*sin(a)),z+r*sin(a)-j*.23,cos(a)*f-sin(a)*flute,.77,.33-sin(a)*f-cos(a)*flute)
    })
    if(prev)strip(prev,row,f===0?0x953837:ink)
    prev=row
   }
  }
 }
 function halimeda(x,y,z,size){
  for(let b=-2;b<=2;b++){
   let X=x,Y=y,Z=z
   for(let j=0;j<4;j++){
    const a=b*.34+.22*sin(j*3+b),r=size*(.145+.06*rand()),dx=sin(a)*r,dy=cos(a)*r
    const ink=pick([0x83bd39,0x71c341,0xb2d945,0x419238])
    let prev
    for(const f of [.01,.78,1]){
     const row=Array.from({length:14},(_,i)=>{
      const t=tau*i/14,u=cos(t)*f*(.81+.2*sin(t))*(1+.055*cos(6*t)),v=sin(t)*f
      return vertex(X+dx+dy*u+dx*v,Y+dy-dx*u+dy*v,Z-r*(1-f*f)*.39+.35*r*u,u*.26,v*.26+.28,1-.2*f)
     })
     if(prev)strip(prev,row,ink)
     prev=row
    }
    X+=dx*1.82;Y+=dy*1.82;Z+=b*.045
   }
  }
 }
 function grass(x,y,z,size){
  for(let i=0;i<18;i++)fronds.push({x:x+rand()*.5,y,z:z+rand()*.33,L:size*(.43+.7*rand()),bend:rand()*1.32-.66,phase:rand()*tau,ink:pick([0x20ac82,0x80bd52,0x2ea678,0x1a8671,0x91c563])})
 }
 function build(w,h){
  seed=831;fronds=[]
  const scale=min(1,1000/w,760/h)
  width=Math.round(w*scale);height=Math.round(h*scale)
  lens=height*1.06
  // Resolution is independent of the CSS viewport.
  frame=new ImageData(width,height);pixels=new Uint32Array(frame.data.buffer)
  const buf=()=>new Float32Array(width*height)
  depth=buf().fill(Infinity);color=new Uint32Array(depth.length);nx=buf();ny=buf();nz=buf()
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
     if(Z<30)(Z>16?pick([plates,coral]):pick([plates,coral,mushroom,halimeda]))(X,Y,D,.64+rand()*.71)
     if(Z<17&&rand()<.64)grass(X,Y-.36,D-.54,1.04+rand()*.85)
    }
    x+=w*1.39
   }
  }
  for(let x=-width*4/lens;x<width*4/lens;x+=1.15)grass(x,-4.57,7.4,1.2+rand()*1.25)
  fronds.sort((a,b)=>b.z-a.z)
 }
 let sx,sy,sz
 function pack(ink,d,fog){
  const a=d*(1-fog)
  return 0xff000000|min(255,(ink>>16)*a+5*fog)|(min(255,((ink>>8)&255)*a+111*fog)<<8)|(min(255,(ink&255)*(a+.14*(1-fog))+143*fog)<<16)
 }
 function draw(t,energy,N){
  ;[sx,sy,sz]=direction(t)
  const px=sx/sy,pz=sz/sy
  pixels.fill(0)
  for(let j=0;j<depth.length;j++){
   const z=depth[j];if(z===Infinity)continue
   const X=(j%width-width*.5)*z/lens,Y=(height*.41-floor(j/width))*z/lens
   let d=max(0,sx*nx[j]+sy*ny[j]+sz*nz[j]),beam=0
   if(d>.03){
    for(let h=.22;h<5;h*=1.84){
     const k=floor((z-h*pz)*R)*M+floor((X+h*px)*R+M/2)
     if(top[k]>Y+h+.09){d*=.18;break}
    }
    if(ny[j]>.18&&d>.18){
     const u=floor((X-Y*px)*N/3.6+N*100)%N,v=floor((z+Y*pz)*N/3.6+N*10)%N
     beam=min(.92,max(0,energy[v*N+u]-.69)*.31)*d*ny[j]
    }
   }
   pixels[j]=pack(color[j],.39+.76*d+beam,min(.94,max(.025,(z-7)*.034)))
  }
  for(const {x,y,z,L,bend,phase,ink} of fronds){
   let prev
   for(let i=0;i<=10;i++){
    const f=i/10,a=phase+f*3+t*.28,b=bend*f+.22*f*sin(t*1.21+phase*.3+f*2)
    const X=x+L*f*b,Y=y+L*f*(1-.47*b*b),Z=z+.23*L*f*cos(phase)
    const w=.034*L*(1-.52*f)*(i===10?.27:1)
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
