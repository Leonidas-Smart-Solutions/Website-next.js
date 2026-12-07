'use client'

import SectionHeading from './SectionHeading'

const principles = [
  ['Tailored approach', 'We begin with your objectives and shape the work around an agreed scope.'],
  ['Clear communication', 'Expect straightforward conversations, clear expectations, and considered follow-up.'],
  ['Structured workflow', 'A practical sequence keeps discovery, delivery, review, and next steps visible.'],
  ['Focus on relevance', 'We prioritise fit, agreed criteria, and quality over unsupported volume claims.'],
]

function WhyWorkWithUs() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1B1915] px-5 py-16 text-[#F7F3EA] sm:px-8 sm:py-20 lg:px-10">
      <img
        src="/image.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#1B1915]/75" />
      <div className="relative mx-auto max-w-7xl" data-aos="fade-right">
        <SectionHeading
          eyebrow="Why work with us"
          title="Professional support, grounded in clarity."
          description="A transparent way of working helps you understand the scope, the steps, and what happens next."
          light
        />
        <div className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(([title, text], index) => (
            <article key={title} className="border-t border-[#C99A36]/40 py-6">
              <p className="text-xs tracking-[0.18em] text-[#C99A36]">0{index + 1}</p>
              <h3 className="mt-4 font-serif text-xl text-[#F7F3EA]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#C4BCA9]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyWorkWithUs
