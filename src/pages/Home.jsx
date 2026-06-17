import { useNavigate } from 'react-router-dom'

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
    color: "#EEF0FF",
    accent: BLUE,
  },
  {
    number: "02",
    title: "Smart Proposal Generator",
    description: "Fill a short brief and generate a full, professional consulting proposal with scope, phases, pricing, and next steps — instantly.",
    tags: ["Proposal Writing", "Scope of Work", "Pricing Table"],
    path: "/demo/proposal-generator",
    color: "#F0FDF4",
    accent: "#16A34A",
  },
  {
    number: "03",
    title: "Client Onboarding Automator",
    description: "Watch a 4-stage onboarding pipeline fire in real time — intake form, welcome email, document checklist, and follow-up scheduling — all automated.",
    tags: ["Pipeline Automation", "Email Sequences", "Doc Collection"],
    path: "/demo/onboarding-automator",
    color: "#FFFBEB",
    accent: "#D97706",
  },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "'Inter', system-ui, sans-serif", color: TEXT, padding: "40px 16px" }}>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .demo-card { transition: transform 0.2s ease, box-shadow 0.2s ease; cursor: pointer; }
        .demo-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.08) !important; }
        .launch-btn:hover { opacity: 0.88; }
      `}</style>

      <div style={{ maxWidth: 760, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56, animation: "fadeUp 0.4s ease" }}>
          <div style={{
            width: 48, height: 48, background: BLUE, borderRadius: 12,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 800, color: "#fff", margin: "0 auto 20px",
            letterSpacing: "0.04em"
          }}>AQ</div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: BLUE, textTransform: "uppercase", marginBottom: 10 }}>
            AVATAQ · AI Automation Agency
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 700, margin: "0 0 14px", letterSpacing: "-0.03em", lineHeight: 1.15 }}>
            AI Automation Demo Suite
          </h1>
          <p style={{ color: MUTED, fontSize: 16, maxWidth: 480, margin: "0 auto", lineHeight: 1.6 }}>
            Live demos showing how AVATAQ automates the most time-consuming workflows for consultancy agencies.
          </p>
        </div>

        {/* Demo Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 48 }}>
          {DEMOS.map((demo, i) => (
            <div
              key={demo.number}
              className="demo-card"
              onClick={() => navigate(demo.path)}
              style={{
                background: CARD, borderRadius: 16, border: `1px solid ${BORDER}`,
                padding: 24, display: "flex", alignItems: "center", gap: 20,
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                animation: `fadeUp ${0.3 + i * 0.1}s ease`
              }}
            >
              {/* Number badge */}
              <div style={{
                width: 52, height: 52, borderRadius: 12, background: demo.color,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 800, color: demo.accent, flexShrink: 0,
                letterSpacing: "-0.02em"
              }}>
                {demo.number}
              </div>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: demo.accent, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
                  Demo {demo.number}
                </div>
                <h2 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 6px", letterSpacing: "-0.015em" }}>
                  {demo.title}
                </h2>
                <p style={{ color: MUTED, fontSize: 13, margin: "0 0 12px", lineHeight: 1.55 }}>
                  {demo.description}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {demo.tags.map(tag => (
                    <span key={tag} style={{
                      padding: "3px 10px", borderRadius: 100,
                      background: demo.color, color: demo.accent,
                      fontSize: 11, fontWeight: 600
                    }}>{tag}</span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button
                className="launch-btn"
                onClick={(e) => { e.stopPropagation(); navigate(demo.path) }}
                style={{
                  background: demo.accent, color: "#fff", border: "none",
                  borderRadius: 10, padding: "10px 18px", fontSize: 13,
                  fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap",
                  transition: "opacity 0.2s ease", flexShrink: 0
                }}
              >
                Launch →
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", paddingTop: 24, borderTop: `1px solid ${BORDER}` }}>
          <p style={{ fontSize: 12, color: "#94A3B8", margin: 0 }}>
            Built by <span style={{ color: BLUE, fontWeight: 700 }}>AVATAQ</span> · AI Automation Agency · avataq.in
          </p>
          <p style={{ fontSize: 11, color: "#C0BDBD", margin: "6px 0 0" }}>
            These demos simulate intelligent automation pipelines — zero API cost, production-ready logic.
          </p>
        </div>
      </div>
    </div>
  )
}
