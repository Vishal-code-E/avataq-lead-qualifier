import { useState } from "react"
import Nav from "../components/Nav.jsx"

const BLUE = "#1A17DE"
const GREEN = "#16A34A"
const BG = "#F4F3EE"
const CARD = "#ffffff"
const BORDER = "#E2E8F0"
const TEXT = "#0F0F0F"
const MUTED = "#64748B"

const SERVICES = {
  "Lead Qualification AI": {
    summary: (c, p) => `${c} currently handles lead qualification manually — a process that creates delays, inconsistent follow-up, and lost opportunities. ${p ? `You mentioned: "${p}." ` : ""}Our proposal outlines an intelligent scoring and response system that qualifies every inquiry the moment it arrives, automatically drafts personalised replies, and routes high-priority leads for immediate action.`,
    phases: [
      { name: "Discovery & audit", weeks: "Week 1", tasks: ["Map all current lead sources (WhatsApp, email, forms, DMs)", "Define qualification criteria and scoring parameters", "Audit existing workflow and integration points"] },
      { name: "Build & integrate", weeks: "Weeks 2–3", tasks: ["Develop 6-parameter AI scoring engine", "Configure auto-reply drafts by priority tier (High/Medium/Low)", "Integrate with your CRM, Google Sheets, or Notion"] },
      { name: "Test & launch", weeks: "Week 4", tasks: ["Run 100 historical leads through the system", "Calibrate scoring thresholds with your team", "Deliver live dashboard + staff training session"] }
    ],
    outcomes: ["Qualify leads 10× faster with zero manual effort", "Auto-draft personalised replies at scale", "Never miss a high-intent inquiry again"],
  },
  "Student Onboarding Automation": {
    summary: (c, p) => `${c}'s student onboarding process involves multiple manual steps that create delays and drop-offs before the first session even begins. ${p ? `You mentioned: "${p}." ` : ""}We propose a fully automated 4-stage onboarding pipeline — from intake form to document collection to welcome email — that runs itself the moment a student enrols.`,
    phases: [
      { name: "Process mapping", weeks: "Week 1", tasks: ["End-to-end audit of current onboarding flow", "Identify all manual touch-points and bottlenecks", "Define automation triggers and conditional logic"] },
      { name: "Pipeline build", weeks: "Weeks 2–3", tasks: ["Automated intake form with conditional logic", "Welcome email sequence (3-touch, personalised)", "Dynamic document checklist per student profile", "Automated follow-up scheduler with reminders"] },
      { name: "Test & deploy", weeks: "Week 4", tasks: ["End-to-end testing with 20 mock students", "Edge case handling and error flows", "Team training and documentation handover"] }
    ],
    outcomes: ["Onboard new students in minutes, not days", "Zero manual email writing for first 7 days", "100% document compliance before first session"],
  },
  "Cold Outreach Automation": {
    summary: (c, p) => `${c}'s outbound outreach relies on manual prospecting and one-size-fits-all messaging — limiting reach and conversion rates. ${p ? `You mentioned: "${p}." ` : ""}Our proposal delivers a personalised cold outreach system that researches each prospect, generates tailored messages, and manages multi-touch follow-up sequences automatically.`,
    phases: [
      { name: "ICP & channel setup", weeks: "Week 1", tasks: ["Define ideal customer profile (ICP) and targeting criteria", "Audit current outreach channels (email, LinkedIn, WhatsApp)", "Set up tracking and response monitoring"] },
      { name: "Automation build", weeks: "Weeks 2–3", tasks: ["Prospect research and list-building automation", "AI-personalised message generation by segment", "Multi-touch follow-up sequence (5-step)", "Reply detection and pipeline handoff"] },
      { name: "Launch & optimise", weeks: "Week 4", tasks: ["Soft launch with 50-prospect test batch", "A/B test subject lines and CTAs", "Reporting dashboard and conversion tracking"] }
    ],
    outcomes: ["Reach 5× more prospects with the same effort", "Personalised messages at scale — not templates", "Automated follow-up that never drops the ball"],
  },
  "Full Agency Suite": {
    summary: (c, p) => `${c} is ready to move from manual agency operations to a fully automated workflow — covering lead qualification, proposal generation, student onboarding, and outreach in one unified system. ${p ? `You mentioned: "${p}." ` : ""}This proposal outlines our comprehensive agency automation suite, designed to save 20+ hours per week and scale your capacity without growing headcount.`,
    phases: [
      { name: "Full audit & strategy", weeks: "Week 1", tasks: ["Agency-wide process audit across all functions", "Automation opportunity mapping and priority ranking", "Tech stack assessment and integration plan"] },
      { name: "Core systems build", weeks: "Weeks 2–4", tasks: ["Lead qualification engine (6-parameter AI scoring)", "Proposal auto-generation system", "Student onboarding pipeline (4-stage)", "CRM integration and data sync"] },
      { name: "Advanced layer", weeks: "Weeks 5–6", tasks: ["Cold outreach automation with personalisation", "Follow-up sequence builder and scheduler", "Unified reporting dashboard"] },
      { name: "Launch & handover", weeks: "Weeks 7–8", tasks: ["Full system QA and stress testing", "Staff training sessions (2 rounds)", "Documentation, SOPs, and maintenance guide"] }
    ],
    outcomes: ["Save 20+ hours per week on manual tasks", "Increase lead-to-client conversion by 40%", "Scale to 3× the clients with the same team size"],
  },
}

