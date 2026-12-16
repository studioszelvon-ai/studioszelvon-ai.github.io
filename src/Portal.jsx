import React, { useEffect, useMemo, useState } from "react";
import {
  addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query,
  serverTimestamp, setDoc, updateDoc, where
} from "firebase/firestore";
import { db } from "./firebase";
import {
  Save, Users, ShieldCheck, BarChart3, FileText, Plus, Trash2,
  CheckCircle2, Clock, ListTodo, RefreshCw
} from "lucide-react";

const starterContent = {
  home: {
    eyebrow: "CREATIVE TECHNOLOGY STUDIO",
    title: "Ideas deserve a bigger digital life.",
    description: "We design digital experiences, build online communities and create technology that helps ideas move forward."
  },
  about: {
    story: "Zelvon Studios is a creative digital studio focused on helping people and organisations build a stronger online presence.",
    founder: "Tanish"
  },
  contact: { instagram: "https://www.instagram.com/zelvonstudios", discord: "https://discord.gg/3qVKq8HyRN" }
};

const permissionOptions = [
  ["editContent","Edit website content"],
  ["manageTeam","Manage team profiles"],
  ["manageNews","Manage news and presentations"],
  ["moderateReviews","Moderate reviews"],
  ["manageTasks","Manage workspace tasks"],
  ["viewAnalytics","View analytics"]
];

function Panel({ title, description, children }) {
  return <section className="portal-panel">
    <div className="portal-panel-heading"><div><h2>{title}</h2><p>{description}</p></div></div>
    {children}
  </section>;
}

