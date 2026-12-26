import {seabed} from './ocean.js'
const reef=seabed()
self.onmessage=({data:{width,height,t,energy,N}})=>{
 if(width)reef.build(width,height)
 const frame=reef.draw(t,energy,N)
 self.postMessage(frame)
}
