import React, { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Menu, X, Sparkles, ShieldCheck, Users, Heart,
  FolderKanban, TrendingUp, MessageCircle, Instagram, Mail, ChevronDown,
  Palette, Bot, LayoutDashboard, LogOut, LockKeyhole, Settings2, CheckCircle2,
  MessagesSquare, Share2, PanelsTopLeft, Gamepad2, BriefcaseBusiness, Star,
  Newspaper, Presentation, CircleHelp, Home as HomeIcon, Info, Send
} from "lucide-react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, firebaseConfigured } from "./firebase";
import { services, navItems, impactItems, galleryImages } from "./data";

const iconMap = { MessagesSquare, Share2, PanelsTopLeft, Gamepad2, Bot, Sparkles };
const ease = [0.22, 1, 0.36, 1];

function PageMotion({ children }) {
  return <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .38, ease }}>{children}</motion.main>;
}

function Header({ onCustomize }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link to="/" className="brand"><span className="brand-mark">Z</span><span>ZELVON<span className="brand-light"> STUDIOS</span><small>Digital experiences, thoughtfully built.</small></span></Link>
      <nav className={open ? "main-nav open" : "main-nav"}>
        {navItems.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <button className="customize-btn" onClick={onCustomize}><Palette size={16}/> Customize</button>
        <Link className="nav-cta" to="/contact">Start a project <ArrowUpRight size={16}/></Link>
        <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
  </header>;
}

function CustomizePanel({ open, onClose, accent, setAccent, radius, setRadius }) {
  if (!open) return null;
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <motion.aside className="custom-panel" initial={{ x: 420, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 420, opacity: 0 }} onMouseDown={e => e.stopPropagation()}>
      <div className="panel-head"><div><span className="eyebrow">STUDIO PREFERENCES</span><h3>Customize experience</h3><p>Adjust the visual feel of this preview.</p></div><button className="icon-btn" onClick={onClose}><X/></button></div>
      <div className="panel-section"><h4>Appearance</h4><p className="muted">Bright studio theme</p><div className="theme-choice selected"><span className="theme-dot light-dot"/> Studio Light <CheckCircle2 size={16}/></div><div className="theme-choice disabled"><span className="theme-dot soft-dot"/> Soft paper <span className="soon">Coming soon</span></div></div>
      <div className="panel-section"><h4>Accent color</h4><div className="swatches">{[["blue","#4778ed"],["violet","#8064e8"],["mint","#22a88a"],["rose","#df7196"]].map(([n,c])=><button key={n} aria-label={n} className={`swatch ${accent===c?"active":""}`} style={{background:c}} onClick={()=>setAccent(c)}/>)}</div></div>
      <div className="panel-section"><h4>Surface corners</h4><div className="segmented">{["Crisp","Balanced","Rounded"].map((v,i)=><button className={radius===i?"active":""} onClick={()=>setRadius(i)} key={v}>{v}</button>)}</div></div>
      <div className="panel-note"><ShieldCheck size={17}/> Your preference changes are local to this preview. Founder-managed global branding will be connected later.</div>
    </motion.aside>
  </div>;
}

function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div><Link to="/" className="brand footer-brand"><span className="brand-mark">Z</span><span>ZELVON<span className="brand-light"> STUDIOS</span><small>Build what moves people.</small></span></Link><p className="muted footer-copy">Creative technology, thoughtful design and digital communities.</p></div>
    <div><h4>Explore</h4>{navItems.slice(1,6).map(([n,p])=><Link key={p} to={p}>{n}</Link>)}</div>
    <div><h4>Connect</h4><a href="https://www.instagram.com/zelvonstudios?evlk=MTFrMGM2OG45MXE1YQ==" target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram</a><a href="https://discord.gg/3qVKq8HyRN" target="_blank" rel="noreferrer"><MessageCircle size={15}/> Discord community</a><Link to="/contact"><Mail size={15}/> Contact studio</Link></div>
    <div className="footer-portals"><h4>Workspace</h4><Link to="/founder"><LockKeyhole size={15}/> Founder Portal</Link><Link to="/studio"><LayoutDashboard size={15}/> Studio Portal</Link></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Zelvon Studios</span><span>Designed with clarity and creativity.</span></div></footer>;
}

