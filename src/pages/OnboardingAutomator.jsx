import { useState } from "react"
import Nav from "../components/Nav.jsx"
import { useIsMobile } from "../hooks/useIsMobile.js"

const BLUE = "#1A17DE"
const BG = "#F4F3EE"
const CARD = "#ffffff"
const BORDER = "#E2E8F0"
const TEXT = "#0F0F0F"
const MUTED = "#64748B"
const LOW_COLOR = "#16A34A"

const STEP_COLORS = ["#1A17DE","#16A34A","#D97706","#7C3AED"]
const STEP_BGS    = ["#EEF0FF","#F0FDF4","#FFFBEB","#F5F3FF"]

const DOCS_BY_SERVICE = {
  "Study Abroad Consulting": ["Valid passport (scan, all pages)","Academic transcripts (3 years)","English proficiency score (IELTS/TOEFL)","Statement of purpose — draft","2× letters of recommendation","Financial proof of funds","CV / resume (updated)","Previous visa records (if any)"],
  "Immigration Consulting": ["Passport (primary + previous)","Birth certificate","Marriage certificate (if applicable)","Police clearance certificate","Employment records (3 years)","Bank statements (6 months)","Medical examination records","Proof of residence"],
  "Career Coaching": ["Updated resume / CV","LinkedIn profile URL","Current job description","Career goals document","Professional certifications","2 professional references","Portfolio or work samples","Assessment questionnaire"],
  "Education Counselling": ["Previous academic records","Entrance exam scores","Extracurricular records","Teacher recommendation letters","Personal statement draft","Activity list","Any existing applications","Parent/guardian consent form"],
}

const SERVICES = Object.keys(DOCS_BY_SERVICE)

const inputStyle = { width: "100%", padding: "10px 12px", borderRadius: 8, border: `1.5px solid ${BORDER}`, fontSize: 14, outline: "none", boxSizing: "border-box", background: "#F8FAFC", fontFamily: "inherit", color: TEXT, transition: "border-color 0.2s ease" }

function buildPipeline(form) {
  const first = form.clientName.split(" ")[0] || "there"
  const docs = DOCS_BY_SERVICE[form.service] || DOCS_BY_SERVICE["Study Abroad Consulting"]
  const followUpDate = form.startDate
    ? new Date(new Date(form.startDate).getTime() + 3 * 86400000).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })
    : "3 days from today"

  return [
    {
      id: 1, icon: "📋", label: "Intake form sent", sublabel: `Sent to ${form.clientEmail || form.clientName}`, delay: 1000,
      content: { type: "form", fields: ["Personal details & background", "Goals and timeline expectations", `${form.service}-specific questions`, "Preferred communication channel", "Emergency contact information"] }
    },
    {
      id: 2, icon: "✉️", label: "Welcome email dispatched", sublabel: `To: ${form.clientEmail || "[client email]"}`, delay: 2400,
      content: { type: "email", text: `Subject: Welcome to ${form.agencyName || "our agency"}, ${first}!\n\nHi ${first},\n\nWelcome aboard — we're excited to work with you.\n\nYour ${form.service} journey starts ${form.startDate || "soon"}. Here's what happens next:\n\n  1. Intake form is in your inbox — please complete it\n  2. Your consultant reviews it within 24 hours\n  3. We schedule your kick-off call with a personalised plan\n\nYour document checklist is also on its way.\n\nAny questions? Just reply here.\n\nWarm regards,\n${form.agencyName || "The Team"}` }
    },
    {
      id: 3, icon: "📁", label: "Document checklist created", sublabel: `${docs.length} items · ${form.service}`, delay: 3700,
      content: { type: "docs", docs, service: form.service }
    },
    {
      id: 4, icon: "📅", label: "Follow-up call scheduled", sublabel: `${followUpDate} · 30 min`, delay: 5000,
      content: { type: "calendar", date: followUpDate, email: form.clientEmail || "[client email]", agenda: ["Review completed intake form","Walk through document checklist","Set goals and 30-day milestones","Answer client questions"] }
    }
  ]
}

