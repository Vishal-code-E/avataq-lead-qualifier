import { useNavigate, useLocation } from 'react-router-dom'

const BLUE = "#1A17DE"

export default function Nav({ demoLabel }) {
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === "/"

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      marginBottom: 32, paddingBottom: 20,
      borderBottom: "1px solid #E2E8F0"
    }}>
      <div
        onClick={() => navigate("/")}
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}
      >
        <div style={{
          width: 32, height: 32, background: BLUE, borderRadius: 8,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 11, fontWeight: 800, color: "#fff", letterSpacing: "0.04em"
        }}>AQ</div>
        <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.01em" }}>AVATAQ</span>
      </div>

      {!isHome && (
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {demoLabel && (
            <span style={{ fontSize: 12, color: "#94A3B8", fontWeight: 500 }}>{demoLabel}</span>
          )}
          <button
            onClick={() => navigate("/")}
            style={{
              background: "transparent", border: "1.5px solid #E2E8F0",
              borderRadius: 8, padding: "6px 14px", fontSize: 13,
              fontWeight: 600, cursor: "pointer", color: "#64748B",
              transition: "all 0.2s ease"
            }}
          >
            ← All demos
          </button>
        </div>
      )}
    </div>
  )
}
