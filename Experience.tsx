import React, {useEffect, useState} from 'react'
import {ArrowLeft, ArrowUpRight, Disc3, Pause, Play, SkipBack, SkipForward} from 'lucide-react'
import BoomerangVideoBg from './BoomerangVideoBg'
import './experience.css'

const film = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260611_183632_c311af08-e4b7-458f-81e7-79847a49b3d3.mp4'
const tracks = [
  {name:'NIC', title:'Developer Intern', organisation:'National Informatics Centre', date:'1–30 May 2026 · Delhi',
   copy:'At Shastri Park, I worked on a network monitoring portal, bringing together web development and networking.', link:'/explore/index.html?view=skills', action:'Explore skills'},
  {name:'SIH', title:'Team Lead', organisation:'Smart India Hackathon', date:'2026 · Team leadership',
   copy:'I led my team in developing two proposals for public agencies, one for personalised training and another for tracking land acquisition.', link:'/?view=projects', action:'See projects'}
]

export default function Experience(){
 const [index,select]=useState(location.hash==='#sih'?1:0)
 const [paused,pause]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 const current=tracks[index]
 function change(i:number){
   const next=(i+tracks.length)%tracks.length
   select(next)
   history.replaceState(null,'','#'+tracks[next].name.toLowerCase())
 }
 useEffect(()=>{
   document.title='Experience — Nitish Rai'
   function key(e:KeyboardEvent){
     if(e.altKey||e.ctrlKey||e.metaKey)return
     if(e.key==='ArrowLeft'||e.key==='ArrowRight')change(index+(e.key==='ArrowLeft'?-1:1))
   }
   window.addEventListener('keydown',key)
   return ()=>window.removeEventListener('keydown',key)
 },[index])
 return <main className="record">
  <BoomerangVideoBg src={film} paused={paused}/>
  <header>
   <a href="/#home"><ArrowLeft size={19}/> Nitish Rai</a>
   <a href="/?view=contact">Contact <ArrowUpRight size={17}/></a>
  </header>
  <section aria-live="polite" key={index}>
    <p className="catalog">Experience &nbsp; / &nbsp; Side {index?'B':'A'}</p>
    <h1>{current.title}</h1>
    <h2>{current.organisation}</h2>
    <p className="date">{current.date}</p>
  </section>
  <footer>
   <div className="notes" key={index}>
    <p>{current.copy}</p>
    <a href={current.link}>{current.action}<ArrowUpRight size={16}/></a>
   </div>
   <div className="deck">
    <div className="flex gap-2 justify-center" aria-label="Choose experience">
     {tracks.map((track,i)=><button key={track.name} aria-pressed={index===i} onClick={()=>change(i)}>0{i+1} &nbsp;{track.name}</button>)}
    </div>
    <div className="transport">
     <button aria-label="Previous experience" onClick={()=>change(index-1)}><SkipBack size={18} fill="currentColor"/></button>
     <button className="play" aria-label={paused?'Play background':'Pause background'} onClick={()=>pause(!paused)}>{paused?<Play size={18} fill="currentColor"/>:<Pause size={18} fill="currentColor"/>}</button>
     <button aria-label="Next experience" onClick={()=>change(index+1)}><SkipForward size={18} fill="currentColor"/></button>
    </div>
   </div>
   <div className="disc" aria-hidden="true"><Disc3 size={46} strokeWidth={1} style={{animationPlayState:paused?'paused':'running'}}/> 0{index+1} / 02</div>
  </footer>
 </main>
}
