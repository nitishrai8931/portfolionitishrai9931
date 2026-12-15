import React,{useEffect,useRef,useState} from 'react'
import {ArrowUpRight,ChevronLeft,ChevronRight,Mail,ArrowLeft,User,X} from 'lucide-react'
import './contact.css'
import {mountFibres} from './fibres'

const videoURL='https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4'
const channels=[
 {name:'Email',title:'Let’s work together.',detail:'nitishrai9559@gmail.com',href:'mailto:nitishrai9559@gmail.com',action:'Send an email'},
 {name:'LinkedIn',title:'Connect on LinkedIn.',detail:'Reach out about internships, backend roles and collaborations.',href:'https://www.linkedin.com/in/nitishrai-dev/',action:'Open LinkedIn'},
 {name:'GitHub',title:'Explore my code.',detail:'Browse my projects and Linux labs at @nitishrai8931.',href:'https://github.com/nitishrai8931',action:'Open GitHub'},
 {name:'Instagram',title:'Say hello on Instagram.',detail:'Find me at @niti.9931.',href:'https://www.instagram.com/niti.9931/',action:'Open Instagram'}
]
const sections=[
 {name:'Movies',detail:'Wormhole · Watch the featured clip',href:'#watch'},
 {name:'TV Series',detail:'The portfolio series · Explore my projects',href:'/?view=projects'},
 {name:"Editor's Pick",detail:'Sankhya-Daksh · Smart India Hackathon',href:'https://github.com/nitishrai8931/Sankhya-Daksh'},
 {name:'Interviews',detail:'Arrange an interview with Nitish',href:channels[0].href+'?subject=Interview%20invitation'},
 {name:'User Reviews',detail:'Send portfolio feedback',href:channels[0].href+'?subject=Portfolio%20feedback'}
]
const delay=(ms:number)=>({animationDelay:ms+'ms'})
const circle='liquid-glass w-10 h-10 rounded-full flex items-center justify-center'
const cta='inline-flex items-center justify-center gap-2 rounded-full font-medium px-6 sm:px-8 py-2.5 sm:py-3 animate-blur-fade-up'
const arrow='liquid-glass inline-flex items-center gap-2 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 animate-blur-fade-up'
type Panel='watch'|'profile'

