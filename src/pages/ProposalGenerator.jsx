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

const SERVICES = {
  "Lead Qualification AI": {
    summary: (c, p) => `${c} currently handles lead qualification manually — creating delays, inconsistent follow-up, and lost opportunities. ${p ? `You shared: "${p}." ` : ""}This proposal outlines an intelligent scoring and auto-response system that qualifies every inquiry instantly, drafts personalised replies, and routes high-priority leads for immediate action.`,
    phases: [
      { name: "Discovery & audit", weeks: "Week 1", tasks: ["Map all lead sources (WhatsApp, email, forms, DMs)", "Define scoring parameters and qualification criteria", "Audit existing workflow and integration points"] },
      { name: "Build & integrate", weeks: "Weeks 2–3", tasks: ["Develop 6-parameter AI scoring engine", "Configure auto-reply drafts by priority tier", "Integrate with your CRM, Sheets, or Notion"] },
      { name: "Test & launch", weeks: "Week 4", tasks: ["Run 100 historical leads through the system", "Calibrate scoring thresholds with your team", "Live dashboard delivery + staff training"] }
    ],
    outcomes: ["Qualify leads 10× faster with zero manual effort", "Auto-draft personalised replies at scale", "Never miss a high-intent inquiry again"],
  },
  "Student Onboarding Automation": {
    summary: (c, p) => `${c}'s onboarding process involves multiple manual steps that create delays and drop-offs before the first session. ${p ? `You shared: "${p}." ` : ""}We propose a fully automated 4-stage onboarding pipeline — intake form to document collection to welcome email — that runs itself the moment a student enrols.`,
    phases: [
      { name: "Process mapping", weeks: "Week 1", tasks: ["End-to-end audit of current onboarding", "Identify all manual touch-points and bottlenecks", "Define automation triggers and conditional logic"] },
      { name: "Pipeline build", weeks: "Weeks 2–3", tasks: ["Automated intake form with conditional logic", "Welcome email sequence (3-touch, personalised)", "Dynamic document checklist per student profile", "Automated follow-up scheduler with reminders"] },
      { name: "Test & deploy", weeks: "Week 4", tasks: ["End-to-end testing with 20 mock students", "Edge case handling and error flows", "Team training and documentation handover"] }
    ],
    outcomes: ["Onboard students in minutes, not days", "Zero manual email writing for first 7 days", "100% document compliance before first session"],
  },
  "Cold Outreach Automation": {
    summary: (c, p) => `${c}'s outbound outreach relies on manual prospecting and one-size-fits-all messaging. ${p ? `You shared: "${p}." ` : ""}Our proposal delivers a personalised cold outreach system that researches each prospect, generates tailored messages, and manages multi-touch follow-up sequences automatically.`,
    phases: [
      { name: "ICP & channel setup", weeks: "Week 1", tasks: ["Define ideal customer profile (ICP) and targeting", "Audit current outreach channels", "Set up tracking and response monitoring"] },
      { name: "Automation build", weeks: "Weeks 2–3", tasks: ["Prospect research and list-building automation", "AI-personalised message generation by segment", "Multi-touch follow-up sequence (5-step)", "Reply detection and pipeline handoff"] },
      { name: "Launch & optimise", weeks: "Week 4", tasks: ["Soft launch with 50-prospect test batch", "A/B test subject lines and CTAs", "Reporting dashboard and conversion tracking"] }
    ],
    outcomes: ["Reach 5× more prospects with the same effort", "Personalised messages at scale — not templates", "Automated follow-up that never drops the ball"],
  },
  "Full Agency Suite": {
    summary: (c, p) => `${c} is ready to move from manual operations to a fully automated workflow — covering lead qualification, proposal generation, student onboarding, and outreach in one system. ${p ? `You shared: "${p}." ` : ""}This proposal outlines a comprehensive agency automation suite designed to save 20+ hours per week.`,
    phases: [
      { name: "Full audit & strategy", weeks: "Week 1", tasks: ["Agency-wide process audit", "Automation opportunity mapping", "Tech stack assessment and integration plan"] },
      { name: "Core systems build", weeks: "Weeks 2–4", tasks: ["Lead qualification engine", "Proposal auto-generation system", "Student onboarding pipeline", "CRM integration and data sync"] },
      { name: "Advanced layer", weeks: "Weeks 5–6", tasks: ["Cold outreach automation", "Follow-up sequence builder", "Unified reporting dashboard"] },
      { name: "Launch & handover", weeks: "Weeks 7–8", tasks: ["Full QA and stress testing", "Staff training sessions", "Documentation and SOPs"] }
    ],
    outcomes: ["Save 20+ hours per week on manual tasks", "Increase lead-to-client conversion by 40%", "Scale to 3× clients with the same team"],
  },
}

