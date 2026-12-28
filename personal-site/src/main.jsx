import React, {useEffect, useRef, useState} from "react";
import CodingWorkspace from "./CodingWorkspace";
import {createRoot} from "react-dom/client";
import {ArrowUpRight, ArrowRight, ArrowUp, ArrowDown, Mail, Github, Linkedin,
  Volume2, Eye, MessagesSquare, FileText, X, ChevronRight, ChevronLeft, Pause, Play, Maximize2, Menu} from "lucide-react";
import {brand, contact, images, posters, labs, labName} from "./links.json";
import {work, sopoong, foDrive} from "./work";
import honors from "./honors.json";
import "@fontsource-variable/inter-tight";
import conference from "./conference.json";
import "./styles.css";


const route = location.pathname.replace(/\/$/, "");
const study = work.find(item=>route==="/project/"+item.id);
const gallery = route==="/projects";
const onProjects = gallery || Boolean(study);
const name = brand.first;
const talk = work.find(item=>item.id==="esk");
const nav = {about:"About",research:"Research",projects:"Projects",cv:"CV"};
const iclabDates = "Jul 2025 – Feb 2026";
const idsqDates = "Jan 2024 – Jul 2024";
const exchangeDates = "Aug 2024 – May 2025";
const motionProject = "UI/UX Development for Motion Sickness Reduction";
const industryPartners = "Hyundai Mobis and Hyundai Motor Company";
const experience = [
  ["Seoul National University", motionProject,
    <><External href={labs.let}>{brand.lab} Lab</External> · Joint project with {industryPartners}<br/><span lang="ko">멀미 저감 UI/UX 개발</span></>,
    "I help prepare the research proposal and design studies on how to reduce motion sickness while passengers use a screen. I compare visual and auditory cues, consider when passengers should receive them and help choose how to measure discomfort.", "snu-motion"],
  [sopoong.company, sopoong.program, <b>{sopoong.role} · {sopoong.dates}</b>,
    "I built a taxonomy of robotics and physical AI technologies to identify startups to invite. I helped review applications and pitches from a pool of 69 teams, then supported the kickoff for the 10 finalists.", "sopoong", sopoong.id],
  ["KAIST", "ICLab · Undergraduate research intern",
    <><External href={labs.ic}>{labName}</External> · Prof. Uichin Lee</>,
    "I built four driving scenarios in CARLA for a pilot study comparing how drivers responded to the same traffic events when sober and after drinking alcohol. I defined how to measure lane deviation and how long it took drivers to brake when a motorcycle stopped at a crosswalk.", "iclab", "carla"],
  ["Korea University", "IDSQ Lab · Undergraduate research intern",
    <><External href={labs.idsq}>Interaction Design and Development Lab</External> · Prof. Sangwon Lee</>,
    "I used a driving simulator and symptom questionnaires to study how driving skill, speed and vehicle height relate to motion sickness. For a Samsung Electronics project, I helped run smart TV usability tests and interviews and prepared eye-tracking data for analysis.", "idsq"],
  ["Cal State LA", "Undergraduate research intern · VR motion sickness",
    <><External href={labs.experience}>Experience Lab</External> · Prof. David Krum</>,
    <>I studied how virtual movement relates to motion sickness in a <a href="/project/mars/">VR simulation of Mars exploration</a>.<br/>
      In the <External href={labs.journalClub}>HCI Journal Club</External>, I met with faculty and students every other week to discuss papers, including CHI Best Papers. We looked at how researchers designed experiments and measured motion sickness in VR.</>, "cal-state-la"]
];
const socials = [["Email", Mail, contact.email],["GitHub", Github,contact.github],["LinkedIn", Linkedin,contact.linkedin],["CV", FileText,contact.cv]];

function External({href, children, ...rest}) {
  return <a href={href} {...(href.startsWith("mailto:") ? {} : {target:"_blank",rel:"noreferrer"})} {...rest}>{children}</a>;
}

function SocialLinks() {
  return <div className="social">{socials.map(([label,Icon,href]) =>
    <External href={href} key={label} title={label} aria-label={label === "CV" ? "CV (PDF)" : label}><Icon size={17} strokeWidth={1.65} /><span>{label}</span></External>
  )}</div>
}

