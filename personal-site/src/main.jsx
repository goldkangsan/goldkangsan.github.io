import React, {useEffect, useRef, useState} from "react";
import {createRoot} from "react-dom/client";
import {ArrowUpRight, ArrowRight, ArrowUp, Mail, Github, Linkedin,
  Volume2, Eye, MessagesSquare, FileText, X, ChevronRight, ChevronLeft, Pause, Play, Maximize2, Menu} from "lucide-react";
import {brand, contact, images, labs} from "./links.json";
import {work, sopoong} from "./work";
import scholarships from "./scholarships.json";
import "@fontsource-variable/inter-tight";
import conference from "./conference.json";
import "./styles.css";


const route = location.pathname.replace(/\/$/, "");
const study = work.find(item=>route==="/project/"+item.id);
const gallery = route==="/projects";
const onProjects = gallery || Boolean(study);
const name = brand.first;
const nav = {about:"About",research:"Research",projects:"Projects",cv:"CV"};
const idsqDates = "Jan 2024 – Jul 2024";
const experience = [
  ["Seoul National University", "Passenger comfort", <External href={labs.let}>LET Lab</External>, "I help design studies of how visual and auditory cues affect motion sickness while passengers read or use a display. I compare when to present a cue and how to measure discomfort during the ride."],
  [sopoong.company, sopoong.program, <b>{sopoong.role} · {sopoong.dates}</b>,
    "I built a taxonomy of robotics and physical AI technologies to identify startups to invite. I helped review applications and pitches from a pool of 69 teams, then supported the kickoff for the 10 finalists.", "sopoong"],
  ["Korea University", "IDSQ Lab · Undergraduate research intern",
    <External href={labs.idsq}>Interaction Design and Development Lab</External>,
    "I used a driving simulator and symptom questionnaires to study how driving skill, speed and vehicle height relate to motion sickness. For a Samsung Electronics project, I helped run smart TV usability tests and interviews and prepared eye-tracking data for analysis.", "idsq"],
  ["Cal State LA", "Motion sickness in virtual reality", <External href={labs.experience}>Experience Lab</External>, "During my exchange year, I studied how movement in a head-mounted display can affect discomfort."]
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
          <p>We surveyed 30 drivers who had spoken to an AI assistant while driving. We asked what they used it for, when it fell short and what they wished it could do.</p>
          <External href={conference.url}>Ergonomics Society of Korea · Fall Conference <ArrowUpRight size={13}/></External>
        </div>
      </div>
      <div><time dateTime="2026-09">Sep 2026</time><span>Started my master’s at Seoul National University. <span aria-hidden="true">🌱</span></span></div>
      <div><time dateTime="2026-08">Aug 2026</time><span>Graduated from Korea University. <span aria-hidden="true">🎓</span></span></div>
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
      <a className="car-mark" href="#carla" aria-label="See my CARLA driving scenarios" title="Watch the driving study">
        <span aria-hidden="true">🚙</span>
      </a>
    </div>
    <Portrait className="mobile-portrait"/>
    <p>I’m a master’s student in <b>Industrial Engineering</b> at <External href="https://en.snu.ac.kr/" className="institution snu">Seoul National University</External>, where I work in the <External href={labs.let} className="institution let">{brand.lab} Lab</External>. I earned my bachelor’s degree at <a href="#idsq" className="institution ku">Korea University</a>, where I studied motion sickness as an undergraduate research intern at <External href={labs.idsq} className="institution idsq">IDSQ Lab</External>. As a research intern at <span className="institution kaist">KAIST’s</span> <External href={labs.ic} className="institution ic">ICLab</External>, I built <a href="#carla">driving scenarios</a>.</p>
    <p>When you’re reading in the back seat, a sharp turn can catch you by surprise. Can a <Cue icon={Volume2}>sound</Cue> or a <Cue icon={Eye}>visual cue</Cue> help you anticipate the turn and <strong>feel less carsick</strong>? I also study <a href="#news" onClick={()=>setExpanded(true)}>how drivers use <Cue icon={MessagesSquare}>conversational AI</Cue></a> and which tasks they still find difficult.</p>
    <ul className="topics"><li>Automotive HCI</li><li>Motion sickness</li><li>Human factors</li><li>Human–AI interaction</li></ul>
    <p className="extra">I also design maps. Try finding a <a href="./demos/library/index.html">library seat</a> 📚 or checking the schedule for a <a href="./demos/delivery/index.html">food truck</a> 🌮.</p>
    <News expanded={expanded} onExpand={setExpanded}/>
  </section>
}


