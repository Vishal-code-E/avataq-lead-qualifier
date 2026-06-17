import { useNavigate } from 'react-router-dom'
import { useIsMobile } from '../hooks/useIsMobile.js'

const BLUE = "#1A17DE"
const BG = "#F4F3EE"
const CARD = "#ffffff"
const BORDER = "#E2E8F0"
const TEXT = "#0F0F0F"
const MUTED = "#64748B"
const DARK = "#0A0A0F"

const DEMOS = [
  { number: "01", title: "AI Lead Qualifier", description: "Paste any lead inquiry and get an instant score, priority classification, and a ready-to-send personalised reply — in under 5 seconds.", tags: ["Lead Scoring", "Email Draft", "Priority Tagging"], path: "/demo/lead-qualifier" },
  { number: "02", title: "Smart Proposal Generator", description: "Fill a short brief and generate a full consulting proposal with scope, phases, pricing, and next steps — instantly.", tags: ["Proposal Writing", "Scope of Work", "Pricing Table"], path: "/demo/proposal-generator" },
  { number: "03", title: "Client Onboarding Automator", description: "Watch a 4-stage pipeline fire in real time — intake form, welcome email, document checklist, and follow-up scheduling.", tags: ["Pipeline Automation", "Email Sequences", "Doc Collection"], path: "/demo/onboarding-automator" },
]

const AGENTS = [
  { id: "01", icon: "🎯", name: "Lead Intake Agent", desc: "Converts raw student inquiries from WhatsApp, email, or web forms into a structured profile with scores, goals, and constraints", parallel: false },
  { id: "02", icon: "✅", name: "Eligibility Agent", desc: "Cross-checks the student profile against country-specific admission criteria, GPA thresholds, and language requirements", parallel: true },
  { id: "03", icon: "🎓", name: "University Match Agent", desc: "Ranks safe, target, and ambitious universities using profile fit, acceptance rates, and your agency's approved database", parallel: true },
  { id: "04", icon: "💰", name: "Scholarship & Budget Agent", desc: "Estimates tuition, living costs, scholarship eligibility, and consultancy package pricing using historical and rule-based data", parallel: true },
  { id: "05", icon: "✍️", name: "Proposal Writer Agent", desc: "Assembles a polished, client-ready proposal using structured data from all three parallel agents and your approved templates", parallel: false },
  { id: "06", icon: "🔍", name: "QA & Compliance Agent", desc: "Validates completeness, commercial accuracy, formatting consistency, and flags any missing fields or outdated pricing before handoff", parallel: false },
]

const METRICS = [
  { value: "50+", label: "Leads handled per day", sub: "vs 5–8 manually", highlight: true },
  { value: "90s", label: "Inquiry to structured proposal", sub: "was 2–3 hours per student", highlight: false },
  { value: "20 hrs", label: "Saved per week", sub: "on manual writing and follow-up", highlight: false },
  { value: "10×", label: "Capacity increase", sub: "same team, no extra headcount", highlight: true },
  { value: "−85%", label: "Manual follow-up time", sub: "agents handle first 7 days", highlight: false },
  { value: "0", label: "Missed high-intent leads", sub: "every inquiry is scored and replied", highlight: false },
]

const PROBLEMS = [
  {
    icon: "⏱",
    problem: "Counselors spend 2–3 hours writing each proposal manually",
    solve: "Proposal Writer Agent assembles a complete, accurate proposal in under 90 seconds using structured intake data",
    agents: ["Intake Agent", "Proposal Writer Agent", "QA Agent"],
  },
  {
    icon: "📉",
    problem: "High-intent leads go cold because replies take 4–24 hours",
    solve: "Lead Intake + Eligibility agents score, categorise, and draft a personalised reply within seconds of the inquiry arriving",
    agents: ["Lead Intake Agent", "Eligibility Agent"],
  },
  {
    icon: "🔁",
    problem: "Follow-ups are tracked in spreadsheets and routinely missed",
    solve: "Onboarding pipeline auto-sends intake forms, welcome emails, document checklists, and schedules follow-up calls — no manual tracking",
    agents: ["Intake Agent", "Proposal Writer Agent"],
  },
  {
    icon: "⚖️",
    problem: "Proposal quality varies by counselor — inconsistent pricing and promises",
    solve: "QA & Compliance Agent enforces consistent structure, approved wording, and current pricing across every single proposal",
    agents: ["QA Agent", "Compliance Agent"],
  },
]