function Hero() {
  return <section className="hero container">
    <div className="hero-copy">
      <motion.div className="eyebrow-pill" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><span className="live-dot"/> CREATIVE TECHNOLOGY STUDIO <span>✦</span></motion.div>
      <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08, duration: .7, ease }}>Ideas deserve<br/><span className="gradient-text">a bigger digital life.</span></motion.h1>
      <motion.p className="hero-lede" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16 }}>We design digital experiences, build online communities and create technology that helps ideas move forward.</motion.p>
      <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .24 }}><Link className="primary-btn" to="/services">Explore our services <ArrowRight size={17}/></Link><Link className="text-btn" to="/about">Meet the studio <ArrowUpRight size={16}/></Link></motion.div>
      <div className="hero-proof"><div className="avatar-stack"><span>T</span><span>Z</span><span>✦</span></div><p>Built around ideas, people<br/>and meaningful experiences.</p></div>
    </div>
    <div className="hero-visual">
      <div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1500&q=90" alt="Creative team collaborating around a table" /></div>
      <motion.div className="float-card float-card-top" animate={{ y: [0,-9,0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><span className="float-icon"><Sparkles size={18}/></span><span><b>Ideas into impact</b><small>Design · Build · Grow</small></span></motion.div>
      <motion.div className="float-card float-card-bottom" animate={{ y: [0,8,0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}><span className="float-icon violet"><TrendingUp size={18}/></span><span><b>Made to move forward</b><small>Digital, with purpose</small></span></motion.div>
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
    </div>
  </section>;
}

function Impact() {
  return <section className="section container impact-section">
    <div className="section-heading"><div><span className="eyebrow">THE STUDIO AT A GLANCE</span><h2>Our impact, <span className="gradient-text">measured honestly.</span></h2><p>As our work grows, this space will share verified milestones and community outcomes.</p></div><span className="data-tag"><span className="live-dot"/> VERIFIED DATA ONLY</span></div>
    <div className="impact-grid">{impactItems.map((item,i)=><motion.div className={`impact-card ${item.color}`} key={item.label} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay:i*.08 }}><div className="impact-top"><span>{item.label}</span>{[<Users/>,<Heart/>,<FolderKanban/>,<TrendingUp/>][i]}</div><strong>{item.value}</strong><small>{item.note}</small><div className="impact-line"><span/></div></motion.div>)}</div>
    <div className="chart-card"><div className="chart-copy"><span className="eyebrow">GROWTH OVER TIME</span><h3>Progress worth sharing.</h3><p>Monthly reach and engagement charts will appear here once verified analytics are connected. No sample numbers are presented as real results.</p><span className="chart-legend"><i/> Community reach <i className="legend-violet"/> Engagement</span></div><div className="empty-chart"><div className="chart-grid-lines"><span/><span/><span/><span/></div><div className="chart-empty-icon"><TrendingUp size={25}/></div><b>Analytics are getting ready</b><small>Connect verified data in the Founder Portal.</small></div></div>
  </section>;
}

function ServicesPreview() {
  return <section className="section container"><div className="section-heading"><div><span className="eyebrow">WHAT WE DO</span><h2>Digital services, <span className="gradient-text">built around you.</span></h2><p>From community foundations to complete digital experiences.</p></div><Link className="text-btn" to="/services">All services <ArrowRight size={16}/></Link></div>
    <div className="service-grid">{services.slice(0,3).map((s,i)=>{const Icon=iconMap[s.icon]||Sparkles;return <motion.article className="service-card" key={s.title} whileHover={{y:-7}} transition={{duration:.25}}><div className="service-image"><img src={s.image} alt="" loading="lazy"/><span className="service-icon"><Icon size={19}/></span></div><div className="service-body"><span className="eyebrow">{s.tag}</span><h3>{s.title}</h3><p>{s.description}</p><Link to="/services" className="card-link">Explore service <ArrowUpRight size={15}/></Link></div></motion.article>})}</div>
  </section>;
}

function ImageBand() {
  return <section className="container image-band"><div className="image-band-copy"><span className="eyebrow">GOOD WORK IS A TEAM SPORT</span><h2>Better ideas happen<br/>when we <span className="gradient-text">build together.</span></h2><Link to="/team" className="primary-btn">Meet the team <ArrowRight size={16}/></Link></div><div className="image-band-photos">{galleryImages.map((src,i)=><img key={src} src={src} alt="Creative team at work" loading="lazy" className={`band-img band-${i}`}/>)}</div></section>;
}

function Home() {
  return <PageMotion><Hero/><Impact/><ServicesPreview/><ImageBand/><section className="container closing-cta"><div><span className="eyebrow">HAVE AN IDEA?</span><h2>Let's make something <span className="gradient-text">meaningful.</span></h2><p>Tell us what you're imagining. We'll take it from there.</p></div><Link className="primary-btn" to="/contact">Start a conversation <ArrowUpRight size={17}/></Link></section></PageMotion>;
}

function PageIntro({ eyebrow, title, description, image }) {
  return <section className="page-intro container"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{image && <img src={image} alt="" />}</section>;
}
function About(){return <PageMotion><PageIntro eyebrow="A LITTLE ABOUT US" title={<>A studio for ideas<br/><span className="gradient-text">with somewhere to go.</span></>} description="Zelvon Studios brings creative thinking and digital craft together across communities, websites, games and practical AI solutions." image={galleryImages[1]}/><section className="container content-section two-col"><div><span className="eyebrow">OUR APPROACH</span><h2>Curiosity first.<br/>Thoughtful by design.</h2></div><p>We believe digital work should feel clear, useful and memorable. Our focus is on understanding the people behind each idea, then shaping an experience that fits. Zelvon Studios was started by Tanish. Our verified founding date and extended company story will be added before publication.</p></section></PageMotion>}
function Services(){return <PageMotion><PageIntro eyebrow="OUR SERVICES" title={<>The right tools for<br/><span className="gradient-text">what comes next.</span></>} description="Flexible creative and technology services for creators, communities and growing brands." image={services[2].image}/><section className="container service-grid full-services">{services.map((s,i)=>{const Icon=iconMap[s.icon]||Sparkles;return <article className="service-card" key={s.title}><div className="service-image"><img src={s.image} alt="" loading="lazy"/><span className="service-icon"><Icon/></span></div><div className="service-body"><span className="eyebrow">{s.tag}</span><h3>{s.title}</h3><p>{s.description}</p><Link to="/contact" className="card-link">Discuss a project <ArrowUpRight size={15}/></Link></div></article>})}</section></PageMotion>}
function Team(){return <PageMotion><PageIntro eyebrow="THE PEOPLE BEHIND THE WORK" title={<>Small team energy.<br/><span className="gradient-text">Big-picture thinking.</span></>} description="Meet the people helping bring Zelvon Studios projects to life." image={galleryImages[0]}/><section className="container content-section team-feature"><div className="founder-avatar">T</div><div><span className="eyebrow">FOUNDER</span><h2>Tanish</h2><p>Founder of Zelvon Studios. Building a creative technology studio around digital experiences, communities and new ideas.</p><span className="profile-note">Additional team profiles will be published when confirmed.</span></div></section></PageMotion>}
function News(){return <PageMotion><PageIntro eyebrow="STUDIO JOURNAL" title={<>Notes, updates &<br/><span className="gradient-text">things in progress.</span></>} description="News and announcements from Zelvon Studios." image={galleryImages[2]}/><section className="container empty-state"><Newspaper size={30}/><h2>Fresh updates are on the way.</h2><p>Studio announcements will appear here when published.</p></section></PageMotion>}
function Presentations(){return <PageMotion><PageIntro eyebrow="SELECTED WORK" title={<>Ideas made <span className="gradient-text">visible.</span></>} description="A growing collection of projects, presentations and case studies." image={services[0].image}/><section className="container empty-state"><Presentation size={30}/><h2>Portfolio showcase coming soon.</h2><p>Project presentations will be added as work is approved for public display.</p></section></PageMotion>}
function Reviews(){return <PageMotion><PageIntro eyebrow="CLIENT WORDS" title={<>Good partnerships<br/><span className="gradient-text">leave a good feeling.</span></>} description="Feedback from people and communities we've had the chance to work with." image={galleryImages[1]}/><section className="container empty-state"><Star size={30}/><h2>Reviews will appear here.</h2><p>Only genuine, approved client feedback will be published.</p></section></PageMotion>}
const faqs=[["What does Zelvon Studios do?","We work across Discord server development, social media management, website design, Roblox game development, AI solutions and related digital services."],["Who founded Zelvon Studios?","Zelvon Studios was started by Tanish."],["How can I request a project?","Use the Contact page or join our Discord community to start a conversation."],["Where can I follow the studio?","You can find Zelvon Studios on Instagram and in our Discord community using the links on this website."],["When was Zelvon Studios started?","The founding date has not yet been confirmed for publication."]]
function FAQ(){const [active,setActive]=useState(0);return <PageMotion><PageIntro eyebrow="HELP & ANSWERS" title={<>A few things you<br/><span className="gradient-text">might be wondering.</span></>} description="Quick answers about the studio, our services and getting started."/><section className="container faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${active===i?"active":""}`} key={q}><button onClick={()=>setActive(active===i?-1:i)}><span>{q}</span><ChevronDown/></button>{active===i&&<p>{a}</p>}</div>)}</section></PageMotion>}
function Contact(){return <PageMotion><PageIntro eyebrow="LET'S TALK" title={<>Have a project in<br/><span className="gradient-text">mind?</span></>} description="Tell us a little about what you'd like to build. You can reach the studio through either community channel."/><section className="container contact-grid"><a className="contact-card" href="https://discord.gg/3qVKq8HyRN" target="_blank" rel="noreferrer"><MessageCircle/><span className="eyebrow">COMMUNITY</span><h3>Join our Discord</h3><p>Connect with the studio and start a conversation.</p><ArrowUpRight/></a><a className="contact-card" href="https://www.instagram.com/zelvonstudios?evlk=MTFrMGM2OG45MXE1YQ==" target="_blank" rel="noreferrer"><Instagram/><span className="eyebrow">SOCIAL</span><h3>Find us on Instagram</h3><p>Follow studio updates and creative work.</p><ArrowUpRight/></a></section></PageMotion>}

function Login({ portal }) {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false); const navigate=useNavigate();
  async function submit(e){e.preventDefault();setError("");if(!firebaseConfigured){setError("Firebase is not connected yet. Add your .env.local configuration first.");return;}setBusy(true);try{const cred=await signInWithEmailAndPassword(auth,email,password);const token=await cred.user.getIdTokenResult(true);const expected=portal==="founder"?"founder":"staff";if(token.claims.role!==expected){await signOut(auth);throw new Error("This account does not have the required portal role.");}navigate(portal==="founder"?"/founder/dashboard":"/studio/dashboard");}catch(err){setError(err.message||"Unable to sign in.");}finally{setBusy(false);}}
  return <PageMotion><section className="portal-login container"><div className="login-art"><span className="eyebrow">ZELVON WORKSPACE</span><h1>{portal==="founder"?"Founder Portal":"Studio Portal"}</h1><p>{portal==="founder"?"A secure control room for the studio.":"Your workspace for assigned studio projects."}</p><div className="login-art-card"><ShieldCheck size={25}/><b>Secure access</b><small>Role-verified Firebase authentication</small></div></div><form className="login-form" onSubmit={submit}><span className="eyebrow">WELCOME BACK</span><h2>Sign in</h2><p className="muted">Use the account assigned to you.</p><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="username"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></label>{error&&<div className="form-error">{error}</div>}<button className="primary-btn full-btn" disabled={busy}>{busy?"Checking access…":"Continue securely"} <ArrowRight size={16}/></button><p className="login-foot">Access is granted only by a trusted administrator.</p></form></section></PageMotion>;
}
function PortalDashboard({portal}){return <PageMotion><section className="container portal-placeholder"><span className="eyebrow">{portal==="founder"?"FOUNDER WORKSPACE":"STAFF WORKSPACE"}</span><h1>{portal==="founder"?"Your studio. Your control.":"Your work, in one place."}</h1><p>This protected dashboard shell is ready. Live editing, staff invitations and project tools will be enabled after trusted role provisioning and backend setup.</p><div className="portal-feature-grid"><div><Settings2/><b>Website controls</b><small>Planned for next phase</small></div><div><Users/><b>Team access</b><small>Secure roles required</small></div><div><TrendingUp/><b>Verified analytics</b><small>Real data only</small></div></div><Link className="text-btn" to="/">Return to public website <ArrowRight size={16}/></Link></section></PageMotion>}

function ZelvonAI(){const [question,setQuestion]=useState("");const [answer,setAnswer]=useState("Hi! I'm the Zelvon Studios information assistant. I can answer basic questions about our services, founder and contact links.");function ask(e){e.preventDefault();const q=question.toLowerCase();let a="I don't have verified information about that yet. Please contact Zelvon Studios through our Discord or Instagram.";if(q.includes("found")||q.includes("who started"))a="Zelvon Studios was started by Tanish. The official founding date has not yet been confirmed for publication.";else if(q.includes("service"))a="Zelvon Studios offers Discord server development, social media management, website designing, Roblox game development, AI solutions and more.";else if(q.includes("contact")||q.includes("discord"))a="You can reach Zelvon Studios through the Discord community or Instagram links on our website.";else if(q.includes("instagram"))a="Find Zelvon Studios on Instagram at @zelvonstudios.";setAnswer(a);setQuestion("");}return <PageMotion><PageIntro eyebrow="ZELVON AI" title={<>A little help from<br/><span className="gradient-text">the studio assistant.</span></>} description="Ask about our public services, studio information and ways to connect."/><section className="container ai-box"><div className="ai-message"><span className="ai-avatar"><Bot/></span><p>{answer}</p></div><form onSubmit={ask}><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about Zelvon Studios…" required/><button className="primary-btn"><Send size={16}/> Ask</button></form><small>Early information assistant. It uses verified, built-in public facts and does not access private workspace data.</small></section></PageMotion>}

export default function App(){
  const [customOpen,setCustomOpen]=useState(false);const [accent,setAccent]=useState("#4778ed");const [radius,setRadius]=useState(1);
  useEffect(()=>{document.documentElement.style.setProperty("--accent",accent);document.documentElement.style.setProperty("--card-radius",["12px","20px","28px"][radius]);},[accent,radius]);
  const location=useLocation();
  return <div className="app-shell"><Header onCustomize={()=>setCustomOpen(true)}/><AnimatePresence mode="wait"><Routes location={location} key={location.pathname}>
    <Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/team" element={<Team/>}/><Route path="/news" element={<News/>}/><Route path="/presentations" element={<Presentations/>}/><Route path="/reviews" element={<Reviews/>}/><Route path="/faq" element={<FAQ/>}/><Route path="/contact" element={<Contact/>}/><Route path="/ai" element={<ZelvonAI/>}/>
    <Route path="/founder" element={<Login portal="founder"/>}/><Route path="/studio" element={<Login portal="staff"/>}/><Route path="/founder/dashboard" element={<PortalDashboard portal="founder"/>}/><Route path="/studio/dashboard" element={<PortalDashboard portal="staff"/>}/>
    <Route path="*" element={<PageMotion><section className="container empty-state"><h2>Page not found</h2><Link to="/" className="primary-btn">Back home</Link></section></PageMotion>}/>
  </Routes></AnimatePresence><Footer/><CustomizePanel open={customOpen} onClose={()=>setCustomOpen(false)} accent={accent} setAccent={setAccent} radius={radius} setRadius={setRadius}/></div>;
}
