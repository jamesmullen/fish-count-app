import * as T from 'three'
import {particleVertex,particleFragment} from './ocean.js'

// The artwork and the colour ramps are already display-referred. Keep
// texture rows in top-to-bottom order and avoid a second gamma conversion.
export function hybridReef(scene,renderer,fragmentShader,backdrop){
 backdrop.flipY=false
 backdrop.colorSpace=T.NoColorSpace
 backdrop.needsUpdate=true
 const resolution=new T.Vector2(),clock={value:0}
 const material=new T.RawShaderMaterial({
  glslVersion:T.GLSL3, depthTest:false,depthWrite:false,
  uniforms:{t:clock,resolution:{value:resolution},backdrop:{value:backdrop}},
  vertexShader:'precision highp float; in vec3 position; void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader
 })
 const plane=new T.Mesh(new T.PlaneGeometry(2,2),material)
 plane.frustumCulled=false
 plane.renderOrder=-4
 scene.add(plane)
 const beams=Array.from({length:3},()=>new T.Vector4())
 const geometry=new T.BufferGeometry()
 const xyz=new T.BufferAttribute(new Float32Array(240*3),3)
 const drift=new T.BufferAttribute(new Float32Array(240*4),4)
 geometry.setAttribute('position',xyz)
 geometry.setAttribute('drift',drift)
 const uniforms={time:{value:0},aspect:{value:1},resolution:{value:1}}
 const motes=new T.Points(geometry,new T.ShaderMaterial({
  vertexShader:particleVertex,fragmentShader:particleFragment,uniforms,transparent:true,depthWrite:false
 }))
 motes.frustumCulled=false
 motes.renderOrder=2
 scene.add(motes)
 const air=[]
 const sources=[[.103,.343],[.851,.333],[.795,.268]]
 let release=0,source=0
 function bubble(x,y,t){
  air.push({x,y,t,phase:Math.random()*6.28,size:.008+Math.random()*.008})
 }
 function point(i,x,y,size,alpha){
  xyz.setXYZ(i,x,y,size)
  drift.setXYZW(i,0,0,0,alpha)
 }
 return {beams,bubble,
  resize(w,h){
   renderer.getDrawingBufferSize(resolution)
   uniforms.resolution.value=resolution.y
   uniforms.aspect.value=w/h
   air.length=0
   for(let i=0;i<62;i++){
    xyz.setXYZ(i,i*.382%1,i*.723%1,Math.min(.0024,1.6/h))
    drift.setXYZW(i,-1,.012+i%5*.006,i,1)
   }
  },
  draw(t,wake){
   const a=clock.value=(t%24)*Math.PI/6
   const {sin,cos}=Math,aspect=uniforms.aspect.value
   uniforms.time.value=t
   // Match the shader's centre lines, expressed from the top of the screen.
   beams[0].set(.5675+.008*cos(a+.5),-.91,.061,.58+.08*sin(2*a))
   beams[1].set(.71815+.009*sin(a)-.0004*cos(2*a),-.383+.008*cos(2*a),.161*(1+.043*sin(2*a)),.86+.07*cos(a))
   beams[2].set(.85265+.006*sin(a+2),-.013,.036,.47+.09*cos(a+2))
   if(t>=release){
    const [u,v]=sources[source++%sources.length]
    const stretch=Math.max(1,aspect/.59)
    bubble(u<.5?u/stretch:1-(1-u)/stretch,v,t)
    release=t+1.6
   }
   let n=62
   for(let i=air.length-1;i>=0;i--){
    const p=air[i],age=t-p.t
    if(age>=4.5){air.splice(i,1);continue}
    if(n<xyz.count)point(n++,p.x+.005*sin(age*3+p.phase)*age/aspect,p.y+age*.078,p.size,Math.min(1,age*5,4.5-age))
   }
   for(let i=wake.length-1;i>=0;i--){
    const p=wake[i],age=t-p.t
    if(age>=.91){wake.splice(i,1);continue}
    if(n<xyz.count)point(n++,.5+.1*(p.x+.05*sin(age*6+i))/aspect,.5+.1*(p.y+age*p.speed),2*p.r,1-age/.91)
   }
   geometry.setDrawRange(0,n)
   xyz.needsUpdate=drift.needsUpdate=true
  }
 }
}
