import { useState } from "react"
import Nav from "../components/Nav.jsx"

const BLUE = "#1A17DE"
const AMBER = "#D97706"
const BG = "#F4F3EE"
const CARD = "#ffffff"
const BORDER = "#E2E8F0"
const TEXT = "#0F0F0F"
const MUTED = "#64748B"
const GREEN = "#16A34A"

const DOCS_BY_SERVICE = {
  "Study Abroad Consulting": ["Valid passport (scan, all pages)", "Academic transcripts (last 3 years)", "English proficiency score (IELTS/TOEFL)", "Statement of purpose — draft 1", "2× letters of recommendation", "Financial proof of funds", "CV / resume (updated)", "Previous visa records (if any)"],
  "Immigration Consulting": ["Passport (primary + all previous)", "Birth certificate", "Marriage certificate (if applicable)", "Police clearance certificate", "Employment records (3 years)", "Bank statements (6 months)", "Medical examination records", "Proof of residence"],
  "Career Coaching": ["Updated resume / CV", "LinkedIn profile URL", "Current job description", "Career goals document", "Professional certifications", "References (2 contacts)", "Portfolio or work samples", "Assessment questionnaire (to be sent)"],
  "Education Counselling": ["Previous academic records", "Entrance exam scores", "Extracurricular records", "Teacher recommendation letters", "Personal statement draft", "Activity list", "Any existing applications", "Parent/guardian consent form"],
}

const SERVICES = Object.keys(DOCS_BY_SERVICE)

const inputStyle = { width: "100%", padding: "10px 12px", borderRadius: 8, border: `1.5px solid ${BORDER}`, fontSize: 14, outline: "none", boxSizing: "border-box", background: "#F8FAFC", fontFamily: "inherit", color: TEXT, transition: "border-color 0.2s ease" }

function buildPipeline(form) {
  const first = form.clientName.split(" ")[0] || "there"
  const docs = DOCS_BY_SERVICE[form.service] || DOCS_BY_SERVICE["Study Abroad Consulting"]
  const startDate = form.startDate || "your chosen date"
  const followUpDate = form.startDate
    ? new Date(new Date(form.startDate).getTime() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })
    : "3 days from now"

  return [
    {
      id: 1,
      icon: "📋",
      label: "Intake form sent",
      sublabel: `Sent to ${form.clientEmail || form.clientName}`,
      color: BLUE,
      bgColor: "#EEF0FF",
      delay: 1000,
      content: {
        type: "form",
        title: "Intake form dispatched",
        body: `A personalised intake form has been sent to ${form.clientEmail || "[client email]"} with conditional questions based on their service type: ${form.service}.`,
        preview: {
          label: "Form link sent via email",
          fields: ["Personal details & background", "Goals and timeline expectations", `${form.service}-specific questions`, "Preferred communication channel", "Emergency contact information"]
        }
      }
    },
    {
      id: 2,
      icon: "✉️",
      label: "Welcome email dispatched",
      sublabel: `To: ${form.clientEmail || form.clientName}`,
      color: GREEN,
      bgColor: "#F0FDF4",
      delay: 2200,
      content: {
        type: "email",
        title: "Welcome email sent",
        preview: `Subject: Welcome to ${form.agencyName || "our agency"}, ${first}! Here's what happens next.\n\nHi ${first},\n\nWelcome aboard — we're genuinely excited to work with you.\n\nYour ${form.service} journey starts on ${startDate}. Here's what to expect in the next 48 hours:\n\n  1. You'll receive an intake form (just sent — check your inbox)\n  2. Your consultant will review it within 24 hours\n  3. We'll schedule your kick-off call and share a personalised action plan\n\nIn the meantime, your document checklist is also on its way — getting these ready early saves a lot of time later.\n\nAny questions? Just reply to this email.\n\nWarm regards,\n${form.agencyName || "The Team"}\n${form.service} Division`
      }
    },
    {
      id: 3,
      icon: "📁",
      label: "Document checklist created",
      sublabel: `${docs.length} items · ${form.service}`,
      color: AMBER,
      bgColor: "#FFFBEB",
      delay: 3400,
      content: {
        type: "docs",
        title: "Document checklist generated",
        body: `Tailored to ${form.service} — ${docs.length} required documents identified`,
        docs
      }
    },
    {
      id: 4,
      icon: "📅",
      label: "Follow-up call scheduled",
      sublabel: `${followUpDate} · 30 min`,
      color: "#7C3AED",
      bgColor: "#F5F3FF",
      delay: 4600,
      content: {
        type: "calendar",
        title: "Follow-up call booked",
        body: `A 30-minute onboarding call has been auto-scheduled for ${followUpDate}. A calendar invite is on its way to ${form.clientEmail || "[client email]"}.`,
        details: {
          date: followUpDate,
          duration: "30 minutes",
          type: "Video call (Google Meet)",
          agenda: ["Review completed intake form", "Walk through document checklist", "Set goals and 30-day milestones", "Answer client questions"],
          confirmLink: "Calendar invite sent via email"
        }
      }
    }
  ]
}

function StepCard({ step, isActive, isDone, isUpcoming }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
      borderRadius: 12, border: `1.5px solid ${isDone ? step.color : isActive ? step.color : BORDER}`,
      background: isDone ? step.bgColor : isActive ? step.bgColor : "#F8FAFC",
      transition: "all 0.4s ease", opacity: isUpcoming ? 0.4 : 1,
      marginBottom: 8
    }}>
      <div style={{
        width: 38, height: 38, borderRadius: 10, background: isDone || isActive ? step.color : BORDER,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        fontSize: isDone ? 14 : 18, transition: "all 0.3s ease"
      }}>
        {isDone
          ? <svg width="14" height="11" viewBox="0 0 14 11" fill="none"><path d="M1 5.5L5 9.5L13 1.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          : <span style={{ filter: isActive ? "none" : "grayscale(1)", opacity: isActive ? 1 : 0.5 }}>{step.icon}</span>
        }
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: isDone || isActive ? step.color : MUTED }}>{step.label}</div>
        <div style={{ fontSize: 12, color: MUTED, marginTop: 1 }}>{step.sublabel}</div>
      </div>
      {isActive && (
        <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: step.color, animation: `pulse 1s ease-in-out ${i * 0.2}s infinite` }} />
          ))}
        </div>
      )}
      {isDone && <span style={{ fontSize: 11, fontWeight: 700, color: step.color, background: step.bgColor, padding: "2px 8px", borderRadius: 100, border: `1px solid ${step.color}`, whiteSpace: "nowrap" }}>Done</span>}
    </div>
  )
}

