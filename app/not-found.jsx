import NotFound from '../src/website-pages/NotFound.jsx'
import SiteShell from '../src/Components/SiteShell.jsx'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#11100E]">
      <SiteShell>
        <NotFound />
      </SiteShell>
    </div>
  )
}
