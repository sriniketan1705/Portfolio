import React, {useEffect,useRef} from "react";
import "./ProfileSections.css";
function Reveal({children}) {
 const ref=useRef(null);
 useEffect(()=>{
  const el=ref.current;
  if(!("IntersectionObserver" in window)){el.classList.add("visible");return;}
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){el.classList.add("visible");observer.unobserve(el);}
  },{threshold:.15});
  observer.observe(el); return ()=>observer.disconnect();
 },[]);
 return <div ref={ref} className="profile-reveal">{children}</div>;
}
function Heading({number,title}) {return <header className="profile-heading"><p>{number}</p><h2>{title}<span>.</span></h2></header>;}
export function About(){
 const details=[["Degree","B.E. Computer Science"],["CGPA","8.25 / 10"],["Primary stack","MERN"],["Languages","English · Tamil"],["Location","Tamil Nadu, India"],["Preferred roles","Full Stack Developer / MERN Stack Developer"]];
 return <section id="about" className="profile-section"><Reveal><Heading number="01 / THE PERSON" title="A little about me"/></Reveal>
 <Reveal><div className="about-layout"><h3>Curious by nature.<br/>Practical by approach.<br/><span>Always learning by building.</span></h3><p>I’m a Computer Science Engineering graduate with hands-on experience from a Full Stack Developer internship and practical work building web applications. I enjoy connecting the pieces — designing interfaces, writing APIs, working with databases, integrating services, and fixing the details that make software reliable.<br/><br/>I care about building things that are clear, useful, and easy to work with.</p></div></Reveal>
 <div className="profile-grid">{details.map(([label,value],i)=><Reveal key={label}><article className="profile-tile" style={{position:"relative"}}><small style={{display:"block",paddingRight:"42px"}}>{label}</small><span style={{position:"absolute",top:"22px",right:"22px",color:"#a78bfa",fontSize:"12px",lineHeight:"1.5",fontWeight:600}}>{String(i+1).padStart(2,"0")}</span><strong style={{display:"block",marginTop:"16px"}}>{value}</strong></article></Reveal>)}</div></section>;
}

