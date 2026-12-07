import Home from '../src/website-pages/Home.jsx'
import SiteShell from '../src/Components/SiteShell.jsx'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#11100E]">
      <SiteShell>
        <Home />
      </SiteShell>
    </div>
  )
}