function Sidebar(){
  const [active,setActive]=useState("about");
  useEffect(()=>{
    if(onProjects) return;
    let frame;
    const locate=()=>{
      const line=Math.min(200,window.innerHeight*.32);
      const section=Object.keys(nav).filter(id=>document.getElementById(id).getBoundingClientRect().top <= line).pop();
      setActive(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight-4 ? "cv" : section || "about");
    };
    const queue=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(locate)};
    locate();
    window.addEventListener("scroll",queue,{passive:true});
    window.addEventListener("resize",queue);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue)};
  },[]);
  const [menu,toggle]=useState(false);
  const toggleButton=useRef(null);
  useEffect(()=>{
    if(!menu)return;
    function escape(event){
      if(event.key==='Escape'){toggle(false);toggleButton.current?.focus()}
    }
    function outside(evt){if(!evt.target.closest("aside"))toggle(false)}
    document.addEventListener('keydown',escape);
    document.addEventListener('pointerdown',outside);
    window.addEventListener('hashchange',outsideHash);
    function outsideHash(){toggle(false)}
    return ()=>{
      document.removeEventListener('keydown',escape);
      document.removeEventListener('pointerdown',outside);
      window.removeEventListener('hashchange',outsideHash);
    };
  },[menu])
  return <aside>
    <div className="identity">
      <a href="/#about" className="name" onClick={()=>toggle(false)}>{name}</a>
      <Portrait className="desk-portrait"/>
    </div>
    <button className="menu-trigger" aria-expanded={menu} aria-controls="sections" onClick={()=>toggle(!menu)}
      ref={toggleButton} aria-label={menu?"Close menu":"Open menu"}>
      {menu?<X size={20}/>:<Menu size={20}/>}
    </button>
    <nav id="sections" aria-label="Sections" className={menu?"expanded":""}>
      {Object.entries(nav).map(([id,label])=><a key={id} href={id==="projects"?"/projects/":"/#"+id} onClick={()=>toggle(false)} aria-current={id===(onProjects?"projects":active)?"location":undefined}>{label}</a>)}
    </nav>
    <div className="sidefoot"><SocialLinks/><small>© 2026 {name}</small></div>
  </aside>
}

function Portrait({className}) {
  function framePhoto(event) {
    const frame = event.currentTarget;
    const box = frame.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    frame.style.setProperty("--pan-x", (x - .5) * 6 + "%");
    frame.style.setProperty("--pan-y", (y - .5) * 6 + "%");
    frame.dataset.framing = "true";
  }

  function resetPhoto(event) {
    delete event.currentTarget.dataset.framing;
  }

  return <div className={"campus-portrait "+className}
    onPointerEnter={framePhoto} onPointerMove={framePhoto}
    onPointerLeave={resetPhoto} onPointerCancel={resetPhoto}
    onPointerUp={event=>{if(event.pointerType!=="mouse")resetPhoto(event)}}>
    <img src={images.profile} alt={name} width="850" height="1020" draggable={false}/>
  </div>
}

