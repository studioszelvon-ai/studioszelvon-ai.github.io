
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  HashRouter, Link, NavLink, Route, Routes,
  useLocation, useNavigate
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Menu, X, Sparkles,
  ShieldCheck, Users, Heart, FolderKanban, TrendingUp,
  MessageCircle, Instagram, Mail, Palette, Bot,
  LayoutDashboard, LogOut, LockKeyhole, CheckCircle2,
  MessagesSquare, Share2, PanelsTopLeft, Gamepad2,
  Newspaper, Presentation, Lightbulb, Rocket, Image,
  BarChart3, Settings, Minus, Plus, Send
} from "lucide-react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { auth, db, aiModel } from "./firebase";
import { collection, doc, getDoc, onSnapshot } from "firebase/firestore";
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FounderTools, StudioTools } from "./Portal";
import { services, navItems, impactItems, galleryImages } from "./data";

const FOUNDER_UID = "Ud7nDLSttxScaejS4bNeLB1v1ea2";
const SiteContentContext = createContext({});
const iconMap = { MessagesSquare, Share2, PanelsTopLeft, Gamepad2, Bot, Sparkles, ShieldCheck, Lightbulb };
const ease = [0.22, 1, 0.36, 1];

function PageMotion({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: .38, ease }}
    >
      {children}
    </motion.main>
  );
}

function Header({ onCustomize }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand">
          <span className="brand-mark">Z</span>
          <span>
            ZELVON<span className="brand-light"> STUDIOS</span>
            <small>Digital experiences, thoughtfully built.</small>
          </span>
        </Link>

        <nav className={open ? "main-nav open" : "main-nav"}>
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === "/"}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="customize-btn" onClick={onCustomize}>
            <Palette size={16}/> Customize
          </button>
          <Link className="nav-cta" to="/contact">
            Start a project <ArrowUpRight size={16}/>
          </Link>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)}>
            {open ? <X/> : <Menu/>}
          </button>
        </div>
      </div>
    </header>
  );
}

