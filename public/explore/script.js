const $=s=>document.querySelector(s)
const view=new URLSearchParams(location.search).get('view')
if(view==='contact') location.replace('/?view=contact')
if(view==='education') location.replace('/?view=education')
const git='https://github.com/nitishrai8931'
const pins=["https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260730_230438_d526b8b6-8a2e-4e3b-9993-3908acae03a7.png", "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260730_230442_140bc25b-b165-4249-904a-f708bff6970e.png", "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260730_230448_825949c9-ccdb-4857-b4a6-e349eccc9010.png"]
const link=(url,label)=>'<a href="'+url+'">'+label+'</a>'
const jump=(y,label)=>'<button data-y="'+y+'">'+label+'</button>'
const title='Skills'
document.title=title+' — Nitish Rai'
$('h1').textContent=title.toUpperCase()
$('.intro p').textContent='I build APIs with Node.js, automate tasks with Python and manage the Linux systems behind them.'
$('.tags').innerHTML=jump(1100,'Linux')+jump(2300,'Backend')+jump(3700,'All skills')
function panel(cls,name,copy,action){
 $(cls).innerHTML='<h2>'+name+'</h2><p>'+copy+'</p>'+action
}
panel('.two','Linux administration','My RHEL practice covers SSH access, SELinux policies, firewall rules, systemd services and LVM storage.',link(git+'/RHCSA','Explore my labs ↗'))
 panel('.three','Backend development','I use Express for REST APIs, PostgreSQL and MongoDB for data, and Python for repetitive tasks.',link('/?view=projects','View my projects ↗'))
