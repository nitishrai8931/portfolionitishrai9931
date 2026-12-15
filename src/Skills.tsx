import React,{useRef,useLayoutEffect} from 'react'
import {Server,Code2,Terminal,Database,Wrench} from 'lucide-react'
import './skills.css'
const git='https://github.com/nitishrai8931'
const pins=["https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260730_230438_d526b8b6-8a2e-4e3b-9993-3908acae03a7.png", "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260730_230442_140bc25b-b165-4249-904a-f708bff6970e.png", "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260730_230448_825949c9-ccdb-4857-b4a6-e349eccc9010.png"]
const cards=[
 ['Systems','Linux & RHEL','SSH, systemd, SELinux, firewalld, LVM and NFS.',git+'/RHCSA'],
 ['Development','Backend APIs','Node.js, Express, JavaScript and TypeScript.','/?view=projects'],
 ['Automation','Python & Bash','Scripts for repetitive tasks and Linux workflows.','/#skills'],
 ['Data','Databases','PostgreSQL, MongoDB and relational data modelling.','/?view=projects'],
 ['Workflow','Developer tools','Git, GitHub, Postman and VMware.',git]
]

function hideImage(e:React.SyntheticEvent<HTMLImageElement>){e.currentTarget.hidden=true}
function jump(top:number){
 window.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
}
function animate(root:HTMLElement){
const $=(selector:string)=>root.querySelector<HTMLElement>(selector)!
const track=$('.track')
let frame=0
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(v:number,min=0,max=1)=>Math.min(max,Math.max(min,v))
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t
const smoothstep=(a:number,b:number,s:number)=>{const x=clamp((s-a)/(b-a));return x*x*(3-2*x)}
function segmentInOut(s:number,a:number,b:number,c:number,d:number){
 const enter=smoothstep(a,b,s),exit=smoothstep(c,d,s)
 return {enter,exit,active:enter*(1-exit)}
}
let targetMouseX=0,targetMouseY=0,mouseX=0,mouseY=0,targetScroll=0,smoothScroll=0,initialized=false,rafPending=false
const getScrollDistance=()=>clamp(scrollY,0,3700)
const style=$('.world').style
const set=(key:string,value:string|number)=>style.setProperty(key,String(value))
function tick(){if(!rafPending){rafPending=true;frame=requestAnimationFrame(update)}}
function update(){
 rafPending=false
targetScroll = getScrollDistance();
if (!initialized || reduceMotion.matches) { smoothScroll = targetScroll; initialized = true; }
else { smoothScroll = lerp(smoothScroll, targetScroll, 0.14); }
if (Math.abs(smoothScroll - targetScroll) < 0.08) smoothScroll = targetScroll;
mouseX = lerp(mouseX, targetMouseX, 0.12);
mouseY = lerp(mouseY, targetMouseY, 0.12);
const frame2 = segmentInOut(smoothScroll, 520, 850, 1450, 1880);
const frame3 = segmentInOut(smoothScroll, 1450, 1880, 2780, 3340);
const progress = clamp(smoothScroll / 2700);
const introExit = smoothstep(250, 850, smoothScroll);
const sightsEnterRaw = smoothstep(2760, 3560, smoothScroll);
const sightsEnter = Math.pow(sightsEnterRaw, 1.55);
const blurActive = clamp(frame2.active + frame3.active);
const frame2Opacity = frame2.active * (1 - frame3.enter);
const splitDrift = Math.pow(frame2.enter, 1.5);
const panel2Opacity = frame2.active * (1 - frame2.exit);
const panel3Opacity = frame3.active * (1 - frame3.exit);
const backScale = 0.76 + progress * 0.2 + frame2.enter * 0.18 + frame3.enter * 0.16;
const sharedHeroY = progress * -74;
const sharedHeroScale = progress * 0.23;
  set('--mx',reduceMotion.matches ? 0 : mouseX)
  set('--my',reduceMotion.matches ? 0 : mouseY)
  set('--back-opacity',(1 - frame2.active * 0.06))
  set('--back-x',`${mouseX * -12}px`)
  set('--back-y',`${mouseY * -4}px`)
  set('--back-scale',backScale)
  set('--four-y',`${10 + progress * 10}vh`)
  set('--four-scale',0.78 + progress * 0.16)
  set('--bazaar-y',`${20 - progress * 8}vh`)
  set('--blur-px',`${blurActive * 14}px`)
  set('--back-brightness',1 - blurActive * 0.255)
  set('--bazaar-blur-px',`${frame2.active * 14}px`)
  set('--shade-opacity',"1")
  set('--shade-z',frame2.active > 0.02 ? "2" : "0")
  set('--shade-top-alpha',blurActive * 0.465)
  set('--shade-mid-alpha',blurActive * 0.42)
  set('--shade-bottom-alpha',blurActive * 0.51)
  set('--title-y',`${introExit * -210}px`)
  set('--title-scale',1 - introExit * 0.08)
  set('--title-opacity',1 - introExit)
  set('--bridge-x',`calc(-50% + ${mouseX * 18}px)`)
  set('--bridge-y',`${mouseY * 8 + sharedHeroY - frame2.exit * 760}px`)
  set('--bridge-bottom',`${5 - frame2.enter * 13}vh`)
  set('--bridge-width',`${67.2 + frame2.enter * 37.8}vw`)
  set('--bridge-scale',1.02 + sharedHeroScale + frame2.exit * 0.46)
  set('--split-left-x',`calc(-50% + ${-splitDrift * 46}vw + ${mouseX * 22}px)`)
  set('--split-left-y',`${mouseY * 10 + sharedHeroY - splitDrift * 180}px`)
  set('--split-left-scale',1 + sharedHeroScale + frame2.enter * 0.74)
  set('--split-right-x',`calc(-50% + ${ splitDrift * 46}vw + ${mouseX * 22}px)`)
  set('--split-right-y',`${mouseY * 10 + sharedHeroY - splitDrift * 180}px`)
  set('--split-right-scale',1 + sharedHeroScale + frame2.enter * 0.74)
  set('--frame2-opacity',frame2Opacity)
  set('--frame2-x',`calc(-50% + ${mouseX * 10}px)`)
  set('--frame2-y',`calc(-50% + ${mouseY * 8 - frame2.exit * 150}px)`)
  set('--frame2-scale',1.06 + frame2.enter * 0.08 + frame2.exit * 0.08)
  set('--intro-copy-y',`${introExit * 90}px`)
  set('--intro-copy-opacity',1 - introExit)
  set('--panel2-opacity',panel2Opacity)
  set('--panel2-y',`calc(-50% + ${-frame2.exit * 86 + (1 - frame2.enter) * 58}px)`)
  set('--panel3-opacity',panel3Opacity)
  set('--panel3-y',`calc(-50% + ${-frame3.exit * 86 + (1 - frame3.enter) * 58}px)`)
 $('.intro').inert=introExit>.8
 $('.two').inert=panel2Opacity<.45
 $('.three').inert=panel3Opacity<.45
 track.style.opacity=String(sightsEnter)
 track.inert=sightsEnter<.1
 track.style.clipPath='inset('+Math.max(0,scrollY-3700)+'px -40px 0)'
 $('.next').hidden=smoothScroll>3400
 const chapter=smoothScroll<700?0:smoothScroll<1650?1:smoothScroll<2720?2:3
 const labels=['Scroll to explore ↓','Backend ↓','All skills ↓','All skills ↓']
 if($('.next').textContent!==labels[chapter])$('.next').textContent=labels[chapter]
 $('.next').dataset.y=String([1100,2300,3700,3700][chapter])
 if(smoothScroll!==targetScroll||Math.abs(mouseX-targetMouseX)+Math.abs(mouseY-targetMouseY)>.001)tick()
}

function move(e:PointerEvent){
 if(reduceMotion.matches||e.pointerType!=='mouse')return
 targetMouseX=e.clientX/innerWidth-.5
 targetMouseY=e.clientY/innerHeight-.5
 tick()
}
addEventListener('scroll',tick,{passive:true})
addEventListener('pointermove',move,{passive:true})
addEventListener('resize',tick)
update()
return ()=>{
 cancelAnimationFrame(frame)
 removeEventListener('scroll',tick)
 removeEventListener('pointermove',move)
 removeEventListener('resize',tick)
}
}
export default function Skills(){
 const ref=useRef<HTMLDivElement>(null)
 useLayoutEffect(()=>{
   document.title='Skills — Nitish Rai'
   return animate(ref.current!)
 },[])
 return <div ref={ref} className="skills-view">
 <header><a href="/#home">← Nitish Rai</a><nav><a href="/?view=skills" aria-current="page">Skills</a></nav></header>
 <main><div className="world">
<img className="sky" src="https://raft-blast-61784561.figma.site/_assets/v11/16b5007d9c93971e26ffe4e0e3e37946f6bd538c.png" alt="" decoding="async" onError={hideImage}/>
<div className="back"><img className="glow" src="https://raft-blast-61784561.figma.site/_assets/v11/8a7f8af50e0ce92ec2e228e7b0b4112178c51cf1.png" alt="" decoding="async" onError={hideImage}/><img className="town" src="https://raft-blast-61784561.figma.site/_assets/v11/864afe00e41e2fa20a5aa546e15cb807e0f81384.png" alt="" decoding="async" onError={hideImage}/></div>
<div className="shade"></div>
<h1>SKILLS</h1>
<img className="split left" src="https://raft-blast-61784561.figma.site/_assets/v11/7536d7b60a1fce482cf6edf3f0bffd3bad5d0f8a.png" alt="" decoding="async" onError={hideImage}/><img className="split right" src="https://raft-blast-61784561.figma.site/_assets/v11/392db6a6a6b98e868bd7f8d3f55bb719d51e5028.png" alt="" decoding="async" onError={hideImage}/>
<img className="bridge" src="https://raft-blast-61784561.figma.site/_assets/v11/c6a6d8ef49bca43f708aa852692942c45ec950d4.png" alt="" decoding="async" onError={hideImage}/><img className="river" src="https://raft-blast-61784561.figma.site/_assets/v11/ba75252bab2b1c510987b74837770f7bc8a6b2d4.png" alt="" decoding="async" onError={hideImage}/>


 <div className="intro">
  <p>I build APIs with Node.js, automate tasks with Python and manage the Linux systems behind them.</p>
  <div className="tags"><button onClick={()=>jump(1100)}>Linux</button><button onClick={()=>jump(2300)}>Backend</button><button onClick={()=>jump(3700)}>All skills</button></div>
 </div>
 <section className="panel two"><h2>Linux administration</h2><p>My RHEL practice covers SSH access, SELinux policies, firewall rules, systemd services and LVM storage.</p><a href={git+'/RHCSA'}>Explore my labs ↗</a></section>
 <section className="panel three"><h2>Backend development</h2><p>I use Express for REST APIs, PostgreSQL and MongoDB for data, and Python for repetitive tasks.</p><a href="/?view=projects">View my projects ↗</a></section>
 <button className="next" onClick={e=>jump(Number(e.currentTarget.dataset.y))}>Scroll to explore ↓</button>
 </div>
 <section className="track" aria-label="All skills">
 {cards.map(([kind,name,desc,url],i)=>{
   const Icon=[Server,Code2,Terminal,Database,Wrench][i]
   return <a className="card" key={name} href={url} target={url.startsWith('https:')?'_blank':undefined} rel="noopener noreferrer">
    <small>{kind} ↗</small><Icon aria-hidden/><img alt="" src={pins[i%3]} onError={hideImage} onLoad={e=>e.currentTarget.previousElementSibling?.classList.add('hidden')}/>
    <strong>{name}</strong><p>{desc}</p>
   </a>
 })}
 <button onClick={()=>jump(0)}>Back to top ↑</button>
 </section></main></div>
}