function News({expanded,onExpand}) {
  return <div className="news" id="news" role="region" aria-label="Recent news">
    <button type="button" className="latest" title={expanded?"Collapse news":"More news"} aria-expanded={expanded}
      aria-controls="past-news" onClick={()=>onExpand(!expanded)}>
      <time dateTime={conference.date}>Nov 2026</time>
      <span>I presented our study on how drivers use conversational AI at the <strong>ESK Fall Conference</strong> in {conference.city}. <span aria-hidden="true">🎤</span></span>
      <ChevronRight size={16} aria-hidden="true"/>
    </button>
    <div id="past-news" hidden={!expanded}>
      <div className="event-details">
        <time dateTime={conference.date}>Nov 20</time>
        <div>
          <b>{conference.title}</b>
          <div lang="ko">{conference.korean}</div>
          <p>{name} and {conference.coauthor} · Oral presentation · Session {conference.session}</p>
          <p>{talk.intro}</p>
          <a href="/project/esk/">Study figures and tables <ArrowRight size={13}/></a>
          <External href={conference.url}>Ergonomics Society of Korea · Fall Conference <ArrowUpRight size={13}/></External>
        </div>
      </div>
      <div><time dateTime="2026-11-06">Nov 6</time><span>Our team shared a <a href={`/project/${foDrive.id}/`}>poster on vehicle feature subscriptions</a> at SNU’s BK21 Creative Day.</span></div>
      <div><time dateTime="2026-09">Sep 2026</time><span>Started my master’s at Seoul National University. <span aria-hidden="true">🌱</span></span></div>
      <div><time dateTime="2026-08">Aug 2026</time><span>Graduated with Great Honors from Korea University. <span aria-hidden="true">🎓</span></span></div>
      <div><time dateTime="2026-02">Feb 2026</time><span>Completed my research internship at KAIST <External href={labs.ic}>ICLab</External>. <span aria-hidden="true">🚗</span></span></div>
      <div><time dateTime="2023-08">Aug 2023</time><span>Our team received an Excellence Award at <a href="#field">FIELD CAMP</a>. <span aria-hidden="true">🏆</span></span></div>
    </div>
  </div>
}

function Cue({icon:Icon, children}){
  return <span className="cue"><Icon aria-hidden="true" strokeWidth={1.6}/>{children}</span>;
}

function Intro(){
  const [expanded, setExpanded]=useState(location.hash==="#news");
  useEffect(()=>{
    const reveal=()=>{if(location.hash==="#news")setExpanded(true)};
    window.addEventListener("hashchange",reveal);
    return ()=>window.removeEventListener("hashchange",reveal);
  },[]);
  return <section id="about" tabIndex={-1}>
    <div className="greeting">
      <h1>Hi, I’m {name.split(" ")[0]} <span lang="ko">금강산</span>. <em>I study motion sickness and voice interaction in cars.</em></h1>
      <a className="car-mark" href="/project/carla/" aria-label="Watch the CARLA driving simulation">
        <svg viewBox="0 0 84 56" fill="none" aria-hidden="true">
          <path d="M17 56V38Q17 15 40 15H84" stroke="var(--wash)" strokeWidth="24"/>
          <path d="M17 56V38Q17 15 40 15H84" stroke="#a8bad0" strokeWidth="1.5" strokeDasharray="5 4"/>
          <path className="turn-cue" d="m60 10 5 5-5 5m9-10 5 5-5 5" stroke="#117672" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <g className="turn-car">
            <rect x="-6" y="-10" width="12" height="20" rx="4" fill="currentColor"/>
            <path d="M-4-4Q0-6 4-4L3-1H-3ZM-3 4H3L4 6H-4Z" fill="#d9eafb"/>
          </g>
        </svg>
      </a>
    </div>
    <Portrait className="mobile-portrait"/>
    <p>I’m a master’s student in <b>Industrial Engineering</b> at <External href="https://en.snu.ac.kr/" className="institution snu">Seoul National University</External>, where I work in the <External href={labs.let} className="institution let">{brand.lab} Lab</External>. As an undergraduate, I studied motion sickness at <a href="#idsq" className="institution ku">Korea University</a>’s <External href={labs.idsq} className="institution idsq">IDSQ Lab</External> and built <a href="#carla">driving scenarios</a> at <a href="#iclab" className="institution kaist">KAIST</a>’s <External href={labs.ic} className="institution ic">ICLab</External>.</p>
    <p>When you’re reading in the back seat, a sharp turn can catch you by surprise. Can a <Cue icon={Volume2}>sound</Cue> or a <Cue icon={Eye}>visual cue</Cue> help you anticipate the turn and <strong>feel less carsick</strong>? I also study <a href="/project/esk/">how drivers use <Cue icon={MessagesSquare}>conversational AI</Cue></a> and which tasks they still find difficult.</p>
    <div className="quick-links">
      <a href="#research">Selected research <ArrowDown size={15}/></a>
      <External href={contact.cv}><FileText size={15}/> CV (PDF)</External>
    </div>
    <ul className="topics"><li>Automotive HCI</li><li>Motion sickness</li><li>Human factors</li><li>Human–AI interaction</li></ul>
    <p className="extra">I also design maps. Try finding a <a href="./demos/library/index.html">library seat</a> 📚 or checking the schedule for a <a href="./demos/delivery/index.html">food truck</a> 🌮.</p>
    <News expanded={expanded} onExpand={setExpanded}/>
  </section>
}


