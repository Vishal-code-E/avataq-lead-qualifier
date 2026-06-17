import { useState } from "react"
import Nav from "../components/Nav.jsx"
import { useIsMobile } from "../hooks/useIsMobile.js"

const BLUE = "#1A17DE"
const BG = "#F4F3EE"
const CARD = "#ffffff"
const BORDER = "#E2E8F0"
const TEXT = "#0F0F0F"
const MUTED = "#64748B"
const HIGH_COLOR = "#DC2626"
const MED_COLOR = "#D97706"
const LOW_COLOR = "#16A34A"

function analyzeLead({ name, country, budget, inquiry }) {
  const text = (inquiry + " " + country + " " + budget).toLowerCase()
  const urgencyKw = ["urgent","asap","soon","deadline","immediately","this year","next year","2025","2026","fall intake","spring intake","january","september","october"]
  const intentKw = ["apply","admission","enroll","visa","scholarship","university","college","degree","masters","mba","phd","bachelor","undergraduate","graduate","program","course"]
  const premiumKw = ["top university","ivy","harvard","mit","stanford","oxford","cambridge","ranking","best university","tier 1","georgia tech","ut austin"]
  const budgetKw = ["affordable","cheap","limited budget","scholarship","financial aid","loan","funding","low budget"]
  const urgency = urgencyKw.filter(w => text.includes(w))
  const intent = intentKw.filter(w => text.includes(w))
  const premium = premiumKw.filter(w => text.includes(w))
  const budgetConcern = budgetKw.filter(w => text.includes(w))
  let score = 42
  score += Math.min(urgency.length * 13, 26)
  score += Math.min(intent.length * 6, 20)
  score += premium.length * 9
  score -= budgetConcern.length * 4
  const budgetNum = parseInt((budget || "").replace(/[^0-9]/g, ""))
  if (budgetNum >= 30000) score += 10
  else if (budgetNum >= 15000) score += 6
  else if (budgetNum > 0 && budgetNum < 5000) score -= 7
  const wordCount = inquiry.trim().split(/\s+/).length
  if (wordCount > 80) score += 8
  else if (wordCount > 40) score += 4
  score = Math.min(Math.max(Math.round(score), 18), 97)
  let category = "General inquiry"
  if (text.includes("visa")) category = "Visa assistance"
  else if (intent.some(w => ["scholarship","financial aid"].includes(w)) || budgetConcern.length > 1) category = "Scholarship guidance"
  else if (intent.some(w => ["masters","mba","phd","graduate"].includes(w))) category = "Graduate admissions"
  else if (intent.some(w => ["bachelor","undergraduate"].includes(w))) category = "Undergraduate admissions"
  else if (intent.length > 1) category = "Admissions consulting"
  const priority = score >= 72 ? "High" : score >= 46 ? "Medium" : "Low"
  let intentLabel = "Exploring options"
  if (score >= 82) intentLabel = "Ready to commit"
  else if (score >= 68) intentLabel = "Actively researching"
  else if (premium.length > 0) intentLabel = "Premium service seeker"
  else if (urgency.length > 0) intentLabel = "Time-sensitive inquiry"
  const signals = []
  if (urgency.length > 0) signals.push(`Urgency: "${urgency.slice(0,2).join('", "')}"`)
  if (country) signals.push(`Destination: ${country}`)
  if (intent.length > 0) signals.push(`Clear ${category.toLowerCase()} intent`)
  if (premium.length > 0) signals.push("Interest in top-ranked institutions")
  if (budgetConcern.length > 0) signals.push("Scholarship / funding awareness")
  if (wordCount > 60) signals.push("Detailed message — high engagement")
  if (signals.length === 0) signals.push("Standard inquiry profile")
  const nextAction = { High: "Call within 24 hours — high conversion probability", Medium: "Send info pack + follow up within 48 hours", Low: "Add to nurture sequence, re-engage in 7 days" }[priority]
  return { score, category, priority, intentLabel, signals, nextAction }
}

