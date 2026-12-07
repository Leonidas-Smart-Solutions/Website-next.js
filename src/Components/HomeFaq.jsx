'use client'

import SectionHeading from './SectionHeading'

const questions = [
  {
    question: 'What does Leonidas Smart Solutions do?',
    answer: 'We support businesses through practical business solutions and B2B lead generation. The exact service scope is discussed and agreed based on your requirements.',
  },
  {
    question: 'Can the service be tailored to our business?',
    answer: 'We begin by understanding your objectives, target audience, required deliverables, and timing. Any proposed scope is discussed before work begins.',
  },
  {
    question: 'What information should I provide?',
    answer: 'A short description of your business, target market, objective, preferred service, and contact details helps us understand your enquiry.',
  },
  {
    question: 'Do you guarantee sales or conversions?',
    answer: 'No. Business outcomes depend on many factors. We focus on agreeing clear work, criteria, and deliverables rather than promising unsupported results.',
  },
]

function HomeFaq() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <img
        src="/about.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-white/80" />
      <div className="relative mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.75fr_1.25fr]">
        <div
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
        >
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="A few helpful answers before we talk."
            description="Still have a question? Get in touch and tell us what you would like to know."
          />
        </div>
        <div
          id="home-faq-list"
          className="divide-y divide-[#E6DFD2] border-y border-[#E6DFD2]"
          data-aos="fade-left"
          data-aos-anchor="#home-faq-list"
          data-aos-offset="500"
          data-aos-duration="500"
        >
          {questions.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-medium text-[#11100E] marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C99A36]">
                {question}
                <span aria-hidden="true" className="font-serif text-xl text-[#C99A36] group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#6C665B]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HomeFaq