function Clip({id,alt}){
  const player=useRef(null);
  const [playing,change]=useState(false);
  const autoPlay=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function toggle(){
    const video=player.current;
    if(video.paused) video.play().catch(()=>change(false));
    else video.pause();
  }
  return <div className="clip">
    <video src={images[id]} poster={posters[id]} aria-label={alt} ref={player} autoPlay={autoPlay} muted loop playsInline preload="metadata"
      onPlay={()=>change(true)} onPause={()=>change(false)}/>
    <button type="button" className="motion" aria-label={playing?"Pause simulation":"Play simulation"} onClick={toggle}>{playing?<Pause size={13}/>:<Play size={13}/>}</button>
  </div>
}

function requestCount(requests){
  return requests.reduce((sum,[,count])=>sum+count,0);
}

function RequestChart({requests}) {
  const total=requestCount(requests);
  const largest=Math.max(...requests.map(([,n])=>n));
  return <div className="request-chart">
    <strong>{total} voice requests</strong>
    {requests.map(([task,count])=>
      <div key={task}>
        <span>{task}</span>
        <span aria-hidden="true" style={{width:count/largest*100+"%"}}/>
        <b>{count}</b>
      </div>
    )}
  </div>
}

function Cover({item,figure=0}) {
  const [id,alt]=item.figures[figure];
  if(item.requests)return <RequestChart requests={item.requests}/>;
  if(item.id===foDrive.id)return <span className="poster-flow">
    <img src={images[id]} alt="Poster detail showing the four steps in the recommendation process." loading="lazy"/>
  </span>;
  const screens={library:["car","car2"],delivery:["map01","map07","map11"]};
  return screens[item.id]
    ? screens[item.id].map((key,i)=><img src={images[key]} key={key} alt={i===0?alt:""} loading="lazy"/>)
    : <img src={posters[id] ?? images[id]} alt={alt} loading="lazy"/>;
}

function Thumbnail({item,href}) {
  const [id,alt]=item.figures[0];
  if(images[id].endsWith(".mp4"))return <Clip id={id} alt={alt}/>;
  return <a href={href} className={'thumb '+item.id} aria-label={"View "+item.title}>
    <Cover item={item}/>
  </a>
}

function Venue({item}) {
  return item.venueUrl
    ? <External href={item.venueUrl}>{item.venue}</External>
    : item.venue;
}

function Byline({authors}){
  return <p className="byline">{authors.map((author,idx)=>
    <React.Fragment key={author}>{idx>0&&", "}{author===name?<strong>{author}</strong>:author}</React.Fragment>
  )}</p>
}

function Work({item}){
  const href=`/project/${item.id}/`;
  return <article className="entry">
    <Thumbnail item={item} href={href}/>
    <div>
      <div className="venue"><Venue item={item}/> <span>·</span> {item.date}</div>
      <h3><a href={href}>{item.title}</a></h3>
      {item.authors&&<Byline authors={item.authors}/>}
      <p>{item.highlight || item.intro}</p>
      <div className="resources"><a className="open-study" href={href}>{item.action || "View project"} <ArrowRight/></a>
        {item.links.slice(0,1).map(([label,url])=>
          <External href={url} key={url}>{label} <ArrowUpRight/></External>)}
        {item.example&&<a href={`/project/${item.id}/#example`}>{item.example} <ArrowRight/></a>}
      </div>
    </div>
  </article>
}