const WORKFLOW = [
  { step: "01", title: "Student submits an inquiry", desc: "Via WhatsApp, website form, Instagram DM, or email — any channel feeds into the pipeline." },
  { step: "02", title: "Intake agent structures the profile", desc: "Raw text is converted into a clean structured brief: academic scores, target country, budget, intake season, preferred course, and visa status." },
  { step: "03", title: "Three agents run in parallel", desc: "Eligibility checks admission fit. University Match ranks safe / target / ambitious options. Budget Agent estimates costs and scholarship eligibility — all simultaneously." },
  { step: "04", title: "Proposal Writer assembles the draft", desc: "Pulls from all three agent outputs to generate a complete, client-ready proposal with scope, timeline, pricing, required documents, and next steps." },
  { step: "05", title: "QA Agent validates before handoff", desc: "Checks for missing fields, inconsistent claims, outdated pricing, and formatting issues. Flags anything that needs counselor attention." },
  { step: "06", title: "Counselor reviews and sends", desc: "A human approval step for fees, promises, and final send-off. The counselor signs off in minutes — not hours — and sends as a PDF or shareable link." },
]

const USECASES = [
  { title: "Student onboarding proposal", desc: "Intake agent captures profile, match agent suggests universities, writer agent creates a customised counselling proposal ready to send in minutes.", agents: ["Intake", "University Match", "Proposal Writer"] },
  { title: "Country comparison proposal", desc: "Research and match agents compare countries by budget, admissions fit, and timeline — writer agent turns it into a parent-friendly comparison report.", agents: ["Eligibility", "University Match", "Proposal Writer"] },
  { title: "Premium package upsell", desc: "Budget agent identifies students who may need add-ons like visa prep, SOP review, or education loan support — writer agent adds those into the offer.", agents: ["Budget Agent", "Proposal Writer", "QA Agent"] },
  { title: "Scholarship-focused proposal", desc: "Scholarship agent highlights funding options and total estimated cost savings, drafting agent creates a compelling value-based proposal.", agents: ["Budget Agent", "Scholarship Agent", "Proposal Writer"] },
  { title: "Intake-season campaign", desc: "Lead agent clusters students by upcoming intake, writer generates semi-personalised proposals at scale, QA agent ensures consistency across the batch.", agents: ["Intake", "Proposal Writer", "QA Agent"] },
  { title: "Parent-facing trust proposal", desc: "Content agent pulls counsellor bios, testimonials, success metrics, and process clarity into a persuasive proposal designed for parent approval.", agents: ["Intake", "Proposal Writer", "QA Agent"] },
]

function Divider({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "56px 0 48px" }}>
      <div style={{ flex: 1, height: 1, background: BORDER }} />
      {label && <span style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.14em", whiteSpace: "nowrap" }}>{label}</span>}
      <div style={{ flex: 1, height: 1, background: BORDER }} />
    </div>
  )
}

function SectionLabel({ text }) {
  return <div style={{ fontSize: 10, fontWeight: 700, color: BLUE, textTransform: "uppercase", letterSpacing: "0.14em", marginBottom: 8 }}>{text}</div>
}

