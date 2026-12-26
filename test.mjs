import fs from 'node:fs'
import * as T from 'three'
import assert from 'node:assert/strict'
const code=fs.readFileSync('game.js','utf8')
const part=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b,code.indexOf(a)))
const run=new Function('T','assert',`
const {sin,cos,PI}=Math
${part('const scene=', 'const renderer=')}
${part('const group=', 'let count=')}
${part('let W\nfunction places','function layout')}
const model=school[0],v=new T.Vector3()
let rx=0,ry=0
for(let frame=0;frame<360;frame++){
 const i=0,t=frame*.087,phase=frame*PI/180,beat=t*6,done=true,ms=1000,started=0
 const {root,tail,fins}=model,x=0,y=0,size=1,range=0
 ${part(' root.position.set(x+range',' })\n renderer.render')}
 root.updateMatrixWorld()
 root.traverse(o=>{
 if(!o.isMesh)return
 const p=o.geometry.attributes.position
 for(let i=0;i<p.count;i++){
 v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
 rx=Math.max(rx,Math.abs(v.x));ry=Math.max(ry,Math.abs(v.y))
 }
 })
}
console.log({rx,ry})
for(const [w,h] of [[1159,865],[1159,867],[320,568],[390,820],[768,1024],[1024,768],[844,390],[900,600],[1365,936],[1920,1080],[3840,2160],[320,320]]){
 const top=Math.max(h*.15,w<=h?118:60),bottom=h*(w<=h?.69:.77)
 for(let n=1;n<=10;n++){
 project(w,h)
 const origin=new T.Vector3().project(camera)
 const unit=new T.Vector3(1,1,0).project(camera).sub(origin)
 assert(Math.abs(unit.x*w-unit.y*h)<1e-6)
 const slots=places(w,h,top,bottom,n)
 assert.equal(slots.length,n)
 for(const {x,y,size,range} of slots){
 assert(size>0&&range>=0)
 for(const sign of [-1,1]){
 const screen=new T.Vector3(x+sign*(range+rx*size),y+sign*ry*size,1).project(camera)
 assert(Math.abs(screen.x)<1&&Math.abs(screen.z)<1)
 const pixelY=(1-screen.y)*h/2
 assert(pixelY>top&&pixelY<bottom)
 }
 assert((Math.abs(x)+range+rx*size)*h/10<w/2)
 assert((5-y-ry*size)*h/10>top)
 assert((5-y+ry*size)*h/10<bottom)
 }
 }
}
console.log('120 projected layouts passed')
`)
run(T,assert)
