import React, { useEffect, useState } from "react";
import {
  addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query,
  serverTimestamp, setDoc, updateDoc, where
} from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth, db, functions } from "./firebase";
import {
  Save, ShieldCheck, Plus, Trash2, ListTodo, UserPlus, Mail,
  PauseCircle, PlayCircle, BarChart3
} from "lucide-react";

const starterContent = {
  home: { eyebrow: "CREATIVE TECHNOLOGY STUDIO", title: "Ideas deserve a bigger digital life.", description: "We design digital experiences, build online communities and create technology that helps ideas move forward." },
  about: { story: "Zelvon Studios is a creative digital studio focused on helping people and organisations build a stronger online presence.", founder: "Tanish" },
  contact: { instagram: "https://www.instagram.com/zelvonstudios", discord: "https://discord.gg/3qVKq8HyRN" }
};
const permissionOptions = [
  ["editContent","Edit website content"],["manageTeam","Manage team profiles"],
  ["manageNews","Manage news and presentations"],["moderateReviews","Moderate reviews"],
  ["manageTasks","Manage workspace tasks"],["viewAnalytics","View analytics"]
];
function Panel({title,description,children}) {
 return <section className="portal-panel"><div className="portal-panel-heading"><div><h2>{title}</h2><p>{description}</p></div></div>{children}</section>;
}
export function FounderTools({user}) {
 const [json,setJson]=useState(""); const [contentStatus,setContentStatus]=useState("");
 const [metrics,setMetrics]=useState([]); const [staff,setStaff]=useState([]);
 const [staffEmail,setStaffEmail]=useState(""); const [staffName,setStaffName]=useState("");
 const [staffRole,setStaffRole]=useState("Member");
 const [staffPermissions,setStaffPermissions]=useState(["viewAnalytics"]);
 const [status,setStatus]=useState(""); const [creating,setCreating]=useState(false);
 const [tasks,setTasks]=useState([]); const [taskTitle,setTaskTitle]=useState("");
 useEffect(()=>{
  const a=onSnapshot(doc(db,"publicContent","site"),s=>setJson(JSON.stringify(s.exists()?s.data():starterContent,null,2)));
  const b=onSnapshot(collection(db,"publicMetrics"),s=>setMetrics(s.docs.map(d=>({id:d.id,...d.data()}))));
  const c=onSnapshot(collection(db,"staffProfiles"),s=>setStaff(s.docs.map(d=>({id:d.id,...d.data()}))));
  const d=onSnapshot(query(collection(db,"workspaceTasks"),orderBy("createdAt","desc")),s=>setTasks(s.docs.map(x=>({id:x.id,...x.data()}))));
  return ()=>{a();b();c();d();};
 },[]);
 async function saveContent(e){e.preventDefault();try{const parsed=JSON.parse(json);await setDoc(doc(db,"publicContent","site"),{...parsed,updatedAt:serverTimestamp(),updatedBy:user.uid});setContentStatus("Website content saved.");}catch(err){setContentStatus(err instanceof SyntaxError?"Invalid JSON. Check the format.":err.message);}}
 async function addStaff(e){
  e.preventDefault();setStatus("");setCreating(true);
  try{
   const create= httpsCallable(functions,"createStaffAccount");
   const result=await create({email:staffEmail.trim(),name:staffName.trim(),role:staffRole,permissions:Object.fromEntries(permissionOptions.map(([k])=>[k,staffPermissions.includes(k)]))});
   await sendPasswordResetEmail(auth,staffEmail.trim());
   setStatus("Account created for "+staffEmail+". A password setup email has been sent. The staff member can set their own password and sign in.");
   setStaffEmail("");setStaffName("");setStaffRole("Member");setStaffPermissions(["viewAnalytics"]);
  }catch(err){setStatus(err.code==="functions/not-found"?"Staff account backend is not deployed yet. Firebase setup is required before account creation can work.":(err.message||"Could not create staff account."));}
  finally{setCreating(false);}
 }
 async function toggleStaff(member,key,value){await updateDoc(doc(db,"staffProfiles",member.id),{[`permissions.${key}`]:value});}
 async function toggleActive(member){await updateDoc(doc(db,"staffProfiles",member.id),{active:!member.active});}
 async function removeStaff(member){if(window.confirm("Remove this staff member's portal access? Their Firebase sign-in account will remain, but the inactive/missing profile blocks portal access.")) await deleteDoc(doc(db,"staffProfiles",member.id));}
 async function saveMetric(m){const value=window.prompt("Enter the verified value for "+m.label,m.value??"");if(value===null)return;await setDoc(doc(db,"publicMetrics",m.id),{...m,value,verified:true,updatedAt:serverTimestamp(),updatedBy:user.uid});}
 async function seedMetrics(){const defs=[["communityReach","Community reach","Verified audience reach"],["clientHappiness","Client happiness","Measured satisfaction"],["projectsCompleted","Projects completed","Confirmed deliveries"],["communitiesBuilt","Communities built","Confirmed community launches"],["engagementGrowth","Engagement growth","Measured change"]];await Promise.all(defs.map(([id,label,note])=>setDoc(doc(db,"publicMetrics",id),{label,note,value:null,verified:false,createdAt:serverTimestamp()})));}
 async function createTask(e){e.preventDefault();if(!taskTitle.trim())return;await addDoc(collection(db,"workspaceTasks"),{title:taskTitle.trim(),status:"open",createdAt:serverTimestamp(),createdBy:user.uid,assignedUid:""});setTaskTitle("");}
 return <div className="portal-tools">
  <Panel title="Website content editor" description="Edit the current public content record.">
   <form onSubmit={saveContent}><textarea className="portal-json-editor" value={json} onChange={e=>setJson(e.target.value)} rows={18} spellCheck="false" aria-label="Website content JSON"/><div className="portal-actions"><button className="primary-btn" type="submit"><Save size={16}/> Save website content</button><span className="portal-status">{contentStatus}</span></div></form>
   <p className="portal-hint">This saves the central content document. Individual public pages still need to be connected to each editable field.</p>
  </Panel>
  <Panel title="Staff account manager" description="Create staff accounts by email. No Firebase UID entry and no password sharing required.">
   <form className="portal-staff-form" onSubmit={addStaff}>
    <input value={staffName} onChange={e=>setStaffName(e.target.value)} placeholder="Staff display name" required/>
    <input value={staffEmail} onChange={e=>setStaffEmail(e.target.value)} type="email" placeholder="Staff email address" required/>
    <select value={staffRole} onChange={e=>setStaffRole(e.target.value)}><option>Member</option><option>Helper</option><option>Moderator</option><option>Administrator</option><option>Content Manager</option></select>
    <p className="portal-hint">Choose exactly what this person can access:</p>
    <div className="portal-permissions">{permissionOptions.map(([key,label])=><label key={key}><input type="checkbox" checked={staffPermissions.includes(key)} onChange={e=>setStaffPermissions(old=>e.target.checked?[...old,key]:old.filter(x=>x!==key))}/>{label}</label>)}</div>
    <button className="primary-btn" disabled={creating}><UserPlus size={16}/>{creating?"Creating account…":"Create staff account & send setup email"}</button>
   </form>
   <p className="portal-hint">The staff member receives a secure password-setup email and chooses their own password. You can reset access without ever knowing their password.</p>
   <p className="portal-status">{status}</p>
   <div className="portal-staff-list">{staff.map(m=><article className="portal-staff-card" key={m.id}>
    <div className="portal-staff-top"><div><b>{m.name||m.email}</b><small>{m.email} · {m.role||"Member"} · {m.active?"Active":"Disabled"}</small></div><div className="portal-actions"><button type="button" onClick={()=>toggleActive(m)}>{m.active?<PauseCircle size={16}/>:<PlayCircle size={16}/>} {m.active?"Disable":"Enable"}</button><button type="button" onClick={()=>removeStaff(m)} aria-label="Remove staff"><Trash2 size={15}/></button></div></div>
    <div className="portal-permissions">{permissionOptions.map(([key,label])=><label key={key}><input type="checkbox" checked={!!m.permissions?.[key]} onChange={e=>toggleStaff(m,key,e.target.checked)}/>{label}</label>)}</div>
   </article>)}</div>
  </Panel>
  <Panel title="Verified analytics" description="Only publish figures you have evidence for.">
   <div className="portal-actions"><button type="button" onClick={seedMetrics}><Plus size={14}/> Add standard metric fields</button></div>
   <div className="portal-metric-list">{metrics.map(m=><article key={m.id}><div><b>{m.label||m.id}</b><small>{m.verified?"Verified":"Not verified"} · Current value: {m.value??"—"}</small></div><button type="button" onClick={()=>saveMetric(m)}>Update value</button></article>)}</div>
  </Panel>
  <Panel title="Workspace tasks" description="Create tasks for the Studio Portal.">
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
