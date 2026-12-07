import About from '../../src/website-pages/About.jsx'
import SiteShell from '../../src/Components/SiteShell.jsx'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#11100E]">
      <SiteShell>
        <About />
      </SiteShell>
    </div>
  )
}
