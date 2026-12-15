import React, {useRef,useState} from 'react'

export default function Gate({ready,menu,enter}:{ready:boolean,menu:boolean,enter:()=>void}){
  const video = useRef<HTMLVideoElement>(null)
  const panel = useRef<HTMLCanvasElement>(null)
  const [open,setOpen] = useState(false)
  function toggle(){
    const v = video.current
    if(!open && v && v.readyState>=2){
      // Capture the door from the current frame, excluding the fixed jamb.
      panel.current?.getContext('2d')?.drawImage(v,837,232,239,499,0,0,239,499)
    }
    if(!open){ setOpen(true); enter() }
  }
  return <div className={'stage '+(ready?'ready ':'')+(open?'opened':'')}>
    <div className="scene">
      <video ref={video} src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260819_212700_3bb9329b-5c50-4257-a09b-ca85cf3654a3.mp4" autoPlay muted loop playsInline className="w-full h-full object-cover"/>
      <button type="button" className="gate" onClick={toggle} aria-label={open?'Entering portfolio':'Open gate'} aria-pressed={open} tabIndex={menu?-1:0}>
        <span className="beyond">
          {Array.from({length:24},(_,i)=><span key={i} className="dust" style={{left:(i*37%100)+'%',animationDelay:-i*.77+'s',animationDuration:5+i%6+'s'}}/>)}
        </span>
        <span className="leaf"><canvas ref={panel} width="239" height="499"/></span>
      </button>
      <div className="light"/>
    </div>
    <div className="signature">
      <h1 className="font-instrument">Nitish <i>Rai</i></h1>
      <button tabIndex={menu?-1:0} onClick={toggle} className="py-3 text-[11px] uppercase tracking-[.26em] text-white/85 hover:text-white">{open?'Entering…':'Open the gate'}</button>
    </div>
  </div>
}
