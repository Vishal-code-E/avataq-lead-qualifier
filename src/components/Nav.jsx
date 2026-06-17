import { useNavigate, useLocation } from 'react-router-dom'
import { useIsMobile } from '../hooks/useIsMobile.js'

const BLUE = "#1A17DE"
const BORDER = "#E2E8F0"
const MUTED = "#64748B"

export default function Nav({ demoLabel }) {
  const navigate = useNavigate()
  const location = useLocation()
  const isMobile = useIsMobile()
  const isHome = location.pathname === "/"

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      marginBottom: 28, paddingBottom: 18, borderBottom: `1px solid ${BORDER}`
    }}>
      <div onClick={() => navigate("/")} style={{ cursor: "pointer", display: "flex", alignItems: "center" }}>
        <img src="/logo.png" alt="AVATAQ" style={{ height: isMobile ? 22 : 28, width: "auto", display: "block" }} />
      </div>
      {!isHome && (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {!isMobile && demoLabel && (
            <span style={{ fontSize: 11, color: MUTED, fontWeight: 500 }}>{demoLabel}</span>
          )}
          <button onClick={() => navigate("/")} style={{
            background: "transparent", border: `1.5px solid ${BORDER}`, borderRadius: 8,
            padding: isMobile ? "6px 10px" : "6px 14px", fontSize: 12, fontWeight: 600,
            cursor: "pointer", color: MUTED, transition: "all 0.2s ease", whiteSpace: "nowrap"
          }}>
            {isMobile ? "←" : "← All demos"}
          </button>
        </div>
      )}
    </div>
  )
}
