import Education from './src/Education'
import Contact from './src/Contact'
import './src/index.css'
import Projects from './src/Projects'
import Experience from './Experience'
import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUpRight,Github,Instagram,Linkedin,Flower2,Sparkles,RotateCcw} from 'lucide-react'
import Gate from './Gate'
import BoomerangVideoBg from './BoomerangVideoBg'
import './style.css'

const github='https://github.com/nitishrai8931'
const email='nitishrai9559@gmail.com'
const links=['Projects','Experience','Education','Skills','Contact']
const projects=[
 ['Sankhya-Daksh','Smart India Hackathon · StatQuest','How can officials choose the right training? This platform uses quizzes generated from course material to identify skill gaps and recommend iGOT Karmayogi courses.','Sankhya-Daksh'],
 ['BhoomiFlow','Smart India Hackathon · Concept','Landowners can follow acquisition cases and see updates. District teams can review cases on a map and trace the decisions behind each change.',''],
 ['CyberNet','Academic team project','A cybersecurity assistance platform designed to connect people who need help with experts who can guide them.','cybernet-prototype'],
 ['Study Tracker','MERN stack','A study planner for organising learning tasks and keeping track of progress across subjects.',''],
 ['RHCSA labs','Linux · Practice collection','I use these EX200 exercises to practise managing user access, configuring storage and troubleshooting Red Hat Enterprise Linux services.','RHCSA']
]
function Portfolio({reset}:{reset:()=>void}){
 const nav=links.map(name=><a key={name} href={name==='Skills'?'/explore/index.html?view=skills':'/?view='+name.toLowerCase()}>{name}</a>)
 return <main className="garden">
  <section id="home" className="relative min-h-[100svh] overflow-hidden bg-[#f6e6d3]">
   <BoomerangVideoBg src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_131941_d136af49-e243-493a-be14-6ff3f24e09e6.mp4"/>
   <div className="absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-black/70 to-transparent pointer-events-none"/>
   <nav className="absolute inset-x-0 top-0 flex justify-between items-center px-4 sm:px-6 md:px-10 py-4 sm:py-6 z-30">
    <a className="text-2xl font-semibold tracking-tight" href="#home">Nitish Rai<sup className="text-xs"> ©</sup></a>
    <div className="pill flex items-center gap-1 bg-white/70 backdrop-blur-md rounded-full pl-6 pr-1 py-1 shadow-sm border border-white/60">{nav}</div>
    <a aria-label="GitHub" className="flex items-center gap-2 text-sm font-semibold" href={github}><Github size={18}/> GitHub <ArrowUpRight size={16}/></a>
   </nav>
   <div className="relative text-center pt-24 sm:pt-28 md:pt-32 px-4">
    <h1 className="leading-[.95] text-[#336443] text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.75rem] xl:text-[5.25rem] tracking-[-.035em]">Backend development<br/><span className="text-[#85AB8B]">& Linux systems</span></h1>
    <p className="mt-6 sm:mt-8 text-[#394c35] text-sm sm:text-base md:text-lg max-w-md mx-auto">I build APIs, manage Linux servers and automate everyday tasks with Python.</p>
   </div>
   <div className="absolute left-5 sm:left-6 md:left-10 bottom-7 md:bottom-10 text-white">
    <p className="flex gap-2 items-center text-sm font-medium"><Sparkles size={16}/> Open to remote internships</p>
    <p className="text-sm my-3">B.Tech CSE · Ghaziabad, India · Class of 2028</p>
    <div className="flex gap-5 items-center mt-5 text-sm font-semibold"><a className="rounded-full bg-white text-[#1f2a1d] px-6 py-3" href="/?view=projects">View projects ↗</a><a href="/?view=contact">Get in touch ↗</a></div>
   </div>
   <button className="absolute right-10 bottom-10 hidden sm:flex gap-2 text-sm items-center text-white" onClick={reset}><RotateCcw size={16}/> Replay entrance</button>
  </section>
  <section className="paper" id="projects">
   <p className="kicker">01 / Portfolio</p><h2>Selected projects</h2><a className="inline-block mb-8 rounded-full bg-[#1f2a1d] text-white px-6 py-3" href="/?view=projects">Explore projects ↗</a>
   {projects.map(([name,type,desc,repo])=><article className="entry" key={name}>
    <div><h3>{name}</h3><p className="kicker mt-3">{type}</p></div>
    <div><p>{desc}</p>{repo&&<a href={github+'/'+repo} className="inline-flex gap-1 mt-4 text-sm font-semibold">View repository <ArrowUpRight size={17}/></a>}</div>
   </article>)}
   <details className="entry more"><summary className="cursor-pointer text-xl">More development work</summary>
    <p className="mt-5">My earlier web projects include a GitHub activity tracker, a MERN app for creating and editing records, a Netflix interface study and a static website hosted on Amazon S3. I also experiment with command-line utilities and AI agents.</p>
   </details>
   <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-lg text-[#40563e]">
    More projects coming soon.
    <a href={github} className="inline-flex items-center gap-1 font-semibold underline underline-offset-4">Stay connected on GitHub <ArrowUpRight size={17}/></a>
   </p>
  </section>
  <div className="bg-[#e3ecdd]"><section className="paper" id="experience">
   <p className="kicker">02 / Experience</p><h2>Where I’ve worked</h2><a className="inline-block mb-8 rounded-full bg-[#1f2a1d] text-white px-6 py-3" href="/?view=experience">Explore experience ↗</a>
   <div className="entry"><div><h3>National Informatics Centre</h3><p className="kicker mt-3">1–30 May 2026 · Shastri Park, Delhi</p></div><div><strong>Developer Intern</strong><p className="mt-3">I worked on a network monitoring portal, combining web development with networking. The project brought together two areas I enjoy working in, application code and the infrastructure behind it.</p></div></div>
   <div className="entry"><div><h3>Smart India Hackathon</h3><p className="kicker mt-3">2026 · Team lead</p></div><p>I led my team in developing proposals for two public sector challenges, personalised training for statistics officials and digital tracking of land acquisition cases.</p></div>
   <div className="entry">
    <div><h3>Google Summer of Code</h3><p className="kicker mt-3">2026 · Open source</p></div>
    <p>I contributed to open source during GSoC 2026 and I’m now preparing for GSoC 2027.</p>
   </div>
  </section></div>
  <section id="education" className="paper">
   <p className="kicker">03 / Education</p><h2>Computer Science & Engineering</h2><a className="inline-block mb-8 rounded-full bg-[#1f2a1d] text-white px-6 py-3" href="/?view=education">Explore my education ↗</a>
   <div className="entry">
    <div>
     <p className="kicker mb-3">Bachelor of Technology · 2024–2028</p>
     <h3>ABES Institute of Technology</h3>
     <p className="mt-2">ABESIT, Ghaziabad · Expected graduation in 2028</p>
     <p className="mt-3 text-sm">Dr. A.P.J. Abdul Kalam Technical University (AKTU)</p>
    </div>
    <div>
     <h3 className="font-instrument italic">From coursework to code</h3>
     <p className="mt-4">At NIC, I put my computer networks coursework to use on a network monitoring portal. Building Study Tracker gave me a different challenge — how to organise tasks by subject and track progress over time.</p>
     <ul className="flex flex-wrap gap-2 mt-5 text-sm">{['Algorithms','Databases','Computer networks','Object-oriented programming'].map(subject=><li key={subject} className="rounded-full bg-[#e3ecdd] px-3 py-1.5">{subject}</li>)}</ul>
    </div>
   </div>
  </section>
  <section id="skills" className="paper !pt-0"><p className="kicker">04 / Skills</p><h2>Tools I work with</h2><a className="inline-block mb-8 rounded-full bg-[#1f2a1d] text-white px-6 py-3" href="/explore/index.html?view=skills">Explore my skills ↗</a>
   {[['Systems','RHEL, Bash, SSH, systemd, SELinux, firewalld, LVM, NFS and Apache'],['Development','Python, JavaScript, TypeScript, Node.js, Express, React and REST APIs'],['Data & tooling','PostgreSQL, MongoDB, Git, GitHub, Postman and VMware'],['Currently exploring','Python automation, AI agents, Docker and cloud infrastructure']].map(([a,b])=><div key={a} className="entry"><h3>{a}</h3><p>{b}</p></div>)}
  </section>
  <footer id="contact" className="bg-[#1f2a1d] text-white"><div className="paper">
   <p className="kicker">05 / Contact</p><h2>Let’s work together.</h2>
   <section className="mb-9 border-y border-white/20 py-7 grid md:grid-cols-2 gap-5" aria-labelledby="availability">
    <h3 id="availability" className="flex items-center gap-3 self-start text-xl md:text-2xl tracking-tight"><span className="h-2.5 w-2.5 rounded-full bg-[#c6f35c]"/>Available for work</h3>
    <div className="text-lg leading-relaxed">
     <p>I’m open to remote internships, freelance projects and open-source collaborations.</p>
     <p className="mt-3 text-white/80">I can build backend APIs with Node.js, manage Linux servers and automate repetitive tasks with Python.</p>
     <a className="inline-flex items-center rounded-full px-5 py-2.5 mt-5 bg-[#f8f8ef] text-[#1f2a1d] text-base font-semibold" href={'mailto:'+email+'?subject=Work%20opportunity'}>Discuss an opportunity ↗</a>
    </div>
   </section>
   <a className="block mb-6" href="/?view=contact">Explore contact options ↗</a>
   <a className="text-xl md:text-3xl underline underline-offset-8" href={'mailto:'+email}>{email}</a>
   <div className="flex flex-wrap gap-6 mt-16 text-sm">
    <a href={github}><Github/> GitHub</a><a href="https://www.linkedin.com/in/nitishrai-dev/"><Linkedin/> LinkedIn</a><a href="https://www.instagram.com/niti.9931/"><Instagram/> Instagram</a>
    <button onClick={reset} className="sm:ml-auto"><RotateCcw/> Back to gate</button>
   </div>
  </div></footer>
 </main>
}
function App(){
 useEffect(()=>{const id=location.hash.slice(1);if(id)document.getElementById(id)?.scrollIntoView({behavior:"instant"})},[])
 const [phase,set]=useState(location.hash?'inside':'gate')
 const [ready,start]=useState(false)
 useEffect(()=>{const id=setTimeout(()=>start(true),300);return ()=>clearTimeout(id)},[])
 useEffect(()=>{
  if(phase!=='opening')return
  const id=setTimeout(()=>set('inside'),matchMedia('(prefers-reduced-motion: reduce)').matches?10:2900)
  return ()=>clearTimeout(id)
 },[phase])
 function reset(){
  history.replaceState(null,'',location.pathname)
  window.scrollTo({top:0,behavior:'instant'})
  set('gate')
 }
 return <div className="bg-black">
  {phase!=='gate'&&<div className={phase==='opening'?'fixed inset-0 overflow-hidden':''} ref={el=>{el?.toggleAttribute('inert',phase==='opening')}}><Portfolio reset={reset}/></div>}
  {phase!=='inside'&&<div className={'relative h-[100svh] overflow-hidden bg-black '+(phase==='opening'?'opening':'')}>
    <Gate ready={ready} menu={false} enter={()=>set('opening')}/>
    <header className="absolute top-0 w-full flex items-center justify-between p-6 md:px-10 text-white"><strong className="text-2xl">NR.</strong><button onClick={()=>set('inside')} className="border border-white/30 rounded-full px-5 py-2 text-sm">Skip intro</button><Flower2 className="hidden md:block"/></header>
  </div>}
 </div>
}
const view = new URLSearchParams(location.search).get('view')
createRoot(document.getElementById('root')!).render(
  view==='education' ? <Education/> : view==='contact' ? <Contact/> : view==='projects' ? <Projects projects={projects} github={github}/> : view==='experience' ? <Experience/> : <App/>
)
