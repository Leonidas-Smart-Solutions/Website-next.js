'use client'

import ContentCards from '../Components/ContentCards'
import InfoPageLayout from '../Components/InfoPageLayout'

function TermsOfUse() {
  return (
    <InfoPageLayout
      eyebrow="Terms of use"
      title="Clear expectations make for a better experience."
      description="This page is a draft layout only. Have the final terms reviewed and approved before publication."
    >
      <div className="mb-8 border border-[#C99A36]/40 bg-[#FBF7EC] p-5 text-sm leading-6 text-[#4C473F]">
        Draft only: final terms should reflect the actual services, jurisdiction,
        responsibilities, disclaimers, and contact process.
      </div>
      <ContentCards
        items={[
          { title: 'Using this website', text: 'Describe acceptable use of the website and its content.' },
          { title: 'Service information', text: 'Explain that service scope, deliverables, and timelines are agreed separately for each engagement.' },
          { title: 'Disclaimers and responsibilities', text: 'Set out accurate limitations, responsibilities, and any relevant conditions.' },
          { title: 'Questions', text: 'Provide an approved contact route for questions about these terms.' },
        ]}
      />
    </InfoPageLayout>
  )
}

export default TermsOfUse