export function FounderTools({ user }) {
  const [content,setContent] = useState(null);
  const [json,setJson] = useState("");
  const [contentStatus,setContentStatus] = useState("");
  const [metrics,setMetrics] = useState([]);
  const [staff,setStaff] = useState([]);
  const [staffUid,setStaffUid] = useState("");
  const [staffEmail,setStaffEmail] = useState("");
  const [staffName,setStaffName] = useState("");
  const [staffPermissions,setStaffPermissions] = useState(["viewAnalytics"]);
  const [status,setStatus] = useState("");
  const [tasks,setTasks] = useState([]);
  const [taskTitle,setTaskTitle] = useState("");

  useEffect(() => {
    const unsubContent = onSnapshot(doc(db,"publicContent","site"), snap => {
      const next = snap.exists() ? snap.data() : starterContent;
      setContent(next);
      setJson(JSON.stringify(next,null,2));
    });
    const unsubMetrics = onSnapshot(collection(db,"publicMetrics"), snap =>
      setMetrics(snap.docs.map(d=>({id:d.id,...d.data()})))
    );
    const unsubStaff = onSnapshot(collection(db,"staffProfiles"), snap =>
      setStaff(snap.docs.map(d=>({id:d.id,...d.data()})))
    );
    const unsubTasks = onSnapshot(query(collection(db,"workspaceTasks"),orderBy("createdAt","desc")), snap =>
      setTasks(snap.docs.map(d=>({id:d.id,...d.data()})))
    );
    return () => { unsubContent();unsubMetrics();unsubStaff();unsubTasks(); };
  },[]);

  async function saveContent(e) {
    e.preventDefault();
    try {
      const parsed=JSON.parse(json);
      await setDoc(doc(db,"publicContent","site"),{...parsed,updatedAt:serverTimestamp(),updatedBy:user.uid});
      setContentStatus("Website content saved.");
    } catch(err) { setContentStatus(err instanceof SyntaxError ? "Invalid JSON. Check the format before saving." : err.message); }
  }

  async function addStaff(e) {
    e.preventDefault();
    if(!staffUid.trim() || !staffEmail.trim()) { setStatus("Enter the Firebase Auth user's UID and email.");return; }
    try {
      await setDoc(doc(db,"staffProfiles",staffUid.trim()),{
        uid:staffUid.trim(),email:staffEmail.trim(),name:staffName.trim(),
        active:true,permissions:Object.fromEntries(permissionOptions.map(([k])=>[k,staffPermissions.includes(k)])),
        createdAt:serverTimestamp(),createdBy:user.uid
      });
      setStaffUid("");setStaffEmail("");setStaffName("");setStatus("Staff profile saved. The person must already exist in Firebase Authentication.");
    } catch(err) { setStatus(err.message); }
  }

  async function toggleStaff(member, key, value) {
    await updateDoc(doc(db,"staffProfiles",member.id),{[`permissions.${key}`]:value});
  }
  async function toggleActive(member) {
    await updateDoc(doc(db,"staffProfiles",member.id),{active:!member.active});
  }
  async function removeStaff(member) {
    if(window.confirm("Remove this staff access profile? The Firebase Authentication account will remain unchanged.")) await deleteDoc(doc(db,"staffProfiles",member.id));
  }
  async function saveMetric(metric) {
    const value=window.prompt("Enter the verified value for "+metric.label,metric.value ?? "");
    if(value===null) return;
    await setDoc(doc(db,"publicMetrics",metric.id),{...metric,value,verified:true,updatedAt:serverTimestamp(),updatedBy:user.uid});
  }
  async function seedMetrics() {
    const defaults = [
      ["communityReach","Community reach","Verified audience reach"],
      ["clientHappiness","Client happiness","Measured satisfaction"],
      ["projectsCompleted","Projects completed","Confirmed deliveries"],
      ["communitiesBuilt","Communities built","Confirmed community launches"],
      ["engagementGrowth","Engagement growth","Measured change"]
    ];
    await Promise.all(defaults.map(([id,label,note])=>setDoc(doc(db,"publicMetrics",id),{label,note,value:null,verified:false,createdAt:serverTimestamp()})));
  }
  async function createTask(e) {
    e.preventDefault();
    if(!taskTitle.trim()) return;
    await addDoc(collection(db,"workspaceTasks"),{title:taskTitle.trim(),status:"open",createdAt:serverTimestamp(),createdBy:user.uid,assignedUid:""});
    setTaskTitle("");
  }

  return <div className="portal-tools">
    <Panel title="Website content editor" description="Edit the public content document. Changes are saved to Firestore.">
      <form onSubmit={saveContent}>
        <textarea className="portal-json-editor" value={json} onChange={e=>setJson(e.target.value)} rows={18} spellCheck="false" aria-label="Website content JSON"/>
        <div className="portal-actions"><button className="primary-btn" type="submit"><Save size={16}/> Save website content</button><span className="portal-status">{contentStatus}</span></div>
      </form>
      <p className="portal-hint">This creates a central content record. Public-page components still need to be connected to these fields before every edit appears on the live site.</p>
    </Panel>

    <Panel title="Staff access and permissions" description="Add an existing Firebase Authentication user by UID, then assign least-privilege permissions.">
      <form className="portal-staff-form" onSubmit={addStaff}>
        <input value={staffName} onChange={e=>setStaffName(e.target.value)} placeholder="Staff display name"/>
        <input value={staffEmail} onChange={e=>setStaffEmail(e.target.value)} type="email" placeholder="Staff email" required/>
        <input value={staffUid} onChange={e=>setStaffUid(e.target.value)} placeholder="Firebase Auth UID" required/>
        <div className="portal-permissions">{permissionOptions.map(([key,label])=><label key={key}><input type="checkbox" checked={staffPermissions.includes(key)} onChange={e=>setStaffPermissions(old=>e.target.checked?[...old,key]:old.filter(x=>x!==key))}/>{label}</label>)}</div>
        <button className="primary-btn"><Plus size={16}/> Save staff profile</button>
      </form>
      <p className="portal-hint">Create the person's account first in Firebase Authentication. Never ask them to share their password. Staff can sign in only when their profile is active.</p>
      <div className="portal-staff-list">{staff.map(member=><article className="portal-staff-card" key={member.id}>
        <div className="portal-staff-top"><div><b>{member.name||member.email||member.id}</b><small>{member.email} · {member.active?"Active":"Disabled"}</small></div><div className="portal-actions"><button type="button" onClick={()=>toggleActive(member)}>{member.active?"Disable":"Enable"}</button><button type="button" onClick={()=>removeStaff(member)} aria-label="Remove staff"><Trash2 size={15}/></button></div></div>
        <div className="portal-permissions">{permissionOptions.map(([key,label])=><label key={key}><input type="checkbox" checked={!!member.permissions?.[key]} onChange={e=>toggleStaff(member,key,e.target.checked)}/>{label}</label>)}</div>
      </article>)}</div>
      <p className="portal-status">{status}</p>
    </Panel>

    <Panel title="Verified analytics" description="Only mark figures verified when you have evidence for the value.">
      <div className="portal-actions"><button type="button" onClick={seedMetrics}><Plus size={14}/> Add standard metric fields</button></div>
      <div className="portal-metric-list">{metrics.map(m=><article key={m.id}><div><b>{m.label||m.id}</b><small>{m.verified?"Verified":"Not verified"} · Current value: {m.value??"—"}</small></div><button type="button" onClick={()=>saveMetric(m)}>Update value</button></article>)}</div>
      <p className="portal-hint">Analytics records are stored here; charts and public KPI cards still need to be wired to this collection.</p>
    </Panel>

    <Panel title="Workspace tasks" description="Create tasks for the Studio Portal. Assign a staff UID to restrict access.">
      <form className="portal-inline-form" onSubmit={createTask}><input value={taskTitle} onChange={e=>setTaskTitle(e.target.value)} placeholder="Task title" required/><button className="primary-btn"><Plus size={15}/> Add task</button></form>
      <div className="portal-task-list">{tasks.map(t=><article key={t.id}><ListTodo size={17}/><span>{t.title}</span><small>{t.status}</small><button type="button" onClick={()=>deleteDoc(doc(db,"workspaceTasks",t.id))}><Trash2 size={15}/></button></article>)}</div>
    </Panel>
  </div>;
}

