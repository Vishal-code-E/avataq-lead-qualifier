import { useNavigate } from 'react-router-dom'
import { useIsMobile } from '../hooks/useIsMobile.js'

const BLUE = "#1A17DE"
const BG = "#F4F3EE"
const CARD = "#ffffff"
const BORDER = "#E2E8F0"
const TEXT = "#0F0F0F"
const MUTED = "#64748B"

const DEMOS = [
  {
    number: "01",
    title: "AI Lead Qualifier",
    description: "Paste any lead inquiry and get an instant score, priority classification, and a ready-to-send personalised reply — in under 5 seconds.",
    tags: ["Lead Scoring", "Email Draft", "Priority Tagging"],
    path: "/demo/lead-qualifier",
  },
  {
    number: "02",
    title: "Smart Proposal Generator",
    description: "Fill a short brief and generate a full consulting proposal with scope, phases, pricing, and next steps — instantly.",
    tags: ["Proposal Writing", "Scope of Work", "Pricing Table"],
    path: "/demo/proposal-generator",
  },
  {
    number: "03",
    title: "Client Onboarding Automator",
    description: "Watch a 4-stage pipeline fire in real time — intake form, welcome email, document checklist, and follow-up scheduling.",
    tags: ["Pipeline Automation", "Email Sequences", "Doc Collection"],
    path: "/demo/onboarding-automator",
  },
]

export default function Home() {
  const navigate = useNavigate()
  const isMobile = useIsMobile()

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "'Inter', system-ui, sans-serif", color: TEXT, padding: isMobile ? "28px 16px" : "48px 20px" }}>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}} .demo-card{transition:transform 0.2s ease,box-shadow 0.2s ease;cursor:pointer} .demo-card:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,0.08)!important}`}</style>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: isMobile ? 36 : 52, animation: "fadeUp 0.4s ease" }}>
          <img src="/logo.png" alt="AVATAQ" style={{ height: isMobile ? 28 : 36, width: "auto", margin: "0 auto 20px", display: "block" }} />
          <div style={{ width: 32, height: 2, background: BLUE, margin: "0 auto 18px", borderRadius: 2 }} />
          <h1 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-0.03em", lineHeight: 1.2 }}>
            AI Automation Demo Suite
          </h1>
          <p style={{ color: MUTED, fontSize: isMobile ? 14 : 15, maxWidth: 440, margin: "0 auto", lineHeight: 1.65 }}>
            Live demos showing how AVATAQ automates the most time-consuming workflows for consultancy agencies.
          </p>
        </div>

        {/* Demo Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
          {DEMOS.map((demo, i) => (
            <div key={demo.number} className="demo-card" onClick={() => navigate(demo.path)} style={{
              background: CARD, borderRadius: 14, border: `1px solid ${BORDER}`,
              padding: isMobile ? "18px 16px" : "22px 24px",
              display: "flex", alignItems: isMobile ? "flex-start" : "center",
              gap: isMobile ? 14 : 18, boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              animation: `fadeUp ${0.3 + i * 0.08}s ease`,
              flexDirection: isMobile ? "column" : "row"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, width: "100%" }}>
                {/* Number */}
                <div style={{
                  width: isMobile ? 44 : 50, height: isMobile ? 44 : 50, borderRadius: 12,
                  background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: isMobile ? 16 : 18, fontWeight: 800, color: BLUE, flexShrink: 0,
                  letterSpacing: "-0.02em"
                }}>{demo.number}</div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: BLUE, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>Demo {demo.number}</div>
                  <h2 style={{ fontSize: isMobile ? 15 : 16, fontWeight: 700, margin: "0 0 4px", letterSpacing: "-0.01em" }}>{demo.title}</h2>
                  {!isMobile && <p style={{ color: MUTED, fontSize: 13, margin: 0, lineHeight: 1.55 }}>{demo.description}</p>}
                </div>

                {/* Arrow on mobile */}
                {isMobile && (
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5H8M8 5L5 2M8 5L5 8" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                )}
              </div>

              {isMobile && (
                <p style={{ color: MUTED, fontSize: 13, margin: "0", lineHeight: 1.55 }}>{demo.description}</p>
              )}

              {/* Tags + CTA row */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: isMobile ? "100%" : "auto", gap: 12 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {demo.tags.map(tag => (
                    <span key={tag} style={{ padding: "3px 9px", borderRadius: 100, background: "#EEF0FF", color: BLUE, fontSize: 11, fontWeight: 600 }}>{tag}</span>
                  ))}
                </div>
                {!isMobile && (
                  <button onClick={e => { e.stopPropagation(); navigate(demo.path) }} style={{
                    background: BLUE, color: "#fff", border: "none", borderRadius: 9,
                    padding: "9px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer",
                    whiteSpace: "nowrap", flexShrink: 0
                  }}>Launch →</button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", paddingTop: 20, borderTop: `1px solid ${BORDER}` }}>
          <img src="/logo.png" alt="AVATAQ" style={{ height: 18, width: "auto", margin: "0 auto 8px", display: "block", opacity: 0.5 }} />
          <p style={{ fontSize: 11, color: "#94A3B8", margin: 0 }}>avataq.in · AI Automation Agency</p>
        </div>
      </div>
    </div>
  )
}
