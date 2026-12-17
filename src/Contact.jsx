import React, { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { db } from "./firebase";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  function update(field, value) {
    setForm(current => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    setError("");
    try {
      await addDoc(collection(db, "projectSubmissions"), {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        status: "New",
        source: "website",
        createdAt: serverTimestamp()
      });
      setForm({ name: "", email: "", subject: "", message: "" });
      setNotice("Your project enquiry has been sent. The studio will review it soon.");
    } catch (err) {
      console.error("Project enquiry submission failed:", err);
      setError("We couldn't send your enquiry. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <section className="page-intro container">
        <span className="eyebrow">LET'S BUILD SOMETHING</span>
        <h1>Tell us about your <span className="gradient-text">project.</span></h1>
        <p>Share your idea, goals or questions. Your enquiry goes to the Zelvon Studios private workspace.</p>
      </section>
      <section className="container contact-section" style={{paddingBottom: "clamp(64px, 9vw, 112px)"}}>
        <div className="contact-form" style={{maxWidth: 760, margin: "0 auto"}}>
          <div className="login-security-note"><Mail size={17}/><span>Project enquiries · Private studio inbox</span></div>
          <form onSubmit={submit}>
            <div className="contact-field">
              <label htmlFor="project-name">Your name</label>
              <input id="project-name" name="name" autoComplete="name" required maxLength={100} value={form.name} onChange={e => update("name", e.target.value)} />
            </div>
            <div className="contact-field">
              <label htmlFor="project-email">Email address</label>
              <input id="project-email" name="email" type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={e => update("email", e.target.value)} />
            </div>
            <div className="contact-field">
              <label htmlFor="project-subject">What do you need help with?</label>
              <input id="project-subject" name="subject" required maxLength={160} value={form.subject} onChange={e => update("subject", e.target.value)} placeholder="Website, Discord, Roblox, social media…" />
            </div>
            <div className="contact-field">
              <label htmlFor="project-message">Tell us about your project</label>
              <textarea id="project-message" name="message" required rows={6} maxLength={5000} value={form.message} onChange={e => update("message", e.target.value)} placeholder="Your goals, timeline and any details that will help us understand your idea." />
            </div>
            {notice && <p className="muted" role="status">{notice}</p>}
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="primary-btn" type="submit" disabled={busy}>
              {busy ? "Sending enquiry…" : "Send project enquiry"} <Send size={16}/>
            </button>
          </form>
        </div>
        <p className="muted" style={{textAlign:"center", marginTop:24}}>Prefer social? Find Zelvon Studios on Instagram or Discord using the links in the footer.</p>
      </section>
    </main>
  );
}
