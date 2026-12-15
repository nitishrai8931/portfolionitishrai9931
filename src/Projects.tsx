import React,{useEffect,useRef,useState} from 'react'
import {ArrowRight,ArrowUpRight,ChevronDown,Plus,Crosshair} from 'lucide-react'
import {movie,still,cutout,rocks,land,sky} from './island'
import {cacheFrames} from './frames'
import './projects.css'

const spots=[
 ['Full-Stack Engineering','React · Node.js · Express.js · REST APIs · Database integration',12,58],
 ['Linux Systems','RHEL · Administration · Networking · Storage · Shell scripting',33,41],
 ['Python & Automation','Python scripting · Workflow automation · API integration',70,66],
 ['Artificial Intelligence','Exploring AI agents and intelligent assistants',83,47]
] as const
const capabilities=['Backend & API Development','Linux System Engineering','Python & Workflow Automation','Database Integration','AI-Powered Applications']
const approach='From Complex Problems\nTo Meaningful\nDigital Solutions.'
const ecosystem='My projects bring together backend engineering, Linux systems, Python automation, and artificial intelligence to transform ideas into practical software solutions.'
const clamp=(n:number)=>Math.max(0,Math.min(1,n))
function Words({text}:{text:string}){
 return <>{text.split('\n').map(line=><span key={line}>{line.split(' ').map((word,i)=><React.Fragment key={i}><b>{word}</b>{' '}</React.Fragment>)}<br/></span>)}</>
}
function useStory(){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
   document.title='Projects — Nitish Rai'
   const story=ref.current!, stage=story.firstElementChild as HTMLElement
   const motion=matchMedia('(prefers-reduced-motion: reduce)')
   const video=stage.querySelector('video')!, canvas=stage.querySelector('canvas')!
   const layers=Array.from(stage.querySelectorAll<HTMLElement>('[data-range]')).map(el=>({
     el,range:el.dataset.range!.split(' ').map(Number),words:Array.from(el.querySelectorAll('b'))
   }))
   let cache:ReturnType<typeof cacheFrames>|undefined
   let p=-1,last=0,raf=0,visible=false
   function refresh(){
     if(!raf&&visible)raf=requestAnimationFrame(render)
   }
   function render(t:number){
     raf=0
     const target=clamp(-story.getBoundingClientRect().top/(story.offsetHeight-innerHeight))
     if(p<0||target===1||motion.matches||Math.abs(p-target)<.00015)p=target
     else p+=(target-p)*(1-Math.pow(.86,Math.min(t-last,50)/16.7))
     last=t
     const set=(key:string,v:number)=>stage.style.setProperty('--'+key,String(v))
     set('progress',p)
     set('flight',clamp((p-.05)/.65))
     set('fly',clamp((p-.02)/.18))
     set('fade',clamp((p-.05)/.06))
     set('fog',clamp((p-.38)/.09))
     set('valley',clamp((p-.63)/.09))
     set('blur',clamp(p/.1))
     cache?.seek(clamp((p-.05)/.65))
     for(const {el,range:[a,b,c,d],words} of layers){
       const alpha=Math.min(clamp((p-a)/(b-a)),clamp((d-p)/(d-c)))
       el.style.opacity=String(alpha)
       el.inert=alpha<.35
       el.style.visibility=alpha?'visible':'hidden'
       if(alpha)words.forEach((word,i)=>word.style.setProperty('--reveal',String(clamp((p-a)/(c-a)*1.6-i/words.length*1.3))))
     }
     if(p!==target)refresh()
   }
   function resize(){cache?.paint();refresh()}
   function pointer(e:PointerEvent){
     if(e.pointerType!=='mouse'||motion.matches)return
     stage.style.setProperty('--mx',(e.clientX/innerWidth-.5)*12+'px')
     stage.style.setProperty('--my',(e.clientY/innerHeight-.5)*10+'px')
   }
   const observer=new IntersectionObserver(([entry])=>{
     visible=entry.isIntersecting
     stage.classList.toggle("paused",!visible)
     if(!visible){video.pause();cancelAnimationFrame(raf);raf=0;return}
     if(cache&&video.currentSrc&&video.paused&&!video.ended&&video.currentTime>0)video.play().catch(()=>{})
     if(!cache&&!motion.matches&&'requestVideoFrameCallback' in video&&'createImageBitmap' in window&&((navigator as Navigator & {deviceMemory?:number}).deviceMemory??8)>2){
       cache=cacheFrames(video,canvas)
       video.src=movie
     }
     refresh()
   })
   observer.observe(story)
   window.addEventListener('scroll',refresh,{passive:true})
   window.addEventListener('resize',resize)
   stage.addEventListener('pointermove',pointer)
   return ()=>{observer.disconnect();cancelAnimationFrame(raf);cache?.stop();window.removeEventListener('scroll',refresh);window.removeEventListener('resize',resize);stage.removeEventListener('pointermove',pointer)}
 },[])
 return ref
}
function tilt(e:React.PointerEvent<HTMLElement>){
 if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.transform='perspective(1000px) rotateY('+((e.clientX-r.left)/r.width-.5)*6+'deg) rotateX('+((e.clientY-r.top)/r.height-.5)*-6+'deg)'
}
const tiltProps={onPointerMove:tilt,onPointerLeave:(e:React.PointerEvent<HTMLElement>)=>e.currentTarget.style.transform=''}
function Hotspots(){
 const [open,set]=useState(-1)
 const [hover,peek]=useState(-1)
 return <div className="terrain" data-range=".445 .49 .65 .69" onKeyDown={e=>{if(e.key==='Escape'){set(-1);peek(-1)}}}>
   <p><Words text={ecosystem}/></p>
   {spots.map(([name,stack,x,y],i)=>{
     const active=(hover<0?open:hover)===i
     return <button key={name} className="pin" style={{left:x+'%',top:y+'%',zIndex:active?3:1}} aria-expanded={active}
      onPointerEnter={e=>{if(e.pointerType==='mouse')peek(i)}} onPointerLeave={()=>peek(-1)}
      onClick={()=>{peek(-1);set(open===i?-1:i)}}>
      <Plus/><span>{name}{active&&<small>{stack}</small>}</span>
     </button>
   })}
 </div>
}
function Numbers({counts}:{counts:number[]}){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
   let frame=0
   const box=ref.current!
   const observer=new IntersectionObserver(([entry])=>{
     if(!entry.isIntersecting)return
     observer.disconnect()
     const start=performance.now()
     function draw(now:number){
       const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:clamp((now-start)/1600)
       box.querySelectorAll('strong').forEach((el,i)=>el.textContent=String(Math.round(counts[i]*(1-(1-t)**3))))
       if(t<1)frame=requestAnimationFrame(draw)
     }
     draw(start)
   })
   observer.observe(box)
   return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
 },[])
 return <div className="counts" ref={ref}>{['Collection entries','Categories','Linked repositories'].map((label,i)=><div key={label}><strong>{counts[i]}</strong>{label}</div>)}</div>
}
const more=[
 ['GitHub activity tracker','Web development','A tracker for reviewing activity on GitHub.',''],
 ['MERN records app','Full stack','A web application for creating and editing records.',''],
 ['Netflix interface study','Interface study','A frontend study of the Netflix browsing interface.',''],
 ['Static website','Cloud hosting','A static site hosted on Amazon S3.',''],
 ['Command-line utilities','Experiments','Tools for working from the command line.',''],
 ['AI agents','Experiments','Exploring how intelligent assistants can help with everyday workflows.','']
]
const tags=['AI & Automation','Concepts','Web','Full Stack','Linux','Web','Full Stack','Web','Cloud','Tools','AI & Automation']
const tech=['Quizzes · Skill mapping · iGOT','Case tracking · GIS','Expert assistance','MongoDB · Express · React · Node.js','RHEL · LVM · SELinux · SSH','GitHub','MongoDB · Express · React · Node.js','UI development','Amazon S3','CLI','AI agents']
const images=[sky,land,still,sky,still,land]
export default function Projects({projects,github}:{projects:string[][],github:string}){
 const story=useStory()
 const [filter,choose]=useState('All projects')
 const [detail,show]=useState(-1)
 const dialog=useRef<HTMLDialogElement>(null)
 const data=[...projects,...more].map(([name,type,desc,repo],i)=>({name,type,desc,url:repo?github+'/'+repo:'',tag:tags[i],tech:tech[i],img:images[i%images.length]}))
 const filters=['All projects',...new Set(data.map(p=>p.tag))]
 const feature=data.find(p=>p.name==='RHCSA labs')!
 function go(category:string){
   choose(category)
   document.getElementById('collection')!.scrollIntoView({behavior:'instant'})
   document.getElementById('collection')!.focus({preventScroll:true})
 }
 return <main className="works">
 <div className="projects-story" ref={story}>
  <div className="projects-stage">
   <div className="island" style={{backgroundImage:'url('+still+'),url('+sky+')'}}/>
   <video hidden muted playsInline crossOrigin="anonymous"/>
   <canvas aria-hidden/>
   <div className="valley" style={{backgroundImage:'url('+land+')'}}/>
   <div className="mist"/>
   <div className="universe" data-range="-.1 0 .015 .10">
    <div className="headline"><small>Selected works</small><h1><span>Ideas Into Reality.</span></h1></div>
    <div className="ferns" style={{backgroundImage:'url('+cutout+')'}}/>
    {[0,1].map(i=><div key={i} className={'pebble rock'+i}><div style={{backgroundImage:'url('+rocks+')'}}/></div>)}
    <div className="hud"><Crosshair size={18}/>System: Project Universe<br/>Mode: Engineering<br/>Status: Exploring</div>
    <p>Engineered with purpose.<br/>Built through exploration.<br/>Designed for real-world impact.</p>
    <button onClick={()=>scrollTo({top:(story.current!.offsetHeight-innerHeight)*.31,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Scroll to explore <ChevronDown size={17}/></button>
   </div>
   <div className="approach" data-range=".16 .20 .37 .42"><small>My approach</small><h2><Words text={approach}/></h2><p>I build software that combines engineering fundamentals, automation, intelligent systems, and thoughtful digital experiences.</p></div>
   <Hotspots/>
   <div className="station" data-range=".71 .755 .915 .97">
    <div><small>✕ Engineering station 01</small><h2>Building Systems That Solve Real Problems.</h2>
    {capabilities.map((label,i)=><b key={label}><button onClick={()=>go(['Full Stack','Linux','Tools','Full Stack','AI & Automation'][i])}>0{i+1}　{label}<ArrowRight size={16}/></button></b>)}</div>
    <article {...tiltProps}><label>{feature.type} · {data.length} entries</label><h3>{feature.name}</h3><p>{feature.desc}</p><em>{feature.tech}</em><a href={feature.url} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={17}/></a></article>
   </div>
   <nav><a href="/#home">← Nitish Rai</a><button onClick={()=>go('All projects')}>Skip animation ↓</button></nav>
   <div className="progress"/>
  </div>
 </div>
 <section id="collection" tabIndex={-1} className="projects-collection">
   <small>Project collection</small>
   <h2>Built to Explore.<br/>Designed to Solve.</h2>
   <p>A collection of my work across software development, Linux systems, automation, and intelligent applications.</p>
   <Numbers counts={[data.length,filters.length-1,data.filter(p=>p.url).length]}/>
   <div className="filters">{filters.map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{if(document.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.startViewTransition(()=>{choose(f)});else choose(f)}}>{f}</button>)}</div>
   <div className="works-grid" key={filter}>{data.map((p,i)=>filter==='All projects'||filter===p.tag?
     <article key={p.name} {...tiltProps}>
      <img src={p.img} alt="" loading="lazy" style={{objectPosition:(i*37%95)+'% center'}}/>
      <button aria-label={'Details for '+p.name} onClick={()=>{show(i);dialog.current!.showModal()}}><ArrowRight/></button>
      <div><label>{p.type}</label><h3>{p.name}</h3><p>{p.desc}</p><em>{p.tech}</em>
      {p.url&&<a href={p.url} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>}</div>
     </article>:null)}</div>
   <footer><a href="/#home">← Back to home</a><button onClick={()=>window.scrollTo(0,0)}>Back to top ↑</button></footer>
   <dialog ref={dialog} aria-labelledby="project-name">{detail>=0&&<>
    <small>{data[detail].type}</small><h3 id="project-name">{data[detail].name}</h3><p>{data[detail].desc}</p><em>{data[detail].tech}</em>
    {data[detail].url&&<a href={data[detail].url} target="_blank" rel="noreferrer">View GitHub ↗</a>}
    <button onClick={()=>dialog.current!.close()}>Close</button></>}</dialog>
 </section>
 </main>
}
