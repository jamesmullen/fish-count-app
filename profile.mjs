import fs from 'node:fs'
import * as T from 'three'
globalThis.ImageData=class{constructor(w,h){this.data=new Uint8ClampedArray(w*h*4)}}
let source=fs.readFileSync(process.argv[2]||'ocean.js','utf8').replace(/import .*three'/,'').replaceAll('export function','function')
const samples=[]
for(const [marker,label] of [['pixels.set(base)','start'],['if(t-lastGrass','light'],['return frame','grass']]){
 source=source.replace(marker,'const '+label+'=performance.now();'+(label==='grass'?'samples.push([light-start,grass-light,grass-start]);':'')+marker)
}
const r=new Function('T','samples',source+';return seabed()')(T,samples)
console.time('build');r.build(1159,865);console.timeEnd('build')
for(let i=0;i<28;i++)r.draw(i/30)
console.log('median ms caustics,grass,total',samples[0].map((_,j)=>samples.slice(4).map(a=>a[j]).sort((a,b)=>a-b)[12].toFixed(1)))
console.log('mean total ms', (samples.slice(4).reduce((sum,row)=>sum+row.at(-1),0)/24).toFixed(1))
