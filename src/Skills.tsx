/// <reference types="vite/client" />
import {useState,useRef,useLayoutEffect} from 'react'
import {ArrowLeft, ArrowRight, ArrowDown, Terminal, CodeXml, Database, Server, Network, Cloud, Cpu, FolderTree} from 'lucide-react'
import {skills,categories} from './skillData'
import './skills.css'

const marks=import.meta.glob<string>('./skill-logos/*.svg',{query:'?raw',import:'default',eager:true})
const icons=[Terminal, CodeXml, Database, Server, Network, Cloud, Cpu]
const ease=(n:number)=>{const t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)}

function Letters({text}:{text:string}){
 return <>{Array.from(text,(letter,i)=>{
  const Icon=icons[Math.floor(i/2)%7]
  return <span key={i} aria-hidden style={{animationDelay:i*42+'ms'}}>{i%2===0&&<Icon/>}{letter}</span>
 })}</>
}

export default function Skills(){
 const stage=useRef<HTMLElement>(null)
 const deck=useRef<HTMLDivElement>(null)
 const end=useRef<HTMLElement>(null)
 const [group,filter]=useState<typeof categories[number]>('All')
 const [index,select]=useState(0)
 const [wheel,setWheel]=useState(false)
 const drag=useRef<number|null>(null)
 const items=skills.filter(s=>group==='All'||group===s[1])
 const count=items.length
 const offset=(i:number)=>((i-index+count+Math.floor(count/2))%count)-Math.floor(count/2)
 const move=(delta:number)=>select(n=>(n+delta+count)%count)

 useLayoutEffect(()=>{
  document.title='Skills — Nitish Rai'
  const section=stage.current!, stack=deck.current!, finale=end.current!
  const media=matchMedia('(max-width: 760px), (max-height: 570px), (prefers-reduced-motion: reduce)')
  let frame=0,previous=false,step=-1
  function draw(){
   frame=0
   const box=section.getBoundingClientRect()
   const height=section.firstElementChild!.clientHeight
   const p=media.matches?1:Math.min(1,Math.max(0,-box.top/(box.height-height)))
   const active=p>=.73
   if(previous!==active){setWheel(active);previous=active;if(step!==-1)step=0}
   const turn=Math.max(0,Math.round((p-.73)*12))
   if(step===-1)step=turn
   if(active && turn!==step){
    const delta=turn-step
    select(n=>(n+delta+count)%count)
    step=turn
   }
   section.style.setProperty('--intro',String(1-ease(p/.14)))
   section.style.setProperty('--mid',String(ease((p-.24)/.09)*(1-ease((p-.42)/.09))))
   if(!active)stack.querySelectorAll<HTMLElement>('.tech-slot').forEach((el,i)=>{
    const d=i-2.5,side=Math.sign(d)
    const scatter=ease((p-.012*i)/.21), gather=ease((p-.49-.012*i)/.17)
    const x=(d*(1-scatter)+side*(2.22+.13*Math.abs(d))*scatter)*(1-gather)
    const y=(.56+.066*d*d)*(1-scatter)+(Math.abs(d)-1.5)*scatter
    el.style.transform='translate(-50%,-50%) translate(calc(var(--gap)*'+x+'),calc(var(--card)*'+(y*(1-gather))+')) rotate('+(d*6+side*scatter*13)*(1-gather)+'deg) rotateY('+scatter*side*12+'deg) scale('+(1-scatter*.22)+')'
   })
   const progress=ease((innerHeight-finale.getBoundingClientRect().top)/innerHeight)
   finale.style.setProperty('--travel',(media.matches?0:1-progress)*24+'vw')
  }
  function queue(){if(!frame)frame=requestAnimationFrame(draw)}
  const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){e.target.classList.add('entered');observer?.unobserve(e.target)}
  }):null
  observer?.observe(section);observer?.observe(finale)
  draw()
  window.addEventListener('scroll',queue,{passive:true})
  window.addEventListener('resize',queue)
  media.addEventListener('change',queue)
  return ()=>{observer?.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);media.removeEventListener('change',queue)}
 },[count,wheel])

 function explore(){
  const s=stage.current!
  window.scrollTo({top:s.offsetTop+s.offsetHeight-s.firstElementChild!.clientHeight})
 }
 return <main className="skill-story">
 <section ref={stage} className={'sk-stage '+(wheel?'wheel':'')}>
 <div className="sk-screen">
 <header><a href="./#home"><ArrowLeft size={17}/> Nitish Rai</a><span>04 / Skills</span></header>
 <div className="sk-opening">
 <h1 aria-label="Technical Skills"><Letters text="Technical"/> <em><Letters text="Skills"/></em></h1>
 <p>Technologies I use to build, automate, and solve real-world problems.</p>
 </div>
 <h2 className="sk-middle">Building systems.<br/>Writing code.<br/><em>Automating workflows.</em></h2>
 <div className="sk-filters" aria-label="Skill categories" role="group">
 {categories.map(c=><button key={c} aria-pressed={group===c} onClick={()=>{filter(c);select(0)}}>{c}</button>)}
 </div>
 <div ref={deck} className="sk-deck" role="region" aria-label="Technology carousel" tabIndex={wheel?0:-1}
 onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}
 onPointerDown={e=>{if(wheel){drag.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}}
 onPointerCancel={()=>drag.current=null}
 onPointerUp={e=>{if(drag.current===null)return
 const dx=e.clientX-drag.current;drag.current=null
 if(Math.abs(dx)>32)move(dx<0?1:-1)
 else {const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('[data-pos]');if(hit)move(Number(hit.dataset.pos))}
 }}>
 {(wheel?items:skills.slice(0,6)).map(([name,cat,id,color,desc],i)=>{
  const pos=offset(i), logo=marks['./skill-logos/'+id+'.svg']
  const Glyph=name==='SSH'?Terminal:name==='NFS'?FolderTree:Cpu
  return <div key={name} className="tech-slot" aria-hidden={wheel&&pos!==0} data-pos={pos}
   style={wheel?{transform:'translate(-50%,-50%) translate(calc(var(--gap)*'+pos+' * 1.24), '+Math.min(80,pos*pos*13)+'px) rotate('+pos*5+'deg) rotateY('+pos*-6+'deg) scale('+(pos ? .92 : 1)+')',opacity:Math.abs(pos)>2?0:1,pointerEvents:Math.abs(pos)>2?'none':'auto',zIndex:20-Math.abs(pos)}:undefined}>
   <div className="tech-enter" style={{animationDelay:wheel?'0ms':360+i*90+'ms'}}>
   <div className="tech-paper" onPointerMove={e=>{
    if(e.pointerType!=='mouse')return
    const b=e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--tilt','rotateY('+((e.clientX-b.left)/b.width-.5)*14+'deg) rotateX('+( .5-(e.clientY-b.top)/b.height)*12+'deg)')
   }}>
   <small>{cat}</small>
   {logo?<span className="tech-logo" aria-hidden style={{color}} dangerouslySetInnerHTML={{__html:logo}}/>:<Glyph className="tech-logo" color={color}/>}
   <strong>{name}</strong><p>{desc}</p>
   </div></div></div>
 })}
 </div>
 {!wheel?<button className="sk-skip" onClick={explore}><ArrowDown size={16}/> Explore skills</button>:
 <div className="sk-controls">
 <p aria-live="polite"><b>{items[index][0]}</b> · {items[index][4]}</p>
 <div><button disabled={count<2} aria-label="Previous technology" onClick={()=>move(-1)}><ArrowLeft/></button>
 {index+1} / {count}
 <button disabled={count<2} aria-label="Next technology" onClick={()=>move(1)}><ArrowRight/></button></div>
 </div>}
 </div></section>
 <section ref={end} className="sk-end">
 <svg viewBox="0 0 1000 400" aria-hidden><path d="M0 75H220L390 245H680L840 85H1000M0 350H155L425 80H625L880 335H1000"/>{[[220,75],[390,245],[680,245],[840,85],[155,350],[425,80],[625,80],[880,335]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5"/>)}</svg>
 <code aria-hidden>$ system.init() &nbsp; → &nbsp; run_pipeline() &nbsp; → &nbsp; {'{ AI }'}</code>
 <h2>From infrastructure to <em>intelligent applications.</em></h2>
 <h3 aria-label="Build. Automate. Secure. Scale. Innovate.">{'Build. Automate. Secure. Scale. Innovate.'.split(' ').map(word=><span key={word}><Letters text={word}/></span>)}</h3>
 <p>Combining Linux, software engineering, automation, and intelligent technologies to create practical digital solutions.</p>
 <a href="./?view=contact">Contact <ArrowRight size={17}/></a>
 </section>
 </main>
}
