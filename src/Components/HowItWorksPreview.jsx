'use client'

import SectionHeading from './SectionHeading'

const steps = [
  {
    title: 'Discover',
    text: 'Understand your goals, audience, and requirements.',
    image: 'photo-1556761175-b413da4baf72',
    alt: 'Team discussing goals around a meeting table',
  },
  {
    title: 'Plan',
    text: 'Agree on the target, scope, criteria, and deliverables.',
    image: 'photo-1454165804606-c3d57bc86b40',
    alt: 'Planning project goals and deliverables',
  },
  {
    title: 'Execute',
    text: 'Complete the work with clear communication along the way.',
    image: 'photo-1519389950473-47ba0277781c',
    alt: 'Team working together at computers',
  },
  {
    title: 'Review',
    text: 'Check the work together and discuss practical next steps.',
    image: 'photo-1552664730-d307ca884978',
    alt: 'Colleagues reviewing work in a meeting',
  },
  {
    title: 'Improve',
    text: 'Refine the approach when feedback or needs change.',
    image: 'photo-1521737711867-e3b97375f902',
    alt: 'Colleagues sharing feedback and ideas',
  },
]

function HowItWorksPreview() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F7F3EA] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="relative mx-auto max-w-7xl" data-aos="zoom-out-left">
        <SectionHeading
          eyebrow="How we work"
          title="A clear process from first conversation to review."
          description="The steps are transparent and the scope is agreed before work begins."
          centered
        />
        <ol className="relative mt-12 flex flex-col gap-8 before:absolute before:bottom-14 before:left-14 before:top-14 before:w-px before:bg-[#C99A36] sm:gap-10 lg:grid lg:grid-cols-5 lg:items-start lg:gap-5 lg:before:bottom-auto lg:before:left-[10%] lg:before:right-[10%] lg:before:top-24 lg:before:h-px lg:before:w-auto">
          {steps.map(({ title, text, image, alt }, index) => (
            <li key={title} className="relative flex items-center gap-5 lg:block lg:text-center">
              <div className="relative h-28 w-28 flex-none rounded-full border-[5px] border-[#C99A36] bg-[#F7F3EA] p-1.5 transition-transform duration-700 ease-out hover:rotate-6 motion-safe:animate-[processCircleFloat_4s_ease-in-out_infinite] sm:h-36 sm:w-36 lg:mx-auto lg:h-48 lg:w-48">
                <img
                  src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=600&q=85`}
                  alt={alt}
                  className="h-full w-full rounded-full object-cover"
                  loading="lazy"
                />
                <span className="absolute -top-3 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-[#C99A36] text-lg font-bold text-[#11100E] shadow-md sm:h-14 sm:w-14 sm:text-xl">
                  0{index + 1}
                </span>
              </div>
              <div className="min-w-0 lg:mt-8">
                <h3 className="text-lg font-bold leading-tight text-[#11100E] sm:text-xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#6C665B] sm:text-base">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <a href="/how-we-work" className="mt-8 inline-flex text-sm font-semibold text-[#76581F] hover:text-[#11100E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99A36]">
          See how we work <span aria-hidden="true" className="ml-2">→</span>
        </a>
      </div>
      <style>{`
        @keyframes processCircleFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-9px) rotate(5deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .motion-safe\\:animate-\\[processCircleFloat_4s_ease-in-out_infinite\\] {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}

export default HowItWorksPreview
