import TermsOfUse from '../../src/website-pages/TermsOfUse.jsx'
import SiteShell from '../../src/Components/SiteShell.jsx'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#11100E]">
      <SiteShell>
        <TermsOfUse />
      </SiteShell>
    </div>
  )
}
