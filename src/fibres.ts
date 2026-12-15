import {strands,shine,screen,bloom,composite} from './fibreShaders'

const clamp=(x:number)=>Math.min(1,Math.max(0,x))
function curve(xs:number[],ys:number[]){
 const slopes=xs.slice(1).map((x,i)=>(ys[i+1]-ys[i])/(x-xs[i]))
 const m=xs.map((_,i)=>i&&i<slopes.length?(slopes[i-1]+slopes[i])/2:0)
 slopes.forEach((s,i)=>{
   if(!s){m[i]=m[i+1]=0;return}
   const factor=Math.max(1,Math.hypot(m[i]/s,m[i+1]/s)/3)
   m[i]/=factor;m[i+1]/=factor
 })
 return (x:number)=>{
   const i=xs.findIndex(v=>v>x)-1
   if(i<0)return x<xs[0]?ys[0]:ys[ys.length-1]
   const h=xs[i+1]-xs[i],u=(x-xs[i])/h
   return ys[i]+u*u*(3-2*u)*(ys[i+1]-ys[i])+h*u*(1-u)*((1-u)*m[i]-u*m[i+1])
 }
}
const story=curve([0,2.5,3,10.5,11.1,18],[3.2,5.7,7,14.5,15.7,22.6])
const grow=curve([.2,.4,.6,1,1.5,2.1],[0,.26,.43,.72,.9,1])
function keys(start:number,finish:number,values:number[]){
 return curve(values.map((_,i)=>start+(finish-start)*i/(values.length-1)),values)
}
const tracks={
 dolly:keys(3.2,4.6,[0,.5,2.4,3.2,3.5]),
 brush:keys(4.6,5.9,[0,.2,.38,.52,.68,.86,1]),
 rotation:keys(12,14.5,[-.52,-.7,-1.15,-1.8,-2.62,-3.1,-Math.PI]),
 scale:keys(16,18.6,[.7,.82,.98,1.08,1.22,1.5,1.9]),
 depth:keys(16,18.6,[0,.6,.9,1.4,3,4.4]),
 innerR:keys(18.55,20.2,[.03,.04,.09,.16,.32]),
 outerR:keys(18.55,20.2,[.05,.09,.19,.45,.95])
}
const rise=keys(19.3,22.6,[0,.45,.85,1])

function renderer(gl:WebGL2RenderingContext,dispose:Array<()=>void>){
 function program(v:string,f:string){
   const p=gl.createProgram()!
   dispose.push(()=>gl.deleteProgram(p))
   for(const [type,code] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]] as const){
     const shader=gl.createShader(type)!
     gl.shaderSource(shader,code);gl.compileShader(shader)
     gl.attachShader(p,shader);gl.deleteShader(shader)
     if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader)!)
   }
   gl.linkProgram(p)
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)!)
   const loc:Record<string,WebGLUniformLocation>={}
   for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){
     const name=gl.getActiveUniform(p,i)!.name
     loc[name]=gl.getUniformLocation(p,name)!
   }
   return {p,loc}
 }
 const line=program(strands,shine),blur=program(screen,bloom),final=program(screen,composite)
 const hdr=!!gl.getExtension('EXT_color_buffer_float')
 const targets=[1,4,4,8,8].map(div=>{
   const tex=gl.createTexture()!,fb=gl.createFramebuffer()!
   dispose.push(()=>{gl.deleteTexture(tex);gl.deleteFramebuffer(fb)})
   gl.bindTexture(gl.TEXTURE_2D,tex)
   for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR)
   for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE)
   return {div,tex,fb,w:0,h:0}
 })
 const bind=(i:number)=>{
   const {w,h,fb}=targets[i]
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,w,h)
 }
 return (t:number,time:number,growth:number)=>{
   const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
   gl.activeTexture(gl.TEXTURE0)
   if(targets[0].w!==w||targets[0].h!==h)for(const x of targets){
     x.w=Math.max(1,Math.floor(w/x.div));x.h=Math.max(1,Math.floor(h/x.div))
     gl.bindTexture(gl.TEXTURE_2D,x.tex)
     gl.texImage2D(gl.TEXTURE_2D,0,hdr?gl.RGBA16F:gl.RGBA8,x.w,x.h,0,gl.RGBA,hdr?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null)
     gl.bindFramebuffer(gl.FRAMEBUFFER,x.fb)
     gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x.tex,0)
     if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Fibre target unavailable')
   }
   bind(0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE)
   gl.useProgram(line.p)
   const u=line.loc
   gl.uniform2f(u.size,w,h)
   gl.uniform1f(u.portrait,innerWidth<820?1:0)
   gl.uniform1f(u.t,t);gl.uniform1f(u.clockTime,time);gl.uniform1f(u.growth,growth)
   for(const [key,track] of Object.entries(tracks))gl.uniform1f(u[key],track(t))
   function draw(mode:number,count:number,alpha:number,beads=false){
     if(alpha<=0)return
     gl.uniform1i(u.mode,mode);gl.uniform1f(u.alpha,alpha);gl.uniform1i(u.beads,+beads)
     gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,beads?4:194,count)
   }
   const step=(a:number,b:number)=>clamp((t-a)/(b-a))
   const n=Math.round(90+210*growth)
   draw(0,n,growth*(1-.83*step(3.2,4.65))*(1-step(7,9.8)))
   draw(0,n,clamp((growth-.6)*3)*(1-step(7,9.8)),true)
   draw(1,1,step(4.15,4.6)*(1-step(8,9.8)))
   draw(1,1,step(4.15,4.6)*(1-step(8,9.8)),true)
   draw(2,460,step(4.6,4.95)*(1-step(9.4,11.4))*.63)
   draw(2,460,step(7,9)*(1-step(10,12)),true)
   draw(3,250,step(9,9.7)*(1-step(18.15,18.65)))
   draw(5,2,step(14.1,14.5)*(1-step(15.7,15.95))*1.4)
   draw(4,720,step(18.55,18.92))
   gl.disable(gl.BLEND);gl.useProgram(blur.p)
   for(let i=1;i<=4;i++){
     bind(i)
     gl.bindTexture(gl.TEXTURE_2D,targets[i-1].tex)
     gl.uniform2f(blur.loc.axis,i%2?1/targets[i].w:0,i%2?0:1/targets[i].h)
     gl.drawArrays(gl.TRIANGLES,0,3)
   }
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.useProgram(final.p)
   const shift=step(19.3,22.6)
   gl.uniform4f(final.loc.iris,w/h,.25*shift*shift*(3-2*shift)*6/4.9,tracks.innerR(t)*(innerWidth<820||w<h?.85:1.22),step(18.55,18.95))
   for(const [i,name] of ['sharp','quarter','eighth'].entries()){
     gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,targets[2*i].tex);gl.uniform1i(final.loc[name],i)
   }
   gl.drawArrays(gl.TRIANGLES,0,3)
 }
}

