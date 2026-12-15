import React, {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {Menu,X} from 'lucide-react'

const BG_IMAGE_1 = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85'
const BG_IMAGE_2 = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85'
const SPOTLIGHT_R = 260
const start = {x:-999,y:-999}
const guides = {
  Course: 'Move your pointer or drag across the ridge to reveal the living surface. Follow the glowing seams from the lower left toward the summit.',
  'Field Guides': 'Pick a ridge and follow its outline. Compare the bare rock with the moss-covered surface, paying attention to where plants cluster in cracks.',
  Geology: 'Sediment settles in layers that can preserve traces of ancient environments. These two illustrations let you compare surface textures on a volcanic ridge.',
  Plans: 'This portfolio demo is free to explore. No account is needed. Start Digging takes you to Nitish Rai’s project list.',
  'Sign Up': 'Interested in updates about Lithos? Open your email app to request updates from Nitish. You can review the message before sending it.'
}
type Panel = keyof typeof guides
const links = ['Course','Field Guides','Geology','Plans','Live Tour'] as const

function RevealLayer({image,cursorX,cursorY}:{image:string,cursorX:number,cursorY:number}){
  const canvas=useRef<HTMLCanvasElement>(null)
  const reveal=useRef<HTMLDivElement>(null)
  const [size,resize]=useState(0)
  useLayoutEffect(()=>{
    function fit(){
      const el=canvas.current!
      el.width=window.innerWidth
      el.height=window.innerHeight
      resize(n=>n+1)
    }
    fit()
    window.addEventListener('resize',fit)
    return ()=>window.removeEventListener('resize',fit)
  },[])
  useLayoutEffect(()=>{
    const el=canvas.current!, layer=reveal.current!
    const ctx=el.getContext('2d')
    if(!ctx)return
    ctx.clearRect(0,0,el.width,el.height)
    const gradient=ctx.createRadialGradient(cursorX,cursorY,0,cursorX,cursorY,SPOTLIGHT_R)
    for(const [offset,alpha] of [[0,1],[.4,1],[.6,.75],[.75,.4],[.88,.12],[1,0]]){
      gradient.addColorStop(offset,'rgba(255,255,255,'+alpha+')')
    }
    ctx.beginPath()
    ctx.arc(cursorX,cursorY,SPOTLIGHT_R,0,2*Math.PI)
    ctx.fillStyle=gradient
    ctx.fill()
    const mask='url("'+el.toDataURL()+'")'
    layer.style.maskImage=mask
    layer.style.webkitMaskImage=mask
  },[cursorX,cursorY,size])
  return <>
    <canvas ref={canvas} className="absolute inset-0 pointer-events-none" style={{display:'none'}}/>
    <div ref={reveal} aria-hidden="true" className="absolute inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none"
      style={{backgroundImage:'url("'+image+'")',maskSize:'100% 100%',WebkitMaskSize:'100% 100%'}}/>
  </>
}

export default function Lithos(){
  const mouse=useRef({...start}),smooth=useRef({...start}),rafRef=useRef(0)
  const [cursorPos,setCursorPos]=useState(start)
  const [menu,setMenu]=useState(false)
  const [panel,setPanel]=useState<Panel>('Course')
  const dialog=useRef<HTMLDialogElement>(null)
  const tour=useRef(0)
  const [playing,setPlaying]=useState(false)
  useEffect(()=>{
    document.title='Lithos — Projects · Nitish Rai'
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    function draw(now:number){
      rafRef.current=0
      if(tour.current){
        const t=(now-tour.current)/8500
        mouse.current={x:innerWidth*(.1+.8*t),y:innerHeight*(.74-.35*t+.06*Math.sin(t*9))}
        if(t>=1){tour.current=0;setPlaying(false)}
      }
      const p=smooth.current, target=mouse.current
      const factor=reduced.matches?1:.1
      p.x+=(target.x-p.x)*factor
      p.y+=(target.y-p.y)*factor
      setCursorPos({...p})
      // Stop encoding large PNGs as soon as the mask settles.
      if(tour.current||Math.hypot(p.x-target.x,p.y-target.y)>.15)rafRef.current=requestAnimationFrame(draw)
    }
    function move(e:MouseEvent|PointerEvent){
      if(tour.current)return
      mouse.current={x:e.clientX,y:e.clientY}
      if(!rafRef.current)rafRef.current=requestAnimationFrame(draw)
    }
    function touch(e:PointerEvent){if(e.pointerType!=='mouse')move(e)}
    function play(){
      if(reduced.matches)mouse.current={x:innerWidth*.5,y:innerHeight*.55}
      else {tour.current=performance.now();setPlaying(true)}
      if(!rafRef.current)rafRef.current=requestAnimationFrame(draw)
    }
    function escape(e:KeyboardEvent){if(e.key==='Escape'){setMenu(false);tour.current=0;setPlaying(false)}}
    window.addEventListener('mousemove',move)
    window.addEventListener('pointermove',touch)
    window.addEventListener('pointerdown',touch)
    window.addEventListener('lithos-tour',play)
    window.addEventListener('keydown',escape)
    return ()=>{
      window.removeEventListener('mousemove',move)
      window.removeEventListener('pointermove',touch)
      window.removeEventListener('pointerdown',touch)
      window.removeEventListener('lithos-tour',play)
      window.removeEventListener('keydown',escape)
      cancelAnimationFrame(rafRef.current)
    }
  },[])
  function choose(label:Panel|'Live Tour'){
    setMenu(false)
    const wasPlaying=!!tour.current
    tour.current=0;setPlaying(false)
    if(label==='Live Tour'){
      if(!wasPlaying)window.dispatchEvent(new Event('lithos-tour'))
    }else{
      setPanel(label)
      dialog.current?.showModal()
    }
  }
  const items=links.map(label=><button key={label} onClick={()=>choose(label)}
    className={'hover:bg-white/20 hover:text-white transition-colors px-4 py-1.5 rounded-full text-sm font-medium '+(label==='Course'?'text-white':'text-white/80')}>
    {label==='Live Tour'&&playing?'Stop Tour':label}
  </button>)
  return <div className="lithos min-h-screen bg-white tracking-[-0.02em]" style={{fontFamily:"'Inter', sans-serif"}}>
    <section className="relative w-full overflow-hidden h-screen bg-black touch-pinch-zoom" style={{height:'100dvh'}}>
      <div className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom" style={{backgroundImage:'url("'+BG_IMAGE_1+'")'}}/>
      <RevealLayer image={BG_IMAGE_2} cursorX={cursorPos.x} cursorY={cursorPos.y}/>
      <div className="headline absolute top-[14%] left-0 right-0 flex flex-col items-center text-center px-5 pointer-events-none z-50">
        <h1 className="text-white leading-[0.95]">
          <span className="block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl hero-anim hero-reveal" style={{letterSpacing:'-0.05em',animationDelay:'0.25s'}}>Layers hold</span>
          <span className="block font-normal text-5xl sm:text-7xl md:text-8xl -mt-1 hero-anim hero-reveal" style={{letterSpacing:'-0.08em',animationDelay:'0.42s'}}>tales of time</span>
        </h1>
      </div>
      <div className="sediment hidden sm:block absolute bottom-14 left-10 md:left-14 max-w-[260px] z-50 hero-anim hero-fade" style={{animationDelay:'0.7s'}}>
        <p className="text-sm text-white/80 leading-relaxed">Every layer of sediment records a chapter of our planet, from ancient seabeds to drifting ash, layered across millions of years beneath us.</p>
      </div>
      <div className="dig absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[260px] flex flex-col items-start gap-4 sm:gap-5 z-50 hero-anim hero-fade" style={{animationDelay:'0.85s'}}>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">Our interactive maps let you peel back the crust to trace how stones, fossils, and deep time combine to shape the ground beneath your feet.</p>
        <a href="/#projects" className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30">Start Digging</a>
      </div>
    </section>
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5">
      <a href="/#home" aria-label="Lithos — return to portfolio" className="flex items-center gap-2">
        <svg width="26" height="26" viewBox="0 0 256 256" fill="#ffffff"><path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z"/></svg>
        <span className="text-white text-2xl font-playfair italic">Lithos</span>
      </a>
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-2 py-2 items-center gap-1 whitespace-nowrap w-max">{items}</div>
      <button onClick={()=>choose('Sign Up')} className="hidden md:block bg-white text-gray-900 text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100">Sign Up</button>
      <button className="md:hidden text-white p-2" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      {menu&&<div className="absolute top-full right-4 md:hidden flex flex-col p-4 gap-2 rounded-3xl bg-black/90 border border-white/20 max-h-[70dvh] overflow-auto">{items}<button className="bg-white rounded-full py-2 text-sm" onClick={()=>choose('Sign Up')}>Sign Up</button></div>}
    </nav>
    <dialog aria-labelledby="guideTitle" ref={dialog} className="m-auto rounded-3xl bg-neutral-900 text-white p-7 w-[min(420px,90vw)] border border-white/20" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <article>
        <button aria-label="Close" className="float-right p-1" onClick={()=>dialog.current?.close()}><X/></button>
        <h2 id="guideTitle" className="font-playfair italic text-4xl">{panel}</h2>
        <p className="my-6 text-white/80 leading-relaxed">{guides[panel]}</p>
        {panel==='Sign Up'?<a className="text-orange-300" href="mailto:nitishrai9559@gmail.com?subject=Lithos%20updates">Request updates by email ↗</a>:<a className="text-orange-300" href="/#projects">View projects ↗</a>}
      </article>
    </dialog>
  </div>
}
