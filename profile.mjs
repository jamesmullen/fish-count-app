import {geometry} from './ocean.js'
// Only measures startup geometry work. Read live FPS in the game.
for(const [width,height] of [[390,844],[844,390],[1159,865]]){
 const start=performance.now(),g=geometry(width,height)
 console.log({width,height,buildMs:Math.round(performance.now()-start),triangles:g.index.count/3,vertices:g.attributes.position.count})
 g.dispose()
}
