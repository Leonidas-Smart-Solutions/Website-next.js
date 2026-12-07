'use client'

import { ArrowRight } from 'lucide-react'
import GoldHeroParticles from '../Components/GoldHeroParticles'

const topics = [
  {
    title: 'How to define an ideal B2B customer profile',
    text: 'A practical way to help teams narrow the target market and agree useful qualification criteria.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85',
    alt: 'Business team discussing target customers and market fit',
  },
  {
    title: 'A checklist for reviewing B2B prospect data',
    text: 'Questions to consider when assessing relevance, completeness, and data hygiene.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    alt: 'Charts and business data on a computer display',
  },
  {
    title: 'Questions to ask before outsourcing lead generation',
    text: 'A guide to discussing scope, expectations, handover, and responsibilities.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85',
    alt: 'Colleagues discussing how to scope a business project',
  },
  {
    title: 'How to organise a simple lead handover process',
    text: 'Ideas for keeping ownership, agreed fields, and follow-up steps clear.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85',
    alt: 'Team reviewing next steps for a business project',
  },
  {
    title: 'What to include in a business service brief',
    text: 'A short outline to help prepare for a focused first conversation.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85',
    alt: 'Organised workspace prepared for a business planning session',
  },
]

function Insights() {
  return (
    <main id="main-content" className="bg-[#F7F3EA] text-[#11100E]">
      <section className="relative isolate flex min-h-[280px] items-center overflow-hidden bg-[#11100E] text-white sm:min-h-[330px] lg:min-h-[380px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-[#11100E]/65 to-[#C99A36]/60" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#C99A36]/40 via-[#C99A36]/10 to-black/25" />
        <div aria-hidden="true" className="absolute -right-24 top-0 -z-10 h-full w-2/3 bg-[radial-gradient(ellipse_at_center,rgba(201,154,54,0.38),transparent_70%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
        <GoldHeroParticles />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
          <div data-aos="fade-down" className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">Leonidas Smart Solutions</p>
            <h1 className="mx-auto mt-3 max-w-3xl font-serif text-5xl leading-none sm:text-6xl lg:text-7xl">
              Insights
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              Practical ideas for clearer business conversations. Guides and checklists help teams prepare, ask better questions, and make informed decisions.
            </p>
            <a href="#insight-topics" className="mx-auto mt-7 inline-flex min-h-12 items-center gap-3 bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] transition hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]">
              Browse suggested topics <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="insight-topics" className="scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div data-aos="fade-right">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">Explore insights</p>
              <h2 className="mt-3 font-serif text-3xl text-[#11100E] sm:text-4xl">Ideas worth bringing to the table.</h2>
            </div>
            <p data-aos="fade-left" className="max-w-xl border-l-2 border-[#C99A36] pl-4 text-sm leading-6 text-[#6C665B]">
              Suggested editorial topics. These are not published articles yet.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map(({ title, text, image, alt }, index) => (
              <article
                key={title}
                data-aos="flip-left"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="900"
                data-aos-delay={index * 100}
                className="insight-hover-card group relative overflow-hidden border border-[#E6DFD2] bg-white shadow-[0_8px_24px_rgba(30,27,20,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A36] hover:shadow-[0_18px_40px_rgba(201,154,54,0.24)] active:-translate-y-1 active:border-[#C99A36] active:shadow-[0_18px_40px_rgba(201,154,54,0.24)] focus-within:border-[#C99A36] focus-within:shadow-[0_18px_40px_rgba(201,154,54,0.24)]"
              >
                <div className="relative h-48 overflow-hidden sm:h-52">
                  <img src={image} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#11100E]/45 to-transparent" />
                  <span className="absolute right-4 top-4 bg-[#11100E]/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E8C879]">Suggested guide · 0{index + 1}</span>
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-14 bg-[#C99A36] transition-all duration-500 group-hover:w-full group-active:w-full" />
                </div>
                <div className="insight-hover-content group relative isolate p-5 sm:p-6">
                  <div aria-hidden="true" className="absolute inset-0 z-0 origin-top scale-y-0 bg-[#11100E] transition-transform duration-700 ease-out group-hover:scale-y-100 group-focus-within:scale-y-100 group-active:scale-y-100 motion-reduce:transition-none" />
                  <div className="relative z-10">
                  <h3 className="font-serif text-xl leading-snug text-[#11100E] transition-colors duration-300 group-hover:text-[#E8C879] group-focus-within:text-[#E8C879] group-active:text-[#E8C879]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#6C665B] transition-colors duration-300 group-hover:text-[#E8E2D6] group-focus-within:text-[#E8E2D6] group-active:text-[#E8E2D6]">{text}</p>
                  <a href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#76581F] transition-colors hover:text-[#11100E] group-hover:text-[#E8C879] group-focus-within:text-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99A36]">
                      Read More<ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#11100E] px-5 py-12 text-[#F7F3EA] sm:px-8 sm:py-14 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div data-aos="fade-right">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">Have a question?</p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl">Let’s discuss what matters to your business.</h2>
          </div>
          <a data-aos="fade-left" href="/contact" className="inline-flex min-h-11 w-fit items-center gap-2 bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] transition hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]">
            Contact us <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>

      <style>{`
        .insight-hover-content {
          isolation: isolate;
        }

        @media (hover: none) {
          .insight-hover-content > div[aria-hidden="true"] {
            transform: scaleY(1);
          }

          .insight-hover-content h3 {
            color: #E8C879;
          }

          .insight-hover-content p {
            color: #E8E2D6;
          }

          .insight-hover-content a {
            color: #E8C879;
          }
        }
      `}</style>
    </main>
  )
}

export default Insights
