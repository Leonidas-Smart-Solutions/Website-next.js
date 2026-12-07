import Contact from '../../src/website-pages/Contact.jsx'
import SiteShell from '../../src/Components/SiteShell.jsx'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#11100E]">
      <SiteShell>
        <Contact />
      </SiteShell>
    </div>
  )
}
