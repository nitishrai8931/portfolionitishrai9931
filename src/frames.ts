// Keep compressed frames and decode only the closest requested frame.
export function cacheFrames(video:HTMLVideoElement, canvas:HTMLCanvasElement){
 const source=document.createElement('canvas'), ctx=source.getContext('2d')!, out=canvas.getContext('2d')!
 const frames=new Map<number,Blob>()
 const FPS=24
 let total=0, wanted=0, drawn=-1, busy=false, stopped=false, callback=0, pending=0
 let current:ImageBitmap|undefined
 function paint(){
   if(!current)return
   const ratio=Math.min(devicePixelRatio,1.5)
   const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio)
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   const scale=Math.max(w/current.width,h/current.height)
   const width=current.width*scale,height=current.height*scale
   out.drawImage(current,(w-width)/2,(h-height)/2,width,height)
   canvas.classList.toggle("ready",Math.abs(drawn-wanted)<9)
 }
 function decode(){
   if(stopped||busy||!frames.size)return
   let nearest=-1,dist=Infinity
   for(const i of frames.keys())if(Math.abs(wanted-i)<dist){nearest=i;dist=Math.abs(wanted-i)}
   if(nearest===drawn)return
   busy=true
   createImageBitmap(frames.get(nearest)!).then(bitmap=>{
     if(stopped){bitmap.close();return}
     current?.close()
     current=bitmap
     drawn=nearest
     paint()
   }).catch(()=>frames.delete(nearest)).finally(()=>{busy=false;decode()})
 }
 function capture(i:number){
   if(stopped||pending>=4||frames.has(i))return
   try{
     ctx.drawImage(video,0,0,source.width,source.height)
     pending++
     source.toBlob(blob=>{
       pending--
       if(blob&&!stopped){frames.set(i,blob);decode()}
     },'image/jpeg',.87)
   }catch{stop()}
 }
 const next:VideoFrameRequestCallback=(_,meta)=>{
   capture(Math.round(meta.mediaTime*FPS))
   if(!stopped&&!video.ended)callback=video.requestVideoFrameCallback(next)
 }
 function begin(){
   total=Math.round(video.duration*FPS)
   source.width=innerWidth<800?768:1440
   source.height=Math.round(source.width*video.videoHeight/video.videoWidth)
   capture(0)
   if(stopped)return
   callback=video.requestVideoFrameCallback(next)
   video.play().catch(stop)
 }
 function stop(){
   stopped=true
   video.removeEventListener('loadeddata',begin)
   if(callback)video.cancelVideoFrameCallback(callback)
   video.pause()
   video.removeAttribute('src')
   video.load()
   current?.close()
   current=undefined
   frames.clear()
   source.width=0
 }
 video.addEventListener('loadeddata',begin,{once:true})
 return {stop,paint,seek:(p:number)=>{wanted=Math.round(p*total);canvas.classList.toggle("ready",drawn>=0&&Math.abs(drawn-wanted)<9);decode()}}
}
