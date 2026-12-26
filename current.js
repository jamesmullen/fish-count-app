import {seabed} from './ocean.js'
const reef=seabed()
self.onmessage=({data:{width,height,t,recycled}})=>{
 if(width)reef.build(width,height)
 else reef.reuse(recycled)
 const frame=reef.draw(t)
 self.postMessage(frame,[frame.data.buffer])
}