function CaseStudy({item,standalone=false}) {
  const [idx,setIdx]=useState(0);
  const next=(step)=>setIdx(x=>(x+step+item.figures.length)%item.figures.length);
  useEffect(()=>{
    if(item.figures.length<2)return;
    function arrows(e) {
      if(e.target instanceof HTMLInputElement)return;
      if(e.key==="ArrowLeft")next(-1);
      if(e.key==="ArrowRight")next(1);
    }
    window.addEventListener("keydown",arrows);
    return ()=>window.removeEventListener("keydown",arrows);
  },[standalone,item]);
  const [key,alt,caption]=item.figures[idx];
  const src=images[key];
  const resources=item.links.map(([label,url])=>
    <External href={url} key={url}>{label}<ArrowUpRight/></External>);
  return <div className="case-main">
        {standalone ? <>
          <h1>{item.title}</h1>
          {item.korean&&<p className="original-title" lang="ko">{item.korean}</p>}
        </> : <h2 id="project-title">{item.title}</h2>}
        {item.authors&&<Byline authors={item.authors}/>}
        {item.method&&<p className="study-event">
          <Venue item={item}/>{item.format&&<> · {item.format} · {item.period}</>}
        </p>}
        <dl className="study-meta">
          {item.method
            ? <div><dt>Method</dt><dd>{item.method}</dd></div>
            : <div><dt>{item.id===foDrive.id?"Venue":"Affiliation"}</dt><dd><Venue item={item}/></dd></div>}
          <div><dt>{item.teamRole?"Team role":"My role"}</dt><dd>{item.teamRole || item.role}</dd></div>
          <div><dt>{item.requests?"Requests":"Period"}</dt><dd>{item.requests?requestCount(item.requests):item.period || item.date}</dd></div>
        </dl>
        <p>{item.lead || item.intro}</p>
        <p className="question">{item.question}</p>
        {resources.length>0&&<div className="resources">{resources}</div>}
        <figure>
          <div className={"plate "+item.id}>{src.endsWith(".mp4") ? <Clip key={src} id={key} alt={alt}/> : <img src={src} alt={alt}/>}</div>
          <figcaption aria-live="polite">
            {item.figures.length>1&&<div className="controls"><button type="button" onClick={()=>next(-1)} aria-label="Previous figure"><ChevronLeft/></button>{idx+1} / {item.figures.length}<button type="button" onClick={()=>next(1)} aria-label="Next figure"><ChevronRight/></button></div>}
            <span>{caption}</span>
            <External href={src} aria-label="Open full-size figure in a new tab" title="Open full-size figure"><Maximize2 size={16}/></External>
          </figcaption>
        </figure>
        {item.id==="ucd"&&<CodingWorkspace/>}
        {item.body.map(line=><p key={line}>{line}</p>)}
        {item.materials&&<section className={"project-materials "+item.id} aria-label="Project materials">
          {item.materials.map(({image,original,title,alt,caption,credit,source})=>
            <figure key={image}>
              <h3>{title}</h3>
              <External href={images[original ?? image]} aria-label={"Open "+title+" in a new tab"}>
                <img src={images[image]} alt={alt} loading="lazy"/>
              </External>
              <figcaption>
                {caption}
                {credit&&<small>{source ? <External href={source}>{credit}</External> : credit}</small>}
              </figcaption>
            </figure>)}
        </section>}

  </div>
}

function Detail({item,close}) {
  const dialog=useRef(null);
  useEffect(()=>{
    const el=dialog.current;
    el.showModal();
    return ()=>el.close();
  },[]);
  return <dialog ref={dialog} aria-labelledby="project-title" onCancel={ev=>{ev.preventDefault();close()}}
    onClick={e=>{if(e.target===dialog.current)close()}}>
    <div className="case">
      <div className="toolbar"><span><Venue item={item}/> · {item.date}</span><button aria-label="Close project" onClick={close}><X size={21}/></button></div>
      <CaseStudy item={item}/>
    </div>
  </dialog>
}

function Experience(){
  return <div className="experience"><h3>Lab &amp; industry work</h3>
    {experience.map(([organization,topic,affiliation,detail,anchor,projectId])=>{
      const isSopoong = anchor==="sopoong";
      return <details key={organization} id={anchor} open={Boolean(anchor)}>
        <summary>
          <span>{isSopoong?<External href={sopoong.url}>{organization}</External>:organization}
            {anchor==="iclab"&&<><br/>{iclabDates}</>}
            {anchor==="idsq"&&<><br/>{idsqDates}</>}
            {anchor==="cal-state-la"&&<><br/>{exchangeDates}</>}
          </span>
          <b>{topic}</b><ChevronRight size={16}/></summary>
        <p>{affiliation}{anchor?<br/>:" · "}{detail}
          {projectId&&<>{" "}<a href={`/project/${projectId}/`}>View project <ArrowUpRight size={14}/></a></>}
        </p>
      </details>
    })}
  </div>
}