export function mountFibres(root:HTMLElement){
 const canvas=root.querySelector('canvas')!
 const card=root.querySelector<HTMLElement>('.feature')!
 const captions=Array.from(root.querySelectorAll<HTMLElement>('.fibre-copy'))
 const text=captions.map(el=>el.querySelector('h2')!.textContent!)
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let cleanup=()=>{}
 function setup(){
   cleanup()
   const dispose:Array<()=>void>=[]
   let frame=0,last=0,time=0,visible=true,s=-1,resize=true
   cleanup=()=>{
     cancelAnimationFrame(frame)
     dispose.splice(0).reverse().forEach(fn=>fn())
     root.classList.remove('running')
     root.style.removeProperty('height')
     card.inert=false
     card.removeAttribute('style')
     root.querySelector<HTMLButtonElement>('.fibre-skip')!.hidden=false
   }
   if(motion.matches)return
   const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false})
   if(!gl)return
   let draw:ReturnType<typeof renderer>
   try{draw=renderer(gl,dispose)}catch(err){console.warn(err);cleanup();return}
   root.classList.add('running')
   const onResize=()=>{resize=true;root.style.height=innerHeight*4.96+'px'}
   onResize()
   const ranges=[[0,4.55],[4.6,8.6],[9.1,12.1],[12.2,15.7],[16.1,18.6]]
   const skip=root.querySelector<HTMLButtonElement>('.fibre-skip')!
   let active=-1,start=0
   function render(now:number){
     if(!visible)return
     const dt=last?Math.min(now-last,120):0
     last=now;time+=dt/1000
     if(resize){
       const ratio=Math.min(1.6,devicePixelRatio,Math.sqrt(2500000/(innerWidth*innerHeight)))
       canvas.width=innerWidth*ratio;canvas.height=canvas.clientHeight*ratio;resize=false
     }
     const target=18*clamp(-root.getBoundingClientRect().top/(innerHeight*3.96))
     s=s<0?target:target+(s-target)*Math.exp(-dt/150)
     const t=story(s)
     try{draw(t,time,grow(Math.max(time,(t-3.2)*2)))}catch(err){console.warn(err);cleanup();return}
     const index=ranges.findIndex(([a,b])=>t>=a&&t<b)
     if(index!==active){active=index;start=time}
     captions.forEach((el,i)=>{
       if(index!==i){el.hidden=true;return}
       el.hidden=false
       const elapsed=time-start
       const title=text[i],k=Math.min(title.length,Math.floor(elapsed/.028))
       const h=el.querySelector('h2')!
       if(k<title.length||h.textContent!==title){
         const rest=document.createElement('span')
         rest.style.opacity='.45'
         rest.textContent=title.slice(k).replace(/\S/g,()=>String.fromCharCode(65+Math.floor(Math.random()*26)))
         h.replaceChildren(title.slice(0,k),rest)
       }
       el.style.opacity=String(clamp((ranges[i][1]-t)/.43))
       el.querySelector('p')!.style.opacity=String(clamp((elapsed-.23)/.35))
     })
     const r=rise(t)
     card.style.opacity=String(r)
     card.inert=r<.5
     if(r>=.5&&document.activeElement===skip)card.querySelector('a')?.focus({preventScroll:true})
     skip.hidden=r>=.5
     card.style.transform='perspective(1400px) translateY('+(1-r)*62+'dvh) rotateX('+(-48*(1-r))+'deg)'
     frame=requestAnimationFrame(render)
   }
   const observer=new IntersectionObserver(([e])=>{
     visible=e.isIntersecting&&!document.hidden
     cancelAnimationFrame(frame);last=0
     if(visible)frame=requestAnimationFrame(render)
   })
   observer.observe(root)
   function visibility(){if(document.hidden){visible=false;cancelAnimationFrame(frame)}else{observer.unobserve(root);observer.observe(root)}}
   window.addEventListener('resize',onResize)
   document.addEventListener('visibilitychange',visibility)
   canvas.addEventListener('webglcontextlost',cleanup)
   dispose.push(()=>{observer.disconnect();window.removeEventListener('resize',onResize);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',cleanup)})
 }
 setup()
 motion.addEventListener('change',setup)
 return ()=>{motion.removeEventListener('change',setup);cleanup()}
}
