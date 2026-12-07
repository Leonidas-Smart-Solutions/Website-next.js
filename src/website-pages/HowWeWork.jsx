'use client'

import InfoPageLayout from '../Components/InfoPageLayout'

const steps = [
  ['Discover', 'Understand your objectives, audience, requirements, and context.'],
  ['Plan', 'Agree on qualification criteria, scope, deliverables, and working expectations.'],
  ['Execute', 'Complete the agreed work and keep communication clear through delivery.'],
  ['Review', 'Review the work, feedback, and agreed quality requirements together.'],
  ['Improve', 'Refine the approach when needs or useful feedback change.'],
]

function HowWeWork() {
  return (
    <InfoPageLayout
      eyebrow="How we work"
      title="A transparent process, from discovery to review."
      description="Our approach keeps decisions, scope, and next steps visible at every stage."
    >
      <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {steps.map(([title, text], index) => (
          <li key={title} className="border border-[#E6DFD2] bg-white p-7">
            <span className="font-serif text-4xl text-[#C99A36]">0{index + 1}</span>
            <h2 className="mt-5 font-serif text-2xl text-[#11100E]">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-[#6C665B]">{text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-9 max-w-3xl text-sm leading-7 text-[#6C665B]">
        The timeline, scope, responsibilities, and deliverables are discussed
        and agreed before work begins. Share your requirements to start a conversation.
      </p>
      <a href="/contact" className="mt-6 inline-flex bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] hover:bg-[#E8C879]">
        Start a conversation
      </a>
    </InfoPageLayout>
  )
}

export default HowWeWork