const pickProject=id=>work.find(item=>item.id===id);
const featuredResearch = ["esk", "carla", "ucd"].map(pickProject);
const featuredProjects = ["library", "wrtn"].map(pickProject);

const orderedProjects = [...work].sort((a,b)=>{
  const researchFirst = Number(b.type==="Research") - Number(a.type==="Research");
  return researchFirst || parseInt(b.date)-parseInt(a.date);
});

function ProjectCard({item}) {
  const preview=useRef(null);
  function playPreview(){
    if(preview.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      preview.current.play().catch(()=>{});
    }
  }
  function stopPreview(){
    if(!preview.current)return;
    preview.current.pause();
    preview.current.currentTime=0;
  }
  function rememberPosition(e){
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    history.replaceState({...history.state,projectScroll:window.scrollY},"");
  }
  return <article className="project-card">
    <a href={"/project/"+item.id+"/"} onClick={rememberPosition}
      onMouseEnter={playPreview} onMouseLeave={stopPreview} onFocus={playPreview} onBlur={stopPreview}
      aria-label={item.shortTitle+": "+item.title}>
      <header>
        <h3>{item.shortTitle}</h3>
        <span className="category"># {item.type}</span>
        <span className="year">{item.date}</span>
      </header>
      <div className={"preview "+item.id}>
        {item.id==="carla"
          ? <video ref={preview} muted playsInline preload="none" poster={posters.carla} src={images.carla} aria-label={item.figures[0][1]}/>
          : <Cover item={item} figure={item.cover ?? 0}/>}
      </div>
      <p>{item.intro}</p>
    </a>
  </article>
}

function Projects({preview=false}){
  const [kind,setKind]=useState(()=>history.state?.projectFilter ?? "All");
  function selectKind(value){
    history.replaceState({...history.state,projectFilter:value},"");
    setKind(value);
  }
  const shown=preview ? featuredProjects
    : orderedProjects.filter(x=>kind==="All"||kind===x.type);
  const Heading=preview?"h2":"h1";
  return <section id="projects" className="gallery">
    <div className="project-head">
      <Heading>Projects</Heading>
      {preview ? <a href="/projects/">All projects <ArrowRight size={16}/></a> :
        <div className="filter" role="group" aria-label="Filter projects">
          {["All",...new Set(orderedProjects.map(x=>x.type))].map(k=>
            <button key={k} onClick={()=>selectKind(k)} aria-pressed={kind===k}>{k}</button>)}
        </div>}
    </div>
    <div className="project-grid" aria-live="polite">
      {shown.map(x=><ProjectCard key={x.id} item={x}/>)}
    </div>
  </section>
}

