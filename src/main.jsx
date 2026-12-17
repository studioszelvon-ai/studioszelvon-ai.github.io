import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

class AppErrorBoundary extends React.Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Zelvon Studios render failure:", error, info);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main style={{minHeight:"100svh",display:"grid",placeItems:"center",padding:24,background:"#f7f9ff",fontFamily:"system-ui,sans-serif",color:"#26344e"}}>
        <section style={{width:"min(100%,560px)",padding:28,border:"1px solid #e7ecf5",borderRadius:20,background:"#fff",boxShadow:"0 16px 45px #344b7512"}}>
          <p style={{fontSize:11,fontWeight:800,letterSpacing:".12em",color:"#4778ed"}}>ZELVON STUDIOS · RENDER DIAGNOSTIC</p>
          <h1 style={{fontSize:24,margin:"10px 0"}}>We couldn't render this page.</h1>
          <p style={{fontSize:14,lineHeight:1.65,color:"#68758e"}}>The website bundle loaded, but the React interface encountered an error. This is separate from Firebase security rules.</p>
          <pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",padding:13,borderRadius:10,background:"#f5f7fc",fontSize:12,color:"#9b4050"}}>{String(this.state.error?.message || this.state.error || "Unknown render error")}</pre>
          <button onClick={() => window.location.reload()} style={{border:0,borderRadius:10,padding:"12px 16px",background:"#4778ed",color:"#fff",fontWeight:700}}>Reload website</button>
        </section>
      </main>
    );
  }
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  document.body.innerHTML = "<main style='padding:32px;font-family:system-ui'>Zelvon Studios could not find its app root. Please contact the site administrator.</main>";
} else {
  try {
    createRoot(rootElement).render(
      <AppErrorBoundary>
        <React.StrictMode>
          <App />
        </React.StrictMode>
      </AppErrorBoundary>
    );
  } catch (error) {
    console.error("Zelvon Studios startup failure:", error);
    rootElement.innerHTML = "<main style='min-height:100svh;display:grid;place-items:center;padding:24px;background:#f7f9ff;font:14px system-ui;color:#26344e'><section style='max-width:520px;padding:24px;background:white;border:1px solid #e7ecf5;border-radius:18px'><h1>Website startup failed</h1><p id='startup-error'></p><button onclick='location.reload()'>Reload website</button></section></main>";
    const errorNode = document.getElementById("startup-error");
    if (errorNode) errorNode.textContent = String(error?.message || error);
  }
}
