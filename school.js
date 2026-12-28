import * as T from 'three'

// Each section is [longitudinal station, dorsal edge, ventral edge, half breadth]
// in 180 x 94 profile units. The paired fins use a separate perimeter and hinge.
export const species=[
 {name:'blue tang',plural:'blue tangs',rate:1.16,tail:.49,
  body:[[37,43,54,2],[46,42,57,4],[60,31,67,8],[77,24,75,12],[97,22,78,14],[115,23,76,13],[131,28,71,10],[144,38,64,7],[152,49,58,3],[155,54,55,0]],
  fin:[[126,58],[116,50],[108,48],[105,51],[106,59],[111,64],[118,63]],spread:11},
 {name:'pufferfish',plural:'pufferfish',rate:1.55,tail:.23,
  body:[[49,35,50,4],[58,35,51,6],[69,28,58,11],[81,20,65,17],[96,14,70,22],[114,14,71,23],[133,18,67,18],[148,27,58,12],[156,37,48,6],[160,42,43,0]],
  fin:[[122,44],[114,34],[105,31],[99,35],[98,45],[101,52],[108,55],[117,51]],spread:9},
 {name:'lionfish',plural:'lionfish',rate:.71,tail:.3,
  body:[[49,48,61,4],[59,49,62,6],[74,43,67,11],[88,37,72,13],[105,34,74,16],[122,35,73,15],[139,41,73,13],[153,50,72,9],[161,61,68,4],[163,64,65,0]],
  fin:[[132,64],[101,51],[77,47],[80,51],[80,56],[73,60],[81,64],[76,72],[85,72],[80,82],[94,79],[88,89],[106,80],[102,90],[118,79],[113,89],[126,77],[123,88],[132,78]],spread:28},
 {name:'angelfish',plural:'angelfish',rate:.85,tail:.36,
  body:[[49,47,62,3],[54,46,64,5],[65,35,73,8],[82,25,81,11],[101,21,83,13],[123,23,81,12],[141,32,73,9],[151,45,68,6],[159,56,63,3],[161,59,60,0]],
  fin:[[132,63],[121,55],[112,53],[109,56],[111,65],[117,72],[126,69]],spread:10},
 {name:'clown triggerfish',plural:'clown triggerfish',rate:1.02,tail:.39,
  body:[[53,41,58,3],[61,41,58,5],[75,31,67,10],[93,23,74,15],[110,22,77,16],[129,25,73,14],[146,34,65,9],[160,46,55,4],[164,50,51,0]],
  fin:[[131,51],[118,45],[108,46],[104,52],[111,60],[122,57]],spread:7},
 {name:'parrotfish',plural:'parrotfish',rate:.92,tail:.5,
  body:[[48,32,50,4],[59,33,51,6],[77,25,59,10],[94,20,64,13],[108,17,65,15],[126,19,63,14],[144,25,58,10],[156,32,54,7],[164,42,49,3],[166,46,47,0]],
  fin:[[129,48],[116,40],[107,38],[104,40],[104,46],[107,53],[113,57],[120,56],[125,53]],spread:10},
 {name:'barracuda',plural:'barracudas',rate:.77,tail:.51,
  body:[[35,44,53,2],[43,44,53,3],[65,41,56,5],[89,39,59,7],[110,39,59,7],[134,41,57,5],[151,44,55,4],[161,47,54,3],[166,49,53,1.6],[171,50,51,0]],
  fin:[[129,51],[116,48],[110,49],[113,54],[119,57],[126,55]],spread:5}
]

// Loft closed elliptical rings along the spine. Membranes follow the ring
// boundaries; their texture cutouts supply the thin rays and forked tails.
export function buildSpecies(i){
 const {body,fin,spread}=species[i]
 const points=[],joints=[],uv=[],indices=[]
 const last=body.at(-1)[0],base=body[0][0],scale=2.56/(last-[18,21,17,26,25,15,9][i])
 const cy=[49,42,52,53,50,42,49][i]
 const X=x=>1.08+(x-last)*scale
 function vertex(x,y,z,type=0,hinge=0,pivot=0){
  uv.push(x/180,1-(i+(type===2?7:0)+y/94)/14)
  joints.push(X(hinge),pivot*scale,type)
  points.push(X(x),(cy-y)*scale,z*scale)
  return points.length/3-1
 }
 function grid(m,n,fn){
  const start=points.length/3
  for(let a=0;a<=m;a++)for(let b=0;b<=n;b++){
   const k=fn(a/m,b/n),j=k-n-1
   if(a&&b)indices.push(j-1,j,k,j-1,k,k-1)
  }
  return start
 }
 const section=u=>{
  const v=u*(body.length-1),a=Math.min(body.length-2,Math.floor(v)),t=v-a
  return body[a].map((p,k)=>{
   const b=body[a+1][k],d=(b-(body[a-1]?.[k]??p))/2,e=((body[a+2]?.[k]??b)-p)/2
   return p+(b-p)*t*t*(3-2*t)+t*(1-t)*(d*(1-t)-e*t)
  })
 }
 const rings=32,sides=20
 grid(rings,sides,(u,v)=>{
  const [x,h,l,w]=section(u),a=2*Math.PI*v
  const k=vertex(x,(l+h)/2-(l-h)*.5*Math.cos(a),w*Math.sin(a))
  if(i!==6){
   const weight=Math.max(0,(u-.67)/.33)
   uv[k*2]-=weight*2.6/180
   uv[k*2+1]-=weight*(l-h)*.09*Math.cos(a)/(94*14)
  }
  return k
 })
 const root=vertex(base,(body[0][1]+body[0][2])/2,0)
 for(let k=0;k<sides;k++)indices.push(root,k+1,k)
 // Each dorsal and anal membrane has a shallow camber. The lionfish
 // dorsal spines flare slightly across the centerline.
 for(let side of [-1,1])grid(rings,4,(u,v)=>{
  const [x,h,l]=section(u),start=side<0?h:l
  const y=start+(side<0?.4:-.4)+v*((side<0?.6:93.4)-start)
  return vertex(x,y,Math.sin(v*2.6)*(i===2?5*Math.sin(u*8):1.4),i===1?3:0,x,side*.01)
 })
 grid(8,10,(u,v)=>vertex(base+.25-(base-.5)*u,.5+93*v,1.4*u*Math.sin(v*4),1,base))
 for(const sign of [-1,1]){
  const [x,y]=fin[0],depth=[10,22,14,10,14,12,6][i]
  const hinge=vertex(x,y,sign*depth,2,x,sign*depth)
  for(let j=1;j<fin.length;j++){
   const [a,b]=fin[j],z=depth+spread*(x-a)/(x-Math.min(...fin.map(p=>p[0])))
   const k=vertex(a,b,sign*z,2,x,sign*depth)
   if(j>1)indices.push(hinge,k-1,k)
  }
 }
 const g=new T.BufferGeometry()
 g.setIndex(indices)
 for(const [key,arr,n] of [['position',points,3],['uv',uv,2],['joint',joints,3]])
  g.setAttribute(key,new T.Float32BufferAttribute(arr,n))
 g.computeVertexNormals()
 g.setAttribute('pigment',new T.Float32BufferAttribute(new Float32Array(points.length),3))
 for(const key of ['beat','bend','stroke'])g.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(20),1))
 return g
}
