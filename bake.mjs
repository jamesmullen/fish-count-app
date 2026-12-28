import {execFileSync} from 'node:child_process'
const convert=(args,input)=>execFileSync('convert',args,{input,maxBuffer:32*1024*1024})
const sources=['tang-puffer-lionfish','angel-trigger-parrot','barracuda']
const tiles=Array.from({length:7},(_,i)=>{
 const crop=i===6?['-resize','540x','-crop','540x135+0+0','+repage','-background','#01495b','-gravity','center','-extent','540x282']:
  ['-resize','1320x','-crop','540x282+0+'+(i===2?540:i%3*282),'+repage']
 const rgb=convert(['references/'+sources[Math.floor(i/3)]+'.jpg',...crop,'png:-'])
 return convert(['png:-','-alpha','set','-fuzz','5%','-fill','none','-draw','alpha 0,0 floodfill','-depth','8','rgba:-'],rgb)
})
import {species} from './school.js'
const src=Buffer.concat(tiles),out=Buffer.alloc(src.length*2)
src.copy(out)
for(const [i,{body,fin}] of species.entries()){
 const at=(x,y)=>((i*282+y)*540+x)*4
 for(let x=0;x<540;x++){
  const u=x/3,k=body.findIndex(a=>a[0]>u)
  if(k<1)continue
  const a=body[k-1],b=body[k],t=(u-a[0])/(b[0]-a[0])
  const hi=3*(a[1]+t*(b[1]-a[1])),lo=3*(a[2]+t*(b[2]-a[2]))
  let section=[]
  for(let j=0;j<fin.length;j++){
   const [x0,y0]=fin[j],[x1,y1]=fin[(j+1)%fin.length]
   if((x0>u)!=(x1>u))section.push(3*(y0+(y1-y0)*(u-x0)/(x1-x0)))
  }
  const top=Math.min(...section),bot=Math.max(...section)
  for(let y=1;y<281;y++){
   const p=at(x,y)
   if(i===5&&u>108&&u<123&&y>183&&y<204&&!out[p+3])out.set([12,80,87,255],p)
   if(i===1&&y>260){out[p+3]=0;continue}
   if(y>=top-1&&y<=bot+1){
    src.copy(out,p+src.length,p,p+4)
    if(y>lo+1){out[p+3]=0;continue}
    if(i===2){const q=at(x,Math.floor(137-0.08*(x-300)));for(let c=0;c<3;c++)out[p+c]=src[q+c]*(1-.006*(y-top));out[p+3]=255;continue}
    if(i===5){out.set([4,101,98,255],p);continue}
    const above=at(x,Math.floor(top-3)),below=at(x,Math.ceil(bot+3))
    const f=Math.min(1,Math.max(0,(y-top)/(bot-top+1)))
    for(let c=0;c<3;c++)out[p+c]=src[above+c]*(1-f)+(bot>lo-3?src[above+c]*.74:src[below+c])*f
    out[p+3]=255
   }
   if(y>hi&&y<lo&&!out[p+3]&&!(i===6&&u>146)){
    if(i===5&&y>155){out.set([4,68,75,255],p);continue}
    let d=1
    while(d<50&&!src[at(x,y+(y<.5*(hi+lo)?d:-d))+3])d++
    const q=at(x,y+(y<.5*(hi+lo)?d:-d))
    if(d<50)src.copy(out,p,q,q+4)
   }
  }
 }
}
convert(['-size','540x3948','-depth','8','rgba:-','-strip','dist/school.png'],out)