function Arrow({ isMobile }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "6px 0" }}>
      <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
        <line x1="7" y1="0" x2="7" y2="16" stroke={BLUE} strokeWidth="1.5" strokeDasharray="2 2" />
        <path d="M2 12L7 18L12 12" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const isMobile = useIsMobile()

  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "'Inter', system-ui, sans-serif", color: TEXT }}>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .demo-card { transition: transform 0.2s ease, box-shadow 0.2s ease; cursor: pointer; }
        .demo-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.08) !important; }
        .agent-card:hover { border-color: ${BLUE} !important; }
        .use-card:hover { border-color: ${BLUE} !important; transform: translateY(-1px); }
        .use-card { transition: all 0.2s ease; }
      `}</style>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: isMobile ? "28px 14px 60px" : "48px 20px 80px" }}>

        {/* ── HERO ── */}
        <div style={{ textAlign: "center", marginBottom: isMobile ? 36 : 52, animation: "fadeUp 0.4s ease" }}>
          <img src="/logo.png" alt="AVATAQ" style={{ height: isMobile ? 28 : 36, width: "auto", margin: "0 auto 20px", display: "block" }} />
          <div style={{ width: 32, height: 2, background: BLUE, margin: "0 auto 18px", borderRadius: 2 }} />
          <h1 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 700, margin: "0 0 12px", letterSpacing: "-0.03em", lineHeight: 1.2 }}>AI Automation Demo Suite</h1>
          <p style={{ color: MUTED, fontSize: isMobile ? 14 : 15, maxWidth: 440, margin: "0 auto", lineHeight: 1.65 }}>Live demos showing how AVATAQ automates the most time-consuming workflows for study abroad consultancy agencies.</p>
        </div>

        {/* ── DEMO CARDS ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
          {DEMOS.map((demo, i) => (
            <div key={demo.number} className="demo-card" onClick={() => navigate(demo.path)} style={{ background: CARD, borderRadius: 14, border: `1px solid ${BORDER}`, padding: isMobile ? "18px 16px" : "22px 24px", display: "flex", alignItems: isMobile ? "flex-start" : "center", gap: isMobile ? 14 : 18, boxShadow: "0 1px 3px rgba(0,0,0,0.04)", animation: `fadeUp ${0.3 + i * 0.08}s ease`, flexDirection: isMobile ? "column" : "row" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, width: "100%" }}>
                <div style={{ width: isMobile ? 44 : 50, height: isMobile ? 44 : 50, borderRadius: 12, background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: isMobile ? 16 : 18, fontWeight: 800, color: BLUE, flexShrink: 0 }}>{demo.number}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: BLUE, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>Demo {demo.number}</div>
                  <h2 style={{ fontSize: isMobile ? 15 : 16, fontWeight: 700, margin: "0 0 4px", letterSpacing: "-0.01em" }}>{demo.title}</h2>
                  {!isMobile && <p style={{ color: MUTED, fontSize: 13, margin: 0, lineHeight: 1.55 }}>{demo.description}</p>}
                </div>
                {isMobile && <div style={{ width: 28, height: 28, borderRadius: "50%", background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5H8M8 5L5 2M8 5L5 8" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>}
              </div>
              {isMobile && <p style={{ color: MUTED, fontSize: 13, margin: 0, lineHeight: 1.55 }}>{demo.description}</p>}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: isMobile ? "100%" : "auto", gap: 12 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {demo.tags.map(tag => <span key={tag} style={{ padding: "3px 9px", borderRadius: 100, background: "#EEF0FF", color: BLUE, fontSize: 11, fontWeight: 600 }}>{tag}</span>)}
                </div>
                {!isMobile && <button onClick={e => { e.stopPropagation(); navigate(demo.path) }} style={{ background: BLUE, color: "#fff", border: "none", borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}>Launch →</button>}
              </div>
            </div>
          ))}
        </div>

        <Divider label="How it works" />

        {/* ══════════════════════════════════════════
            MULTI-AGENT ARCHITECTURE
        ══════════════════════════════════════════ */}
        <div style={{ marginBottom: 48 }}>
          <SectionLabel text="Multi-agent architecture" />
          <h2 style={{ fontSize: isMobile ? 22 : 28, fontWeight: 700, margin: "0 0 10px", letterSpacing: "-0.025em", lineHeight: 1.2 }}>Six AI specialists.<br />One coordinated pipeline.</h2>
          <p style={{ color: MUTED, fontSize: isMobile ? 13 : 14, maxWidth: 540, lineHeight: 1.7, marginBottom: 36 }}>AVATAQ runs a coordinator agent that orchestrates six specialist agents — each with a defined role, tool access, and handoff logic. Tasks that can run independently execute in parallel. Tasks that require prior output execute in sequence. The result is a proposal pipeline that's both fast and structurally sound.</p>

          {/* Architecture Diagram */}
          <div style={{ position: "relative" }}>

            {/* Student trigger */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 0 }}>
              <div style={{ padding: "10px 20px", background: DARK, color: "#fff", borderRadius: 10, fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14 }}>💬</span> Student inquiry arrives
              </div>
            </div>

            <Arrow />

            {/* Intake agent */}
            <div style={{ background: CARD, border: `1.5px solid ${BLUE}`, borderRadius: 12, padding: "14px 18px", marginBottom: 0 }} className="agent-card">
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>🎯</div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: BLUE, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>Agent 01 · Sequential</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: TEXT, marginBottom: 3 }}>Lead Intake Agent</div>
                  <div style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.55 }}>Converts raw student inquiry into a structured brief — academic scores, target country, budget, intake season, preferred course, visa status, and preferred communication channel.</div>
                </div>
              </div>
            </div>

            <Arrow />

            {/* Parallel zone */}
            <div style={{ border: `1.5px dashed ${BLUE}`, borderRadius: 14, padding: isMobile ? "20px 14px" : "20px 18px", background: "#F0F1FF", position: "relative", marginBottom: 0 }}>
              <div style={{ position: "absolute", top: -11, left: "50%", transform: "translateX(-50%)", background: "#F0F1FF", padding: "0 10px", fontSize: 10, fontWeight: 700, color: BLUE, textTransform: "uppercase", letterSpacing: "0.12em", whiteSpace: "nowrap" }}>
                Runs in parallel
              </div>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr 1fr", gap: 10 }}>
                {[
                  { icon: "✅", n: "02", name: "Eligibility Agent", desc: "Checks country-specific admission requirements, GPA thresholds, language scores, and visa eligibility against the student's profile." },
                  { icon: "🎓", n: "03", name: "University Match Agent", desc: "Ranks safe, target, and ambitious universities using profile fit scores, acceptance rates, and your agency's approved database." },
                  { icon: "💰", n: "04", name: "Scholarship & Budget Agent", desc: "Estimates tuition, living costs, scholarship eligibility, and consultancy package pricing using historical data and rule logic." },
                ].map(agent => (
                  <div key={agent.n} style={{ background: CARD, borderRadius: 10, border: `1px solid ${BORDER}`, padding: "12px 13px" }} className="agent-card">
                    <div style={{ fontSize: 18, marginBottom: 8 }}>{agent.icon}</div>
                    <div style={{ fontSize: 9, fontWeight: 700, color: BLUE, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>Agent {agent.n}</div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: TEXT, marginBottom: 5 }}>{agent.name}</div>
                    <div style={{ fontSize: 11.5, color: MUTED, lineHeight: 1.5 }}>{agent.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <Arrow />

            {/* Proposal writer */}
            <div style={{ background: CARD, border: `1.5px solid ${BLUE}`, borderRadius: 12, padding: "14px 18px", marginBottom: 0 }} className="agent-card">
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>✍️</div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: BLUE, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>Agent 05 · Sequential</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: TEXT, marginBottom: 3 }}>Proposal Writer Agent</div>
                  <div style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.55 }}>Assembles a polished, client-ready proposal using structured outputs from all three parallel agents — scope, timeline, university shortlist, pricing, documents required, and next steps.</div>
                </div>
              </div>
            </div>

            <Arrow />

            {/* QA agent */}
            <div style={{ background: CARD, border: `1.5px solid ${BORDER}`, borderRadius: 12, padding: "14px 18px", marginBottom: 0 }} className="agent-card">
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "#F8FAFC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>🔍</div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 3 }}>Agent 06 · Sequential</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: TEXT, marginBottom: 3 }}>QA & Compliance Agent</div>
                  <div style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.55 }}>Validates every field — checks for missing data, inconsistent claims, outdated pricing, and formatting issues. Flags anything requiring counselor attention before handoff.</div>
                </div>
              </div>
            </div>

            <Arrow />

            {/* Human review */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div style={{ padding: "12px 22px", background: CARD, border: `1.5px solid ${BORDER}`, borderRadius: 10, display: "flex", alignItems: "center", gap: 10, maxWidth: 420, width: "100%" }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: "#F8FAFC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0 }}>👤</div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 2 }}>Required human step</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: TEXT }}>Counselor reviews → sends</div>
                  <div style={{ fontSize: 11.5, color: MUTED, lineHeight: 1.4, marginTop: 2 }}>Minutes to approve, not hours to write. Irreversible actions always go through a human.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Divider label="Business impact" />

        {/* ══════════════════════════════════════════
            METRICS STRIP
        ══════════════════════════════════════════ */}
        <div style={{ marginBottom: 48 }}>
          <SectionLabel text="Impact by numbers" />
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 700, margin: "0 0 28px", letterSpacing: "-0.025em" }}>What automation changes for a consultancy</h2>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)", gap: 10 }}>
            {METRICS.map((m, i) => (
              <div key={i} style={{ background: m.highlight ? BLUE : CARD, borderRadius: 12, border: `1px solid ${m.highlight ? BLUE : BORDER}`, padding: isMobile ? "16px 14px" : "20px 18px" }}>
                <div style={{ fontSize: isMobile ? 26 : 32, fontWeight: 800, color: m.highlight ? "#fff" : BLUE, letterSpacing: "-0.03em", lineHeight: 1, marginBottom: 6 }}>{m.value}</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: m.highlight ? "rgba(255,255,255,0.9)" : TEXT, marginBottom: 4, lineHeight: 1.35 }}>{m.label}</div>
                <div style={{ fontSize: 11, color: m.highlight ? "rgba(255,255,255,0.6)" : MUTED, lineHeight: 1.4 }}>{m.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════
            WHAT WE SOLVE
        ══════════════════════════════════════════ */}
        <div style={{ marginBottom: 48 }}>
          <SectionLabel text="What we solve" />
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 700, margin: "0 0 6px", letterSpacing: "-0.025em" }}>The problems every study abroad consultancy faces</h2>
          <p style={{ color: MUTED, fontSize: 13, marginBottom: 28, lineHeight: 1.6 }}>Before automation, each of these drains hours from your team every single day.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {PROBLEMS.map((p, i) => (
              <div key={i} style={{ background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 0 }}>
                  {/* Problem */}
                  <div style={{ padding: isMobile ? "16px 16px 0" : "18px 20px", borderRight: isMobile ? "none" : `1px solid ${BORDER}`, borderBottom: isMobile ? `1px solid ${BORDER}` : "none" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div style={{ width: 30, height: 30, borderRadius: 7, background: "#FEF2F2", border: "1px solid #FECACA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{p.icon}</div>
                      <div>
                        <div style={{ fontSize: 10, fontWeight: 700, color: "#DC2626", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>The problem</div>
                        <div style={{ fontSize: 13, color: TEXT, lineHeight: 1.55, fontWeight: 500 }}>{p.problem}</div>
                      </div>
                    </div>
                  </div>
                  {/* Solution */}
                  <div style={{ padding: isMobile ? "16px 16px" : "18px 20px" }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: BLUE, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>The solution</div>
                    <div style={{ fontSize: 13, color: TEXT, lineHeight: 1.55, marginBottom: 10 }}>{p.solve}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      {p.agents.map(a => <span key={a} style={{ padding: "2px 9px", background: "#EEF0FF", color: BLUE, borderRadius: 100, fontSize: 11, fontWeight: 600 }}>{a}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════
            WORKFLOW
        ══════════════════════════════════════════ */}
        <div style={{ marginBottom: 48 }}>
          <SectionLabel text="The workflow" />
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 700, margin: "0 0 6px", letterSpacing: "-0.025em" }}>From first message to sent proposal — end to end</h2>
          <p style={{ color: MUTED, fontSize: 13, marginBottom: 28, lineHeight: 1.6 }}>A typical run takes under 90 seconds from inquiry to a complete, QA-verified proposal draft ready for human review.</p>
          <div style={{ position: "relative", paddingLeft: isMobile ? 0 : 32 }}>
            {!isMobile && <div style={{ position: "absolute", left: 15, top: 12, bottom: 12, width: 1.5, background: BORDER }} />}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {WORKFLOW.map((w, i) => (
                <div key={i} style={{ display: "flex", gap: isMobile ? 12 : 20, alignItems: "flex-start" }}>
                  {!isMobile && (
                    <div style={{ width: 30, height: 30, borderRadius: "50%", background: i < 3 ? BLUE : i === 3 ? BLUE : i === 4 ? "#64748B" : DARK, color: "#fff", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, position: "relative", zIndex: 1, marginLeft: -47 }}>
                      {w.step}
                    </div>
                  )}
                  {isMobile && (
                    <div style={{ width: 26, height: 26, borderRadius: "50%", background: BLUE, color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>{w.step}</div>
                  )}
                  <div style={{ flex: 1, background: CARD, borderRadius: 10, border: `1px solid ${BORDER}`, padding: "13px 15px", marginBottom: 2 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: TEXT, marginBottom: 4 }}>{w.title}</div>
                    <div style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.6 }}>{w.desc}</div>
                    {i === 2 && <div style={{ display: "inline-block", marginTop: 8, padding: "2px 9px", background: "#EEF0FF", color: BLUE, borderRadius: 100, fontSize: 10, fontWeight: 700 }}>Parallel execution</div>}
                    {i === 4 && <div style={{ display: "inline-block", marginTop: 8, padding: "2px 9px", background: "#F8FAFC", color: MUTED, borderRadius: 100, fontSize: 10, fontWeight: 700 }}>Automated gate</div>}
                    {i === 5 && <div style={{ display: "inline-block", marginTop: 8, padding: "2px 9px", background: "#F0FDF4", color: "#16A34A", borderRadius: 100, fontSize: 10, fontWeight: 700 }}>Human required</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════
            USE CASES
        ══════════════════════════════════════════ */}
        <div style={{ marginBottom: 48 }}>
          <SectionLabel text="Use cases" />
          <h2 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 700, margin: "0 0 6px", letterSpacing: "-0.025em" }}>Six proven applications for abroad consultancies</h2>
          <p style={{ color: MUTED, fontSize: 13, marginBottom: 28, lineHeight: 1.6 }}>Each use case runs on the same multi-agent system — reconfigured for a specific business goal.</p>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 10 }}>
            {USECASES.map((uc, i) => (
              <div key={i} className="use-card" style={{ background: CARD, borderRadius: 12, border: `1px solid ${BORDER}`, padding: "16px 18px" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: BLUE, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 5 }}>Use case {String(i + 1).padStart(2, "0")}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: TEXT, marginBottom: 7, lineHeight: 1.35 }}>{uc.title}</div>
                <div style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.6, marginBottom: 12 }}>{uc.desc}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {uc.agents.map(a => <span key={a} style={{ padding: "2px 9px", background: "#EEF0FF", color: BLUE, borderRadius: 100, fontSize: 11, fontWeight: 600 }}>{a}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════
            CTA
        ══════════════════════════════════════════ */}
        <div style={{ background: DARK, borderRadius: 16, padding: isMobile ? "28px 20px" : "36px 40px", textAlign: "center", marginBottom: 40 }}>
          <img src="/logo.png" alt="AVATAQ" style={{ height: isMobile ? 22 : 28, width: "auto", margin: "0 auto 16px", display: "block", opacity: 0.85, filter: "invert(1)" }} />
          <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, color: "#fff", margin: "0 0 10px", letterSpacing: "-0.025em" }}>Ready to see it working on your leads?</h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, margin: "0 0 24px", lineHeight: 1.6 }}>Try the demos above with real inquiry data — or book a call to discuss a custom automation build for your agency.</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => navigate("/demo/lead-qualifier")} style={{ background: BLUE, color: "#fff", border: "none", borderRadius: 10, padding: "12px 22px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Try Demo 01 →</button>
            <a href="mailto:hello@avataq.in" style={{ background: "transparent", color: "rgba(255,255,255,0.7)", border: "1.5px solid rgba(255,255,255,0.2)", borderRadius: 10, padding: "12px 22px", fontSize: 14, fontWeight: 600, cursor: "pointer", textDecoration: "none", display: "inline-block" }}>Book a call</a>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <div style={{ textAlign: "center", paddingTop: 20, borderTop: `1px solid ${BORDER}` }}>
          <img src="/logo.png" alt="AVATAQ" style={{ height: 18, width: "auto", margin: "0 auto 8px", display: "block", opacity: 0.4 }} />
          <p style={{ fontSize: 11, color: "#94A3B8", margin: 0 }}>avataq.in · AI Automation Agency</p>
          <p style={{ fontSize: 10, color: "#C0BDBD", margin: "4px 0 0" }}>These demos simulate intelligent automation pipelines — production-ready logic, zero API cost to run.</p>
        </div>
      </div>
    </div>
  )
}
