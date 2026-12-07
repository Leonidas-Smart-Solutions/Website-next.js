'use client'

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Database,
  ListChecks,
  ShieldCheck,
  Target,
} from 'lucide-react'
import GoldHeroParticles from '../Components/GoldHeroParticles'

const idealProfiles = [
  {
    title: 'Target market',
    text: 'Industries, locations, or company types you want to reach.',
    icon: Target,
  },
  {
    title: 'Qualification rules',
    text: 'Agreed company profiles, professional roles, and exclusions.',
    icon: ListChecks,
  },
  {
    title: 'Structured data',
    text: 'Relevant company and contact fields in an agreed format.',
    icon: Database,
  },
]

const listQuality = [
  {
    title: 'Agreed fields',
    text: 'Agree company and contact fields before research starts.',
    icon: ClipboardCheck,
  },
  {
    title: 'Consistent criteria',
    text: 'Review prospects against your agreed criteria.',
    icon: ListChecks,
  },
  {
    title: 'Available-data checks',
    text: 'Check available data for gaps, inconsistent formatting, and apparent duplicates.',
    icon: ShieldCheck,
  },
]

const handoverSteps = [
  {
    title: 'Define the profile',
    text: 'Agree markets, company types, roles, and exclusions.',
  },
  {
    title: 'Set qualification rules',
    text: 'Set qualification rules and required fields.',
  },
  {
    title: 'Research prospects',
    text: 'Research businesses against the approved profile.',
  },
  {
    title: 'Validate and review',
    text: 'Check available data and review a sample together.',
  },
  {
    title: 'Deliver the handover',
    text: 'Deliver the list or workflow in the agreed format.',
  },
]

const faqs = [
  {
    question: 'What can the handover include?',
    answer: 'A prospect list or workflow using the fields and format agreed during scoping.',
  },
  {
    question: 'Is outreach included?',
    answer: 'No. Outreach is separate and only included if the channel and support are confirmed as available and agreed in writing.',
  },
  {
    question: 'Can you guarantee sales or conversions?',
    answer: 'No. Sales, conversions, and revenue depend on factors beyond prospect research and are not guaranteed.',
  },
]