export function Experience() {
  const entries = [
    {number:"01",date:"JUL — 2025",type:"INTERNSHIP",role:"Full Stack Developer Intern",org:"Scion R&D",summary:"Building across the frontend, backend and everything in between.",points:["Developed full-stack features using React, Node.js, JavaScript and MongoDB.","Integrated third-party APIs and handled request/response flows.","Debugged, tested and optimized application functionality.","Used Git and GitHub for development, testing and documentation."],tags:["React","Node.js","MongoDB","REST API","Git"],mark:"↗"},
    {number:"02",date:"11 — 31 DEC 2025",type:"TRAINING PROGRAM",role:"Java Software Developer Trainee",org:"Infosys Foundation & ICT Academy",summary:"An intensive Java program at Anjalai Ammal Mahalingam Engineering College, Tiruvarur.",points:["Completed the program with Grade A+.","Trained in Core Java, OOP, Collections, exception handling and SQL.","Built practical Java backend projects using Spring Boot, REST APIs and MySQL."],tags:["Java","OOP","Collections","Spring Boot","REST API","MySQL"],mark:"A+"}
  ];
  return <section id="experience" className="profile-section xp-redesign">
    <style>{`
      .xp-redesign .xp-intro{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:30px}
      .xp-redesign .xp-intro h2{margin:10px 0 0;font-size:clamp(36px,6vw,76px);letter-spacing:-.06em;line-height:1.05}
      .xp-redesign .xp-intro h2 span{color:#a78bfa}
      .xp-redesign .xp-kicker{color:#a78bfa;font-size:11px;letter-spacing:3px}
      .xp-redesign .xp-note{color:#92909e;font-size:12px;max-width:180px;line-height:1.7}
      .xp-redesign .xp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
      .xp-redesign .xp-card{position:relative;overflow:hidden;background:#14131a;border:1px solid #302a40;border-radius:22px;padding:26px;transition:transform .3s,border-color .3s,box-shadow .3s}
      .xp-redesign .xp-card:hover{transform:translateY(-5px);border-color:#a78bfa;box-shadow:0 16px 40px #0004}
      .xp-redesign .xp-top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:20px;border-bottom:1px solid #2c2936}
      .xp-redesign .xp-type{color:#bdaaff;font-size:10px;letter-spacing:1.5px;display:flex;align-items:center;gap:8px}
      .xp-redesign .xp-type:before{content:"";width:7px;height:7px;border-radius:50%;background:#a78bfa;box-shadow:0 0 10px #a78bfa}
      .xp-redesign .xp-date{color:#aaa8b8;font-size:11px;white-space:nowrap}
      .xp-redesign .xp-number{position:absolute;right:20px;top:55px;font-size:90px;line-height:1;font-weight:800;color:#ffffff07;pointer-events:none}
      .xp-redesign .xp-org{display:block;margin-top:28px;color:#a78bfa;font-size:13px}
      .xp-redesign .xp-card h3{margin:10px 0 14px;font-size:clamp(23px,3vw,32px);line-height:1.2;letter-spacing:-.04em;color:#f5f3ff}
      .xp-redesign .xp-summary{color:#aaa8b8;font-size:14px;line-height:1.7;min-height:48px}
      .xp-redesign .xp-points{list-style:none;padding:0;margin:20px 0;display:grid;gap:12px}
      .xp-redesign .xp-points li{display:flex;gap:10px;color:#d0ced9;font-size:13px;line-height:1.65}
      .xp-redesign .xp-points li:before{content:"✳";color:#a78bfa;flex:none}
      .xp-redesign .xp-tags{display:flex;flex-wrap:wrap;gap:7px;margin-top:24px}
      .xp-redesign .xp-tags span{padding:6px 10px;border:1px solid #3c3154;border-radius:8px;background:#a78bfa0d;color:#c4b5fd;font-size:11px}
      @media(max-width:800px){.xp-redesign .xp-grid{grid-template-columns:1fr}.xp-redesign .xp-intro{display:block}.xp-redesign .xp-note{margin-top:16px}.xp-redesign .xp-card{padding:20px}.xp-redesign .xp-summary{min-height:auto}}
      @media(prefers-reduced-motion:reduce){.xp-redesign .xp-card{transition:none}}
    `}</style>
    <Reveal><header className="xp-intro"><div><div className="xp-kicker">03 / EXPERIENCE</div><h2>Learning.<br/>By <span>doing.</span></h2></div><p className="xp-note">Two experiences. Two different stacks. One direction — building useful software.</p></header></Reveal>
    <div className="xp-grid">{entries.map(e=><Reveal key={e.number}><article className="xp-card">
      <div className="xp-top"><span className="xp-type">{e.type}</span><span className="xp-date">{e.date}</span></div>
      <span className="xp-number" aria-hidden="true">{e.number}</span>
      <span className="xp-org">{e.org}</span><h3>{e.role}</h3><p className="xp-summary">{e.summary}</p>
      <ul className="xp-points">{e.points.map(p=><li key={p}>{p}</li>)}</ul>
      <div className="xp-tags">{e.tags.map(t=><span key={t}>{t}</span>)}</div>
    </article></Reveal>)}</div>
  </section>;
}
export function Education(){return <section id="education" className="profile-section"><Reveal><Heading number="05 / EDUCATION" title="The foundation"/></Reveal><Reveal><article className="profile-card education-card"><div><small>2022 — 2026</small><h3>Anjalai Ammal Mahalingam Engineering College</h3><p>Bachelor of Engineering · Computer Science Engineering</p><small>NOV 2022 — MAY 2026</small></div><div className="cgpa-ring"><div><strong>8.25</strong><small>CGPA / 10</small></div></div></article></Reveal></section>;}
export function Certifications(){
 const certs=[["☕","Java Software Developer Certificate","Infosys Foundation & ICT Academy"],["⌘","Full Stack Development Internship Certificate","Scion Research and Development"]];
 return <section id="certifications" className="profile-section"><Reveal><Heading number="06 / CERTIFICATIONS" title="Learning milestones"/></Reveal><div className="certificate-grid">{certs.map(([icon,title,org],i)=><Reveal key={title}><article className="profile-card certificate-card"><div><span>{icon}</span><small>0{i+1} / CERTIFIED</small></div><h3>{title}</h3><p>{org}</p><footer><small>2025</small><span>✦</span></footer></article></Reveal>)}</div></section>;
}
