import React, {useEffect, useRef, useState} from "react";
import {createRoot} from "react-dom/client";
import {ArrowUpRight, ArrowRight, ArrowUp, Mail, Github, Linkedin,
  FileText, X, ChevronRight, ChevronLeft, Pause, Play, Maximize2, Menu} from "lucide-react";
import {brand, contact, images, labs} from "./links.json";
import {work} from "./work";
import "@fontsource-variable/inter-tight";
import conference from "./conference.json";
import "./styles.css";


const name = brand.first;
const nav = {about:"About",research:"Research",projects:"Projects",cv:"CV"};
const methods = [
  ["Seoul National University", "Passenger comfort", <External href={labs.let}>LET Lab</External>, "I help design studies of how visual and auditory cues affect motion sickness while passengers read or use a display. I compare when to present a cue and how to measure discomfort during the ride."],
  ["Korea University", "Smart TV usability", <External href={labs.idsq}>ID Square Lab</External>, "I supported task-based usability tests and interviews, summarized where people struggled with the remote, and preprocessed eye-tracking records for comparison across tasks."],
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
      <a href="#about" className="name" onClick={()=>toggle(false)}>{name}</a>
      <Portrait className="desk-portrait"/>
    </div>
    <button className="menu-trigger" aria-expanded={menu} aria-controls="sections" onClick={()=>toggle(!menu)}
      ref={toggleButton} aria-label={menu?"Close menu":"Open menu"}>
      {menu?<X size={20}/>:<Menu size={20}/>}
    </button>
    <nav id="sections" aria-label="Sections" className={menu?"expanded":""}>
      {Object.entries(nav).map(([id,label])=><a key={id} href={'#'+id} onClick={()=>toggle(false)} aria-current={id===active?"location":undefined}>{label}</a>)}
    </nav>
    <div className="sidefoot"><SocialLinks/><small>© 2026 {name}</small></div>
  </aside>
}

function Portrait({className}) {
  const pixels = useRef(null);
  const [split, setSplit] = useState(90);
  const [loaded, setLoaded] = useState(false);

  // Resample the site's original headshot at a deliberately low resolution.
  // Only the visible part above the divider uses the navy palette.
  function makePixels(event) {
    const canvas = pixels.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(event.currentTarget, 0, 0, canvas.width, canvas.height);
    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const stops = [[0,14,29,58], [53,31,56,97], [100,62,94,144],
      [145,124,158,204], [183,179,206,238], [206,219,232,249], [255,249,252,255]];
    const d = frame.data;
    for (let i=0; i<d.length; i+=4) {
      const value = .30*d[i] + .58*d[i+1] + .12*d[i+2];
      const k = stops.findIndex(p=>p[0]>=value);
      const low=stops[Math.max(0,k-1)], high=stops[k<0?stops.length-1:k];
      const fraction=(value-low[0])/(high[0]-low[0] || 1);
      for (let j=1; j<=3; j++) d[i+j-1]=low[j]+(high[j]-low[j])*fraction;
    }
    ctx.putImageData(frame,0,0);
    setLoaded(true);
  }

  return <div className={"portrait-switch "+className} style={{"--split":split+"%"}}>
    <img src={images.profile} alt={name} width="700" height="900" onLoad={makePixels}/>
    <canvas aria-hidden="true" ref={pixels} width="39" height="47" hidden={!loaded}/>
    {loaded && <>
      <span className="divider" aria-hidden="true"/>
      <input type="range" min="0" max="100" step="1" value={100-split}
        aria-label="Reveal original portrait" aria-valuetext={(100-split)+"% original portrait"}
        title="Drag to reveal the photo · Space to switch"
        onChange={e=>setSplit(100-Number(e.target.value))}
        onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setSplit(split>40?0:90)}}}/>
    </>}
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
    <p>I’m a master’s student in <b>Industrial Engineering</b> at <External href="https://en.snu.ac.kr/">Seoul National University</External>, where I work in the <External href={labs.let}>{brand.lab} Lab</External>. I earned my bachelor’s degree at <a href="#library">Korea University</a>, where I studied smart TV usability with <External href={labs.idsq}>ID Square Lab</External>. As a research intern at KAIST’s <External href={labs.ic}>ICLab</External>, I built <a href="#carla">driving scenarios</a>.</p>
    <p>When you’re reading in the back seat, a sharp turn can catch you by surprise. Can a sound or a visual cue help you anticipate the turn and <strong>feel less carsick</strong>? I also study <a href="#news" onClick={()=>setExpanded(true)}>how drivers use conversational AI</a> and which tasks they still find difficult.</p>
    <ul className="topics"><li>Automotive HCI</li><li>Motion sickness</li><li>Human factors</li></ul>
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

function Thumbnail({item}) {
  const [id,alt]=item.figures[0];
  if(id==="carla")return <Clip src={images[id]} alt={alt}/>;
  return <a href={'#'+item.id} className={'thumb '+item.id} aria-label={"View "+item.title}>
    {item.id==="library" ? ["car","car2"].map(key=><img src={images[key]} key={key} alt=""/>) :
     item.id==="delivery" ? ["map01","map07","map11"].map(key=><img src={images[key]} key={key} alt="" loading="lazy"/>) :
    <img src={images[id]} alt={alt} loading={item.id==="library"?"eager":"lazy"}/>}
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
      <div className="toolbar"><span><Venue item={item}/> · {item.date}</span><button aria-label="Close project" onClick={close}><X size={21}/></button></div>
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
    {methods.map(([lab,topic,link,detail])=><details key={lab}><summary><span>{lab}</span><b>{topic}</b><ChevronRight size={16}/></summary><p>{link} · {detail}</p></details>)}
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
    <div className="cv-oral"><strong><time dateTime={conference.date}>Nov 20, 2026</time> · Oral presentation</strong><b>{conference.title}</b><br/>{name} and {conference.coauthor} · <External href={conference.url}>ESK Fall Conference</External> · {conference.city}, {conference.country}</div>
    <dl>
      <div><dt>Sep 2026 – present</dt><dd><b>Seoul National University</b><br/>M.S. student in Industrial Engineering · <External href={labs.let}>{brand.lab} Lab</External></dd></div>
      <div><dt>Jul 2025 – Feb 2026</dt><dd><b>KAIST</b><br/>Undergraduate research intern · <External href={labs.ic}>ICLab</External></dd></div>
      <div><dt>Aug 2024 – May 2025</dt><dd><b>Cal State LA</b><br/>Exchange student · Industrial Technology · <External href={labs.experience}>Experience Lab</External></dd></div>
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