const BUDGETS = {
  "$500 – $700": { tier: "Starter", setup: 600, monthly: 175, includes: "Single module, basic integrations, 30-day support" },
  "$700 – $1,500": { tier: "Standard", setup: 1100, monthly: 225, includes: "Up to 2 modules, CRM integration, 60-day support" },
  "$1,500 – $3,000": { tier: "Premium", setup: 2400, monthly: 375, includes: "Full suite, all integrations, 90-day support + revisions" },
}

const TIMELINES = {
  "Urgent (1–2 weeks)": "Fast-track — condensed phases, daily check-ins, priority queue.",
  "Standard (2–4 weeks)": "Recommended — full discovery, build, and testing with no shortcuts.",
  "Flexible (4–8 weeks)": "Comprehensive — deeper customisation, additional QA, extended training.",
}

const STEPS = [
  { id: 1, label: "Analysing client requirements...", ms: 800 },
  { id: 2, label: "Structuring scope and phases...", ms: 900 },
  { id: 3, label: "Calculating investment breakdown...", ms: 750 },
  { id: 4, label: "Formatting proposal document...", ms: 1000 },
]

function Section({ number, title, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <div style={{ width: 22, height: 22, borderRadius: 6, background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: BLUE, flexShrink: 0 }}>{number}</div>
        <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em" }}>{title}</div>
      </div>
      {children}
      <div style={{ height: 1, background: BORDER, marginTop: 24 }} />
    </div>
  )
}