function ContentPreview({ step, isMobile }) {
  if (!step) return null
  const { content, id } = step
  const color = STEP_COLORS[id - 1]
  const bgColor = STEP_BGS[id - 1]
  const P = isMobile ? 12 : 16

  const Header = ({ label }) => (
    <div style={{ padding: "8px 14px", background: bgColor, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 7 }}>
      <div style={{ width: 7, height: 7, borderRadius: "50%", background: color }} />
      <span style={{ fontSize: 11, fontWeight: 700, color }}>{label}</span>
    </div>
  )

  if (content.type === "email") return (
    <div style={{ background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, overflow: "hidden" }}>
      <Header label="Email sent" />
      <pre style={{ margin: 0, padding: P, fontSize: 12, lineHeight: 1.65, color: "#334155", whiteSpace: "pre-wrap", fontFamily: "'Fira Code','Courier New',monospace", overflowX: "auto" }}>{content.text}</pre>
    </div>
  )

  if (content.type === "form") return (
    <div style={{ background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, overflow: "hidden" }}>
      <Header label="Intake form dispatched" />
      <div style={{ padding: P }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {content.fields.map((field, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", background: "#F8FAFC", borderRadius: 7, border: `1px solid ${BORDER}` }}>
              <div style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${BORDER}`, background: "#fff", flexShrink: 0 }} />
              <span style={{ fontSize: 12.5, color: "#475569" }}>{field}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  if (content.type === "docs") return (
    <div style={{ background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, overflow: "hidden" }}>
      <Header label={`Document checklist — ${content.docs.length} items`} />
      <div style={{ padding: P }}>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 5 }}>
          {content.docs.map((doc, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 7, padding: "6px 9px", background: STEP_BGS[2], borderRadius: 7, border: `1px solid #FDE68A` }}>
              <div style={{ width: 13, height: 13, borderRadius: 3, border: `1.5px solid ${STEP_COLORS[2]}`, flexShrink: 0, marginTop: 1 }} />
              <span style={{ fontSize: 11.5, color: "#92400E", lineHeight: 1.4 }}>{doc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  if (content.type === "calendar") return (
    <div style={{ background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, overflow: "hidden" }}>
      <Header label="Follow-up call booked" />
      <div style={{ padding: P }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
          {[{ label: "Date", value: content.date }, { label: "Duration", value: "30 minutes" }, { label: "Format", value: "Video call" }, { label: "Status", value: "Confirmed ✓" }].map(item => (
            <div key={item.label} style={{ padding: "9px 11px", background: STEP_BGS[3], borderRadius: 8, border: `1px solid #DDD6FE` }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#7C3AED", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>{item.label}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#4C1D95" }}>{item.value}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Agenda</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {content.agenda.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 16, height: 16, borderRadius: "50%", background: STEP_BGS[3], fontSize: 9, fontWeight: 700, color: "#7C3AED", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
              <span style={{ fontSize: 12, color: "#4C1D95" }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
  return null
}

export default function OnboardingAutomator() {
  const isMobile = useIsMobile()
  const [form, setForm] = useState({ clientName: "", clientEmail: "", agencyName: "", service: "Study Abroad Consulting", startDate: "" })
  const [stage, setStage] = useState("input")
  const [pipeline, setPipeline] = useState([])
  const [activeStep, setActiveStep] = useState(-1)
  const [doneSteps, setDoneSteps] = useState([])
  const [selectedStep, setSelectedStep] = useState(null)
  const [elapsed, setElapsed] = useState(0)
  const P = isMobile ? 16 : 22

  const runPipeline = () => {
    if (!form.clientName.trim()) return
    const steps = buildPipeline(form)
    setPipeline(steps); setStage("running"); setActiveStep(0); setDoneSteps([]); setSelectedStep(null)
    const start = Date.now()
    steps.forEach((step, i) => {
      setTimeout(() => setActiveStep(i), step.delay - 1100)
      setTimeout(() => {
        setDoneSteps(p => [...p, step.id])
        setSelectedStep(step)
        if (i === steps.length - 1) { setElapsed(Math.round((Date.now() - start) / 100) / 10); setTimeout(() => setStage("done"), 300) }
      }, step.delay)
    })
  }

  const reset = () => { setStage("input"); setPipeline([]); setActiveStep(-1); setDoneSteps([]); setSelectedStep(null); setElapsed(0) }
  const valid = form.clientName.trim().length > 0

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "'Inter', system-ui, sans-serif", color: TEXT, padding: isMobile ? "20px 14px" : "28px 16px" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}} @keyframes pulse{0%,100%{opacity:0.4;transform:scale(0.8)}50%{opacity:1;transform:scale(1)}} input:focus,select:focus{border-color:${BLUE}!important} .svc-opt{cursor:pointer;transition:all 0.15s ease}`}</style>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <Nav demoLabel="Demo 03 · Onboarding Automator" />
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", color: BLUE, textTransform: "uppercase", marginBottom: 4 }}>AVATAQ · Demo 03</div>
          <h1 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, margin: 0, letterSpacing: "-0.025em" }}>Client Onboarding Automator</h1>
          <p style={{ margin: "4px 0 0", color: MUTED, fontSize: 13 }}>Watch a 4-stage pipeline fire in real time — intake, email, docs, scheduling</p>
        </div>

        {stage === "input" && (
          <div style={{ background: CARD, borderRadius: 14, padding: P, border: `1px solid ${BORDER}`, animation: "fadeUp 0.3s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 5, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Client name <span style={{ color: BLUE }}>*</span></label>
                <input placeholder="e.g. Priya Sharma" value={form.clientName} onChange={e => setForm(p => ({ ...p, clientName: e.target.value }))} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 5, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Client email</label>
                <input placeholder="e.g. priya@email.com" value={form.clientEmail} onChange={e => setForm(p => ({ ...p, clientEmail: e.target.value }))} style={inputStyle} />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 5, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Your agency name</label>
                <input placeholder="e.g. Bright Path Consultancy" value={form.agencyName} onChange={e => setForm(p => ({ ...p, agencyName: e.target.value }))} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 5, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Service start date</label>
                <input type="date" value={form.startDate} onChange={e => setForm(p => ({ ...p, startDate: e.target.value }))} style={inputStyle} />
              </div>
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 8, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Service type</label>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 7 }}>
                {SERVICES.map(svc => (
                  <div key={svc} className="svc-opt" onClick={() => setForm(p => ({ ...p, service: svc }))} style={{ padding: "9px 13px", borderRadius: 8, border: `1.5px solid ${form.service === svc ? BLUE : BORDER}`, background: form.service === svc ? "#EEF0FF" : "#F8FAFC", display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 14, height: 14, borderRadius: "50%", border: `2px solid ${form.service === svc ? BLUE : BORDER}`, background: form.service === svc ? BLUE : "transparent", flexShrink: 0 }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: form.service === svc ? BLUE : TEXT }}>{svc}</span>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={runPipeline} disabled={!valid} style={{ width: "100%", padding: "13px", background: valid ? BLUE : BORDER, color: valid ? "#fff" : "#94A3B8", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: valid ? "pointer" : "not-allowed", transition: "all 0.2s ease" }}>
              Run onboarding pipeline →
            </button>
            <p style={{ textAlign: "center", fontSize: 12, color: "#94A3B8", marginTop: 10 }}>Watch 4 automations trigger live — takes about 5 seconds</p>
          </div>
        )}

        {(stage === "running" || stage === "done") && (
          <div style={{ animation: "fadeUp 0.3s ease" }}>
            {/* Status banner */}
            <div style={{ background: stage === "done" ? LOW_COLOR : BLUE, borderRadius: 12, padding: isMobile ? "12px 16px" : "13px 20px", marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                {stage === "running"
                  ? <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.75s linear infinite", flexShrink: 0 }} />
                  : <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 6L5.5 10.5L15 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                }
                <span style={{ color: "#fff", fontSize: isMobile ? 13 : 14, fontWeight: 700 }}>
                  {stage === "running" ? `Running — ${form.clientName}` : `Complete — ${form.clientName}`}
                </span>
              </div>
              {stage === "done" && <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>4 automations · {elapsed}s</span>}
            </div>

            {/* Pipeline steps */}
            <div style={{ background: CARD, borderRadius: 14, padding: P, border: `1px solid ${BORDER}`, marginBottom: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
                Pipeline execution — {doneSteps.length}/4 complete
              </div>
              {pipeline.map((step, idx) => {
                const isDone = doneSteps.includes(step.id)
                const isActive = activeStep === idx && !isDone
                const isUpcoming = idx > activeStep && !isDone
                const color = STEP_COLORS[step.id - 1]
                const bgColor = STEP_BGS[step.id - 1]
                return (
                  <div key={step.id} onClick={() => isDone && setSelectedStep(step)} style={{ display: "flex", alignItems: "center", gap: 11, padding: "12px 13px", borderRadius: 10, border: `1.5px solid ${isDone ? color : isActive ? color : BORDER}`, background: isDone ? bgColor : isActive ? bgColor : "#F8FAFC", transition: "all 0.35s ease", opacity: isUpcoming ? 0.3 : 1, marginBottom: 8, cursor: isDone ? "pointer" : "default" }}>
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: isDone || isActive ? color : BORDER, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: isDone ? 13 : 16, transition: "all 0.3s ease" }}>
                      {isDone ? <svg width="13" height="10" viewBox="0 0 13 10" fill="none"><path d="M1 5L4.5 8.5L12 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        : <span style={{ filter: isActive ? "none" : "grayscale(1)", opacity: isActive ? 1 : 0.4 }}>{step.icon}</span>}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: isDone || isActive ? color : MUTED }}>{step.label}</div>
                      <div style={{ fontSize: 11, color: MUTED, marginTop: 1 }}>{step.sublabel}</div>
                    </div>
                    {isActive && (
                      <div style={{ display: "flex", gap: 3 }}>
                        {[0,1,2].map(i => <div key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: color, animation: `pulse 1s ease-in-out ${i*0.2}s infinite` }} />)}
                      </div>
                    )}
                    {isDone && <span style={{ fontSize: 10, fontWeight: 700, color, background: bgColor, padding: "2px 8px", borderRadius: 100, border: `1px solid ${color}`, whiteSpace: "nowrap", flexShrink: 0 }}>Done</span>}
                  </div>
                )
              })}
              {stage === "done" && (
                <div style={{ padding: "10px 13px", background: "#F0FDF4", borderRadius: 8, borderLeft: `3px solid ${LOW_COLOR}`, display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none"><path d="M1 5L4 8L11 1" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#15803D" }}>All 4 automations triggered — onboarded in {elapsed} seconds</span>
                </div>
              )}
            </div>

            {/* Step output */}
            {selectedStep && (
              <div style={{ marginBottom: 12, animation: "fadeUp 0.3s ease" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
                  Step {pipeline.indexOf(selectedStep) + 1} output
                  {stage === "done" && <span style={{ marginLeft: 6, fontWeight: 400, textTransform: "none", fontSize: 10, color: "#94A3B8" }}>— tap any step to inspect</span>}
                </div>
                <ContentPreview step={selectedStep} isMobile={isMobile} />
              </div>
            )}

            {stage === "done" && (
              <button onClick={reset} style={{ width: "100%", padding: "12px", background: BLUE, color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                ← Run another onboarding
              </button>
            )}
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