function CV(){
  return <section id="cv"><div className="project-head"><h2>Curriculum vitae</h2>
    <External className="cvfile" href={contact.cv}><FileText size={16}/> CV (PDF) <ArrowUpRight size={15}/></External></div>
    <div className="cv-presentation">
      <strong><time dateTime={conference.date}>Nov 20, 2026</time> · Oral presentation</strong>
      <b><a href="/project/esk/">{conference.title}</a></b><br/>
      {name} and {conference.coauthor}<span className="cv-venue">{conference.city}, {conference.country}</span>
      <External className="cv-resource" href={conference.url}>ESK Fall Conference <ArrowUpRight size={13}/></External>
    </div>
    <div className="cv-presentation"><strong><time dateTime="2026-11-06">{foDrive.period}</time> · Team poster</strong>
      <b><a href={`/project/${foDrive.id}/`}>{foDrive.title}</a></b><br/>
      Team FoDrive<span className="cv-venue">{foDrive.venue}</span>
      <External className="cv-resource" href="/work/fodrive.pdf"><FileText size={13}/> Poster (PDF)</External>
    </div>
    <dl>
      <div><dt>Sep 2026 – present</dt><dd><b>Seoul National University</b><br/>M.S. student in Industrial Engineering · <External href={labs.let}>{brand.lab} Lab</External><br/>
        <a href="#snu-motion">{motionProject}</a> · {industryPartners}
      </dd></div>
      <div><dt>{sopoong.dates}</dt><dd><b><External href={sopoong.url}>{sopoong.company}</External></b><br/>
        {sopoong.role} · {sopoong.team}<br/>
        I consolidated 1,300+ company records and automated industry classification with the Gemini API.
      </dd></div>
      <div><dt>{iclabDates}</dt><dd><b>KAIST · <External href={labs.ic}>ICLab</External></b><br/>
        Undergraduate research intern · Prof. Uichin Lee<br/>
        I built <a href="/project/carla/">four CARLA driving scenarios</a> to study how alcohol affects driving. I defined measures of lane deviation and braking response time.<br/>
        I prototyped a tablet interface that asks drivers questions at specific points on a route. The experimenter chooses a follow-up based on each answer.
      </dd></div>
      <div><dt>{exchangeDates}</dt><dd><b>Cal State LA</b><br/>
        Exchange student · Industrial Technology<br/>
        Undergraduate research intern · <External href={labs.experience}>Experience Lab</External> · Prof. David Krum<br/>
        Studied motion sickness during a <a href="/project/mars/">VR simulation of Mars exploration</a>.<br/>
        Discussed CHI Best Papers with faculty and students in the <External href={labs.journalClub}>HCI Journal Club</External>.
      </dd></div>
      <div><dt>{idsqDates}</dt><dd><b>Korea University · <External href={labs.idsq}>IDSQ Lab</External></b><br/>
        Undergraduate research intern · Prof. Sangwon Lee<br/>
        Studied motion sickness in a driving simulator and supported Samsung Electronics’ smart TV usability study.
      </dd></div>
      <div><dt>Mar 2020 – Aug 2026</dt><dd><b>Korea University</b><br/>B.S. in Industrial &amp; Management Engineering<br/><em>Graduated with Great Honors</em></dd></div>
    </dl>
    <h3>Awards &amp; Scholarships</h3>
    <dl>
      {honors.map(({date,title,issuer,program,project})=>
        <div key={title}>
          <dt>{date}</dt>
          <dd>
            <b>{project ? <a href={`/project/${project}/`}>{title}</a> : title}</b><br/>
            {issuer} {program && <>· {program}</>}
          </dd>
        </div>)}
    </dl>
  </section>
}

function App(){
  const [hash,update]=useState(location.hash);
  const item=work.find(x=>"#"+x.id===hash);
  useEffect(()=>{
    const y=history.state?.projectScroll;
    if(y!=null && performance.getEntriesByType("navigation")[0]?.type==="back_forward"){
      window.scrollTo({top:y,behavior:"instant"});
    }else{
      document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"});
    }
    if(onProjects)return;
    const changed=()=>update(location.hash);
    window.addEventListener("hashchange",changed);
    return ()=>window.removeEventListener("hashchange",changed);
  },[]);
  useEffect(()=>{if(!onProjects)document.title=item?item.title+" · "+name:name+" · Automotive HCI";},[item]);
  function close(){
    history.replaceState(null,"",location.pathname+location.search);
    update("");
  }
  return <>
    <a className="skip" href={location.pathname+"#content"}>Skip to content</a>
    <Sidebar/>
    <main id="content">
      {study ? <article className={"case study "+study.id}>
        <a className="back-gallery" href="/projects/"><ArrowRight size={15}/> Projects</a>
        <CaseStudy item={study} standalone/>
      </article> : gallery ? <Projects/> : <>
        <Intro/>
        <section id="research"><h2>Selected research</h2>
          {featuredResearch.map(o=><Work key={o.id} item={o}/>)}
          <Experience/>
        </section>
        <Projects preview/>
        <CV/>
        <footer><div><h2>Get in touch</h2><SocialLinks/></div><a className="top" href="#about">Back to top <ArrowUp size={15}/></a></footer>
      </>}
    </main>
    {!onProjects&&item&&<Detail item={item} key={item.id} close={close}/>}
  </>
}

createRoot(document.getElementById("root")).render(<App/>);