function generateEmail(name, country, result) {
  const first = name ? name.split(" ")[0] : "there"
  const dest = country || "your target destination"
  if (result.priority === "High") return `Subject: Your ${dest} admission plan — let's talk\n\nHi ${first},\n\nThank you for reaching out. Based on your message, you're serious about studying in ${dest} — and that's exactly the kind of student we love working with.\n\nSuggested next steps:\n  1. 30-minute discovery call this week (complimentary)\n  2. Profile assessment to identify your strongest university matches\n  3. Application timeline mapping for your intake\n\nWe've guided 200+ students to top universities — 94% offer rate.\n\nWould Tuesday or Wednesday work for a quick call?\n\nLooking forward to it,\n[Your Name]\nSenior Admissions Consultant`
  if (result.priority === "Medium") return `Subject: Studying in ${dest} — your next steps\n\nHi ${first},\n\nThanks for getting in touch! Studying in ${dest} is a great goal.\n\nA couple of quick questions:\n  • What's your target intake?\n  • Do you have a specific program in mind?\n  • Are you exploring scholarship options?\n\nI'm sharing our free guide: "10 things every student must know before applying abroad."\n\nFeel free to reply with any questions.\n\nBest,\n[Your Name]\nAdmissions Consultant`
  return `Subject: Study abroad resources for ${dest}\n\nHi ${first},\n\nThanks for your interest! I've added you to our newsletter covering scholarships, deadlines, and rankings for ${dest}.\n\nWhen you're ready to take the next step, we're here.\n\nBest,\n[Your Name]\nStudy Abroad Consultant`
}

const STEPS = [
  { id: 1, label: "Scanning inquiry for intent signals...", ms: 850 },
  { id: 2, label: "Scoring lead quality across 6 parameters...", ms: 950 },
  { id: 3, label: "Classifying category and priority level...", ms: 750 },
  { id: 4, label: "Generating personalised reply draft...", ms: 1050 },
]