export default function ProposalGenerator() {
  const isMobile = useIsMobile()
  const [form, setForm] = useState({ clientName: "", agencyType: "", service: "Lead Qualification AI", budget: "$500 – $700", timeline: "Standard (2–4 weeks)", painPoint: "" })
  const [stage, setStage] = useState("input")
  const [currentStep, setCurrentStep] = useState(-1)
  const [doneSteps, setDoneSteps] = useState([])
  const [result, setResult] = useState(null)
  const [copied, setCopied] = useState(false)
  const P = isMobile ? 16 : 24

  const inputStyle = { width: "100%", padding: "10px 12px", borderRadius: 8, border: `1.5px solid ${BORDER}`, fontSize: 14, outline: "none", boxSizing: "border-box", background: "#F8FAFC", fontFamily: "inherit", color: TEXT, transition: "border-color 0.2s ease" }

  const generate = () => {
    if (!form.clientName.trim()) return
    setStage("processing"); setCurrentStep(0); setDoneSteps([])
    let t = 0
    STEPS.forEach((step, i) => {
      setTimeout(() => setCurrentStep(i), t); t += step.ms
      setTimeout(() => setDoneSteps(p => [...p, step.id]), t - 80)
    })
    setTimeout(() => {
      const svc = SERVICES[form.service]; const bdg = BUDGETS[form.budget]
      const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
      const ref = `AVQ-${Date.now().toString().slice(-6)}`
      setResult({ svc, bdg, today, ref, timeline: form.timeline, timelineNote: TIMELINES[form.timeline] })
      setStage("results")
    }, t + 200)
  }

  const reset = () => { setStage("input"); setResult(null); setCopied(false); setCurrentStep(-1); setDoneSteps([]) }

  const getProposalText = () => {
    if (!result) return ""
    const { svc, bdg, today, ref } = result
    return `CONSULTING PROPOSAL\nRef: ${ref} · ${today}\nPrepared for: ${form.clientName}${form.agencyType ? ` (${form.agencyType})` : ""}\nConfidential · AVATAQ Automation Agency\n\n1. EXECUTIVE SUMMARY\n${svc.summary(form.clientName, form.painPoint)}\n\n2. SCOPE OF WORK — ${form.service}\n${svc.phases.map((p,i) => `Phase ${i+1}: ${p.name} (${p.weeks})\n${p.tasks.map(t=>`  • ${t}`).join("\n")}`).join("\n\n")}\n\n3. INVESTMENT\nPackage: ${bdg.tier} · Setup: $${bdg.setup.toLocaleString()} · Monthly: $${bdg.monthly}/mo\nIncludes: ${bdg.includes}\n\n4. TIMELINE\n${form.timeline} — ${result.timelineNote}\n\n5. EXPECTED OUTCOMES\n${svc.outcomes.map(o=>`• ${o}`).join("\n")}\n\n6. WHY AVATAQ\n• Multi-model AI stack — right model for every task\n• 100% async delivery — no disruption to your operations\n• Outcome-focused — we measure time saved and revenue generated\n\n7. NEXT STEPS\n1. Review proposal and reply with questions\n2. Schedule 30-min discovery call\n3. Sign proposal and make initial payment\n4. Kickoff within 48 hours\n\nAVATAQ · avataq.in · Valid for 14 days`
  }

  const copyProposal = () => { navigator.clipboard.writeText(getProposalText()).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  const valid = form.clientName.trim().length > 0

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "'Inter', system-ui, sans-serif", color: TEXT, padding: isMobile ? "20px 14px" : "28px 16px" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}} input:focus,textarea:focus{border-color:${BLUE}!important} .radio-opt{cursor:pointer;transition:all 0.15s ease} .radio-opt:hover{border-color:${BLUE}!important}`}</style>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <Nav demoLabel="Demo 02 · Proposal Generator" />
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", color: BLUE, textTransform: "uppercase", marginBottom: 4 }}>AVATAQ · Demo 02</div>
          <h1 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, margin: 0, letterSpacing: "-0.025em" }}>Smart Proposal Generator</h1>
          <p style={{ margin: "4px 0 0", color: MUTED, fontSize: 13 }}>Fill a short brief → get a full consulting proposal in seconds</p>
        </div>

        {stage === "input" && (
          <div style={{ background: CARD, borderRadius: 14, padding: P, border: `1px solid ${BORDER}`, animation: "fadeUp 0.3s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 5, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Client / Agency name <span style={{ color: BLUE }}>*</span></label>
                <input placeholder="e.g. Bright Path Consultancy" value={form.clientName} onChange={e => setForm(p => ({ ...p, clientName: e.target.value }))} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 5, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>What they do</label>
                <input placeholder="e.g. Study abroad consultancy, US" value={form.agencyType} onChange={e => setForm(p => ({ ...p, agencyType: e.target.value }))} style={inputStyle} />
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 8, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Service needed</label>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 7 }}>
                {Object.keys(SERVICES).map(svc => (
                  <div key={svc} className="radio-opt" onClick={() => setForm(p => ({ ...p, service: svc }))} style={{ padding: "9px 13px", borderRadius: 8, border: `1.5px solid ${form.service === svc ? BLUE : BORDER}`, background: form.service === svc ? "#EEF0FF" : "#F8FAFC", display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 14, height: 14, borderRadius: "50%", border: `2px solid ${form.service === svc ? BLUE : BORDER}`, background: form.service === svc ? BLUE : "transparent", flexShrink: 0 }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: form.service === svc ? BLUE : TEXT }}>{svc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 8, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Budget range</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {Object.keys(BUDGETS).map(b => (
                    <div key={b} className="radio-opt" onClick={() => setForm(p => ({ ...p, budget: b }))} style={{ padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${form.budget === b ? BLUE : BORDER}`, background: form.budget === b ? "#EEF0FF" : "#F8FAFC", display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 14, height: 14, borderRadius: "50%", border: `2px solid ${form.budget === b ? BLUE : BORDER}`, background: form.budget === b ? BLUE : "transparent", flexShrink: 0 }} />
                      <span style={{ fontSize: 13, fontWeight: 600, color: form.budget === b ? BLUE : TEXT }}>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 8, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Delivery timeline</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {Object.keys(TIMELINES).map(t => (
                    <div key={t} className="radio-opt" onClick={() => setForm(p => ({ ...p, timeline: t }))} style={{ padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${form.timeline === t ? BLUE : BORDER}`, background: form.timeline === t ? "#EEF0FF" : "#F8FAFC", display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 14, height: 14, borderRadius: "50%", border: `2px solid ${form.timeline === t ? BLUE : BORDER}`, background: form.timeline === t ? BLUE : "transparent", flexShrink: 0 }} />
                      <span style={{ fontSize: 13, fontWeight: 600, color: form.timeline === t ? BLUE : TEXT }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 5, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Key pain point (optional)</label>
              <textarea rows={3} value={form.painPoint} onChange={e => setForm(p => ({ ...p, painPoint: e.target.value }))} placeholder="e.g. We spend 3 hours a day manually replying to leads and still miss follow-ups..." style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }} />
            </div>
            <button onClick={generate} disabled={!valid} style={{ width: "100%", padding: "13px", background: valid ? BLUE : BORDER, color: valid ? "#fff" : "#94A3B8", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: valid ? "pointer" : "not-allowed", transition: "all 0.2s ease" }}>
              Generate proposal →
            </button>
          </div>
        )}

        {stage === "processing" && (
          <div style={{ background: CARD, borderRadius: 14, padding: isMobile ? "36px 20px" : "44px 32px", border: `1px solid ${BORDER}`, textAlign: "center", animation: "fadeUp 0.3s ease" }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: BLUE, margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 20, height: 20, border: "2.5px solid rgba(255,255,255,0.25)", borderTop: "2.5px solid #fff", borderRadius: "50%", animation: "spin 0.75s linear infinite" }} />
            </div>
            <h2 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 6px" }}>Building your proposal...</h2>
            <p style={{ color: MUTED, fontSize: 13, margin: "0 0 28px" }}>Structuring scope, pricing, and delivery plan</p>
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
            {/* Proposal header */}
            <div style={{ background: BLUE, borderRadius: 14, padding: isMobile ? "20px 18px" : "22px 26px", marginBottom: 12, color: "#fff" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", opacity: 0.65, textTransform: "uppercase", marginBottom: 5 }}>Consulting Proposal</div>
                  <div style={{ fontSize: isMobile ? 18 : 20, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 3 }}>{form.clientName}</div>
                  {form.agencyType && <div style={{ fontSize: 12, opacity: 0.75 }}>{form.agencyType}</div>}
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 10, opacity: 0.65, marginBottom: 2 }}>Ref: {result.ref}</div>
                  <div style={{ fontSize: 11, opacity: 0.8 }}>{result.today}</div>
                  <span style={{ display: "inline-block", marginTop: 8, padding: "2px 10px", background: "rgba(255,255,255,0.18)", borderRadius: 100, fontSize: 11, fontWeight: 600 }}>{result.bdg.tier}</span>
                </div>
              </div>
            </div>

            {/* Body */}
            <div style={{ background: CARD, borderRadius: 14, padding: P, border: `1px solid ${BORDER}`, marginBottom: 12 }}>
              <Section number="01" title="Executive summary">
                <p style={{ fontSize: 13, lineHeight: 1.7, color: "#334155" }}>{result.svc.summary(form.clientName, form.painPoint)}</p>
              </Section>

              <Section number="02" title={`Scope of work — ${form.service}`}>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {result.svc.phases.map((phase, i) => (
                    <div key={i} style={{ padding: "12px 14px", background: "#F8FAFC", borderRadius: 10, border: `1px solid ${BORDER}` }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 6 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: TEXT }}>Phase {i + 1}: {phase.name}</div>
                        <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 9px", background: "#EEF0FF", color: BLUE, borderRadius: 100 }}>{phase.weeks}</span>
                      </div>
                      <ul style={{ margin: 0, paddingLeft: 16 }}>
                        {phase.tasks.map((task, j) => <li key={j} style={{ fontSize: 12.5, color: "#475569", lineHeight: 1.6, marginBottom: 2 }}>{task}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </Section>

              <Section number="03" title="Investment">
                <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr", gap: 10, marginBottom: 12 }}>
                  {[
                    { label: "Setup fee", value: `$${result.bdg.setup.toLocaleString()}` },
                    { label: "Monthly", value: `$${result.bdg.monthly}/mo` },
                    !isMobile && { label: "Package", value: result.bdg.tier },
                  ].filter(Boolean).map(item => (
                    <div key={item.label} style={{ padding: "12px 14px", background: "#F8FAFC", borderRadius: 10, border: `1px solid ${BORDER}` }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5 }}>{item.label}</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: BLUE, letterSpacing: "-0.02em" }}>{item.value}</div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: "9px 13px", background: "#EEF0FF", borderRadius: 8, borderLeft: `3px solid ${BLUE}` }}>
                  <span style={{ fontSize: 12, color: "#1A17DE" }}><strong>Includes:</strong> {result.bdg.includes}</span>
                </div>
              </Section>

              <Section number="04" title="Delivery timeline">
                <div style={{ padding: "12px 14px", background: "#F8FAFC", borderRadius: 10, border: `1px solid ${BORDER}` }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: TEXT, marginBottom: 4 }}>{form.timeline}</div>
                  <div style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.6 }}>{result.timelineNote}</div>
                </div>
              </Section>

              <Section number="05" title="Expected outcomes">
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {result.svc.outcomes.map((o, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                      <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#EEF0FF", border: `1.5px solid ${BLUE}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                        <svg width="8" height="6" viewBox="0 0 8 6" fill="none"><path d="M1 3L3 5L7 1" stroke={BLUE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <span style={{ fontSize: 13, color: "#334155", lineHeight: 1.55 }}>{o}</span>
                    </div>
                  ))}
                </div>
              </Section>

              <Section number="06" title="Why AVATAQ">
                {["Multi-model AI stack — we pick the right model for every task, not a one-size-fits-all tool.", "100% async delivery — built and deployed without disrupting your current operations.", "Outcome-focused — we measure success by time saved and revenue generated, not features shipped."].map((point, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 9, marginBottom: 10 }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                      <div style={{ width: 5, height: 5, borderRadius: "50%", background: BLUE }} />
                    </div>
                    <span style={{ fontSize: 13, color: "#334155", lineHeight: 1.55 }}>{point}</span>
                  </div>
                ))}
              </Section>

              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                  <div style={{ width: 22, height: 22, borderRadius: 6, background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: BLUE }}>07</div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em" }}>Next steps</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {["Review this proposal and reply with any questions", "Schedule a 30-minute discovery call (link on request)", "Sign proposal and make initial payment to begin", "Kickoff call within 48 hours of payment"].map((step, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 13px", background: "#F8FAFC", borderRadius: 8, border: `1px solid ${BORDER}` }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: BLUE, color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
                      <span style={{ fontSize: 12.5, color: "#334155" }}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, flexDirection: isMobile ? "column" : "row" }}>
              <button onClick={copyProposal} style={{ flex: 1, padding: "12px", background: copied ? LOW_COLOR : BLUE, color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.2s ease" }}>
                {copied ? "✓ Copied to clipboard" : "Copy full proposal text"}
              </button>
              <button onClick={reset} style={{ padding: isMobile ? "12px" : "12px 18px", background: "transparent", border: `1.5px solid ${BORDER}`, borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer", color: MUTED }}>
                ← New proposal
              </button>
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
