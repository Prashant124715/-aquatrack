import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllReports } from "../firebase/db";

export default function Home() {
  const [stats, setStats] = useState({ total: 0, pending: 0, resolved: 0 });

  useEffect(() => {
    async function loadStats() {
      const reports = await getAllReports();
      setStats({
        total: reports.length,
        pending: reports.filter((r) => r.status === "Pending").length,
        resolved: reports.filter((r) => r.status === "Resolved").length,
      });
    }
    loadStats();
  }, []);

  return (
    <div className="page">

      {/* ── Hero ───────────────────────────────────────────── */}
      <div className="fade-up" style={{
        background: "linear-gradient(135deg, #0a2540 0%, #1a6fc4 50%, #06b6d4 100%)",
        borderRadius: "28px",
        padding: "60px 52px",
        color: "white",
        marginBottom: "36px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 24px 64px rgba(10,37,64,0.25), 0 4px 16px rgba(10,37,64,0.15)",
      }}>
        {/* Decorative orbs */}
        <div style={{ position:"absolute", top:-80, right:-80, width:320, height:320, borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />
        <div style={{ position:"absolute", bottom:-60, right:120, width:200, height:200, borderRadius:"50%", background:"rgba(6,182,212,0.12)" }} />
        <div style={{ position:"absolute", top:40, right:200, width:80, height:80, borderRadius:"50%", background:"rgba(255,255,255,0.08)", animation:"float 4s ease-in-out infinite" }} />

        <div style={{ position:"relative", zIndex:1, maxWidth:580 }}>
          {/* Pill tag */}
          <div style={{
            display:"inline-flex", alignItems:"center", gap:8,
            background:"rgba(255,255,255,0.12)", backdropFilter:"blur(10px)",
            border:"1px solid rgba(255,255,255,0.2)",
            borderRadius:"99px", padding:"6px 16px", marginBottom:20,
            fontSize:13, fontWeight:600
          }}>
            <span style={{ width:8, height:8, borderRadius:"50%", background:"#4ade80", boxShadow:"0 0 8px #4ade80", display:"inline-block" }} />
            Community Water Safety Platform
          </div>

          <h1 style={{
            fontFamily:"'Syne', sans-serif",
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: 18,
            letterSpacing: "-0.03em",
          }}>
            Protect Your<br/>
            <span style={{ background:"linear-gradient(90deg,#93c5fd,#67e8f9)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              Water Sources
            </span>
          </h1>

          <p style={{ fontSize:17, opacity:0.85, lineHeight:1.7, marginBottom:32, maxWidth:440 }}>
            Report contaminated water instantly. Help authorities monitor and resolve water quality issues in your community.
          </p>

          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            <Link to="/report">
              <button className="btn" style={{
                background:"white", color:"#0a2540",
                fontFamily:"'Syne',sans-serif", fontWeight:700,
                padding:"13px 28px", fontSize:15,
                boxShadow:"0 8px 24px rgba(0,0,0,0.15)",
              }}>
                📝 Submit a Report
              </button>
            </Link>
            <Link to="/map">
              <button className="btn btn-glass" style={{ padding:"13px 28px", fontSize:15 }}>
                🗺️ View Live Map
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Stats ──────────────────────────────────────────── */}
      <div className="stats-row">
        {[
          { label:"Total Reports", value: stats.total, sub:"All time", color:"#1a6fc4", icon:"📊" },
          { label:"Pending Review", value: stats.pending, sub:"Needs attention", color:"#d97706", icon:"⏳" },
          { label:"Resolved", value: stats.resolved, sub:"Issues fixed", color:"#059669", icon:"✅" },
          { label:"Active Areas", value: Math.max(1, stats.total), sub:"Monitored zones", color:"#7c3aed", icon:"📍" },
        ].map((s, i) => (
          <div key={i} className={`stat-card fade-up-${i+1}`}>
            <div style={{ fontSize:24, marginBottom:8 }}>{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* ── How it works ───────────────────────────────────── */}
      <div className="fade-up-3" style={{ marginBottom:32 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:24 }}>
          <div style={{ width:4, height:24, background:"linear-gradient(180deg,#1a6fc4,#06b6d4)", borderRadius:99 }} />
          <h2 className="section-title">How it works</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:18 }}>
          {[
            { icon:"📸", title:"Take a Photo", desc:"Photograph the contaminated water source clearly", step:"01", color:"#eff6ff", border:"#bfdbfe" },
            { icon:"📍", title:"Share Location", desc:"GPS auto-detects your exact coordinates instantly", step:"02", color:"#f0fdf4", border:"#bbf7d0" },
            { icon:"✍️", title:"Describe Issue", desc:"Add details about color, smell, visible debris", step:"03", color:"#fefce8", border:"#fde68a" },
            { icon:"🚨", title:"Alert Sent", desc:"Authorities are notified and track the issue", step:"04", color:"#fef2f2", border:"#fecaca" },
          ].map((step, i) => (
            <div key={i} className="card-3d" style={{ padding:"24px 22px", background:step.color, border:`1px solid ${step.border}` }}>
              <div style={{
                display:"inline-flex", alignItems:"center", justifyContent:"center",
                width:44, height:44, borderRadius:12,
                background:"white", fontSize:22, marginBottom:14,
                boxShadow:"0 4px 12px rgba(0,0,0,0.08)",
              }}>
                {step.icon}
              </div>
              <div style={{
                fontFamily:"'Syne',sans-serif", fontSize:11, fontWeight:700,
                color:"var(--gray-400)", letterSpacing:"0.08em", marginBottom:6
              }}>
                STEP {step.step}
              </div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, marginBottom:6, color:"var(--gray-800)" }}>
                {step.title}
              </div>
              <div style={{ fontSize:13, color:"var(--gray-600)", lineHeight:1.5 }}>{step.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA Banner ─────────────────────────────────────── */}
      <div className="fade-up-4 card" style={{
        padding:"32px 36px",
        background:"linear-gradient(135deg,#eff6ff,#f0f9ff)",
        border:"1px solid #bfdbfe",
        display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:20,
      }}>
        <div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:700, color:"var(--blue-900)", marginBottom:6 }}>
            Ready to make a difference?
          </div>
          <div style={{ fontSize:14, color:"var(--gray-600)" }}>
            Your report takes less than 2 minutes and helps keep your community safe.
          </div>
        </div>
        <Link to="/report">
          <button className="btn btn-primary" style={{ padding:"13px 28px", fontSize:15 }}>
            Report Now →
          </button>
        </Link>
      </div>

    </div>
  );
}
