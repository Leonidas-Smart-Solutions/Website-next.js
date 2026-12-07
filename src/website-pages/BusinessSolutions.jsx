'use client'

import ContentCards from '../Components/ContentCards'
import InfoPageLayout from '../Components/InfoPageLayout'

function BusinessSolutions() {
  return (
    <InfoPageLayout
      eyebrow="Business solutions"
      title="Practical support, shaped around a defined challenge."
      description="A clear engagement starts by understanding what is getting in the way, what outcome matters to your team, and what work is in scope."
    >
      <ContentCards
        items={[
          { title: 'Understand the challenge', text: 'Share the business context, the issue you are addressing, and the change you would like to explore.' },
          { title: 'Agree the scope', text: 'Discuss the proposed work, stages, responsibilities, deliverables, and expectations before starting.' },
          { title: 'Work transparently', text: 'Keep communication and progress clear throughout the agreed engagement.' },
          { title: 'Review next steps', text: 'Review the work together and identify practical next steps within the agreed scope.' },
        ]}
      />
      <div className="mt-10 bg-[#1B1915] p-7 text-[#F7F3EA] sm:p-9">
        <p className="text-sm leading-7 text-[#C4BCA9]">
          The exact solutions offered should be confirmed with the company
          before publication. This page avoids implying capabilities that
          have not been independently confirmed.
        </p>
        <a href="/contact" className="mt-6 inline-flex text-sm font-semibold text-[#E8C879] hover:text-[#F7F3EA]">
          Find a solution <span aria-hidden="true" className="ml-2">→</span>
        </a>
      </div>
    </InfoPageLayout>
  )
}

export default BusinessSolutions