const cards=[
 ['Systems','Linux & RHEL','SSH, systemd, SELinux, firewalld, LVM and NFS.',git+'/RHCSA'],
 ['Development','Backend APIs','Node.js, Express, JavaScript and TypeScript.','/?view=projects'],
 ['Automation','Python & Bash','Scripts for repetitive tasks and Linux workflows.','/#skills'],
 ['Data','Databases','PostgreSQL, MongoDB and relational data modelling.','/?view=projects'],
 ['Workflow','Developer tools','Git, GitHub, Postman and VMware.',git]
]
const track=$('.track'),n=cards.length
for(let i=0;i<n;i++){
 const [kind,name,text,url]=cards[i]
 const a=document.createElement('a')
 a.className='card';a.href=url
 a.innerHTML='<small>'+kind+' ↗</small><img alt="" src="'+pins[i%3]+'"><strong>'+name+'</strong><p>'+text+'</p>'
 if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}
 track.insertBefore(a,track.lastElementChild)
}
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(v,min=0,max=1)=>Math.min(max,Math.max(min,v))
const lerp=(a,b,t)=>a+(b-a)*t
const smoothstep=(a,b,s)=>{const x=clamp((s-a)/(b-a));return x*x*(3-2*x)}
function segmentInOut(s,a,b,c,d){
 const enter=smoothstep(a,b,s),exit=smoothstep(c,d,s)
 return {enter,exit,active:enter*(1-exit)}
}
let targetMouseX=0,targetMouseY=0,mouseX=0,mouseY=0,targetScroll=0,smoothScroll=0,initialized=false,rafPending=false
const getScrollDistance=()=>clamp(scrollY,0,3700)
const style=$('.world').style
function tick(){if(!rafPending){rafPending=true;requestAnimationFrame(update)}}
function update(){
 rafPending=false
targetScroll = getScrollDistance();
if (!initialized || reduceMotion.matches) { smoothScroll = targetScroll; initialized = true; }
else { smoothScroll = lerp(smoothScroll, targetScroll, 0.14); }
if (Math.abs(smoothScroll - targetScroll) < 0.08) smoothScroll = targetScroll;
mouseX = lerp(mouseX, targetMouseX, 0.12);
mouseY = lerp(mouseY, targetMouseY, 0.12);
const frame2 = segmentInOut(smoothScroll, 560, 900, 1300, 1620);
const frame3 = segmentInOut(smoothScroll, 1760, 2140, 2540, 2700);
const progress = clamp(smoothScroll / 2700);
const introExit = smoothstep(90, 650, smoothScroll);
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
  style.setProperty('--mx',reduceMotion.matches ? 0 : mouseX)
  style.setProperty('--my',reduceMotion.matches ? 0 : mouseY)
  style.setProperty('--back-opacity',(1 - frame2.active * 0.06))
  style.setProperty('--back-x',`${mouseX * -12}px`)
  style.setProperty('--back-y',`${mouseY * -4}px`)
  style.setProperty('--back-scale',backScale)
  style.setProperty('--four-y',`${10 + progress * 10}vh`)
  style.setProperty('--four-scale',0.78 + progress * 0.16)
  style.setProperty('--bazaar-y',`${20 - progress * 8}vh`)
  style.setProperty('--blur-px',`${blurActive * 14}px`)
  style.setProperty('--back-brightness',1 - blurActive * 0.255)
  style.setProperty('--bazaar-blur-px',`${frame2.active * 14}px`)
  style.setProperty('--shade-opacity',"1")
  style.setProperty('--shade-z',frame2.active > 0.02 ? "2" : "0")
  style.setProperty('--shade-top-alpha',blurActive * 0.465)
  style.setProperty('--shade-mid-alpha',blurActive * 0.42)
  style.setProperty('--shade-bottom-alpha',blurActive * 0.51)
  style.setProperty('--title-y',`${introExit * -210}px`)
  style.setProperty('--title-scale',1 - introExit * 0.08)
  style.setProperty('--title-opacity',1 - introExit)
  style.setProperty('--bridge-x',`calc(-50% + ${mouseX * 18}px)`)
  style.setProperty('--bridge-y',`${mouseY * 8 + sharedHeroY - frame2.exit * 760}px`)
  style.setProperty('--bridge-bottom',`${5 - frame2.enter * 13}vh`)
  style.setProperty('--bridge-width',`${67.2 + frame2.enter * 37.8}vw`)
  style.setProperty('--bridge-scale',1.02 + sharedHeroScale + frame2.exit * 0.46)
  style.setProperty('--split-left-x',`calc(-50% + ${-splitDrift * 46}vw + ${mouseX * 22}px)`)
  style.setProperty('--split-left-y',`${mouseY * 10 + sharedHeroY - splitDrift * 180}px`)
  style.setProperty('--split-left-scale',1 + sharedHeroScale + frame2.enter * 0.74)
  style.setProperty('--split-right-x',`calc(-50% + ${ splitDrift * 46}vw + ${mouseX * 22}px)`)
  style.setProperty('--split-right-y',`${mouseY * 10 + sharedHeroY - splitDrift * 180}px`)
  style.setProperty('--split-right-scale',1 + sharedHeroScale + frame2.enter * 0.74)
  style.setProperty('--frame2-opacity',frame2Opacity)
  style.setProperty('--frame2-x',`calc(-50% + ${mouseX * 10}px)`)
  style.setProperty('--frame2-y',`calc(-50% + ${mouseY * 8 - frame2.exit * 150}px)`)
  style.setProperty('--frame2-scale',1.06 + frame2.enter * 0.08 + frame2.exit * 0.08)
  style.setProperty('--intro-copy-y',`${introExit * 90}px`)
  style.setProperty('--intro-copy-opacity',1 - introExit)
  style.setProperty('--panel2-opacity',panel2Opacity)
  style.setProperty('--panel2-y',`calc(-50% + ${-frame2.exit * 86 + (1 - frame2.enter) * 58}px)`)
  style.setProperty('--panel3-opacity',panel3Opacity)
  style.setProperty('--panel3-y',`calc(-50% + ${-frame3.exit * 86 + (1 - frame3.enter) * 58}px)`)
 $('.intro').inert=introExit>.8
 $('.two').inert=panel2Opacity<.45
 $('.three').inert=panel3Opacity<.45
 track.style.opacity=sightsEnter
 track.inert=sightsEnter<.1
 track.style.clipPath='inset('+Math.max(0,scrollY-3700)+'px -40px 0)'
 $('.next').hidden=smoothScroll>2850
 const chapter=smoothScroll<700?0:smoothScroll<1650?1:smoothScroll<2720?2:3
 const labels=['Scroll to explore ↓','Backend ↓','All skills ↓','All skills ↓']
 if($('.next').textContent!==labels[chapter])$('.next').textContent=labels[chapter]
 $('.next').dataset.y=[1100,2300,3700,3700][chapter]
 if(smoothScroll!==targetScroll||Math.abs(mouseX-targetMouseX)+Math.abs(mouseY-targetMouseY)>.001)tick()
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-y]');if(b)scrollTo({top:+b.dataset.y,behavior:reduceMotion.matches?'instant':'smooth'})})
addEventListener('scroll',tick,{passive:true})
addEventListener('pointermove',e=>{if(reduceMotion.matches)return;targetMouseX=e.clientX/innerWidth-.5;targetMouseY=e.clientY/innerHeight-.5;tick()},{passive:true})
addEventListener('resize',tick)
update()
