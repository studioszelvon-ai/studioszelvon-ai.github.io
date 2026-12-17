import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Zelvon Studios render error:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:"24px",background:"#f7f9ff",fontFamily:"system-ui,sans-serif",color:"#202b43"}}>
          <section style={{width:"min(100%,560px)",padding:"28px",border:"1px solid #e7ebf5",borderRadius:"18px",background:"#fff",boxShadow:"0 12px 34px #354b7410"}}>
            <p style={{fontSize:"11px",fontWeight:800,letterSpacing:".12em",color:"#4778ed"}}>ZELVON STUDIOS · LOAD ERROR</p>
            <h1 style={{fontSize:"24px",margin:"10px 0"}}>The website hit a display error.</h1>
            <p style={{fontSize:"14px",lineHeight:1.6,color:"#68758e"}}>This is a website runtime error, not a Firebase security-rules message. Refresh once. If it continues, send the error code below to the site administrator.</p>
            <pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",padding:"12px",borderRadius:"10px",background:"#f5f7fc",fontSize:"12px",color:"#9b4050"}}>{String(this.state.error?.message || this.state.error || "Unknown render error")}</pre>
            <button onClick={() => window.location.reload()} style={{border:0,borderRadius:"10px",padding:"12px 16px",background:"#4778ed",color:"#fff",fontWeight:700}}>Refresh website</button>
          </section>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
