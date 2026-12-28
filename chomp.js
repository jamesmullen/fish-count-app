// A single bite. Bake once at 24 kHz, then let Web Audio resample for the device.
const samplesByContext=new WeakMap()
function makeBite(ctx) {
 const rate=24000, tau=2*Math.PI
 const buffer=ctx.createBuffer(1,Math.ceil(.52*rate),rate)
 const pcm=buffer.getChannelData(0)
 let seed=2461
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648)-1

 // The teeth meet in rapid succession. Short filtered splinters of noise
 // keep the crack distinct from the game's pitched success and miss sounds.
 for(const [ms,level,hz,decay] of [
  [0,.44,3200,.013],[6,.54,2100,.018],[13,.3,3800,.009],
  [24,.56,1540,.023],[37,.32,2400,.012],[48,.25,1260,.018],
  [68,.26,1890,.014],[89,.15,970,.024],[116,.095,1640,.015]
 ]){
  let low=0,slow=0
  const k=1-Math.exp(-tau*hz/rate)
  for(let i=0;i<rate*decay*6;i++){
   low+=k*(noise()-low)
   slow+=.11*(low-slow)
   pcm[ms*24+i]+=level*(low-slow)*Math.min(1,i/11)*Math.exp(-i/(rate*decay))
  }
 }

 // Closing jaws displace a pocket of water. A short hollow thud gives
 // way to a lower gulp, with upper partials audible on a phone speaker.
 function pocket(ms,start,end,sweep,decay,level,grit) {
  let phase=0
  const stop=Math.min(pcm.length,ms*24+Math.ceil(decay*rate*6))
  for(let i=0,j=ms*24;j<stop;i++,j++){
   const t=i/rate
   const f=end+(start-end)*Math.exp(-t/sweep)
   phase+=tau*f*(1+grit*noise())/rate
   const envelope=Math.min(1,t/.003)*Math.exp(-t/decay)
   pcm[j]+=level*envelope*(Math.sin(phase)+grit*Math.sin(phase*2.1)+.12*Math.sin(phase*3))
  }
 }
 pocket(0,940,285,.012,.025,.17,.26)
 pocket(19,220,82,.026,.065,.29,.38)
 pocket(45,720,178,.024,.041,.15,.35)
 pocket(121,134,336,.031,.032,.12,.11)
 pocket(157,335,94,.033,.062,.18,.24)
 pocket(246,320,630,.025,.027,.067,.05)
 pocket(309,495,841,.017,.019,.036,.045)

 // A soft submerged reflection, kept short so it clears the result dialog.
 for(let i=0;i<pcm.length;i++){
  const wet=pcm[i]+(i>=1008 ? .14*pcm[i-1008] : 0)+(i>=1656 ? .08*pcm[i-1656] : 0)
  pcm[i]=.77*Math.tanh(wet*1.4)*Math.min(1,(pcm.length-1-i)/480)
 }
 return buffer
}

// Optional prewarm on the warning round, before the time-critical bite.
export function prepareChomp(ctx) {
 if(!samplesByContext.has(ctx))samplesByContext.set(ctx,makeBite(ctx))
 return samplesByContext.get(ctx)
}

export function playChomp(ctx) {
 const bite=ctx.createBufferSource()
 bite.buffer=prepareChomp(ctx)
 bite.connect(ctx.destination)
 bite.start()
}
