import Insights from '../../src/website-pages/Insights.jsx'
import SiteShell from '../../src/Components/SiteShell.jsx'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#11100E]">
      <SiteShell>
        <Insights />
      </SiteShell>
    </div>
  )
}
