import React, {useEffect, useRef, useState} from "react";
import {createRoot} from "react-dom/client";
import {ArrowUpRight, ArrowRight, ArrowUp, Mail, Github, Linkedin,
  FileText, X, ChevronRight, ChevronLeft, Pause, Play, Maximize2} from "lucide-react";
import {brand, contact, images, labName, study} from "./links.json";
import {work} from "./work";
import "./styles.css";

const name = brand.first;
const nav = {about:"About",research:"Research",projects:"Projects",cv:"CV"};
const methods = [
  ["Seoul National University", "Passenger comfort", "I help design studies of how visual and auditory cues affect motion sickness while passengers read or use a display. I compare when to present a cue and how to measure discomfort during the ride."],
  ["Korea University", "Smart TV usability", "I supported task-based usability tests and interviews, summarized where people struggled with the remote, and preprocessed eye-tracking records for comparison across tasks."],
  ["Cal State LA", "Motion sickness in virtual reality", "During my exchange year, I studied how movement in a head-mounted display affects discomfort. I compared ways of moving through a simulated environment."]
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
  return <aside>
    <div className="identity">
      <a href="#about" className="name">{name}</a>
      <img className="portrait" src={images.profile} width="700" height="900" alt={name}/>
      <div className="affiliation">M.S. student · Industrial Engineering<br/>Seoul National University</div>
    </div>
    <nav aria-label="Sections">
      {Object.entries(nav).map(([id,label])=><a key={id} href={'#'+id} aria-current={id===active?"location":undefined}>{label}</a>)}
    </nav>
    <div className="sidefoot"><SocialLinks/><small>© 2026 {name}</small></div>
  </aside>
}

function Intro(){
  return <section id="about">
    <img className="mobile-photo" src={images.profile} width="700" height="900" alt={name}/>
    <h1>Hi, I’m {name.split(" ")[0]}. <span lang="ko">금강산</span><br/><em>I study how people respond to motion in vehicles.</em></h1>
    <p>I’m an M.S. student in Industrial Engineering at <strong>Seoul National University</strong>. In the <strong>{brand.lab} Lab</strong>, I study how visual and auditory cues can help passengers anticipate a turn or a sudden stop while looking at a screen.</p>
    <p>Before joining SNU, I built <a href="#carla">driving scenarios at KAIST</a> and studied <a href="#library">interface usability at Korea University</a>, where I received my B.S. in Industrial &amp; Management Engineering.</p>
    <ul className="topics"><li>Automotive HCI</li><li>Motion sickness</li><li>Human factors</li></ul>
    <details className="news">
      <summary><time>Sep 2026</time><span>Started my master’s at Seoul National University.</span><ChevronRight size={16}/></summary>
      <div><time>Aug 2026</time><span>Graduated from Korea University.</span></div>
      <div><time>Feb 2026</time><span>Completed my research internship at KAIST ICLab.</span></div>
      <div><time>Aug 2023</time><span>Our team received an Excellence Award at <a href="#field">FIELD CAMP</a>.</span></div>
    </details>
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

function Thumbnail({item}) {
  const [id,alt]=item.figures[0];
  if(id==="carla")return <Clip src={images[id]} alt={alt}/>;
  return <a href={'#'+item.id} className={'thumb '+item.id} aria-label={"View "+item.title}>
    {item.id==="library" ? ["car","car2"].map(key=><img src={images[key]} key={key} alt=""/>) :
     item.id==="delivery" ? ["map01","map07","map11"].map(key=><img src={images[key]} key={key} alt="" loading="lazy"/>) :
    <img src={images[id]} alt={alt} loading={item.id==="library"?"eager":"lazy"}/>}
  </a>
}
function Work({item}){
  return <article className="entry">
    <Thumbnail item={item}/>
    <div>
      <div className="venue">{item.venue} <span>·</span> {item.date}</div>
      <h3><a href={"#"+item.id}>{item.title}</a></h3>
      <p>{item.intro}</p>
      <div className="resources"><a className="open-study" href={"#"+item.id}>{item.action || "View project"} <ArrowRight/></a>
        <External href={item.links[0][1]}>{item.links[0][0]} <ArrowUpRight/></External>
      </div>
    </div>
  </article>
}

function Detail({item,close}) {
  const dialog=useRef(null);
  const [idx,setIdx]=useState(0);
  const next=(step)=>setIdx(x=>(x+step+item.figures.length)%item.figures.length);
  useEffect(()=>{
    const el=dialog.current;
    el.showModal();
    return ()=>el.close();
  },[]);
  const [key,alt,caption]=item.figures[idx];
  const src=images[key];
  return <dialog ref={dialog} aria-labelledby="project-title" onCancel={ev=>{ev.preventDefault();close()}}
    onKeyDown={e=>{if(e.key==="ArrowLeft")next(-1);if(e.key==="ArrowRight")next(1)}}
    onClick={e=>{if(e.target===dialog.current)close()}}>
    <div className="case">
      <div className="toolbar"><span>{item.venue} · {item.date}</span><button aria-label="Close project" onClick={close}><X size={21}/></button></div>
      <div className="case-main">
        <h2 id="project-title">{item.title}</h2>
        <p className="question">{item.question}</p>
        <figure>
          <div className="plate">{src.endsWith(".gif") ? <Clip key={src} src={src} alt={alt}/> : <img src={src} alt={alt}/>}</div>
          <figcaption aria-live="polite">
            {item.figures.length>1&&<div className="controls"><button type="button" onClick={()=>next(-1)} aria-label="Previous figure"><ChevronLeft/></button>{idx+1} / {item.figures.length}<button type="button" onClick={()=>next(1)} aria-label="Next figure"><ChevronRight/></button></div>}
            <span>{caption}</span>
            <External href={src} aria-label="Open full-size figure in a new tab" title="Open full-size figure"><Maximize2 size={16}/></External>
          </figcaption>
        </figure>
        {item.body.map(line=><p key={line}>{line}</p>)}
        <div className="resources">{item.links.map(([s,u])=><External href={u} key={u}>{s}<ArrowUpRight/></External>)}</div>
      </div>
    </div>
  </dialog>
}

function Experience(){
  return <div className="experience"><h3>Lab &amp; industry work</h3>
    {methods.map(([lab,topic,detail])=><details key={lab}><summary><span>{lab}</span><b>{topic}</b><ChevronRight size={16}/></summary><p>{detail}</p></details>)}
  </div>
}

function Projects(){
  const [kind,setKind]=useState("All");
  const extra=work.filter(x=>x.type!=="Research");
  const shown=extra.filter(x=>kind==="All"||kind===x.type);
  return <section id="projects">
    <div className="project-head"><h2>Projects</h2>
      <div className="filter" role="group" aria-label="Filter projects">
      {["All",...new Set(extra.map(x=>x.type))].map(k=><button onClick={()=>setKind(k)} key={k} aria-pressed={kind===k}>{k}</button>)}
      </div>
    </div>
    <div aria-live="polite">{shown.map(x=><Work key={x.id} item={x}/>)}</div>
  </section>
}

function CV(){
  return <section id="cv"><div className="project-head"><h2>Curriculum vitae</h2>
    <External className="cvfile" href={contact.cv}><FileText size={16}/> CV (PDF) <ArrowUpRight size={15}/></External></div>
    <dl>
      <div><dt>Sep 2026 – present</dt><dd><b>Seoul National University</b><br/>M.S. student in Industrial Engineering · {brand.lab} Lab</dd></div>
      <div><dt>Jul 2025 – Feb 2026</dt><dd><b>KAIST</b><br/>Undergraduate research intern · ICLab</dd></div>
      <div><dt>Aug 2024 – May 2025</dt><dd><b>Cal State LA</b><br/>Exchange student · Industrial Technology</dd></div>
      <div><dt>Mar 2020 – Aug 2026</dt><dd><b>Korea University</b><br/>B.S. in Industrial &amp; Management Engineering</dd></div>
    </dl>
  </section>
}

function App(){
  const [hash,update]=useState(location.hash);
  const item=work.find(x=>"#"+x.id===hash);
  useEffect(()=>{
    const changed=()=>update(location.hash);
    window.addEventListener("hashchange",changed);
    const target=document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({behavior:"instant"});
    return ()=>window.removeEventListener("hashchange",changed);
  },[]);
  useEffect(()=>{document.title=item?item.title+" · "+name:name+" · Automotive HCI";},[item]);
  function close(){
    history.replaceState(null,"",location.pathname+location.search);
    update("");
  }
  return <>
    <a className="skip" href="#about">Skip to content</a>
    <Sidebar/>
    <main>
      <Intro/>
      <section id="research"><h2>Selected research</h2>
        {work.filter(q=>q.type==="Research").map(o=><Work key={o.id} item={o}/>)}
        <Experience/>
      </section>
      <Projects/>
      <CV/>
      <footer><div><h2>Get in touch</h2><SocialLinks/></div><a className="top" href="#about">Back to top <ArrowUp size={15}/></a></footer>
    </main>
    {item&&<Detail item={item} key={item.id} close={close}/>}
  </>
}

createRoot(document.getElementById("root")).render(<App/>);