function CustomizePanel({ open, onClose, accent, setAccent, radius, setRadius }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <motion.aside
        className="custom-panel"
        initial={{ x: 420, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 420, opacity: 0 }}
        onMouseDown={e => e.stopPropagation()}
      >
        <div className="panel-head">
          <div>
            <span className="eyebrow">STUDIO PREFERENCES</span>
            <h3>Customize experience</h3>
            <p>Adjust the visual feel of this preview.</p>
          </div>
          <button className="icon-btn" onClick={onClose}><X/></button>
        </div>

        <div className="panel-section">
          <h4>Appearance</h4>
          <p className="muted">Bright studio theme</p>
          <div className="theme-choice selected">
            <span className="theme-dot light-dot"/> Studio Light
            <CheckCircle2 size={16}/>
          </div>
        </div>

        <div className="panel-section">
          <h4>Accent color</h4>
          <div className="swatches">
            {["#4778ed","#8064e8","#22a88a","#df7196"].map(c => (
              <button
                key={c}
                className={`swatch ${accent === c ? "active" : ""}`}
                style={{ background: c }}
                onClick={() => setAccent(c)}
              />
            ))}
          </div>
        </div>

        <div className="panel-section">
          <h4>Surface corners</h4>
          <div className="segmented">
            {["Crisp","Balanced","Rounded"].map((v,i) => (
              <button
                key={v}
                className={radius === i ? "active" : ""}
                onClick={() => setRadius(i)}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-note">
          <ShieldCheck size={17}/>
          Preferences are local to this preview.
        </div>
      </motion.aside>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">Z</span>
            <span>
              ZELVON<span className="brand-light"> STUDIOS</span>
              <small>Build what moves people.</small>
            </span>
          </Link>
          <p className="muted footer-copy">
            Creative technology, thoughtful design and digital communities.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          {navItems.slice(1,6).map(([n,p]) => (
            <Link key={p} to={p}>{n}</Link>
          ))}
        </div>

        <div>
          <h4>Connect</h4>
          <a href="https://www.instagram.com/zelvonstudios?evlk=MTFrMGM2OG45MXE1YQ==" target="_blank" rel="noreferrer">
            <Instagram size={15}/> Instagram
          </a>
          <a href="https://discord.gg/3qVKq8HyRN" target="_blank" rel="noreferrer">
            <MessageCircle size={15}/> Discord
          </a>
          <Link to="/contact"><Mail size={15}/> Contact studio</Link>
          <Link to="/ai"><Sparkles size={15}/> Zelvon AI</Link>
        </div>

        <div className="footer-portals">
          <h4>Workspace</h4>
          <Link to="/founder"><LockKeyhole size={15}/> Founder Portal</Link>
          <Link to="/studio"><LayoutDashboard size={15}/> Studio Portal</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Zelvon Studios</span>
        <span>Designed with clarity and creativity.</span>
      </div>
    </footer>
  );
}

function Hero() {
  const siteContent = useContext(SiteContentContext);
  const home = siteContent.home || {};
  return (
    <section className="hero container">
      <div className="hero-copy">
        <div className="eyebrow-pill">
          <span className="live-dot"/> CREATIVE TECHNOLOGY STUDIO
        </div>
        <motion.h1 initial={{ opacity:0,y:24 }} animate={{ opacity:1,y:0 }}>
          {home.title || "Ideas deserve a bigger digital life."}
        </motion.h1>
        <p className="hero-lede">
          {home.description || "We design digital experiences, build online communities and create technology that helps ideas move forward."}
        </p>
        <div className="hero-actions">
          <Link className="primary-btn" to="/services">
            Explore our services <ArrowRight size={17}/>
          </Link>
          <Link className="text-btn" to="/about">
            Meet the studio <ArrowUpRight size={16}/>
          </Link>
        </div>
        <div className="hero-proof">
          <div className="avatar-stack"><span>T</span><span>Z</span><span>✦</span></div>
          <p>Built around ideas, people<br/>and meaningful experiences.</p>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1500&q=90"
            alt="Creative team collaborating"
          />
        </div>
        <motion.div className="float-card float-card-top" animate={{ y:[0,-9,0] }} transition={{ duration:5,repeat:Infinity }}>
          <Sparkles size={18}/>
          <span><b>Ideas into impact</b><small>Design · Build · Grow</small></span>
        </motion.div>
        <motion.div className="float-card float-card-bottom" animate={{ y:[0,8,0] }} transition={{ duration:6,repeat:Infinity }}>
          <TrendingUp size={18}/>
          <span><b>Made to move forward</b><small>Digital, with purpose</small></span>
        </motion.div>
        <div className="hero-orb orb-one"/>
        <div className="hero-orb orb-two"/>
      </div>
    </section>
  );
}

function Impact() {
  const [metrics,setMetrics] = useState([]);
  useEffect(() => onSnapshot(collection(db,"publicMetrics"), snap =>
    setMetrics(snap.docs.map(d => ({id:d.id,...d.data()})).filter(m => m.verified === true))
  ),[]);
  const chartData = metrics.filter(m => Number.isFinite(Number(m.value))).map(m => ({
    name:m.label || m.id, value:Number(m.value)
  }));
  return (
    <section className="section container impact-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE STUDIO AT A GLANCE</span>
          <h2>Our impact, <span className="gradient-text">measured honestly.</span></h2>
          <p>Only metrics verified and published by the studio are shown.</p>
        </div>
        <span className="data-tag">VERIFIED DATA ONLY</span>
      </div>
      <div className="impact-grid">
        {metrics.length ? metrics.slice(0,4).map((item,i) => (
          <motion.div className={`impact-card ${["blue","violet","mint","amber"][i%4]}`} key={item.id}>
            <div className="impact-top"><span>{item.label || item.id}</span><BarChart3/></div>
            <strong>{item.value ?? "—"}{item.suffix || ""}</strong>
            <small>{item.note || "Verified studio metric"}</small>
          </motion.div>
        )) : <div className="impact-empty">Verified studio metrics will appear here when published.</div>}
      </div>
      <div className="chart-card">
        <div className="chart-copy">
          <span className="eyebrow">VERIFIED METRICS</span>
          <h3>Progress worth sharing.</h3>
          <p>Figures appear only after the Founder Portal marks them as verified.</p>
        </div>
        <div className="live-chart">
          {chartData.length ? <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} margin={{top:12,right:10,left:0,bottom:8}}>
              <CartesianGrid strokeDasharray="3 3" vertical={false}/>
              <XAxis dataKey="name" tick={{fontSize:10}}/>
              <YAxis tick={{fontSize:10}}/>
              <Tooltip/>
              <Bar dataKey="value" fill="#6688ed" radius={[7,7,0,0]}/>
            </BarChart>
          </ResponsiveContainer> : <div className="empty-chart"><TrendingUp size={28}/><b>Analytics are getting ready</b><small>No verified numeric metrics published yet.</small></div>}
        </div>
      </div>
    </section>
  );
}
function ServicesPreview() {
  return (
    <section className="section container">
      <div className="section-heading">
        <div>
          <span className="eyebrow">WHAT WE DO</span>
          <h2>Digital services, <span className="gradient-text">built around you.</span></h2>
          <p>From community foundations to complete digital experiences.</p>
        </div>
        <Link className="text-btn" to="/services">All services <ArrowRight size={16}/></Link>
      </div>

      <div className="service-grid">
        {services.slice(0,3).map(s => {
          const Icon = iconMap[s.icon] || Sparkles;
          return (
            <motion.article className="service-card" key={s.title} whileHover={{ y:-7 }}>
              <div className="service-image">
                <img src={s.image} alt="" loading="lazy"/>
                <span className="service-icon"><Icon size={19}/></span>
              </div>
              <div className="service-body">
                <span className="eyebrow">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <Link to="/services" className="card-link">
                  Explore service <ArrowUpRight size={15}/>
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function ImageBand() {
  return (
    <section className="container image-band">
      <div className="image-band-copy">
        <span className="eyebrow">GOOD WORK IS A TEAM SPORT</span>
        <h2>Better ideas happen<br/>when we <span className="gradient-text">build together.</span></h2>
        <Link to="/team" className="primary-btn">Meet the team <ArrowRight size={16}/></Link>
      </div>
      <div className="image-band-photos">
        {galleryImages.map((src,i) => (
          <img key={src} src={src} alt="Creative team at work" className={`band-img band-${i}`} loading="lazy"/>
        ))}
      </div>
    </section>
  );
}

function Home() {
  return (
    <PageMotion>
      <Hero/><Impact/><ServicesPreview/><ImageBand/>
      <section className="container closing-cta">
        <div>
          <span className="eyebrow">HAVE AN IDEA?</span>
          <h2>Let's make something <span className="gradient-text">meaningful.</span></h2>
          <p>Tell us what you're imagining. We'll take it from there.</p>
        </div>
        <Link className="primary-btn" to="/contact">
          Start a conversation <ArrowUpRight size={17}/>
        </Link>
      </section>
    </PageMotion>
  );
}
function PageIntro({ eyebrow, title, description }) {
  return (
    <div className="page-intro container">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function About() {
  const siteContent = useContext(SiteContentContext);
  const aboutContent = siteContent.about || {};
  return (
    <PageMotion>
      <PageIntro
        eyebrow="ABOUT ZELVON STUDIOS"
        title={<>A studio built on <span className="gradient-text">possibility.</span></>}
        description="We bring creativity, technology and community together to turn ideas into meaningful digital experiences."
      />
      <section className="container split-section">
        <div className="split-image">
          <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85" alt="Modern creative workspace"/>
        </div>
        <div className="split-copy">
          <span className="eyebrow">OUR STORY</span>
          <h2>Small beginnings.<br/><span className="gradient-text">Ambitious thinking.</span></h2>
          <p>{aboutContent.story || "Zelvon Studios is a creative digital studio focused on helping people and organisations build a stronger online presence."}</p>
          <p>We work across web design, online communities, social media, Roblox development and AI-powered solutions.</p>
          <p>Our approach is simple: understand the idea, build with care and keep improving.</p>
        </div>
      </section>

      <section className="container values-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT GUIDES US</span>
            <h2>Our core <span className="gradient-text">values.</span></h2>
          </div>
        </div>
        <div className="values-grid">
          {[
            [Lightbulb,"Creativity","Fresh ideas and thoughtful design."],
            [ShieldCheck,"Trust","Clear communication and honest work."],
            [Rocket,"Innovation","Always learning and exploring better ways."],
            [Users,"Community","Building meaningful connections."]
          ].map(([Icon,title,desc]) => (
            <article className="value-card" key={title}>
              <Icon size={23}/><h3>{title}</h3><p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container founder-note">
        <div className="founder-avatar">T</div>
        <div>
          <span className="eyebrow">FOUNDER</span>
          <h2>{aboutContent.founder || "Tanish"}</h2>
          <p>Founder of Zelvon Studios. Building a space where creativity, technology and community can grow together.</p>
        </div>
      </section>
    </PageMotion>
  );
}

function Services() {
  return (
    <PageMotion>
      <PageIntro
        eyebrow="OUR SERVICES"
        title={<>Ideas into <span className="gradient-text">digital experiences.</span></>}
        description="Flexible creative and technology services to help your next idea take shape."
      />
      <section className="container service-list">
        {services.map((s,i) => {
          const Icon = iconMap[s.icon] || Sparkles;
          return (
            <motion.article className="service-row" key={s.title} initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}>
              <div className="service-row-image">
                <img src={s.image} alt={s.title} loading="lazy"/>
              </div>
              <div className="service-row-content">
                <span className="eyebrow">0{i+1} / {s.tag}</span>
                <h2>{s.title}</h2>
                <p>{s.description}</p>
                <Link className="text-btn" to="/contact">
                  Discuss this service <ArrowUpRight size={16}/>
                </Link>
              </div>
              <div className="service-row-icon"><Icon size={25}/></div>
            </motion.article>
          );
        })}
      </section>
    </PageMotion>
  );
}

function Team() {
  return (
    <PageMotion>
      <PageIntro
        eyebrow="THE PEOPLE BEHIND THE IDEAS"
        title={<>A team with <span className="gradient-text">big energy.</span></>}
        description="Meet the people helping shape the Zelvon Studios journey."
      />
      <section className="container team-section">
        <div className="team-feature">
          <div className="team-photo">
            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85" alt="Creative collaborators"/>
          </div>
          <div className="team-info">
            <span className="eyebrow">FOUNDER</span>
            <h2>Tanish</h2>
            <p>Founder of Zelvon Studios</p>
            <p>Leading the studio's vision, creative direction and development.</p>
          </div>
        </div>
        <div className="team-note">
          <Users size={22}/>
          <div>
            <b>Our team is growing.</b>
            <p>Additional team profiles will be published when confirmed by the Founder Portal.</p>
          </div>
        </div>
      </section>
    </PageMotion>
  );
}

function News() {
  return (
    <PageMotion>
      <PageIntro
        eyebrow="LATEST UPDATES"
        title={<>What's happening at <span className="gradient-text">Zelvon.</span></>}
        description="Studio announcements, project updates and news from our journey."
      />
      <section className="container news-section">
        <div className="news-empty">
          <div className="news-empty-icon"><Newspaper size={28}/></div>
          <span className="eyebrow">STUDIO JOURNAL</span>
          <h2>Something new is on its way.</h2>
          <p>Official announcements and updates will appear here when published by the studio.</p>
          <Link to="/contact" className="text-btn">Get in touch <ArrowRight size={16}/></Link>
        </div>
      </section>
    </PageMotion>
  );
}

function Presentations() {
  return (
    <PageMotion>
      <PageIntro
        eyebrow="OUR WORK"
        title={<>Ideas worth <span className="gradient-text">showing.</span></>}
        description="Explore selected presentations, project showcases and creative work from Zelvon Studios."
      />
      <section className="container presentation-section">
        <div className="presentation-empty">
          <div className="presentation-icon"><Presentation size={30}/></div>
          <h2>Our showcase is being prepared.</h2>
          <p>Presentations and project showcases will be added here as they become available.</p>
        </div>
      </section>
    </PageMotion>
  );
}

function Reviews() {
  return (
    <PageMotion>
      <PageIntro
        eyebrow="COMMUNITY FEEDBACK"
        title={<>Words that <span className="gradient-text">matter.</span></>}
        description="Feedback helps us learn, improve and create better experiences."
      />
      <section className="container reviews-section">
        <div className="review-empty">
          <div className="review-stars">★★★★★</div>
          <h2>Real feedback. Real people.</h2>
          <p>Verified client reviews will appear here once received and approved. We never publish invented testimonials.</p>
        </div>
      </section>
    </PageMotion>
  );
}

function FAQ() {
  const questions = [
    ["What is Zelvon Studios?","Zelvon Studios is a creative digital studio working across websites, online communities, social media, Roblox development and AI solutions."],
    ["What services do you offer?","Our services include website designing, Discord server development, social media management, Roblox game development and AI solutions."],
    ["How can I work with Zelvon Studios?","Visit our Contact page and send us a message describing your idea or project."],
    ["Can I join the team?","You can contact us to express your interest. Team opportunities will be shared when available."],
    ["Where can I find your updates?","Follow our official Instagram and join our Discord community for updates."],
    ["How can I contact the founder?","Use the official Contact page so your message can reach the studio."]
  ];

  const [open,setOpen] = useState(0);

  return (
    <PageMotion>
      <PageIntro
        eyebrow="HELP CENTRE"
        title={<>Questions? We've got <span className="gradient-text">answers.</span></>}
        description="Find quick answers to common questions about our studio and services."
      />
      <section className="container faq-section">
        <div className="faq-list">
          {questions.map(([q,a],i) => (
            <div className={`faq-item ${open===i ? "active" : ""}`} key={q}>
              <button className="faq-question" onClick={() => setOpen(open===i ? -1 : i)}>
                <span>{q}</span>
                {open===i ? <Minus size={19}/> : <Plus size={19}/>}
              </button>
              <AnimatePresence initial={false}>
                {open===i && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height:0, opacity:0 }}
                    animate={{ height:"auto", opacity:1 }}
                    exit={{ height:0, opacity:0 }}
                  >
                    <p>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </PageMotion>
  );
}
function Contact() {
  const [form,setForm] = useState({
    name:"",
    email:"",
    subject:"",
    message:""
  });
  const [sent,setSent] = useState(false);

  function update(e) {
    setForm(old => ({ ...old, [e.target.name]:e.target.value }));
  }

  function submit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(form.subject || "New Zelvon Studios enquiry");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href = `mailto:hello@zelvonstudios.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <PageMotion>
      <PageIntro
        eyebrow="LET'S CONNECT"
        title={<>Let's start something <span className="gradient-text">great.</span></>}
        description="Tell us about your idea, project or question. We'd love to hear from you."
      />

      <section className="container contact-section">
        <div className="contact-info">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Every good project starts with a conversation.</h2>
          <p>Tell us what you want to create and we'll help you explore the next steps.</p>

          <a className="contact-link" href="https://discord.gg/3qVKq8HyRN" target="_blank" rel="noreferrer">
            <MessageCircle/> <span>Join our Discord</span><ArrowUpRight size={15}/>
          </a>
          <a className="contact-link" href="https://www.instagram.com/zelvonstudios?evlk=MTFrMGM2OG45MXE1YQ==" target="_blank" rel="noreferrer">
            <Instagram/> <span>Follow on Instagram</span><ArrowUpRight size={15}/>
          </a>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="contact-field">
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" value={form.name} onChange={update} required placeholder="Enter your name"/>

          </div>
          <div className="contact-field">
          <label htmlFor="contact-email">Email address</label>
          <input id="contact-email" name="email" type="email" value={form.email} onChange={update} required placeholder="you@example.com"/>

          </div>
          <div className="contact-field">
          <label htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="subject" value={form.subject} onChange={update} required placeholder="What is this about?"/>

          </div>
          <div className="contact-field contact-field-full">
          <label htmlFor="contact-message">Your message</label>
          <textarea id="contact-message" name="message" value={form.message} onChange={update} required rows="5" placeholder="Tell us about your idea..."/>

          </div>
          <div className="contact-submit">
          <button className="primary-btn" type="submit">
            Prepare email <Send size={16}/>
          </button>
          <small>Your email app opens with the message ready. Nothing is submitted to a server.</small>
          </div>

          {sent && <p className="muted">Your email app should open with your message prepared. If it doesn't, contact us through Discord or Instagram.</p>}
        </form>
      </section>
    </PageMotion>
  );
}

function Login({ isFounder }) {
  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signInWithEmailAndPassword(auth,email,password);
      const user = result.user;

      if (isFounder && user.uid !== FOUNDER_UID) {
        await signOut(auth);
        throw new Error("This account is not authorised for the Founder Portal.");
      }

      if (!isFounder && user.uid === FOUNDER_UID) {
        navigate("/founder/dashboard");
      } else if (!isFounder) {
        const staffSnap = await getDoc(doc(db,"staffProfiles",user.uid));
        if (!staffSnap.exists() || staffSnap.data().active !== true) {
          await signOut(auth);
          throw new Error("This account does not have an active staff profile.");
        }
        navigate("/studio/dashboard");
      } else {
        navigate("/founder/dashboard");
      }
    } catch (err) {
      const code = err.code || "";
      const friendly = code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")
        ? "Email or password is incorrect. Check your Firebase Authentication account and try again."
        : code.includes("network")
          ? "Connection problem. Check your internet and try again."
          : err.message || "Unable to sign in. Please check your details.";
      setError(friendly);
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageMotion>
      <section className={`container login-section ${isFounder ? "founder-login" : "studio-login"}`}>
        <div className="login-card">
          <div className="login-icon"><LockKeyhole size={26}/></div>
          <span className="eyebrow">ZELVON STUDIOS PRIVATE AREA</span>
          <h1>{isFounder ? "Founder Portal" : "Studio Portal"}</h1>
          <p>{isFounder
            ? "Your private control room for website content, staff access, verified analytics and studio settings."
            : "Your team workspace for assigned tasks, role-based tools and studio updates."}</p>

          <form onSubmit={handleLogin}>
            <label>Email address</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>

            <label>Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>

            {error && <p className="form-error">{error}</p>}

            <button className="primary-btn" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"} <ArrowRight size={17}/>
            </button>
          </form>
          <div className="login-security-note"><ShieldCheck size={16}/><span>Private access · Secure Firebase sign-in</span></div>
          <small>{isFounder ? "Founder access is restricted to the registered founder account." : "Studio access is available only to active staff accounts."}</small>
        </div>
      </section>
    </PageMotion>
  );
}

function PortalDashboard({ isFounder }) {
  const navigate = useNavigate();
  const [user,setUser] = useState(null);
  const [checking,setChecking] = useState(true);
  const [authorised,setAuthorised] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async currentUser => {
      if (!currentUser) {
        setAuthorised(false);
        setChecking(false);
        navigate(isFounder ? "/founder" : "/studio");
        return;
      }

      try {
        if (isFounder && currentUser.uid === FOUNDER_UID) {
          setUser(currentUser);
          setAuthorised(true);
        } else if (!isFounder && currentUser.uid !== FOUNDER_UID) {
          const staffSnap = await getDoc(doc(db,"staffProfiles",currentUser.uid));
          if (staffSnap.exists() && staffSnap.data().active === true) {
            setUser(currentUser);
            setAuthorised(true);
          } else {
            await signOut(auth);
            setAuthorised(false);
            navigate("/studio");
          }
        } else {
          setAuthorised(false);
          navigate(isFounder ? "/founder" : "/studio");
        }
      } catch {
        setAuthorised(false);
      } finally {
        setChecking(false);
      }
    });

    return unsubscribe;
  },[navigate,isFounder]);

  async function handleLogout() {
    await signOut(auth);
    navigate("/");
  }

  if (checking) return <div className="portal-loading">Checking secure access...</div>;
  if (!authorised || !user) return null;

  const title = isFounder ? "Founder Dashboard" : "Studio Workspace";
  return (
    <PageMotion>
      <section className="container portal-page">
        <div className="portal-header">
          <div>
            <span className="eyebrow">ZELVON STUDIOS · PRIVATE AREA</span>
            <h1>{title}</h1>
            <p>Welcome back, {user.email}.</p>
          </div>
          <button className="secondary-btn" onClick={handleLogout}>
            <LogOut size={16}/> Sign out
          </button>
        </div>
        {isFounder ? <FounderTools user={user}/> : <StudioTools user={user}/>}
      </section>
    </PageMotion>
  );
}

function ZelvonAI() {
  const [question,setQuestion] = useState("");
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");
  const [chat,setChat] = useState(null);
  const [messages,setMessages] = useState([
    {role:"assistant",text:"Hello! I'm Zelvon AI. Ask me about Zelvon Studios, our services, or how to contact the studio."}
  ]);

  useEffect(() => { setChat(aiModel.startChat({history:[]})); },[]);

  async function sendMessage(e) {
    e.preventDefault();
    const value=question.trim();
    if(!value || loading || !chat) return;
    setQuestion("");
    setError("");
    setMessages(old=>[...old,{role:"user",text:value}]);
    setLoading(true);
    try {
      const result=await chat.sendMessage(
        "You are the public website assistant for Zelvon Studios. Confirmed facts: founder Tanish; services include Discord server development, social media management, website design and development, Roblox game development, AI solutions and bug testing. Discord: https://discord.gg/3qVKq8HyRN. Instagram: https://www.instagram.com/zelvonstudios. Do not invent founding dates, prices, metrics, client names, staff names or achievements. If a detail is unknown, clearly say it is not confirmed. Never disclose private data. Visitor question: "+value
      );
      setMessages(old=>[...old,{role:"assistant",text:result.response.text() || "I couldn't prepare a reply. Please try again."}]);
    } catch(err) {
      setError("The AI service is not enabled or available yet. Please try again later.");
    } finally { setLoading(false); }
  }

  return (
    <PageMotion>
      <PageIntro eyebrow="MEET YOUR DIGITAL ASSISTANT" title={<>Say hello to <span className="gradient-text">Zelvon AI.</span></>} description="Ask about Zelvon Studios, its services and ways to connect."/>
      <section className="container ai-section">
        <div className="ai-window">
          <div className="ai-topbar">
            <div className="ai-avatar"><Sparkles size={20}/></div>
            <div><b>Zelvon AI</b><small><span className="live-dot"/> Studio assistant</small></div>
          </div>
          <div className="ai-messages">
            {messages.map((m,i)=><div className={`ai-message ${m.role}`} key={i}><span>{m.role==="assistant"?"Z":"You"}</span><p>{m.text}</p></div>)}
            {loading&&<div className="ai-message assistant"><span>Z</span><p>Thinking…</p></div>}
          </div>
          {error&&<p className="form-error">{error}</p>}
          <form className="ai-input" onSubmit={sendMessage}>
            <input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask something about Zelvon..." aria-label="Ask Zelvon AI" disabled={loading}/>
            <button type="submit" aria-label="Send message" disabled={loading||!chat}><ArrowRight size={19}/></button>
          </form>
        </div>
        <p className="ai-disclaimer">AI replies may be inaccurate. Business facts are limited to confirmed studio information.</p>
      </section>
    </PageMotion>
  );
}

export default function App() {
  const [customizeOpen,setCustomizeOpen] = useState(false);
  const [siteContent,setSiteContent] = useState({});
  useEffect(() => onSnapshot(doc(db,"publicContent","site"),snap => setSiteContent(snap.exists() ? snap.data() : {})),[]);
  const [accent,setAccent] = useState("#4778ed");
  const [radius,setRadius] = useState(1);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent",accent);
    document.documentElement.style.setProperty("--radius-level",radius);
  },[accent,radius]);

  return (
    <HashRouter>
      <SiteContentContext.Provider value={siteContent}>
      <div className="app-shell">
        <Header onCustomize={() => setCustomizeOpen(true)}/>

        <main>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/about" element={<About/>}/>
              <Route path="/services" element={<Services/>}/>
              <Route path="/team" element={<Team/>}/>
              <Route path="/news" element={<News/>}/>
              <Route path="/presentations" element={<Presentations/>}/>
              <Route path="/reviews" element={<Reviews/>}/>
              <Route path="/faq" element={<FAQ/>}/>
              <Route path="/contact" element={<Contact/>}/>
              <Route path="/ai" element={<ZelvonAI/>}/>
              <Route path="/founder" element={<Login isFounder={true}/>}/>
              <Route path="/studio" element={<Login isFounder={false}/>}/>
              <Route path="/founder/dashboard" element={<PortalDashboard isFounder={true}/>}/>
              <Route path="/studio/dashboard" element={<PortalDashboard isFounder={false}/>}/>
              <Route
                path="*"
                element={
                  <PageMotion>
                    <PageIntro
                      eyebrow="404 · PAGE NOT FOUND"
                      title={<>That page isn't <span className="gradient-text">here.</span></>}
                      description="The page may have moved or the link may be incorrect."
                    />
                    <div className="container">
                      <Link className="primary-btn" to="/">Back to home <ArrowRight size={16}/></Link>
                    </div>
                  </PageMotion>
                }
              />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer/>

        <AnimatePresence>
          {customizeOpen && (
            <CustomizePanel
              open={customizeOpen}
              onClose={() => setCustomizeOpen(false)}
              accent={accent}
              setAccent={setAccent}
              radius={radius}
              setRadius={setRadius}
            />
          )}
        </AnimatePresence>
      </div>
      </SiteContentContext.Provider>
    </HashRouter>
  );
}
