import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, ArrowUpRight, Download, Mail, Phone, Code2, Sparkles, ChevronDown, ExternalLink, GraduationCap, BriefcaseBusiness, Award, Home, UserRound, Layers3, Route, Send, ArrowRight, MoveUpRight } from 'lucide-react';

const A='/assets/';
const nav=[['Home',Home,'home'],['About',UserRound,'about'],['Skills',Code2,'skills'],['Journey',Route,'journey'],['Projects',Layers3,'projects'],['Achievements',Award,'achievements'],['Contact',Send,'contact']];
const skills=[
 {name:'Python',type:'Programming',level:'Core'},
 {name:'C',type:'Programming',level:'Core'},
 {name:'C++',type:'Programming',level:'Core'},
 {name:'SQL',type:'Database',level:'Core'},
 {name:'MySQL',type:'Database',level:'Core'},
 {name:'HTML',type:'Web',level:'Core'},
 {name:'CSS',type:'Web',level:'Core'},
 {name:'JavaScript',type:'Web',level:'Core'},
 {name:'PHP',type:'Web',level:'Core'}
];
const certificates=[
 {title:'Programming in Java',issuer:'NPTEL · 12-week course',detail:'77% · 4 credits recommended',file:'nptel-java.pdf',kind:'PDF'},
 {title:'Web Development Internship',issuer:'CRUD Academy',detail:'Completed 08 June – 13 July 2026',file:'web-development-internship.pdf',kind:'PDF'},
 {title:'Anna University Sports',issuer:'Anna University Sports Board',detail:'Sports participation certificate',file:'anna-university-sports.png',kind:'IMAGE'},
 {title:'Annual Sports Day',issuer:'Ramco Institute of Technology',detail:'Certificate of merit',file:'annual-sports-day-1.jpeg',kind:'IMAGE'},
 {title:'DATYX’26',issuer:'Event certificate',detail:'Certificate of achievement',file:'datyx-achievement.jpeg',kind:'IMAGE'},
 {title:'DATYX’26',issuer:'Event certificate',detail:'Certificate of participation',file:'datyx-participation.jpeg',kind:'IMAGE'},
 {title:'Scavenger Hunt',issuer:'Participation certificate',detail:'Certificate provided in uploaded collection',file:'scavenger-hunt.pdf',kind:'PDF'}
];
function App(){
 const [loading,setLoading]=useState(true),[active,setActive]=useState('home'),[menu,setMenu]=useState(false),[certIndex,setCertIndex]=useState(0),[theme,setTheme]=useState('light');
 const {scrollYProgress}=useScroll();
 const rotate=useTransform(scrollYProgress,[0,1],[0,360]);
 useEffect(()=>{const t=setTimeout(()=>setLoading(false),1900);return()=>clearTimeout(t)},[]);
 useEffect(()=>{
  const ids=nav.map(n=>n[2]);
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-35% 0px -55% 0px'});
  ids.forEach(id=>{const el=document.getElementById(id);if(el)obs.observe(el)});
  return()=>obs.disconnect();
 },[]);
 const go=id=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)};
 useEffect(()=>{document.documentElement.dataset.theme=theme},[theme]);
 const cert=certificates[certIndex];
 return <>
 <AnimatePresence>{loading&&<motion.div className="loader" initial={{opacity:1}} exit={{opacity:0,transition:{duration:.65}}}>
  <div className="loader-orbit"><span>NPV</span></div><motion.p initial={{y:15,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.4}}>NITHYASRI P. V.</motion.p><small>PORTFOLIO · 2026</small><div className="load-line"><i/></div>
 </motion.div>}</AnimatePresence>
 <div className="grain"/>
 <header className="topbar">
  <button className="brand" onClick={()=>go('home')}><span className="brand-mark">N.</span><span><b>NITHYASRI</b><small>DEVELOPER PORTFOLIO</small></span></button>
  <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
  <nav className={`topnav ${menu?'open':''}`}>{nav.map(([label,Icon,id])=><button key={id} onClick={()=>go(id)} className={active===id?'selected':''}>{label}</button>)}</nav>
  <button className="theme-toggle" onClick={()=>setTheme(theme==='light'?'dark':'light')} aria-label="Toggle dark and light mode">{theme==='light'?'☾':'☀'} <span>{theme==='light'?'DARK':'LIGHT'}</span></button>
 </header>
 <main className="main">
  <section id="home" className="hero section-pad">
   <div className="hero-grid">
    <div className="hero-copy">
     <motion.p className="kicker" initial={{opacity:0,x:-18}} animate={{opacity:1,x:0}} transition={{delay:2}}>HELLO, I'M</motion.p>
     <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{delay:2.08,duration:.8}}>Nithyasri<br/><em>P. V.</em></motion.h1>
     <motion.div className="hero-rule" initial={{scaleX:0}} animate={{scaleX:1}} transition={{delay:2.4,duration:.7}}/>
     <motion.h2 initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:2.45}}>Computer Science & Engineering<br/><span>AI & Machine Learning</span></motion.h2>
     <motion.p className="hero-desc" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2.7}}>Curious about technology, focused on building practical software, and always learning something new.</motion.p>
     <motion.div className="hero-actions" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:2.85}}>
      <a className="btn primary" href={`${A}Nithyasri-Resume.pdf`} download>Download Resume <Download size={16}/></a>
      <button className="btn text-btn" onClick={()=>go('projects')}>Explore my work <ArrowUpRight size={16}/></button>
     </motion.div>
     <div className="hero-meta"><span><b>01</b> STUDENT DEVELOPER</span><span><b>02</b> AI & ML</span></div>
    </div>
    <div className="hero-visual">
     <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
     <motion.div className="portrait-frame" initial={{opacity:0,rotateY:22,rotateX:8,scale:.88}} animate={{opacity:1,rotateY:0,rotateX:0,scale:1}} transition={{delay:2.15,duration:1.1}}>
      <img src={`${A}photos/portrait-outdoor.jpeg`} alt="Nithyasri portrait"/>
      <div className="portrait-caption"><span>CREATIVE MINDSET</span><b>Learning by building.</b></div>
     </motion.div>
     <motion.div className="float-note note-top" animate={{y:[0,-9,0],rotate:[0,2,0]}} transition={{duration:5,repeat:Infinity}}>✳ <span>Code with curiosity</span></motion.div>
     <motion.div className="float-note note-bottom" animate={{y:[0,8,0],rotate:[0,-2,0]}} transition={{duration:4.5,repeat:Infinity}}> <span>AI · WEB · PROBLEM SOLVING</span> ✦</motion.div>
     <div className="round-stamp">BUILD<br/> &nbsp; • LEARN<br/> &nbsp; &nbsp; • GROW</div>
    </div>
   </div>
   <button className="scroll-cue" onClick={()=>go('about')}><span>SCROLL TO DISCOVER</span><ChevronDown size={17}/></button>
  </section>

  <section id="about" className="about section-pad">
   <div className="section-head"><div><span className="eyebrow">02 / A LITTLE ABOUT ME</span><h2>Driven by curiosity.<br/><em>Grounded in learning.</em></h2></div><span className="section-mark">ABOUT<br/>— 02</span></div>
   <div className="about-grid">
    <motion.div className="about-photo" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.7}}>
     <img src={`${A}photos/portrait-purple.jpeg`} alt="Nithyasri portrait"/>
     <div className="photo-tag">A LITTLE MOMENT <span>✳</span></div>
    </motion.div>
    <div className="about-content">
     <span className="mini-label">WHO I AM</span>
     <p className="about-lead">I'm a B.E. Computer Science and Engineering student specializing in <em>Artificial Intelligence and Machine Learning</em> at Ramco Institute of Technology.</p>
     <p className="muted">I enjoy exploring programming and web technologies, and turning ideas into useful, practical software. I’m interested in learning through collaboration, experimentation, and real-world problem solving.</p>
     <div className="about-facts">
      <div><span>01</span><b>Problem solving</b><small>Learning through practice</small></div>
      <div><span>02</span><b>Web development</b><small>Building responsive experiences</small></div>
      <div><span>03</span><b>AI & ML</b><small>Exploring intelligent systems</small></div>
     </div>
     <a className="inline-link" href={`${A}Nithyasri-Resume.pdf`} download>View my resume <ArrowUpRight size={15}/></a>
    </div>
   </div>
  </section>

  <section id="skills" className="skills section-pad">
   <div className="section-head"><div><span className="eyebrow">03 / WHAT I WORK WITH</span><h2>Tools for <em>making things.</em></h2><p className="section-sub">A growing toolkit across programming, databases and the web.</p></div><span className="section-mark">SKILLS<br/>— 03</span></div>
   <div className="skill-intro"><span>SCROLL THROUGH THE TOOLKIT</span><span>09 SKILLS · 03 CATEGORIES</span></div>
   <div className="skill-track">{skills.map((s,i)=><motion.article className="skill-card" key={s.name} initial={{opacity:0,y:40,rotateX:12}} whileInView={{opacity:1,y:0,rotateX:0}} viewport={{once:true,amount:.2}} transition={{delay:(i%3)*.08,duration:.55}}>
    <div className="skill-card-top"><span>0{i+1}</span><span>{s.type}</span></div><div className="skill-icon"><Code2 size={25}/></div><h3>{s.name}</h3><div className="skill-card-bottom"><span>{s.level}</span><span>✳</span></div>
   </motion.article>)}</div>
   <div className="skill-footer"><span>THE TOOLKIT IS ALWAYS EVOLVING.</span><span>MORE TO LEARN <ArrowRight size={14}/></span></div>
  </section>

  <section id="journey" className="journey section-pad">
   <div className="section-head"><div><span className="eyebrow">04 / THE ROAD SO FAR</span><h2>Every step shapes<br/><em>the journey.</em></h2></div><span className="section-mark">JOURNEY<br/>— 04</span></div>
   <div className="timeline">
    <div className="timeline-line"/>
    {[
     {period:'SCHOOL',title:'10th Standard',desc:'An early milestone in my learning journey.',icon:GraduationCap,state:'FOUNDATION'},
     {period:'SCHOOL',title:'12th Standard',desc:'Completed higher secondary education and prepared for engineering.',icon:GraduationCap,state:'NEXT CHAPTER'},
     {period:'COLLEGE',title:'B.E. — Year 1',desc:'Started Computer Science and Engineering with specialization in AI & ML at Ramco Institute of Technology.',icon:BriefcaseBusiness,state:'UNDERGRADUATE'},
     {period:'COLLEGE',title:'B.E. — Year 2',desc:'A new stage to deepen technical skills and build more practical projects.',icon:BriefcaseBusiness,state:'UP NEXT'}
    ].map((t,i)=><motion.div className={`timeline-item ${i%2?'right':''}`} key={t.title} initial={{opacity:0,x:i%2?45:-45}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.3}} transition={{duration:.65}}>
      <div className="timeline-dot">{i+1}</div><article className="timeline-card"><div className="timeline-meta"><span>{t.period}</span><small>{t.state}</small></div><div className="timeline-title"><t.icon size={19}/><h3>{t.title}</h3></div><p>{t.desc}</p></article>
     </motion.div>)}
   </div>
   <p className="timeline-note">A simple timeline of academic milestones. School years and dates can be added when confirmed.</p>
  </section>

  <section id="projects" className="projects section-pad">
   <div className="section-head"><div><span className="eyebrow">05 / SELECTED WORK</span><h2>Ideas into <em>interfaces.</em></h2><p className="section-sub">A project built with collaboration, practical features and web technologies.</p></div><span className="section-mark">WORK<br/>— 05</span></div>
   <motion.article className="project-feature" initial={{opacity:0,y:45}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}}>
    <div className="project-art"><div className="browser-top"><i/><i/><i/><span>AARAL ACADEMY</span></div><div className="academy-screen"><div className="academy-logo">A<span>ARAL</span><small>ACADEMY</small></div><div className="academy-lines"><i/><i/><i/></div><div className="academy-boxes"><b>LEARN</b><b>GROW</b><b>ACHIEVE</b></div></div><div className="art-foot">FULL-STACK WEBSITE / 01</div></div>
    <div className="project-info"><span className="mini-label">FEATURED PROJECT · 01</span><h3>Aaral Academy<br/><em>Website</em></h3><p>Collaboratively developed a full-stack website for AARAL Academy, a TNPSC coaching institute. Built responsive web pages, student and admin login systems, student management, and study-material uploads.</p><div className="tech-list">{['HTML','CSS','JavaScript','PHP','MySQL'].map(x=><span key={x}>{x}</span>)}</div><div className="project-links"><span className="link-placeholder">GitHub repository URL to be added</span><span className="link-placeholder">Live website URL to be added</span></div><div className="project-foot"><span>COLLABORATIVE DEVELOPMENT</span><ArrowUpRight size={18}/></div></div>
   </motion.article>
   <div className="project-note"><Sparkles size={16}/> Have another project? Add it here when its details and links are ready.</div>
  </section>

  <section id="achievements" className="achievements section-pad">
   <div className="section-head"><div><span className="eyebrow">06 / PROUD MOMENTS</span><h2>Small wins. <em>Big motivation.</em></h2><p className="section-sub">Certificates and milestones that reflect learning, participation and dedication.</p></div><span className="section-mark">MILESTONES<br/>— 06</span></div>
   <div className="cert-stage">
    <div className="cert-orbit"><span>LEARN</span><span>GROW</span><span>REPEAT</span></div>
    <button className="cert-arrow prev" onClick={()=>setCertIndex((certIndex-1+certificates.length)%certificates.length)} aria-label="Previous certificate">‹</button>
    <div className="cert-wheel">
     {[-2,-1,0,1,2].map(offset=>{
      const idx=(certIndex+offset+certificates.length)%certificates.length, item=certificates[idx], activeCard=offset===0;
      return <motion.div key={idx} className={`cert-card ${activeCard?'active':''}`} animate={{x:offset*205,scale:activeCard?1:Math.max(.58,1-Math.abs(offset)*.17),rotateY:offset*-22,opacity:Math.abs(offset)>1?.28:.72,zIndex:activeCard?5:3-Math.abs(offset)}} transition={{type:'spring',stiffness:130,damping:20}}>
       <div className="cert-paper">{item.kind==='PDF'?<div className="pdf-preview"><Award size={34}/><span>VERIFIED<br/>DOCUMENT</span><b>{item.title}</b><small>{item.issuer}</small></div>:<img src={`${A}certificates/${item.file}`} alt={item.title}/>}</div>
       {activeCard&&<div className="cert-description"><span>{String(idx+1).padStart(2,'0')} / 0{certificates.length}</span><h3>{item.title}</h3><p>{item.issuer} · {item.detail}</p><a href={`${A}certificates/${item.file}`} target="_blank" rel="noreferrer">Open certificate <ExternalLink size={14}/></a></div>}
      </motion.div>
     })}
    </div>
    <button className="cert-arrow next" onClick={()=>setCertIndex((certIndex+1)%certificates.length)} aria-label="Next certificate">›</button>
   </div>
   <div className="cert-controls"><span>USE THE ARROWS TO ROTATE THE COLLECTION</span><div>{certificates.map((_,i)=><button key={i} className={i===certIndex?'on':''} onClick={()=>setCertIndex(i)} aria-label={`Show certificate ${i+1}`}/>)}</div></div>
   <div className="achievement-strip"><div><Award/><span><b>NPTEL Elite</b><small>Introduction to C++</small></span></div><div><Award/><span><b>NPTEL Elite + Silver</b><small>Introduction to Java</small></span></div><div><Sparkles/><span><b>State-level</b><small>Basketball player</small></span></div></div>
  </section>

  <section id="contact" className="contact section-pad">
   <div className="contact-top"><span className="eyebrow">07 / LET'S CONNECT</span><span className="section-mark">CONTACT<br/>— 07</span></div>
   <h2>Have an idea?<br/><em>Let's talk.</em></h2><p className="contact-lead">I'm always glad to connect, learn and explore meaningful opportunities.</p>
   <div className="contact-grid">
    <a href="mailto:nithyaram1412@gmail.com" className="contact-card"><Mail/><span><small>EMAIL ME</small><b>nithyaram1412@gmail.com</b></span><ArrowUpRight/></a>
    <a href="tel:+919994658581" className="contact-card"><Phone/><span><small>CALL ME</small><b>+91 99946 58581</b></span><ArrowUpRight/></a>
    <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="contact-card"><UserRound/><span><small>LINKEDIN</small><b>Open LinkedIn</b></span><ArrowUpRight/></a>
    <a href="https://github.com/" target="_blank" rel="noreferrer" className="contact-card"><Code2/><span><small>GITHUB</small><b>Open GitHub</b></span><ArrowUpRight/></a>
   </div>
   <div className="contact-bottom"><span>VIRUDHUNAGAR · TAMIL NADU · INDIA</span><a href="#home">BACK TO TOP ↑</a></div>
  </section>
  <footer><span>© 2026 NITHYASRI P. V.</span><span>DESIGNED WITH INTENTION <i>✳</i></span><span>BURGUNDY / BEIGE EDITION</span></footer>
 </main>
 </>;
}
export default App;