const BUDGETS = {
  "$500 – $700": { tier: "Starter", setup: 600, monthly: 175, includes: "Single automation module, basic integrations, 30-day support" },
  "$700 – $1,500": { tier: "Standard", setup: 1100, monthly: 225, includes: "Up to 2 modules, CRM integration, 60-day support + 1 revision round" },
  "$1,500 – $3,000": { tier: "Premium", setup: 2400, monthly: 375, includes: "Full suite, all integrations, 90-day support + unlimited revisions" },
}

const TIMELINES = {
  "Urgent (1–2 weeks)": "Fast-track delivery — condensed phases, daily check-ins, priority queue.",
  "Standard (2–4 weeks)": "Recommended timeline — full discovery, build, and testing with no shortcuts.",
  "Flexible (4–8 weeks)": "Comprehensive delivery — deeper customisation, additional QA rounds, and extended training.",
}

const STEPS = [
  { id: 1, label: "Analysing client requirements...", ms: 800 },
  { id: 2, label: "Structuring scope and phases...", ms: 900 },
  { id: 3, label: "Calculating investment breakdown...", ms: 750 },
  { id: 4, label: "Formatting proposal document...", ms: 1000 },
]

function Section({ number, title, children }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div style={{ width: 24, height: 24, borderRadius: 6, background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: BLUE, flexShrink: 0 }}>{number}</div>
        <div style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em" }}>{title}</div>
      </div>
      {children}
      <div style={{ height: 1, background: BORDER, marginTop: 28 }} />
    </div>
  )
}

const inputStyle = { width: "100%", padding: "10px 12px", borderRadius: 8, border: `1.5px solid ${BORDER}`, fontSize: 14, outline: "none", boxSizing: "border-box", background: "#F8FAFC", fontFamily: "inherit", color: TEXT, transition: "border-color 0.2s ease" }

