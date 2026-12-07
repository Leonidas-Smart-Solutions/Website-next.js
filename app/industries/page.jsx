import Industries from '../../src/website-pages/Industries.jsx'
import SiteShell from '../../src/Components/SiteShell.jsx'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#11100E]">
      <SiteShell>
        <Industries />
      </SiteShell>
    </div>
  )
}
