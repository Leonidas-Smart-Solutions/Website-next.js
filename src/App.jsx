'use client'

import About from './website-pages/About'
import B2BLeadGeneration from './website-pages/B2BLeadGeneration'
import BusinessSolutions from './website-pages/BusinessSolutions'
import Contact from './website-pages/Contact'
import Home from './website-pages/Home'
import HowWeWork from './website-pages/HowWeWork'
import Industries from './website-pages/Industries'
import Insights from './website-pages/Insights'
import NotFound from './website-pages/NotFound'
import DataPolicy from './website-pages/DataPolicy'
import Services from './website-pages/Services'
import TermsOfUse from './website-pages/TermsOfUse'
import SiteShell from './Components/SiteShell'

const pages = {
  '/': Home,
  '/about': About,
  '/services': Services,
  '/b2b-lead-generation': B2BLeadGeneration,
  '/business-solutions': BusinessSolutions,
  '/how-we-work': HowWeWork,
  '/industries': Industries,
  '/insights': Insights,
  '/contact': Contact,
  '/privacy-policy': DataPolicy,
  '/terms-of-use': TermsOfUse,
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const Page = pages[path] || NotFound

  return (
    <div className="min-h-screen bg-[#11100E]">
      <SiteShell>
        <Page />
      </SiteShell>
    </div>
  )
}

export default App