function ContentCard({ step }) {
  if (!step) return null
  const { content, color, bgColor } = step

  if (content.type === "email") {
    return (
      <div style={{ background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, overflow: "hidden" }}>
        <div style={{ padding: "10px 16px", background: bgColor, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
          <span style={{ fontSize: 12, fontWeight: 700, color }}>Email sent</span>
        </div>
        <pre style={{ margin: 0, padding: "14px 16px", fontSize: 12.5, lineHeight: 1.65, color: "#334155", whiteSpace: "pre-wrap", fontFamily: "'Fira Code','Courier New',monospace", overflowX: "auto" }}>{content.preview}</pre>
      </div>
    )
  }

  if (content.type === "form") {
    return (
      <div style={{ background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, overflow: "hidden" }}>
        <div style={{ padding: "10px 16px", background: bgColor, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
          <span style={{ fontSize: 12, fontWeight: 700, color }}>Intake form dispatched</span>
        </div>
        <div style={{ padding: "14px 16px" }}>
          <p style={{ fontSize: 13, color: MUTED, marginBottom: 12, lineHeight: 1.5 }}>{content.body}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {content.preview.fields.map((field, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", background: "#F8FAFC", borderRadius: 7, border: `1px solid ${BORDER}` }}>
                <div style={{ width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${BORDER}`, background: "#fff", flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: "#475569" }}>{field}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (content.type === "docs") {
    return (
      <div style={{ background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, overflow: "hidden" }}>
        <div style={{ padding: "10px 16px", background: bgColor, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
            <span style={{ fontSize: 12, fontWeight: 700, color }}>{content.title}</span>
          </div>
          <span style={{ fontSize: 11, color, fontWeight: 600 }}>{content.docs.length} documents</span>
        </div>
        <div style={{ padding: "12px 16px" }}>
          <p style={{ fontSize: 12, color: MUTED, marginBottom: 10 }}>{content.body}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {content.docs.map((doc, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 7, padding: "6px 10px", background: "#FFFBEB", borderRadius: 7, border: "1px solid #FDE68A" }}>
                <div style={{ width: 14, height: 14, borderRadius: 3, border: `1.5px solid ${AMBER}`, flexShrink: 0, marginTop: 1 }} />
                <span style={{ fontSize: 12, color: "#92400E", lineHeight: 1.4 }}>{doc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (content.type === "calendar") {
    return (
      <div style={{ background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, overflow: "hidden" }}>
        <div style={{ padding: "10px 16px", background: bgColor, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
          <span style={{ fontSize: 12, fontWeight: 700, color }}>{content.title}</span>
        </div>
        <div style={{ padding: "14px 16px" }}>
          <p style={{ fontSize: 13, color: MUTED, marginBottom: 12, lineHeight: 1.5 }}>{content.body}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
            {[
              { label: "Date", value: content.details.date },
              { label: "Duration", value: content.details.duration },
              { label: "Format", value: content.details.type },
              { label: "Status", value: "Confirmed ✓" },
            ].map(item => (
              <div key={item.label} style={{ padding: "8px 10px", background: "#F5F3FF", borderRadius: 7, border: "1px solid #DDD6FE" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#7C3AED", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>{item.label}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4C1D95" }}>{item.value}</div>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Call agenda</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {content.details.agenda.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#EDE9FE", fontSize: 10, fontWeight: 700, color: "#7C3AED", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
                  <span style={{ fontSize: 12, color: "#4C1D95" }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}

export default function OnboardingAutomator() {
  const [form, setForm] = useState({ clientName: "", clientEmail: "", agencyName: "", service: "Study Abroad Consulting", startDate: "" })
  const [stage, setStage] = useState("input")
  const [pipeline, setPipeline] = useState([])
  const [activeStep, setActiveStep] = useState(-1)
  const [doneSteps, setDoneSteps] = useState([])
  const [selectedStep, setSelectedStep] = useState(null)
  const [elapsed, setElapsed] = useState(0)

  const runPipeline = () => {
    if (!form.clientName.trim()) return
    const steps = buildPipeline(form)
    setPipeline(steps)
    setStage("running")
    setActiveStep(0)
    setDoneSteps([])
    setSelectedStep(null)
    const start = Date.now()

    steps.forEach((step, i) => {
      setTimeout(() => setActiveStep(i), step.delay - 1000)
      setTimeout(() => {
        setDoneSteps(p => [...p, step.id])
        setSelectedStep(step)
        if (i === steps.length - 1) {
          setElapsed(Math.round((Date.now() - start) / 100) / 10)
          setTimeout(() => setStage("done"), 400)
        }
      }, step.delay)
    })
  }

  const reset = () => { setStage("input"); setPipeline([]); setActiveStep(-1); setDoneSteps([]); setSelectedStep(null); setElapsed(0) }
  const valid = form.clientName.trim().length > 0

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "'Inter', system-ui, sans-serif", color: TEXT, padding: "28px 16px" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}} @keyframes pulse{0%,100%{opacity:0.4;transform:scale(0.8)}50%{opacity:1;transform:scale(1)}} input:focus,select:focus{border-color:${AMBER}!important} .svc-opt{cursor:pointer;transition:all 0.15s ease}`}</style>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <Nav demoLabel="Demo 03 · Onboarding Automator" />
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", color: AMBER, textTransform: "uppercase", marginBottom: 5 }}>AVATAQ · Demo 03</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0, letterSpacing: "-0.025em" }}>Client Onboarding Automator</h1>
          <p style={{ margin: "5px 0 0", color: MUTED, fontSize: 14 }}>Watch a 4-stage pipeline fire in real time — intake, email, docs, scheduling</p>
        </div>

        {stage === "input" && (
          <div style={{ background: CARD, borderRadius: 16, padding: 28, border: `1px solid ${BORDER}`, animation: "fadeUp 0.3s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 6, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Client name <span style={{ color: AMBER }}>*</span></label>
                <input placeholder="e.g. Priya Sharma" value={form.clientName} onChange={e => setForm(p => ({ ...p, clientName: e.target.value }))} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 6, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Client email</label>
                <input placeholder="e.g. priya@email.com" value={form.clientEmail} onChange={e => setForm(p => ({ ...p, clientEmail: e.target.value }))} style={inputStyle} />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 6, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Your agency name</label>
                <input placeholder="e.g. Bright Path Consultancy" value={form.agencyName} onChange={e => setForm(p => ({ ...p, agencyName: e.target.value }))} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 6, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Service start date</label>
                <input type="date" value={form.startDate} onChange={e => setForm(p => ({ ...p, startDate: e.target.value }))} style={inputStyle} />
              </div>
            </div>
            <div style={{ marginBottom: 22 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 8, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Service type</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {SERVICES.map(svc => (
                  <div key={svc} className="svc-opt" onClick={() => setForm(p => ({ ...p, service: svc }))} style={{ padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${form.service === svc ? AMBER : BORDER}`, background: form.service === svc ? "#FFFBEB" : "#F8FAFC" }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: form.service === svc ? AMBER : TEXT }}>{svc}</div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={runPipeline} disabled={!valid} style={{ width: "100%", padding: "14px", background: valid ? AMBER : BORDER, color: valid ? "#fff" : "#94A3B8", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: valid ? "pointer" : "not-allowed", transition: "all 0.2s ease" }}>
              Run onboarding pipeline →
            </button>
            <p style={{ textAlign: "center", fontSize: 12, color: "#94A3B8", marginTop: 12 }}>Watch 4 automations trigger live — takes about 5 seconds</p>
          </div>
        )}

        {(stage === "running" || stage === "done") && (
          <div style={{ animation: "fadeUp 0.3s ease" }}>
            {/* Status banner */}
            <div style={{ background: stage === "done" ? GREEN : AMBER, borderRadius: 12, padding: "14px 20px", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {stage === "running"
                  ? <div style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.75s linear infinite", flexShrink: 0 }} />
                  : <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M1 7L6.5 12.5L17 1" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                }
                <span style={{ color: "#fff", fontSize: 14, fontWeight: 700 }}>
                  {stage === "running" ? `Pipeline running — ${form.clientName}` : `Onboarding complete — ${form.clientName}`}
                </span>
              </div>
              {stage === "done" && (
                <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 12, fontWeight: 600 }}>
                  4 automations · {elapsed}s
                </span>
              )}
            </div>

            {/* Pipeline steps */}
            <div style={{ background: CARD, borderRadius: 16, padding: 20, border: `1px solid ${BORDER}`, marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14 }}>
                Pipeline execution — {doneSteps.length}/4 complete
              </div>
              {pipeline.map((step) => {
                const isDone = doneSteps.includes(step.id)
                const isActive = activeStep === pipeline.indexOf(step) && !isDone
                const isUpcoming = pipeline.indexOf(step) > activeStep && !isDone
                return (
                  <div key={step.id} onClick={() => isDone && setSelectedStep(step)} style={{ cursor: isDone ? "pointer" : "default" }}>
                    <StepCard step={step} isActive={isActive} isDone={isDone} isUpcoming={isUpcoming} />
                  </div>
                )
              })}
              {stage === "done" && (
                <div style={{ marginTop: 8, padding: "10px 14px", background: "#F0FDF4", borderRadius: 8, borderLeft: "3px solid #16A34A", display: "flex", alignItems: "center", gap: 10 }}>
                  <svg width="14" height="11" viewBox="0 0 14 11" fill="none"><path d="M1 5.5L5 9.5L13 1.5" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#15803D" }}>All 4 automations triggered — client onboarded in {elapsed} seconds</span>
                </div>
              )}
            </div>

            {/* Selected step preview */}
            {selectedStep && (
              <div style={{ marginBottom: 14, animation: "fadeUp 0.3s ease" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
                  Step {pipeline.indexOf(selectedStep) + 1} output — {selectedStep.label}
                  <span style={{ marginLeft: 6, fontSize: 10, color: "#94A3B8", fontWeight: 500, textTransform: "none" }}>(tap any completed step to inspect)</span>
                </div>
                <ContentCard step={selectedStep} />
              </div>
            )}

            {!selectedStep && stage === "done" && (
              <div style={{ padding: "16px", background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, marginBottom: 14, textAlign: "center" }}>
                <div style={{ fontSize: 13, color: MUTED }}>← Tap any completed step above to inspect its output</div>
              </div>
            )}

            {stage === "done" && (
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={reset} style={{ flex: 1, padding: "13px", background: AMBER, color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                  ← Run another onboarding
                </button>
              </div>
            )}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 28, fontSize: 11, color: "#B0ADAD" }}>
          Powered by <span style={{ color: BLUE, fontWeight: 700 }}>AVATAQ</span> · AI Automation Agency · avataq.in
        </div>
      </div>
    </div>
  )
}
