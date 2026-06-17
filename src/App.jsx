import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import LeadQualifier from './pages/LeadQualifier.jsx'
import ProposalGenerator from './pages/ProposalGenerator.jsx'
import OnboardingAutomator from './pages/OnboardingAutomator.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/demo/lead-qualifier" element={<LeadQualifier />} />
      <Route path="/demo/proposal-generator" element={<ProposalGenerator />} />
      <Route path="/demo/onboarding-automator" element={<OnboardingAutomator />} />
    </Routes>
  )
}
