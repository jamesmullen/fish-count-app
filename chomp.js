// A single bite. Bake once at 24 kHz, then let Web Audio resample for the device.
const samplesByContext=new WeakMap()
function makeBite(ctx) {
 const rate=24000, tau=2*Math.PI
 const buffer=ctx.createBuffer(1,Math.ceil(.52*rate),rate)
 const pcm=buffer.getChannelData(0)
 let seed=2461
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648)-1

 // Cartoon jaw snap, then a short rounded "om" with a falling pitch.
 let phase=0,low=0
 for(let i=0;i<pcm.length;i++){
  const t=i/rate,n=noise()
  low+=.36*(n-low)
  const pitch=96+310*Math.exp(-t*20)+80*Math.exp(-(((t-.06)/.035)**2))
  phase+=tau*pitch/rate
  const jaw=Math.min(1,t*380)*Math.exp(-t*13)
  const vowel=Math.sin(phase)+.53*Math.sin(phase*2)+.21*Math.sin(phase*4)
  const snap=(n-low)*Math.exp(-t*108)+low*Math.exp(-Math.abs(t-.028)*125)
  const clack=Math.sin(tau*865*t)*Math.exp(-t*115)
  pcm[i]=.8*Math.tanh(1.4*snap+.52*clack+jaw*(.8*vowel+.36*low))*Math.min(1,(pcm.length-i)/480)
 }
 return buffer
}

// Decode before the strike. Keep the synthesized bite for offline or codec failures.
export function prepareChomp(ctx) {
 if(!samplesByContext.has(ctx)){
  const ready=ctx.decodeAudioData
   ? fetch('chomp-1.mp3').then(response=>{
      if(!response.ok)throw new Error('Missing bite sample')
      return response.arrayBuffer()
     }).then(bytes=>ctx.decodeAudioData(bytes)).catch(()=>makeBite(ctx))
   : makeBite(ctx)
  samplesByContext.set(ctx,ready)
 }
 return samplesByContext.get(ctx)
}
export function playChomp(ctx,output=ctx.destination){
 const play=buffer=>{
  const bite=ctx.createBufferSource()
  bite.buffer=buffer
  bite.connect(output)
  bite.start()
 }
 const ready=prepareChomp(ctx)
 return ready.then?ready.then(play):play(ready)
}