export default function Contact(){
 const [panel,setPanel]=useState<Panel|null>(null)
 const [index,setIndex]=useState(0)
 const root=useRef<HTMLElement>(null)
 useEffect(()=>mountFibres(root.current!),[])
 const modal=useRef<HTMLDialogElement>(null)
 const item=channels[index-1]
 function next(step:number){
   setIndex(old=>(old+step+channels.length+1)%(channels.length+1))
 }
 function open(which:Panel){
   setPanel(which)
 }
 useEffect(()=>{
   document.title='Contact — Nitish Rai'
   function keys(e:KeyboardEvent){
     if(modal.current?.open||e.altKey||e.ctrlKey||e.metaKey)return
     if(e.key==='ArrowLeft')next(-1)
     if(e.key==='ArrowRight')next(1)
   }
   window.addEventListener('keydown',keys)
   return ()=>window.removeEventListener('keydown',keys)
 },[])
 useEffect(()=>{
   if(!panel)return
   const el=modal.current!
   if(!el.open)el.showModal()

 },[panel])
 const navLinks=sections.map(({name,href},i)=>
   <a key={name} href={href} onClick={e=>{
     if(href==='#watch'){e.preventDefault();open('watch')}
   }} className="text-sm hover:text-gray-300 transition-colors animate-blur-fade-up"
    style={delay(100+i*50)}>{name}</a>)
 return <main ref={root} className="wormhole">
  <div className="fibre-stage">
  <canvas aria-hidden="true"/>
  <nav className="relative z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 md:py-6">
   <a href="/#home" className="flex items-center h-8 md:h-10 font-semibold text-xl tracking-[-.045em] animate-blur-fade-up" style={delay(0)}>CONTACT</a>
   <div className="hidden lg:flex items-center gap-5 xl:gap-8">{navLinks}</div>
   <div className="flex items-center gap-3">
    <a href="/#home" className="flex rounded-full liquid-glass items-center gap-1.5 sm:gap-3 px-3 sm:px-4 md:px-6 py-2 text-sm sm:text-base whitespace-nowrap animate-blur-fade-up" style={delay(350)}><ArrowLeft size={18}/>Back to Home</a>
    <button aria-label="Profile and contact details" onClick={()=>open('profile')} className={circle+' animate-blur-fade-up'} style={delay(400)}><User size={18}/></button>
   </div>
  </nav>
  {[{title:'Step Through. Work Smarter.',detail:'I’m Nitish Rai. I build backend APIs, manage Linux servers and automate tasks with Python.'},...channels].map((x,i)=>
    <div key={i} aria-hidden="true" className="fibre-copy" hidden><h2>{x.title}</h2><p>{x.detail}</p></div>)}
  <button className="fibre-skip" onClick={()=>{
    window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})
    root.current?.querySelector<HTMLElement>('.feature')?.scrollTo(0,0)
  }}>Skip to contact ↓</button>
  <div className="feature relative z-10">
   <div className="flex flex-col md:flex-row items-start md:items-end gap-8">
    <div className="flex-1 min-w-0" aria-live="polite">
     {item && <div className="facts flex flex-wrap gap-3 sm:gap-6 mb-6 md:mb-8 text-xs sm:text-sm animate-blur-fade-up" style={delay(300)}>
      <span>Nitish Rai</span><span>Contact / 0{index}</span><span>{item.name}</span>
     </div>}
     <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-[-0.04em] mb-4 md:mb-6 animate-blur-fade-up" style={delay(400)}>{item?.title||'Step Through. Work Smarter.'}</h1>
     <p className="text-base sm:text-lg md:text-xl text-white/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.85)] mb-6 md:mb-12 max-w-2xl animate-blur-fade-up" style={delay(500)}>{item?.detail||'I’m Nitish Rai. I build backend APIs, manage Linux servers and automate tasks with Python. I’m open to remote internships and collaborations.'}</p>
     <div className="flex flex-wrap gap-3 sm:gap-4">
      {item?<a className={cta+' liquid-glass'} href={item.href} style={delay(0)}>{item.action}<ArrowUpRight size={18}/></a>:
       <a className={cta+' gold-mail'} style={delay(600)} href={channels[0].href+'?subject=Hello%20Nitish'}><Mail size={18}/>Say Hello</a>}
      <button className={cta+' liquid-glass'} style={delay(700)} onClick={()=>open('profile')}>{item?'All contacts':'Learn More'}</button>
     </div>
    </div>
    <div className="flex gap-3 sm:gap-4 md:w-auto">
     <button className={arrow} onClick={()=>next(-1)} style={delay(800)}><ChevronLeft size={18}/>Previous</button>
     <button className={arrow} onClick={()=>next(1)} style={delay(900)}>Next<ChevronRight size={18}/></button>
    </div>
   </div>
   <div className="channel-row">{channels.map(x=><a key={x.name} href={x.href}>{x.name} ↗</a>)}</div>
  </div>
  </div>
  <dialog ref={modal} aria-label={panel==='watch'?'Wormhole clip':'Contact Nitish Rai'} onClick={e=>{if(e.target===modal.current)modal.current.close()}} onClose={()=>{setPanel(null);}} className={'m-auto rounded-3xl bg-gray-950/95 text-white max-h-[90dvh] '+(panel==='watch'?'w-[92vw]':'w-[min(92vw,480px)]')}>
   <article className="p-5">
    <header className="flex items-center justify-between mb-4"><h2 className="text-xl">{panel==='watch'?'Wormhole':'Contact Nitish Rai'}</h2><button aria-label="Close" className={circle} onClick={()=>modal.current?.close()}><X size={18}/></button></header>
    {panel==='watch'?<video src={videoURL} autoPlay muted playsInline controls className="w-full max-h-[70dvh] rounded-xl"/>:<>
     {channels.map(x=><a className="flex items-center justify-between py-3 border-t border-white/15 hover:text-gray-300" key={x.name} href={x.href} onClick={e=>{if(x.href==='#watch'){e.preventDefault();open('watch')}}}><span>{x.name}<small className="block text-gray-400 mt-1">{x.detail}</small></span><ArrowUpRight className="shrink-0" size={18}/></a>)}
    </>}
   </article>
  </dialog>
 </main>
}
