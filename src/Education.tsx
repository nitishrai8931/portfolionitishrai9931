import React, {useEffect, useRef} from 'react'
import {ArrowUpRight, GraduationCap} from 'lucide-react'
import './education.css'

const BG_IMAGE_1 = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85'
const BG_IMAGE_2 = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85'
const SPOTLIGHT_R = 260

export default function Education(){
 const section=useRef<HTMLElement>(null)
 const mouse=useRef({x:-999,y:-999})
 const smooth=useRef({x:-999,y:-999})
 const rafRef=useRef<number|null>(null)
 useEffect(()=>{
   document.title='Education — Nitish Rai'
   const el=section.current!
   const interactive=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
   let visible=false, active=false
   function frame(){
     rafRef.current=null
     const pos=smooth.current, target=mouse.current
     pos.x+=(target.x-pos.x)*.1
     pos.y+=(target.y-pos.y)*.1
     el.style.setProperty('--cursor-x',pos.x+'px')
     el.style.setProperty('--cursor-y',pos.y+'px')
     el.style.setProperty('--dx',(pos.x/el.clientWidth*2-1)+'px')
     el.style.setProperty('--dy',(pos.y/el.clientHeight*2-1)+'px')
     if(Math.hypot(target.x-pos.x,target.y-pos.y)>.15) rafRef.current=requestAnimationFrame(frame)
   }
   function leave(){
     active=false
     el.classList.remove('tracking')
     if(rafRef.current!==null) cancelAnimationFrame(rafRef.current)
     rafRef.current=null
   }
   function move(e:PointerEvent){
     if(!visible||!interactive.matches||e.pointerType==='touch')return
     const box=el.getBoundingClientRect()
     mouse.current={x:e.clientX-box.left,y:e.clientY-box.top}
     if(!active){
       smooth.current={...mouse.current}
       el.classList.add('tracking')
       active=true
     }
     if(rafRef.current===null)frame()
   }
   const observer=new IntersectionObserver(([entry])=>{
     visible=entry.isIntersecting
     if(visible)el.classList.add('entered')
     else leave()
   })
   observer.observe(el)
   el.addEventListener('pointermove',move)
   el.addEventListener('pointerleave',leave)
   interactive.addEventListener('change',leave)
   window.addEventListener('scroll',leave)
   return ()=>{
     observer.disconnect()
     el.removeEventListener('pointermove',move)
     el.removeEventListener('pointerleave',leave)
     interactive.removeEventListener('change',leave)
     window.removeEventListener('scroll',leave)
     leave()
   }
 },[])
 return <section ref={section} id="education-page" aria-labelledby="edu-title" className="relative w-full overflow-hidden bg-black text-white flex flex-col justify-between gap-20" style={{minHeight:'100dvh','--radius':SPOTLIGHT_R+'px'} as React.CSSProperties}>
   <a href="/#home" className="absolute top-6 left-[5.5%] z-50 text-sm font-medium hover:underline">← Back to home</a>
   {[BG_IMAGE_1,BG_IMAGE_2].map((url,i)=><div key={url} aria-hidden className={'absolute inset-0 pointer-events-none '+(i?'edu-mask z-30':'z-10')}>
     <div className="edu-depth"><img loading="lazy" src={url} alt="" className="object-cover w-full h-full" onError={e=>e.currentTarget.hidden=true}/></div>
   </div>)}
   <div className="edu-shade absolute inset-0 pointer-events-none z-40"/>
   <div className="relative z-50 text-center edu-heading">
     <p className="edu-label mb-5">03 / Education</p>
     <h2 id="edu-title" className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-normal">
       <span className="block italic tracking-[-.05em]">Beyond the</span>
       <span className="block tracking-[-.08em]">Classroom.</span>
     </h2>
   </div>
   <div className="edu-details relative z-50 flex flex-col md:flex-row justify-between md:items-end gap-8">
     <div>
       <h3 className="edu-label flex items-center gap-2 mb-4"><GraduationCap size={18}/> Academic foundation</h3>
       <p className="text-2xl lg:text-3xl tracking-tight">Bachelor of Technology</p>
       <p className="text-base lg:text-lg mb-3">Computer Science &amp; Engineering</p>
       <p className="text-sm">ABESIT, Ghaziabad</p>
       <p className="text-sm text-white/85 mt-1">Dr. A.P.J. Abdul Kalam Technical University (AKTU)</p>
       <p className="text-sm font-medium mt-3">Expected Graduation — 2028</p>
     </div>
     <div className="max-w-sm">
       <h3 className="edu-label mb-4">Continuous learning</h3>
       <p className="text-sm leading-relaxed text-white/90">My academic journey extends beyond the classroom, combining computer science fundamentals with hands-on exploration of Linux systems, backend engineering, Python automation, cloud technologies, and artificial intelligence.</p>
       <a href="/#projects" className="mt-5 inline-flex items-center gap-2 bg-white text-black text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95">Explore My Projects <ArrowUpRight size={17}/></a>
     </div>
   </div>
 </section>
}
