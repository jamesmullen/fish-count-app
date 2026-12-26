import {seabed} from './ocean.js'
const reef=seabed()
self.onmessage=({data:{width,height,t}})=>{
 if(width)reef.build(width,height)
 const frame=reef.draw(t)
 self.postMessage(frame)
}