function Clip({src,alt}){
  const still=useRef(null);
  const animated=useRef(null);
  const [playing,change]=useState(()=>!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  function freeze(){
    const frame=still.current;
    const img=animated.current;
    if(!img?.naturalWidth||!frame)return;
    frame.width=img.naturalWidth;
    frame.height=img.naturalHeight;
    frame.getContext("2d").drawImage(img,0,0);
  }
  return <div className="clip">
    <img src={src} alt={alt} ref={animated} onLoad={freeze} className={playing?"":"paused"}/>
    <canvas aria-hidden="true" ref={still} hidden={playing}/>
    <button type="button" className="motion" aria-label={playing?"Pause simulation":"Play simulation"} onClick={()=>{if(playing)freeze();change(!playing)}}>{playing?<Pause size={13}/>:<Play size={13}/>}</button>
  </div>
}

function Cover({item,figure=0}) {
  const [id,alt]=item.figures[figure];
  const screens={library:["car","car2"],delivery:["map01","map07","map11"]};
  return screens[item.id]
    ? screens[item.id].map(key=><img src={images[key]} key={key} alt="" loading="lazy"/>)
    : <img src={images[id]} alt={alt} loading="lazy"/>;
}

function Thumbnail({item}) {
  const [id,alt]=item.figures[0];
  if(id==="carla")return <Clip src={images[id]} alt={alt}/>;
  return <a href={'#'+item.id} className={'thumb '+item.id} aria-label={"View "+item.title}>
    <Cover item={item}/>
  </a>
}

function Venue({item}) {
  return item.venueUrl
    ? <External href={item.venueUrl}>{item.venue}</External>
    : item.venue;
}

function Work({item}){
  return <article className="entry">
    <Thumbnail item={item}/>
    <div>
      <div className="venue"><Venue item={item}/> <span>·</span> {item.date}</div>
      <h3><a href={"#"+item.id}>{item.title}</a></h3>
      <p>{item.intro}</p>
      <div className="resources"><a className="open-study" href={"#"+item.id}>{item.action || "View project"} <ArrowRight/></a>
        {item.links.length>0&&<External href={item.links[0][1]}>{item.links[0][0]} <ArrowUpRight/></External>}
        {item.example&&<a href={`/project/${item.id}/#example`}>{item.example} <ArrowRight/></a>}
      </div>
    </div>
  </article>
}

function ShuttleExample(){
  const [minimum,setMinimum]=useState(50);
  const riders=6;
  const seats=10;
  const occupancy=riders/seats*100;
  const keep=occupancy>=minimum;
  return <section className="shuttle-example" id="example" aria-labelledby="shuttle-title">
    <h3 id="shuttle-title">Would this shuttle still run?</h3>
    <p>We proposed that coding agents let users test a decision against an example when reviewing the code. Try changing the minimum occupancy below. The numbers are illustrative.</p>
    <div className="shuttle-review">
      <div className="shuttle-route">
        <b>{riders} of {seats} seats filled</b>
        <div className="seat-strip" aria-hidden="true">
          {Array.from({length:seats},(_,i)=><span key={i} className={i<riders?"filled":undefined}/>)}
        </div>
        <small>{occupancy}% occupancy</small>
      </div>
      <div className="shuttle-rule">
        <label htmlFor="minimum-occupancy">Minimum occupancy <b>{minimum}%</b></label>
        <input id="minimum-occupancy" type="range" min="40" max="80" step="10"
          value={minimum} aria-valuetext={minimum+" percent"} onChange={e=>setMinimum(e.target.valueAsNumber)}/>
        <div aria-hidden="true"><span>40%</span><span>80%</span></div>
      </div>
      <p role="status">
        <strong>{keep?"Keep the route.":"Exclude the route."}</strong>{" "}
        {occupancy}% {occupancy===minimum?"meets":keep?"exceeds":"falls below"} the {minimum}% minimum.
      </p>
    </div>
    <p>Compare 60% with 70%. The same six riders keep their route at 60% and lose it at 70%. A coding tool could show this example next to the line that enforces the rule.</p>
  </section>
}

function CaseStudy({item,standalone=false}) {
  const [idx,setIdx]=useState(0);
  const next=(step)=>setIdx(x=>(x+step+item.figures.length)%item.figures.length);
  useEffect(()=>{
    if(item.figures.length<2)return;
    function arrows(e) {
      if(e.key==="ArrowLeft")next(-1);
      if(e.key==="ArrowRight")next(1);
    }
    window.addEventListener("keydown",arrows);
    return ()=>window.removeEventListener("keydown",arrows);
  },[standalone,item]);
  const [key,alt,caption]=item.figures[idx];
  const src=images[key];
  return <div className="case-main">
        {standalone ? <>
          <h1>{item.title}</h1>
          <dl className="study-meta">
            <div><dt>Affiliation</dt><dd><Venue item={item}/></dd></div>
            <div><dt>{item.role?"Role":"Focus"}</dt><dd>{item.role || item.focus}</dd></div>
            <div><dt>Period</dt><dd>{item.period || item.date}</dd></div>
          </dl>
          <p>{item.intro}</p>
        </> : <h2 id="project-title">{item.title}</h2>}
        <p className="question">{item.question}</p>
        <figure>
          <div className={"plate "+item.id}>{src.endsWith(".gif") ? <Clip key={src} src={src} alt={alt}/> : <img src={src} alt={alt}/>}</div>
          <figcaption aria-live="polite">
            {item.figures.length>1&&<div className="controls"><button type="button" onClick={()=>next(-1)} aria-label="Previous figure"><ChevronLeft/></button>{idx+1} / {item.figures.length}<button type="button" onClick={()=>next(1)} aria-label="Next figure"><ChevronRight/></button></div>}
            <span>{caption}</span>
            <External href={src} aria-label="Open full-size figure in a new tab" title="Open full-size figure"><Maximize2 size={16}/></External>
          </figcaption>
        </figure>
        {item.body.map(line=><p key={line}>{line}</p>)}
        {item.id==="ucd"&&<ShuttleExample/>}
        {item.materials&&<section className="project-materials" aria-label="Project materials">
          {item.materials.map(({image,title,alt,caption,credit,source})=>
            <figure key={image}>
              <h3>{title}</h3>
              <External href={images[image]} aria-label={"Open "+title+" in a new tab"}>
                <img src={images[image]} alt={alt} loading="lazy"/>
              </External>
              <figcaption>
                {caption}
                <small>{source ? <External href={source}>{credit}</External> : credit}</small>
              </figcaption>
            </figure>)}
        </section>}
        {item.links.length>0&&<div className="resources">{item.links.map(([s,u])=><External href={u} key={u}>{s}<ArrowUpRight/></External>)}</div>}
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
    {experience.map(([organization,topic,affiliation,detail,anchor])=>{
      const isSopoong = anchor==="sopoong";
      return <details key={organization} id={anchor} open={Boolean(anchor)}>
        <summary>
          <span>{isSopoong?<External href={sopoong.url}>{organization}</External>:organization}
            {anchor==="idsq"&&<><br/>{idsqDates}</>}
          </span>
          <b>{topic}</b><ChevronRight size={16}/></summary>
        <p>{affiliation}{anchor?<br/>:" · "}{detail}
          {isSopoong&&<>{" "}<a href={`/project/${sopoong.id}/`}>View project <ArrowUpRight size={14}/></a></>}
        </p>
      </details>
    })}
  </div>
}

const latest = [...work].sort((a,b)=>parseInt(b.date)-parseInt(a.date));

function ProjectCard({item}) {
  return <article className="project-card">
    <a href={"/project/"+item.id+"/"} target="_blank" rel="noopener" aria-label={item.shortTitle+": "+item.title+" (opens in a new tab)"}>
      <header>
        <h3>{item.shortTitle}</h3>
        <span className="category"># {item.type}</span>
        <span className="year">{item.date}</span>
      </header>
      <div className={"preview "+item.id}>
        <Cover item={item} figure={item.cover ?? 0}/>
      </div>
      <p>{item.intro}</p>
    </a>
  </article>
}

function Projects({preview=false}){
  const [kind,setKind]=useState("All");
  const shown=preview ? latest.filter(x=>x.type!=="Research").slice(0,2)
    : latest.filter(x=>kind==="All"||kind===x.type);
  const Heading=preview?"h2":"h1";
  return <section id="projects" className="gallery">
    <div className="project-head">
      <Heading>Projects</Heading>
      {preview ? <a href="/projects/">All projects <ArrowRight size={16}/></a> :
        <div className="filter" role="group" aria-label="Filter projects">
          {["All",...new Set(work.map(x=>x.type))].map(k=>
            <button key={k} onClick={()=>setKind(k)} aria-pressed={kind===k}>{k}</button>)}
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
    <div className="cv-oral"><strong><time dateTime={conference.date}>Nov 20, 2026</time> · Oral presentation</strong><b>{conference.title}</b><br/>{name} and {conference.coauthor} · <External href={conference.url}>ESK Fall Conference</External> · {conference.city}, {conference.country}</div>
    <dl>
      <div><dt>Sep 2026 – present</dt><dd><b>Seoul National University</b><br/>M.S. student in Industrial Engineering · <External href={labs.let}>{brand.lab} Lab</External></dd></div>
      <div><dt>{sopoong.dates}</dt><dd><b><External href={sopoong.url}>{sopoong.company}</External></b><br/>
        {sopoong.role} · {sopoong.team}<br/>
        I consolidated 1,300+ company records and automated industry classification with the Gemini API.
      </dd></div>
      <div><dt>Jul 2025 – Feb 2026</dt><dd><b>KAIST</b><br/>Undergraduate research intern · <External href={labs.ic}>ICLab</External></dd></div>
      <div><dt>Aug 2024 – May 2025</dt><dd><b>Cal State LA</b><br/>Exchange student · Industrial Technology · <External href={labs.experience}>Experience Lab</External></dd></div>
      <div><dt>{idsqDates}</dt><dd><b>Korea University · <External href={labs.idsq}>IDSQ Lab</External></b><br/>
        Undergraduate research intern · Prof. Sangwon Lee<br/>
        Studied motion sickness in a driving simulator and supported Samsung Electronics’ smart TV usability study.
      </dd></div>
      <div><dt>Mar 2020 – Aug 2026</dt><dd><b>Korea University</b><br/>B.S. in Industrial &amp; Management Engineering</dd></div>
    </dl>
    <h3>Scholarships</h3>
    <dl>
      {scholarships.map(({year,title,issuer,program})=>
        <div key={title}>
          <dt>{year}</dt>
          <dd><b>{title}</b><br/>{issuer}{program&&<> · {program}</>}</dd>
        </div>)}
    </dl>
  </section>
}

function App(){
  const [hash,update]=useState(location.hash);
  const item=work.find(x=>"#"+x.id===hash);
  useEffect(()=>{
    const target=document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({behavior:"instant"});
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
          {work.filter(q=>q.type==="Research").map(o=><Work key={o.id} item={o}/>)}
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
