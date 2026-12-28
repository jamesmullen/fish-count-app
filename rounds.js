// The target count and the target species are independent shuffled decks.
export function deck(min,max,previous){
 const values=Array.from({length:max-min+1},(_,i)=>min+i)
 for(let i=values.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[values[i],values[j]]=[values[j],values[i]]
 }
 if(values.at(-1)===previous)values.reverse()
 return values
}
export function exercise(mode,answer){
 if(mode==='add'){
  const left=1+Math.floor(Math.random()*(answer-1))
  return {left,right:answer-left,sign:'+'}
 }
 if(mode==='subtract'){
  const right=1+Math.floor(Math.random()*(10-answer))
  return {left:right+answer,right,sign:'−'}
 }
 return null
}

// Place operands in equal-area boxes and reserve a row for the answer.
// Choose a common scale so the second group never hints at the answer by size.
export function equationLayout(w,h,top,bottom,problem,result){
 const unit=h/10
 const height=bottom-top,half=w*.425
 const signY=top+height*.24,equalY=top+height*.54
 function grid(n,width,height){
  let best={size:0}
  for(let cols=1;cols<=n;cols++){
   const rows=Math.ceil(n/cols)
   const size=Math.min(width/cols/3.3,height/rows/2.12,Math.min(w*.084,h*.070,64))
   if(size>best.size)best={size,cols,rows}
  }
  return best
 }
 const left=grid(problem.left,half,height*.45),right=grid(problem.right,half,height*.45)
 const common=Math.min(left.size,right.size)
 const slots=[]
 function group(n,layout,size,cx,cy,direction){
  for(let i=0;i<n;i++){
   const row=Math.floor(i/layout.cols),cols=Math.min(n-row*layout.cols,layout.cols)
   const x=cx+(i%layout.cols-(cols-1)*.5)*size*3.3
   const y=cy+(row-(layout.rows-1)*.5)*size*2.12
   slots.push({x:(x-w/2)/unit+direction*.2*size/unit,y:5-y/unit,z:0,
    size:size/unit,direction,hover:true})
  }
 }
 group(problem.left,left,common,w*.232,signY,1)
 group(problem.right,right,common,w*.768,signY,-1)
 if(result>0){
  const answer=grid(result,w*.93,height*.34)
  group(result,answer,Math.min(common*1.36,answer.size),w/2,top+height*.805,1)
 }
 return {slots,signY,equalY,resultY:top+height*.805}
}
