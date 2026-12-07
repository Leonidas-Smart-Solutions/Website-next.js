import BusinessSolutions from '../../src/website-pages/BusinessSolutions.jsx'
import SiteShell from '../../src/Components/SiteShell.jsx'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#11100E]">
      <SiteShell>
        <BusinessSolutions />
      </SiteShell>
    </div>
  )
}