function ScoreRing({ score, color, size = 130 }) {
  const r = (size / 2) - 10
  const circ = 2 * Math.PI * r
  return (
    <div style={{ position: "relative", width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: "absolute", transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={BORDER} strokeWidth="8" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={circ} strokeDashoffset={circ - (score / 100) * circ} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)" }} />
      </svg>
      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div style={{ fontSize: size > 110 ? 32 : 26, fontWeight: 700, color, lineHeight: 1, letterSpacing: "-0.03em" }}>{score}</div>
        <div style={{ fontSize: 10, color: MUTED, fontWeight: 500, marginTop: 2 }}>/100</div>
      </div>
    </div>
  )
}

export default function LeadQualifier() {
  const isMobile = useIsMobile()
  const [form, setForm] = useState({ name: "", country: "", budget: "", inquiry: "" })
  const [stage, setStage] = useState("input")
  const [currentStep, setCurrentStep] = useState(-1)
  const [doneSteps, setDoneSteps] = useState([])
  const [result, setResult] = useState(null)
  const [email, setEmail] = useState("")
  const [copied, setCopied] = useState(false)

  const qualify = () => {
    if (!form.inquiry.trim()) return
    setStage("processing"); setCurrentStep(0); setDoneSteps([])
    let t = 0
    STEPS.forEach((step, i) => {
      setTimeout(() => setCurrentStep(i), t); t += step.ms
      setTimeout(() => setDoneSteps(p => [...p, step.id]), t - 80)
    })
    setTimeout(() => {
      const r = analyzeLead(form)
      setResult(r); setEmail(generateEmail(form.name, form.country, r)); setStage("results")
    }, t + 200)
  }
  const reset = () => { setStage("input"); setResult(null); setEmail(""); setCopied(false); setCurrentStep(-1); setDoneSteps([]) }
  const copyEmail = () => { navigator.clipboard.writeText(email).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  const prioColor = { High: HIGH_COLOR, Medium: MED_COLOR, Low: LOW_COLOR }
  const prioBg = { High: "#FEF2F2", Medium: "#FFFBEB", Low: "#F0FDF4" }
  const valid = form.inquiry.trim().length > 0
  const P = isMobile ? 16 : 24

  const inputStyle = { width: "100%", padding: "10px 12px", borderRadius: 8, border: `1.5px solid ${BORDER}`, fontSize: 14, outline: "none", boxSizing: "border-box", background: "#F8FAFC", fontFamily: "inherit", color: TEXT, transition: "border-color 0.2s ease" }

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "'Inter', system-ui, sans-serif", color: TEXT, padding: isMobile ? "20px 14px" : "28px 16px" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}} input:focus,textarea:focus{border-color:${BLUE}!important}`}</style>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <Nav demoLabel="Demo 01 · Lead Qualifier" />

        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 22, gap: 12 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", color: BLUE, textTransform: "uppercase", marginBottom: 4 }}>AVATAQ · Demo 01</div>
            <h1 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, margin: 0, letterSpacing: "-0.025em" }}>AI Lead Qualifier</h1>
            <p style={{ margin: "4px 0 0", color: MUTED, fontSize: 13 }}>Instant scoring &amp; reply draft for study abroad consultancies</p>
          </div>
          {stage === "results" && (
            <button onClick={reset} style={{ background: "transparent", border: `1.5px solid ${BORDER}`, borderRadius: 8, padding: "7px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer", color: TEXT, whiteSpace: "nowrap", flexShrink: 0 }}>← New lead</button>
          )}
        </div>

        {stage === "input" && (
          <div style={{ background: CARD, borderRadius: 14, padding: P, border: `1px solid ${BORDER}`, animation: "fadeUp 0.3s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12, marginBottom: 12 }}>
              {[{ key: "name", label: "Lead name", placeholder: "e.g. Arjun Sharma" }, { key: "country", label: "Country of interest", placeholder: "e.g. USA, UK, Canada" }].map(f => (
                <div key={f.key}>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 5, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>{f.label}</label>
                  <input placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} style={inputStyle} />
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 5, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Budget (annual, USD)</label>
              <input placeholder="e.g. $20,000 or 'need scholarship'" value={form.budget} onChange={e => setForm(p => ({ ...p, budget: e.target.value }))} style={inputStyle} />
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 5, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Lead's inquiry message <span style={{ color: BLUE }}>*</span></label>
              <textarea rows={isMobile ? 4 : 5} value={form.inquiry} onChange={e => setForm(p => ({ ...p, inquiry: e.target.value }))} placeholder="Paste the lead's message here — from WhatsApp, email, DM, or contact form..." style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }} />
            </div>
            <button onClick={qualify} disabled={!valid} style={{ width: "100%", padding: "13px", background: valid ? BLUE : BORDER, color: valid ? "#fff" : "#94A3B8", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: valid ? "pointer" : "not-allowed", transition: "all 0.2s ease" }}>
              Qualify this lead →
            </button>
            <p style={{ textAlign: "center", fontSize: 12, color: "#94A3B8", marginTop: 10 }}>Paste any real inquiry to see how it scores</p>
          </div>
        )}

        {stage === "processing" && (
          <div style={{ background: CARD, borderRadius: 14, padding: isMobile ? "36px 20px" : "44px 32px", border: `1px solid ${BORDER}`, textAlign: "center", animation: "fadeUp 0.3s ease" }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: BLUE, margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 20, height: 20, border: "2.5px solid rgba(255,255,255,0.25)", borderTop: "2.5px solid #fff", borderRadius: "50%", animation: "spin 0.75s linear infinite" }} />
            </div>
            <h2 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 6px" }}>Analysing lead...</h2>
            <p style={{ color: MUTED, fontSize: 13, margin: "0 0 28px" }}>Running through the qualification pipeline</p>
            <div style={{ textAlign: "left", maxWidth: 380, margin: "0 auto" }}>
              {STEPS.map((step, i) => {
                const done = doneSteps.includes(step.id), active = i === currentStep && !done, upcoming = i > currentStep
                return (
                  <div key={step.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, opacity: upcoming ? 0.25 : 1, transition: "opacity 0.35s ease" }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", flexShrink: 0, background: done ? LOW_COLOR : active ? BLUE : BORDER, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.3s ease" }}>
                      {done ? <svg width="9" height="7" viewBox="0 0 9 7" fill="none"><path d="M1 3.5L3 5.5L8 1" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg> : active ? <div style={{ width: 5, height: 5, background: "#fff", borderRadius: "50%" }} /> : null}
                    </div>
                    <span style={{ fontSize: 13, color: upcoming ? MUTED : TEXT }}>{step.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {stage === "results" && result && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            {/* Score + Meta */}
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "148px 1fr", gap: 12, marginBottom: 12 }}>
              <div style={{ background: CARD, borderRadius: 14, border: `1px solid ${BORDER}`, padding: 18, display: "flex", flexDirection: isMobile ? "row" : "column", alignItems: "center", justifyContent: isMobile ? "flex-start" : "center", gap: isMobile ? 16 : 0 }}>
                {!isMobile && <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Lead score</div>}
                <ScoreRing score={result.score} color={prioColor[result.priority]} size={isMobile ? 90 : 120} />
                {isMobile && (
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>Lead score</div>
                    <span style={{ display: "inline-block", padding: "4px 12px", borderRadius: 100, background: prioBg[result.priority], color: prioColor[result.priority], fontSize: 13, fontWeight: 700 }}>{result.priority} Priority</span>
                  </div>
                )}
              </div>
              <div style={{ background: CARD, borderRadius: 14, border: `1px solid ${BORDER}`, padding: 18 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  {[
                    !isMobile && { label: "Priority", value: `${result.priority} priority`, color: prioColor[result.priority], bg: prioBg[result.priority], pill: true },
                    { label: "Category", value: result.category },
                    { label: "Intent signal", value: result.intentLabel },
                    { label: "Word count", value: `${form.inquiry.trim().split(/\s+/).length} words` },
                  ].filter(Boolean).map(({ label, value, color, bg, pill }) => (
                    <div key={label}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5 }}>{label}</div>
                      {pill ? <span style={{ display: "inline-block", padding: "4px 11px", borderRadius: 100, background: bg, color, fontSize: 12, fontWeight: 700 }}>{value}</span> : <div style={{ fontSize: 13, fontWeight: 600, color: TEXT }}>{value}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Signals */}
            <div style={{ background: CARD, borderRadius: 14, border: `1px solid ${BORDER}`, padding: 18, marginBottom: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Signals detected</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 14 }}>
                {result.signals.map((s, i) => <span key={i} style={{ padding: "4px 11px", background: "#EEF0FF", color: BLUE, borderRadius: 100, fontSize: 12, fontWeight: 500 }}>{s}</span>)}
              </div>
              <div style={{ padding: "10px 13px", background: "#F8F8FF", borderRadius: 8, borderLeft: `3px solid ${BLUE}` }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: BLUE, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>Recommended action</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: TEXT }}>{result.nextAction}</div>
              </div>
            </div>

            {/* Email */}
            <div style={{ background: CARD, borderRadius: 14, border: `1px solid ${BORDER}`, padding: 18 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em" }}>AI-drafted reply</div>
                <button onClick={copyEmail} style={{ background: copied ? LOW_COLOR : BLUE, color: "#fff", border: "none", borderRadius: 7, padding: "5px 13px", fontSize: 12, fontWeight: 700, cursor: "pointer", transition: "all 0.2s ease" }}>{copied ? "✓ Copied" : "Copy email"}</button>
              </div>
              <pre style={{ background: "#F8FAFC", borderRadius: 9, padding: isMobile ? "12px 13px" : "14px 16px", fontSize: 12.5, lineHeight: 1.7, color: "#1E293B", whiteSpace: "pre-wrap", fontFamily: "'Fira Code','Courier New',monospace", margin: 0, border: `1px solid ${BORDER}`, overflowX: "auto" }}>{email}</pre>
            </div>
            <div style={{ textAlign: "center", marginTop: 16 }}>
              <button onClick={reset} style={{ background: "transparent", border: `1.5px solid ${BORDER}`, borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", color: MUTED }}>← Qualify another lead</button>
            </div>
          </div>
        )}
        <div style={{ textAlign: "center", marginTop: 24, fontSize: 11, color: "#B0ADAD" }}>
          <img src="/logo.png" alt="AVATAQ" style={{ height: 14, width: "auto", display: "inline-block", verticalAlign: "middle", marginRight: 5, opacity: 0.4 }} />
          avataq.in · AI Automation Agency
        </div>
      </div>
    </div>
  )
}
