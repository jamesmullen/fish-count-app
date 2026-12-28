import * as T from 'three'
const {cos,sin,PI,sqrt}=Math
// Mesh coordinates follow the side sheet. Only fins use spread instead of gape.
function pose(gape){
const spread=gape
const data={position:[],normal:[],zone:[],index:[]}
function loft(rows,point,id=0,n=32,steps=3){
 const g=new T.BufferGeometry(),v=[],idx=[]
 for(let j=0;j<=(rows.length-1)*steps;j++){
 const k=Math.floor(j/steps),t=j/steps-k
 const [a,b,c,d]=[-1,0,1,2].map(h=>rows[Math.min(rows.length-1,Math.max(0,k+h))])
 const row=b.map((x,i)=>x+.5*t*(c[i]-a[i]+t*(2*a[i]-5*x+4*c[i]-d[i]+t*(3*(x-c[i])+d[i]-a[i]))))
 for(let i=0;i<n;i++){
 v.push(...point(row,2*PI*i/n))
 let u=j*n+i,w=j*n+(i+1)%n
 if(j)idx.push(u-n,w-n,u,w-n,w,u)
 }}
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals()
 const offset=data.zone.length
 data.index.push(...idx.map(i=>offset+i))
 data.position.push(...v)
 data.normal.push(...g.attributes.normal.array)
 data.zone.push(...Array(v.length/3).fill(id))

}
// Longitudinal sections in the original orthographic image coordinates.
loft([[219,280,294,4],[268,228,321,19],[316,237,308,26],[342,246,308,28],[440,225,337,42],[528,204,366,65],[680,175,417,104],[789,161,433,124],[910,153,434,132],[996,155,429,133],[1080,165,422,129],[1160,179,412,120],[1240,198,397,107],[1294,213,380,93,1294,1270,305],[1330,225,363,80,1330,1265,311],[1370,240,351,75,1344,1262,317],[1410,256,346,71,1346,1258,322],[1436,274,345,70,1344,1254,326],[1428,289,345,70,1344,1250,330],[1402,310,345,73,1344,1247,333],[1370,327,345,75,1345,1240,336],[1356,328,345,77,1345,1233,337]].map(([x,t,b,r,l=x,m=x,h=(t+b)/2])=>[x,t,b,r,l,m,h]),([x,top,bot,r,l,m,h],a)=>{
 const s=sin(a),c=cos(a)
 const X=m+((s>0?x:l)-m)*s*s-24*(1-gape)*Math.max(0,(h-308)/29)*c*c
 const Y=h+(s>0?top-h:bot-h)*Math.abs(s)
 const u=Math.max(0,(X-1160)/276)
 const width=120*Math.sqrt(Math.max(0,1-u**1.47))
 const edge=(rows)=>{
  let j=1
  while(j<rows.length-1&&rows[j][0]<X)j++
  const [a,b]=rows[j-1],[d,e]=rows[j]
  return b+(X-a)*(e-b)/(d-a)
 }
 const topY=edge([[1160,179],[1240,198],[1294,213],[1330,225],[1370,240],[1410,256],[1429,266],[1436,274]])
 const lower=edge([[1160,412],[1240,397],[1294,380],[1330,363],[1346,347],[1370,327],[1402,310],[1428,289],[1436,274]])
 const center=(topY+lower)*.5
 const t=Math.min(1,u*2.3),blend=t*t*(3-2*t)
 const Z=width*Math.sqrt(Math.max(0,1-((Y-center)/Math.max(1,lower-center))**2))
 const uLip=Math.max(0,Math.min(1,(h-305)/32))
 const jaw=Math.min(1,Math.max(0,(h-297)/40))
 const surf=Math.abs(c)<.001?0:(1-blend)*r*c+blend*Math.sign(c)*Z
 const k=uLip**3
 const z=surf*(1-k)+c*(78+15*gape)*k
 const y=Y+(s>0?-84*s:20*(-s))*gape*jaw+gape*(317-h)*jaw*(1-Math.abs(s))
 const corner=Math.exp(-(((X-1275)/55)**2))*(1-gape)
 const lipCurve=corner*Math.min(1,Math.max(0,(h-314)/22))
 return [X-26*corner*Math.exp(-(((y-332)/22)**2)),y+(s>0?1.7:-1.2)*lipCurve+gape*(s<0?20:0)*Math.sin(Math.PI*uLip)*Math.abs(s),z]
},0,44,2)
function fin(rows,id=1){loft(rows,([y,l,r,z,w],a)=>[(l+r+(r-l)*cos(a))/2,y,z+w*sin(a)+(id===3?Math.sign(z)*(.125*(l-r)*cos(a)+Math.max(0,-cos(a))*Math.sin(Math.PI*(y-329)/196)**2*(-16)):0)],id,20)}
fin([[169,779,1012,0,26],[152,799,984,0,23],[129,816,957,0,19],[100,827,924,0,14],[76,829,887,0,9],[60,826,846,0,5],[56,829,835,0,1]])
fin([[228,436,538,0,13],[203,457,521,0,10],[182,459,481,0,6],[177,461,466,0,1]])
fin([[333,435,518,0,10],[353,448,523,0,9],[370,444,474,0,5],[376,445,453,0,1]])
fin([[463,122,129,0,1],[453,126,153,0,5],[414,151,213,0,12],[355,176,270,0,19],[313,185,307,0,24],[285,186,330,0,28],[245,180,325,0,24],[221,171,300,0,21],[166,143,241,0,15],[125,114,184,0,10],[103,92,133,0,5],[96,87,96,0,1]],2)
for(const side of [1,-1]){
 // Pelvic pair under the rear belly, swept back toward the anal fin.
 fin([[352,594,706,side*29,13],[376,596,697,side*38,15],
      [395,593,679,side*48,13],[409,587,657,side*57,10],
      [418,582,629,side*64,7],[424,580,604,side*69,4],
      [426,583,589,side*71,1]],5)
 // Spanwise sections between trailing and leading edges.
 loft([[40,883,359,1030,332,17],[73,871,376,1049,328,18],[109,853,370,1053,341,23],
 [151,853,388,1048,355,26],[193,848,409,1027,388,29],
 [240,842,434,990,415,23],[286,833,457,951,445,18],
 [323,813,481,907,473,13],[350,794,505,866,501,9],
 [363,782,517,825,516,7],[366,783,521,807,521,4],[367,787,522,790,522,1.5]],
 ([span,x0,y0,x1,y1,w],a)=>{
 const f=.5+.5*cos(a),minW=Math.min(w*.28,5)
 const x=x0+(x1-x0)*f
 if(spread){
  const t=(span-146)/221
  const chord=Math.sqrt(Math.max(0,1-t*t))
  const height=392+33*t+56*t*t+2*t**6-7*Math.exp(-7*Math.max(-.23,t))
  const depth=34*chord*(1-.32*t)+3*Math.exp(-6*Math.max(-.23,t))
  const twist=.99*cos(a)+.18*sin(a)
  return [x,height-depth*twist,side*(135+139*t)]
 }
 return [x,y0+(y1-y0)*f+w*sin(a)-minW*sin(PI*f),side*span]
 },3,20,3)
 function ball(x,y,z,w,h,d,i){
 loft(Array.from({length:11},(_,k)=>[PI*k/10]),([b],a)=>[x+w*sin(b)*cos(a),y+h*cos(b),side*(z+d*sin(b)*sin(a)+(i===4?-.32*w*sin(b)*cos(a)+(.095-.017*gape)*h*cos(b):0))],i,20,1)}
 ball(1305,270-28*gape,90,16.7,14.3-2.6*gape,12.6,4)

}
// Soft inner cheek closes the corner behind the teeth.
loft([[1210,337,337,1],[1245,333,337,18],[1271,331,342,11],[1288,330,342,5],[1297,331,343,1]],
 ([x,t,b,d],a)=>[x-250*gape,(t+b)*.5+(b-t)*.5*sin(a),d*cos(a)*(1-gape)],7,24)
function rim(a){
 const s=sin(a),c=cos(a)
 return [1243+(s>0?113:102)*s*s,337-20*gape+(s>0?-9-64*gape:8+40*gape)*Math.abs(s),(78+15*gape)*c]
}
loft([[0],[.06],[.18],[.6],[1]],([t],a)=>{
 const [x,y,z]=rim(a)
 return [(x-(1-gape)*Math.max(0,x-1235))*(1-t)+1030*t, (1-t)*(y-6*(1-gape)*sin(a))+t*(337-20*gape), z*(1-t)]
},7,44,2)
// Recessed gum ridge and inner lip.
loft([[0],[.32],[.62],[1]],([t],a)=>{
 const [x,y,z]=rim(PI+Math.acos(cos(a)))
 const h=1
 return [x-32+19*t,y+h*(-11+15*t)*gape,z*(.875+t*.125)]
},10,40,2)
loft([[0],[.15],[.8],[1]],([t],a)=>{
 const b=PI*(1.14+.72*t)
 const [x,y,z]=rim(b)
 return [x-28+5*cos(a),y+gape*(-11+10*(2*t-1)**2+6*sin(a)),z*.95]
},11,12,6)
// Rolled lip in front of tooth roots.
loft([[0],[.15],[.48],[.84],[1]],([t],a)=>{
 const [x,y,z]=rim(a)
 const radius=(t-.5)*9*gape
 return [x+6*gape*sin(t*PI),y-radius*sin(a),z+radius*cos(a)]
},12,48,2)
for(const [upper,count,back] of [[true,6,false],[false,6,false],[false,8,true]]){
 for(let i=0;i<count;i++){
  let u=(i+.5-count/2)/(count/2)*(upper?.92+.04*gape:back?.865:1.-.09*gape)
  if(upper) u-=Math.sign(u)*.017*(1-Math.abs(u))
  const angle=Math.acos(u)*(upper?1:-1)
  const [x,y,z]=rim(angle)
  const len=(upper?17+12*gape:((i==0||i==5)?0:13)*(1-gape)+(back?25:22)*gape)*(1-.28*Math.abs(u))
  const center=(upper?x*gape+(1-gape)*(1366-84*Math.abs(u)):x-5*(1-gape))+(back?-41:-16-(upper?10:5)*gape)-(1-gape)*(upper?2:6)*u*u
  const width=(upper&&Math.abs(u)>.68?.68+.32*gape:1)*(back?11.5:13.2+(upper?6.15:3.7)*gape)*(1-.25*Math.abs(u))
  loft([[0],[.15],[.55],[.8],[.90],[.94],[.97],[.992],[1]],([t],a)=>{
   // Straight shoulders, tangent elliptical cap over the last tenth.
   const w=width*(t<=.9 ? 1-.88*t : sqrt(Math.max(0,(1-t)*(.4992- .6656*(1-t)))))
   return [center+(upper?(1-gape)*(7-6*t):0)+(upper?12-6*gape:10)*(w/width)*cos(a)-(upper?1.42:1.52)*u*w*sin(a),y-(upper?1*(1-gape):0)+(upper?1:-1)*(len*t-(upper?6:4)+(back?(8-13*Math.abs(u)**4)*gape-13*(1-gape):0)),z*(back?.945:upper?(.894+.1*gape-(1-gape)*Math.max(0,Math.abs(u)-.5)*(.51-.31*t)):.994)*(1-(upper?.031:.065)*t)+w*sin(a)]
  },back?9:8,10,1)
 }
}
// Taper across the cheeks into the rostrum.
for(let i=0;i<data.position.length;i+=3){
 const v=data.position,x=v[i]
 const a=Math.min(1,Math.max(0,(x-1140)/155))
 const lip=Math.min(1,Math.max(0,(x-1240)/72))*(1-gape)
 if(v[i+1]>337)v[i+1]+=lip*.65*Math.min(1,(v[i+1]-337)/6)*Math.max(0,1-(v[i+1]-345)/27)
 v[i+2]*=1-.14*a*a*(3-2*a)
 if(data.zone[i/3]===0){
  const cheek=Math.max(0,Math.min(1,(x-710)/180,(1250-x)/150))
  const belly=Math.max(0,1-((x-803)/424)**2)
  const h=Math.min(1,Math.abs((v[i+1]-296)/142))
  v[i+2]*=1+cheek*(.009-(v[i+1]<296?.13:-.15)*h**1.95)+belly*(.018-.088*h*h)+.14*Math.exp(-(((x-590)/210)**2))
 }
}
if(gape)for(let i=0;i<data.position.length;i+=3){if(data.zone[i/3]===3)continue;const v=data.position,d=Math.min(1,Math.max(0,(v[i]-730)/400));v[i+1]+=d*((data.zone[i/3]===1?0:11)*Math.min(1,Math.max(0,(v[i+1]-317)/46))-5+.098*(v[i+1]-300)+Math.max(0,Math.min(1,(v[i]-1190)/87))*Math.min(1,Math.max(0,(v[i+1]-219)/15))*14);v[i+2]*=1+.107*d}

return data
}

export function sharkGeometry(){
 const a=pose(0),b=pose(1),g=new T.BufferGeometry()
 g.setIndex(a.index)
 for(const [name,v] of Object.entries({position:a.position,normal:a.normal,wide:b.position,wideNormal:b.normal,zone:a.zone})){
  g.setAttribute(name,new T.Float32BufferAttribute(v,name==='zone'?1:3))
 }
 return g
}