function B2BLeadGeneration() {
  return (
    <main id="main-content" className="bg-[#F7F3EA] text-[#11100E]">
      <section className="relative isolate flex min-h-[280px] items-center overflow-hidden bg-[#11100E] text-white sm:min-h-[330px] lg:min-h-[380px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-[#11100E]/65 to-[#C99A36]/60" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#C99A36]/40 via-[#C99A36]/10 to-black/25" />
        <div aria-hidden="true" className="absolute -right-24 top-0 -z-10 h-full w-2/3 bg-[radial-gradient(ellipse_at_center,rgba(201,154,54,0.38),transparent_70%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
        <GoldHeroParticles />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
          <div data-aos="fade-down" className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">Leonidas Smart Solutions</p>
            <h1 className="mx-auto mt-3 max-w-3xl font-serif text-5xl leading-none sm:text-6xl lg:text-7xl">
              B2B Lead Generation
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-xs leading-6 text-white/85 sm:text-sm sm:leading-7">
              Find the right business connections. Identify and organise relevant prospective business contacts using your target market, business objectives, and agreed qualification criteria.
            </p>
            <a href="#ideal-profiles" className="mx-auto mt-7 inline-flex min-h-12 items-center gap-3 bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] transition hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]">
              Explore the service <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="ideal-profiles" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div data-aos="fade-right">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">Ideal client profiles</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#11100E] sm:text-4xl">Start with the audience you want to understand.</h2>
            <p className="mt-4 text-sm leading-7 text-[#6C665B] sm:text-base">
              We start with the company types, roles, and markets that fit your objectives.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {idealProfiles.map(({ title, text, icon: Icon }, index) => (
              <article
                key={title}
                data-aos="flip-left"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="900"
                data-aos-delay={index * 100}
                className="b2b-hover-card group relative isolate border border-[#E6DFD2] bg-white p-5 shadow-[0_8px_24px_rgba(30,27,20,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A36] hover:shadow-[0_18px_40px_rgba(201,154,54,0.2)] active:-translate-y-1 active:border-[#C99A36] sm:p-6"
              >
                <div aria-hidden="true" className="absolute inset-0 z-0 origin-top scale-y-0 bg-[#11100E] transition-transform duration-700 ease-out group-hover:scale-y-100 group-focus-within:scale-y-100 group-active:scale-y-100 motion-reduce:transition-none" />
                <div className="relative z-10">
                  <div className="flex h-11 w-11 items-center justify-center bg-[#C99A36]/15 text-[#76581F] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C99A36] group-hover:text-[#11100E] group-focus-within:bg-[#C99A36] group-focus-within:text-[#11100E] group-active:bg-[#C99A36] group-active:text-[#11100E]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold text-[#11100E] transition-colors duration-300 group-hover:text-[#E8C879] group-focus-within:text-[#E8C879] group-active:text-[#E8C879]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#6C665B] transition-colors duration-300 group-hover:text-[#E8E2D6] group-focus-within:text-[#E8E2D6] group-active:text-[#E8E2D6]">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#E6DFD2] bg-white px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-9 md:grid-cols-[1fr_1fr] lg:gap-16">
          <div data-aos="fade-left" className="group relative min-h-64 overflow-hidden rounded-lg sm:min-h-80 md:min-h-[390px]">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"
              alt="Colleagues reviewing business research together"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#11100E]/45 to-transparent" />
            <p className="absolute bottom-5 left-5 border-l-2 border-[#E8C879] pl-4 text-sm text-white sm:bottom-7 sm:left-7">
              Relevant research. Agreed criteria. Clear handover.
            </p>
          </div>
          <div data-aos="fade-right">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">Prospect research</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#11100E] sm:text-4xl">A structured way to build a relevant prospect list.</h2>
            <p className="mt-5 text-base leading-7 text-[#4C473F]">
              We research prospects against your profile and qualification rules, then review a sample and confirm the final fields and format.
            </p>
            <a href="#handover-process" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#76581F] transition hover:text-[#11100E]">
              See the handover process <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#11100E] px-5 py-16 text-[#F7F3EA] sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div data-aos="fade-right">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">List quality</p>
              <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">Quality starts with a clear agreement.</h2>
            </div>
            <p data-aos="fade-left" className="max-w-2xl text-sm leading-7 text-[#C4BCA9] sm:text-base">
              We agree on fields and criteria first, then check available information against them.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {listQuality.map(({ title, text, icon: Icon }, index) => (
              <article key={title} data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="900" data-aos-delay={index * 100} className="group relative min-h-[210px] overflow-hidden border border-white/10 bg-[#1B1915] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A36]/70 hover:shadow-[0_16px_34px_rgba(0,0,0,0.24)] active:-translate-y-1 active:border-[#C99A36]/70 sm:p-7">
                <span aria-hidden="true" className="absolute left-0 top-0 h-1 w-12 bg-[#C99A36] transition-all duration-500 group-hover:w-full group-active:w-full" />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-[#C99A36] text-[#11100E] transition-transform duration-300 group-hover:scale-105">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <span className="font-serif text-2xl text-white/25">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#C4BCA9]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div data-aos="fade-right">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">Outreach support</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#11100E] sm:text-4xl">Research is clear. Outreach is separately scoped.</h2>
            <p className="mt-5 text-base leading-7 text-[#4C473F]">
              Research does not automatically include contacting prospects. Outreach is discussed separately and included only when the capability, channel, and scope are confirmed in writing.
            </p>
            <ul className="mt-6 space-y-3">
              {['Confirm whether outreach is available', 'Agree channels, responsibilities, volume, and timing'].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#4C473F]">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-[#8D6925]" />{item}
                </li>
              ))}
            </ul>
          </div>
         
        </div>
      </section>

      <section id="handover-process" className="scroll-mt-24 border-y border-[#E6DFD2] bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div data-aos="fade-down" className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">Lead handover process</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#11100E] sm:text-4xl">From ideal profile to structured handover.</h2>
            <p className="mt-4 text-sm leading-7 text-[#6C665B] sm:text-base">Review each stage, agree what is included, and confirm the delivery format before work begins.</p>
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {handoverSteps.map(({ title, text }, index) => (
              <li key={title} data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="900" data-aos-delay={index * 80} className="b2b-hover-card group relative isolate border-t-2 border-[#C99A36] bg-[#F7F3EA] p-5 shadow-[0_5px_20px_rgba(0,0,0,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(201,154,54,0.2)] active:-translate-y-1">
                <span aria-hidden="true" className="absolute inset-0 z-0 origin-top scale-y-0 bg-[#11100E] transition-transform duration-700 ease-out group-hover:scale-y-100 group-focus-within:scale-y-100 group-active:scale-y-100 motion-reduce:transition-none" />
                <div className="relative z-10">
                <span className="font-serif text-3xl text-[#8D6925]">0{index + 1}</span>
                <h3 className="mt-4 text-sm font-semibold text-[#11100E] transition-colors duration-300 group-hover:text-[#E8C879] group-active:text-[#E8C879]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6C665B] transition-colors duration-300 group-hover:text-[#E8E2D6] group-active:text-[#E8E2D6]">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div data-aos="fade-up" className="b2b-hover-card group relative isolate mt-10 grid gap-7 border border-[#E6DFD2] bg-white p-6 shadow-[0_8px_24px_rgba(30,27,20,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A36] hover:shadow-[0_18px_40px_rgba(201,154,54,0.2)] sm:p-8 md:grid-cols-[0.8fr_1.2fr] lg:p-10">
            <span aria-hidden="true" className="absolute inset-0 z-0 origin-top scale-y-0 bg-[#11100E] transition-transform duration-700 ease-out group-hover:scale-y-100 group-focus-within:scale-y-100 group-active:scale-y-100 motion-reduce:transition-none" />
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8D6925]">Information to prepare</p>
              <h3 className="mt-3 font-serif text-2xl text-[#11100E] transition-colors duration-300 group-hover:text-[#E8C879] group-active:text-[#E8C879]">Help us define your target</h3>
            </div>
            <ul className="relative z-10 grid gap-3 sm:grid-cols-2">
              {['Target industries and locations', 'Ideal company and contact profiles', 'Qualification rules and exclusions', 'Required fields, volume, and format', 'Timeline and handover expectations'].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-[#4C473F] transition-colors duration-300 group-hover:text-[#E8E2D6] group-active:text-[#E8E2D6]">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-[#8D6925]" />{item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <div data-aos="fade-down" className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">Common questions</p>
            <h2 className="mt-4 font-serif text-3xl text-[#11100E] sm:text-4xl">B2B lead generation FAQs</h2>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }) => (
              <details key={question} data-aos="fade-up" className="b2b-hover-card group relative isolate overflow-hidden border border-[#E6DFD2] bg-white px-5 transition-all duration-300 open:border-[#C99A36] hover:border-[#C99A36] hover:shadow-[0_12px_28px_rgba(201,154,54,0.16)] sm:px-6">
                <span aria-hidden="true" className="absolute inset-0 z-0 origin-top scale-y-0 bg-[#11100E] transition-transform duration-700 ease-out group-open:scale-y-100 group-hover:scale-y-100 motion-reduce:transition-none" />
                <summary className="relative z-10 flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-sm font-semibold text-[#11100E] transition-colors duration-300 group-open:text-[#E8C879] group-hover:text-[#E8C879] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A36]">
                  {question}
                  <span aria-hidden="true" className="text-xl font-normal text-[#8D6925] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="relative z-10 pb-5 text-sm leading-6 text-[#6C665B] transition-colors duration-300 group-open:text-[#E8E2D6]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#11100E] px-5 py-14 text-[#F7F3EA] sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div data-aos="fade-right" className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">Next step</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">Discuss your target and requirements.</h2>
            <p className="mt-3 text-sm leading-6 text-[#C4BCA9] sm:text-base">
              Lead volume, coverage, fields, outreach channels, and delivery timing are agreed in writing. Conversions or revenue are not guaranteed.
            </p>
          </div>
          <a data-aos="fade-left" href="/contact" className="inline-flex min-h-12 w-fit flex-none items-center gap-3 bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] transition hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]">
            Discuss Lead Requirements <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>

      <style>{`
        @media (hover: none) {
          .b2b-hover-card > span[aria-hidden="true"],
          .b2b-hover-card > div[aria-hidden="true"] {
            transform: scaleY(1);
          }

          .b2b-hover-card h3,
          .b2b-hover-card h4 {
            color: #E8C879;
          }

          .b2b-hover-card p,
          .b2b-hover-card li {
            color: #E8E2D6;
          }
        }
      `}</style>
    </main>
  )
}

export default B2BLeadGeneration