export default function ProposalGenerator() {
  const [form, setForm] = useState({ clientName: "", agencyType: "", service: "Lead Qualification AI", budget: "$500 – $700", timeline: "Standard (2–4 weeks)", painPoint: "" })
  const [stage, setStage] = useState("input")
  const [currentStep, setCurrentStep] = useState(-1)
  const [doneSteps, setDoneSteps] = useState([])
  const [result, setResult] = useState(null)
  const [copied, setCopied] = useState(false)

  const generate = () => {
    if (!form.clientName.trim()) return
    setStage("processing"); setCurrentStep(0); setDoneSteps([])
    let t = 0
    STEPS.forEach((step, i) => {
      setTimeout(() => setCurrentStep(i), t); t += step.ms
      setTimeout(() => setDoneSteps(p => [...p, step.id]), t - 80)
    })
    setTimeout(() => {
      const svc = SERVICES[form.service]
      const bdg = BUDGETS[form.budget]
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
    const summary = svc.summary(form.clientName, form.painPoint)
    const phases = svc.phases.map((p, i) => `Phase ${i + 1}: ${p.name} (${p.weeks})\n${p.tasks.map(t => `  • ${t}`).join("\n")}`).join("\n\n")
    return `CONSULTING PROPOSAL\nRef: ${ref} · Prepared: ${today}\nPrepared for: ${form.clientName}${form.agencyType ? ` (${form.agencyType})` : ""}\nConfidential · AVATAQ Automation Agency\n\n---\n\n1. EXECUTIVE SUMMARY\n\n${summary}\n\n---\n\n2. PROPOSED SCOPE OF WORK — ${form.service}\n\n${phases}\n\n---\n\n3. INVESTMENT\n\nPackage: ${bdg.tier}\nSetup fee: $${bdg.setup.toLocaleString()}\nMonthly maintenance: $${bdg.monthly}/month\nIncludes: ${bdg.includes}\n\n---\n\n4. DELIVERY TIMELINE\n\n${form.timeline}\n${result.timelineNote}\n\n---\n\n5. EXPECTED OUTCOMES\n\n${svc.outcomes.map(o => `• ${o}`).join("\n")}\n\n---\n\n6. WHY AVATAQ\n\n• Multi-model AI stack — we use the right model for each task, not one-size-fits-all\n• 100% async delivery — built and deployed without disrupting your current operations\n• Outcome-focused — we measure success by time saved and leads converted, not deliverables shipped\n\n---\n\n7. NEXT STEPS\n\n1. Review this proposal and reply with any questions\n2. Schedule a 30-minute discovery call (calendly link provided on request)\n3. Sign proposal and make initial payment to begin\n4. Kickoff call scheduled within 48 hours of payment\n\n---\n\nAVATAQ · AI Automation Agency · avataq.in\nThis proposal is valid for 14 days from the date of issue.`
  }

  const copyProposal = () => { navigator.clipboard.writeText(getProposalText()).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  const valid = form.clientName.trim().length > 0

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "'Inter', system-ui, sans-serif", color: TEXT, padding: "28px 16px" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}} input:focus,textarea:focus,select:focus{border-color:${BLUE}!important} .radio-opt{cursor:pointer;transition:all 0.15s ease} .radio-opt:hover{border-color:${BLUE}!important}`}</style>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <Nav demoLabel="Demo 02 · Proposal Generator" />
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", color: GREEN, textTransform: "uppercase", marginBottom: 5 }}>AVATAQ · Demo 02</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0, letterSpacing: "-0.025em" }}>Smart Proposal Generator</h1>
          <p style={{ margin: "5px 0 0", color: MUTED, fontSize: 14 }}>Fill a short brief → get a full consulting proposal in seconds</p>
        </div>

        {stage === "input" && (
          <div style={{ background: CARD, borderRadius: 16, padding: 28, border: `1px solid ${BORDER}`, animation: "fadeUp 0.3s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 6, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Client / Agency name <span style={{ color: GREEN }}>*</span></label>
                <input placeholder="e.g. Bright Path Consultancy" value={form.clientName} onChange={e => setForm(p => ({ ...p, clientName: e.target.value }))} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 6, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>What they do</label>
                <input placeholder="e.g. Study abroad consultancy, US" value={form.agencyType} onChange={e => setForm(p => ({ ...p, agencyType: e.target.value }))} style={inputStyle} />
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 8, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Service needed</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {Object.keys(SERVICES).map(svc => (
                  <div key={svc} className="radio-opt" onClick={() => setForm(p => ({ ...p, service: svc }))} style={{ padding: "10px 14px", borderRadius: 8, border: `1.5px solid ${form.service === svc ? GREEN : BORDER}`, background: form.service === svc ? "#F0FDF4" : "#F8FAFC", cursor: "pointer" }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: form.service === svc ? GREEN : TEXT }}>{svc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 8, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Budget range</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {Object.keys(BUDGETS).map(b => (
                    <div key={b} className="radio-opt" onClick={() => setForm(p => ({ ...p, budget: b }))} style={{ padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${form.budget === b ? GREEN : BORDER}`, background: form.budget === b ? "#F0FDF4" : "#F8FAFC", display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 14, height: 14, borderRadius: "50%", border: `2px solid ${form.budget === b ? GREEN : BORDER}`, background: form.budget === b ? GREEN : "transparent", flexShrink: 0 }} />
                      <span style={{ fontSize: 13, fontWeight: 600, color: form.budget === b ? GREEN : TEXT }}>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 8, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Delivery timeline</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {Object.keys(TIMELINES).map(t => (
                    <div key={t} className="radio-opt" onClick={() => setForm(p => ({ ...p, timeline: t }))} style={{ padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${form.timeline === t ? GREEN : BORDER}`, background: form.timeline === t ? "#F0FDF4" : "#F8FAFC", display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 14, height: 14, borderRadius: "50%", border: `2px solid ${form.timeline === t ? GREEN : BORDER}`, background: form.timeline === t ? GREEN : "transparent", flexShrink: 0 }} />
                      <span style={{ fontSize: 13, fontWeight: 600, color: form.timeline === t ? GREEN : TEXT }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: 22 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, marginBottom: 6, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Key pain point (optional)</label>
              <textarea rows={3} value={form.painPoint} onChange={e => setForm(p => ({ ...p, painPoint: e.target.value }))} placeholder="e.g. We spend 3 hours a day manually replying to leads and still miss follow-ups..." style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }} />
            </div>

            <button onClick={generate} disabled={!valid} style={{ width: "100%", padding: "14px", background: valid ? GREEN : BORDER, color: valid ? "#fff" : "#94A3B8", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: valid ? "pointer" : "not-allowed", transition: "all 0.2s ease" }}>
              Generate proposal →
            </button>
          </div>
        )}

        {stage === "processing" && (
          <div style={{ background: CARD, borderRadius: 16, padding: "44px 32px", border: `1px solid ${BORDER}`, textAlign: "center", animation: "fadeUp 0.3s ease" }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: GREEN, margin: "0 auto 22px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 22, height: 22, border: "2.5px solid rgba(255,255,255,0.25)", borderTop: "2.5px solid #fff", borderRadius: "50%", animation: "spin 0.75s linear infinite" }} />
            </div>
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 6px" }}>Building your proposal...</h2>
            <p style={{ color: MUTED, fontSize: 14, margin: "0 0 32px" }}>Structuring scope, pricing, and delivery plan</p>
            <div style={{ textAlign: "left", maxWidth: 400, margin: "0 auto" }}>
              {STEPS.map((step, i) => {
                const done = doneSteps.includes(step.id), active = i === currentStep && !done, upcoming = i > currentStep
                return (
                  <div key={step.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, opacity: upcoming ? 0.25 : 1, transition: "opacity 0.35s ease" }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, background: done ? GREEN : active ? GREEN : BORDER, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.3s ease", opacity: done || active ? 1 : 1 }}>
                      {done ? <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> : active ? <div style={{ width: 6, height: 6, background: "#fff", borderRadius: "50%" }} /> : null}
                    </div>
                    <span style={{ fontSize: 14, color: upcoming ? MUTED : TEXT }}>{step.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {stage === "results" && result && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            {/* Proposal header card */}
            <div style={{ background: GREEN, borderRadius: 16, padding: "24px 28px", marginBottom: 14, color: "#fff" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", opacity: 0.7, textTransform: "uppercase", marginBottom: 6 }}>Consulting Proposal</div>
                  <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 4 }}>{form.clientName}</div>
                  {form.agencyType && <div style={{ fontSize: 13, opacity: 0.8 }}>{form.agencyType}</div>}
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 11, opacity: 0.7, marginBottom: 3 }}>Ref: {result.ref}</div>
                  <div style={{ fontSize: 12, opacity: 0.85 }}>{result.today}</div>
                  <div style={{ marginTop: 10 }}>
                    <span style={{ padding: "3px 10px", background: "rgba(255,255,255,0.2)", borderRadius: 100, fontSize: 11, fontWeight: 600 }}>{BUDGETS[form.budget].tier} Package</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Proposal body */}
            <div style={{ background: CARD, borderRadius: 16, padding: 28, border: `1px solid ${BORDER}`, marginBottom: 14 }}>

              <Section number="01" title="Executive summary">
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "#334155" }}>{result.svc.summary(form.clientName, form.painPoint)}</p>
              </Section>

              <Section number="02" title={`Scope of work — ${form.service}`}>
                {result.svc.phases.map((phase, i) => (
                  <div key={i} style={{ marginBottom: 16, padding: "14px 16px", background: "#F8FAFC", borderRadius: 10, border: `1px solid ${BORDER}` }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: TEXT }}>Phase {i + 1}: {phase.name}</div>
                      <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 10px", background: "#EEF0FF", color: BLUE, borderRadius: 100 }}>{phase.weeks}</span>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 16 }}>
                      {phase.tasks.map((task, j) => <li key={j} style={{ fontSize: 13, color: "#475569", lineHeight: 1.6, marginBottom: 3 }}>{task}</li>)}
                    </ul>
                  </div>
                ))}
              </Section>

              <Section number="03" title="Investment">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 14 }}>
                  {[
                    { label: "Setup fee", value: `$${result.bdg.setup.toLocaleString()}` },
                    { label: "Monthly maintenance", value: `$${result.bdg.monthly}/mo` },
                    { label: "Package tier", value: result.bdg.tier },
                  ].map(item => (
                    <div key={item.label} style={{ padding: "14px 16px", background: "#F8FAFC", borderRadius: 10, border: `1px solid ${BORDER}` }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{item.label}</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: GREEN, letterSpacing: "-0.02em" }}>{item.value}</div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: "10px 14px", background: "#F0FDF4", borderRadius: 8, borderLeft: "3px solid #16A34A" }}>
                  <div style={{ fontSize: 12, color: "#15803D" }}><strong>Includes:</strong> {result.bdg.includes}</div>
                </div>
              </Section>

              <Section number="04" title="Delivery timeline">
                <div style={{ padding: "14px 16px", background: "#F8FAFC", borderRadius: 10, border: `1px solid ${BORDER}` }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: TEXT, marginBottom: 5 }}>{form.timeline}</div>
                  <div style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>{result.timelineNote}</div>
                </div>
              </Section>

              <Section number="05" title="Expected outcomes">
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {result.svc.outcomes.map((o, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#F0FDF4", border: "1.5px solid #16A34A", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                        <svg width="8" height="7" viewBox="0 0 8 7" fill="none"><path d="M1 3.5L3 5.5L7 1" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </div>
                      <span style={{ fontSize: 14, color: "#334155", lineHeight: 1.5 }}>{o}</span>
                    </div>
                  ))}
                </div>
              </Section>

              <Section number="06" title="Why AVATAQ">
                {["Multi-model AI stack — we pick the right model for every task, not a one-size-fits-all tool.", "100% async delivery — built and deployed without disrupting your current operations.", "Outcome-focused — we measure success by time saved and revenue generated, not features shipped."].map((point, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: BLUE }} />
                    </div>
                    <span style={{ fontSize: 14, color: "#334155", lineHeight: 1.5 }}>{point}</span>
                  </div>
                ))}
              </Section>

              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 6, background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: BLUE }}>07</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em" }}>Next steps</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {["Review this proposal and reply with any questions", "Schedule a 30-minute discovery call (link provided on request)", "Sign proposal and make initial payment to begin", "Kickoff call scheduled within 48 hours of payment"].map((step, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "#F8FAFC", borderRadius: 8, border: `1px solid ${BORDER}` }}>
                      <div style={{ width: 22, height: 22, borderRadius: "50%", background: BLUE, color: "#fff", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
                      <span style={{ fontSize: 13, color: "#334155" }}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={copyProposal} style={{ flex: 1, padding: "13px", background: copied ? "#16A34A" : GREEN, color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.2s ease" }}>
                {copied ? "✓ Copied to clipboard" : "Copy full proposal text"}
              </button>
              <button onClick={reset} style={{ padding: "13px 20px", background: "transparent", border: `1.5px solid ${BORDER}`, borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", color: MUTED }}>
                ← New proposal
              </button>
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 28, fontSize: 11, color: "#B0ADAD" }}>
          Powered by <span style={{ color: BLUE, fontWeight: 700 }}>AVATAQ</span> · AI Automation Agency · avataq.in
        </div>
      </div>
    </div>
  )
}