export function StudioTools({ user }) {
  const [profile,setProfile]=useState(null);
  const [tasks,setTasks]=useState([]);
  const [error,setError]=useState("");
  useEffect(()=>{
    const unsubProfile=onSnapshot(doc(db,"staffProfiles",user.uid),snap=>setProfile(snap.exists()?snap.data():null));
    const unsubTasks=onSnapshot(query(collection(db,"workspaceTasks"),where("assignedUid","==",user.uid)),snap=>setTasks(snap.docs.map(d=>({id:d.id,...d.data()}))));
    return ()=>{unsubProfile();unsubTasks();};
  },[user.uid]);
  async function completeTask(task){await updateDoc(doc(db,"workspaceTasks",task.id),{status:task.status==="done"?"open":"done",updatedAt:serverTimestamp()});}
  return <div className="portal-tools">
    <Panel title="Your permissions" description="Your founder-assigned access.">
      {profile ? <div className="portal-permission-summary">{permissionOptions.filter(([key])=>profile.permissions?.[key]).map(([,label])=><span key={label}><ShieldCheck size={15}/>{label}</span>)}</div> : <p>Your staff profile is not active. Contact the founder.</p>}
    </Panel>
    <Panel title="Assigned tasks" description="Tasks assigned to your account.">
      {tasks.length ? tasks.map(t=><article className="portal-task-row" key={t.id}><div><b>{t.title}</b><small>{t.status}</small></div><button type="button" onClick={()=>completeTask(t)}>{t.status==="done"?"Reopen":"Mark complete"}</button></article>) : <p>No tasks are assigned to you yet.</p>}
    </Panel>
    {error&&<p>{error}</p>}
  </div>;
}
