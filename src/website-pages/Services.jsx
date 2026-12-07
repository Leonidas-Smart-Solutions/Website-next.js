'use client'

import { useState } from 'react'
import { ArrowRight, Check, Plus } from 'lucide-react'
import GoldHeroParticles from '../Components/GoldHeroParticles'

const services = [
  {
    number: '01',
    tag: 'B2B LEAD GENERATION',
    title: 'Build meaningful business connections.',
    shortTitle: 'B2B Lead Generation',
    description:
      'Connect with relevant businesses and decision-makers through focused prospect research, audience targeting, and organised lead generation support.',
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85',
    alt: 'Business professionals collaborating around a table',
    suitable: [
      'B2B companies looking to reach new markets',
      'Sales teams building a qualified prospect pipeline',
      'Businesses targeting specific industries or locations',
      'Organisations seeking structured prospect research',
    ],
    deliverables: [
      {
        title: 'Target Audience Research',
        text: 'Define target industries, company profiles, locations, and relevant decision-maker roles.',
      },
      {
        title: 'Prospect Identification',
        text: 'Identify businesses and potential contacts that match the agreed target profile.',
      },
      {
        title: 'Lead Data Organisation',
        text: 'Organise agreed company and professional contact details in a clear, usable format.',
      },
      {
        title: 'Lead Qualification',
        text: 'Apply agreed criteria to help distinguish relevant prospects from unsuitable records.',
      },
      {
        title: 'Data Review',
        text: 'Review records for completeness, consistency, and apparent duplicates.',
      },
      {
        title: 'Structured Handover',
        text: 'Share the researched prospect information in the agreed format for your team to review.',
      },
    ],
    process: [
      { title: 'Understand', text: 'Discuss your ideal customer, target market, and business objectives.' },
      { title: 'Research', text: 'Identify relevant companies and potential business contacts.' },
      { title: 'Qualify', text: 'Review prospects against the agreed qualification criteria.' },
      { title: 'Organise', text: 'Structure the information and complete agreed quality checks.' },
      { title: 'Deliver', text: 'Hand over the prospect list and review any agreed feedback.' },
    ],
    clientInfo: [
      'Your product or service and ideal customer profile',
      'Target industries, countries, and business locations',
      'Relevant job titles or decision-maker roles',
      'Required data fields and qualification criteria',
      'Expected volume, timeline, and preferred delivery format',
    ],
    faqs: [
      {
        q: 'What information do you need to start?',
        a: 'We begin with your target market, ideal company profile, relevant roles, required fields, and the criteria you want us to use when researching prospects.',
      },
      {
        q: 'Can you guarantee sales from the leads?',
        a: 'No. Lead generation helps identify and organise potential prospects. Sales and conversions depend on factors such as your offer, pricing, follow-up, and sales process.',
      },
      {
        q: 'How will the lead information be delivered?',
        a: 'The delivery format and required fields are agreed before the project begins. Information can then be organised in the agreed spreadsheet or other suitable format.',
      },
    ],
  },
  {
    number: '02',
    tag: '360° DIGITAL BRANDING & MARKETING',
    title: 'Create a stronger and more consistent brand presence.',
    shortTitle: '360° Digital Branding & Marketing Solutions',
    description:
      'Build a connected digital presence with branding and marketing support planned around your business identity, audience, and communication goals.',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85',
    alt: 'Creative team planning a marketing strategy',
    suitable: [
      'Businesses developing or refreshing their brand identity',
      'Companies building a consistent online presence',
      'Brands looking to improve digital communication',
      'Teams seeking coordinated marketing support',
    ],
    deliverables: [
      {
        title: 'Brand Discovery',
        text: 'Understand your business, audience, positioning, brand personality, and communication priorities.',
      },
      {
        title: 'Brand Identity Support',
        text: 'Develop or refine agreed visual and messaging elements to support a consistent brand identity.',
      },
      {
        title: 'Digital Presence Planning',
        text: 'Plan how your brand is presented across relevant digital channels.',
      },
      {
        title: 'Content & Creative Direction',
        text: 'Outline content themes and creative requirements aligned with your brand voice.',
      },
      {
        title: 'Marketing Coordination',
        text: 'Coordinate agreed digital marketing activities, channels, and campaign requirements.',
      },
      {
        title: 'Performance Review',
        text: 'Review available campaign or channel information against the objectives agreed for the engagement.',
      },
    ],
    process: [
      { title: 'Discover', text: 'Understand your brand, business goals, audience, and current digital presence.' },
      { title: 'Position', text: 'Agree on brand direction, key messages, and communication priorities.' },
      { title: 'Plan', text: 'Prepare the agreed channel, content, and campaign plan.' },
      { title: 'Execute', text: 'Deliver the approved branding and marketing activities.' },
      { title: 'Review', text: 'Evaluate available results and discuss next steps.' },
    ],
    clientInfo: [
      'Your business overview, products, and services',
      'Existing brand assets, website, and social profiles',
      'Target audience and preferred markets',
      'Marketing objectives and priority channels',
      'Budget expectations, timelines, and approval process',
    ],
    faqs: [
      {
        q: 'What does 360° digital branding and marketing mean?',
        a: 'It refers to a coordinated approach to your brand identity, digital presence, content, and agreed marketing activities. The exact channels and deliverables depend on your requirements.',
      },
      {
        q: 'Can you work with our existing brand identity?',
        a: 'Yes. We can review your existing brand assets and discuss whether the project needs refinement, consistency improvements, or a broader brand direction.',
      },
      {
        q: 'Do you guarantee a specific marketing result?',
        a: 'No specific reach, leads, sales, or ranking can be guaranteed. Objectives, activities, reporting, and expectations are discussed and agreed before work begins.',
      },
    ],
  },
  {
    number: '03',
    tag: 'HEALTHCARE EQUIPMENT SOLUTIONS',
    title: 'Healthcare equipment support, from requirement to delivery.',
    shortTitle: 'End-to-End Healthcare Equipment Solutions',
    description:
      'A coordinated approach to healthcare equipment requirements, helping organisations discuss their needs, identify suitable options, and plan the next steps.',
    image:
      'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=85',
    alt: 'Modern healthcare equipment in a clinical environment',
    suitable: [
      'Hospitals and healthcare facilities',
      'Clinics and diagnostic centres',
      'Healthcare projects planning equipment requirements',
      'Organisations seeking support with equipment sourcing enquiries',
    ],
    deliverables: [
      {
        title: 'Requirement Discussion',
        text: 'Understand the facility, intended use, equipment category, and project requirements.',
      },
      {
        title: 'Equipment Category Mapping',
        text: 'Organise the requested equipment categories and relevant specifications for review.',
      },
      {
        title: 'Option Identification',
        text: 'Discuss potentially suitable equipment options based on the agreed requirements and availability.',
      },
      {
        title: 'Supplier Coordination',
        text: 'Coordinate relevant product or supplier enquiries where included in the agreed scope.',
      },
      {
        title: 'Quotation & Documentation Support',
        text: 'Help organise available quotations and product information for the client’s evaluation.',
      },
      {
        title: 'Delivery Coordination',
        text: 'Discuss delivery requirements and coordination responsibilities before an order is confirmed.',
      },
    ],
    process: [
      { title: 'Assess', text: 'Understand the facility, intended application, and equipment requirements.' },
      { title: 'Specify', text: 'Confirm the required categories, specifications, and project priorities.' },
      { title: 'Explore', text: 'Review available options and relevant supplier information.' },
      { title: 'Coordinate', text: 'Discuss quotations, documentation, and delivery arrangements.' },
      { title: 'Follow Up', text: 'Confirm agreed next steps and handover responsibilities.' },
    ],
    clientInfo: [
      'Facility type and intended equipment application',
      'Equipment categories and technical specifications',
      'Required quantities and preferred brands, if any',
      'Project location and expected timeline',
      'Budget range and any applicable procurement requirements',
    ],
    faqs: [
      {
        q: 'Who can enquire about healthcare equipment solutions?',
        a: 'Hospitals, clinics, diagnostic centres, and other healthcare organisations can share their equipment requirements for an initial discussion.',
      },
      {
        q: 'Can you help with specific equipment requirements?',
        a: 'Share the equipment category, specifications, quantity, and intended use. We can review the request and discuss the support available for that requirement.',
      },
      {
        q: 'Are product availability and delivery timelines guaranteed?',
        a: 'Availability, specifications, pricing, documentation, and delivery timelines must be confirmed for each requirement before any order or commitment is made.',
      },
    ],
  },
  {
    number: '04',
    tag: 'OVERSEAS RECRUITMENT & STAFFING',
    title: 'Connect workforce requirements with suitable talent.',
    shortTitle: 'Overseas Recruitment and Staffing Solutions',
    description:
      'Support overseas workforce requirements through structured role discussions, candidate sourcing coordination, and recruitment process support based on the agreed scope.',
    image:
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=85',
    alt: 'Recruitment professionals discussing candidate requirements',
    suitable: [
      'Employers with overseas hiring requirements',
      'Businesses planning workforce expansion',
      'Organisations recruiting for specific roles or skill sets',
      'Companies seeking structured recruitment coordination',
    ],
    deliverables: [
      {
        title: 'Workforce Requirement Review',
        text: 'Discuss job roles, skills, experience, headcount, location, and hiring priorities.',
      },
      {
        title: 'Role & Candidate Criteria',
        text: 'Document the agreed job descriptions, eligibility criteria, and candidate expectations.',
      },
      {
        title: 'Candidate Sourcing Support',
        text: 'Coordinate candidate sourcing activities according to the approved role requirements.',
      },
      {
        title: 'Profile Coordination',
        text: 'Organise candidate profiles and relevant information for employer review, subject to consent and applicable requirements.',
      },
      {
        title: 'Interview Coordination',
        text: 'Support scheduling and communication for agreed interview stages.',
      },
      {
        title: 'Process Follow-Up',
        text: 'Coordinate updates and agreed next steps between relevant parties.',
      },
    ],
    process: [
      { title: 'Understand', text: 'Discuss the employer’s workforce needs, roles, location, and timelines.' },
      { title: 'Define', text: 'Confirm job descriptions, eligibility, experience, and selection criteria.' },
      { title: 'Source', text: 'Coordinate candidate sourcing according to the agreed requirements.' },
      { title: 'Coordinate', text: 'Support profile review, interviews, and recruitment communication.' },
      { title: 'Follow Up', text: 'Track agreed next steps and coordinate the process handover.' },
    ],
    clientInfo: [
      'Employer details and overseas work location',
      'Job descriptions, skills, and experience requirements',
      'Number of vacancies and expected joining timeline',
      'Employment terms and candidate eligibility criteria',
      'Any applicable country-specific recruitment or documentation requirements',
    ],
    faqs: [
      {
        q: 'Which information is needed to begin recruitment support?',
        a: 'We need the job description, work location, number of vacancies, required skills, experience, employment terms, and expected hiring timeline.',
      },
      {
        q: 'Can you support multiple roles or bulk hiring?',
        a: 'You can share the roles and workforce volume. The recruitment approach, capacity, timeline, and deliverables will be reviewed and agreed for each requirement.',
      },
      {
        q: 'Are overseas placement or visa approvals guaranteed?',
        a: 'No. Candidate selection, work authorisation, visa decisions, and other approvals are subject to the relevant employers and authorities. Applicable requirements must be reviewed for each destination.',
      },
    ],
  },
]

const sharedProcess = [
  { number: '01', title: 'Understand', text: 'We learn about your goals, requirements, and priorities.' },
  { number: '02', title: 'Define', text: 'We agree on the scope, responsibilities, and deliverables.' },
  { number: '03', title: 'Plan', text: 'We outline the workflow, communication, and timeline.' },
  { number: '04', title: 'Deliver', text: 'We carry out the agreed work and review progress.' },
  { number: '05', title: 'Follow Up', text: 'We complete the handover and discuss the next steps.' },
]

const generalFaqs = [
  {
    q: 'How do I enquire about a service?',
    a: 'Use the contact page to share your business details, service requirement, location, and preferred timeline. Our team can review your enquiry and discuss the next steps.',
  },
  {
    q: 'Can I enquire about more than one service?',
    a: 'Yes. Mention each service and explain your requirements so the team can review them together.',
  },
  {
    q: 'Are pricing and timelines fixed?',
    a: 'Pricing and timelines depend on the service, scope, volume, location, and specific requirements. They should be confirmed before work begins.',
  },
  {
    q: 'Do you guarantee business, marketing, recruitment, or delivery outcomes?',
    a: 'No specific outcome is guaranteed. The scope, responsibilities, availability, and deliverables are reviewed and agreed for each engagement.',
  },
]

function ServiceAccordion({ items, idPrefix = 'faq', isLight = false }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const panelId = `${idPrefix}-faq-panel-${index}`

        return (
          <div
            key={item.q}
            className={`overflow-hidden border transition-all duration-300 ${
              isOpen
                ? isLight
                  ? 'border-[#C99A36] bg-[#F7F3EA]'
                  : 'border-[#D4AF37] bg-[#171612]'
                : isLight
                  ? 'border-[#E6DFD2] bg-white hover:border-[#C99A36]/60'
                  : 'border-white/10 bg-white/[0.03] hover:border-[#D4AF37]/60'
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
            >
              <span className={`text-sm font-semibold leading-6 sm:text-base ${isLight ? 'text-[#11100E]' : 'text-white'}`}>
                {item.q}
              </span>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center border ${isLight ? 'border-[#C99A36]/60 text-[#A78324]' : 'border-[#D4AF37]/60 text-[#E8C879]'}`}>
                {isOpen ? <span aria-hidden="true">−</span> : <Plus aria-hidden="true" size={16} />}
              </span>
            </button>

            {isOpen && (
              <div id={panelId} className={`border-t px-5 pb-5 pt-4 sm:px-6 ${isLight ? 'border-[#E6DFD2]' : 'border-white/10'}`}>
                <p className={`text-sm leading-7 ${isLight ? 'text-[#625D54]' : 'text-white/65'}`}>{item.a}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function Services() {
  return (
    <main id="main-content" className="bg-[#11100E] text-white">
      <div className="services-premium overflow-hidden">
        {/* HERO */}
        <section className="relative isolate flex min-h-[270px] items-center overflow-hidden bg-[#11100E] text-[#F7F3EA] sm:min-h-[310px] lg:min-h-[360px]">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-[#11100E]/65 to-[#C99A36]/60" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#C99A36]/40 via-[#C99A36]/10 to-black/25" />
          <div aria-hidden="true" className="absolute -right-24 top-0 -z-10 h-full w-2/3 bg-[radial-gradient(ellipse_at_center,rgba(201,154,54,0.38),transparent_70%)]" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
          <GoldHeroParticles />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            <div data-aos="fade-down" className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">
                Leonidas Smart Solutions
              </p>
              <h1 className="mt-3 font-serif text-5xl leading-none text-white sm:text-6xl lg:text-7xl">
                Services
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
                Practical support across lead generation, digital marketing, healthcare equipment,
                and overseas staffing.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#explore-services"
                  className="inline-flex min-h-12 items-center gap-3 bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] transition hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]"
                >
                  Explore services <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href="/contact"
                  className="inline-flex min-h-12 items-center gap-3 border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#E8C879] hover:text-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]"
                >
                  Talk with our team <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO + SERVICE OVERVIEW */}
        <section id="explore-services" className="scroll-mt-16 bg-white px-5 py-20 text-[#11100E] sm:px-8 lg:px-10 lg:py-24">
          <div data-aos="fade-up" className="mx-auto mb-14 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A78324]">
              What We Do
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-5xl">
              Solutions for Every Step Forward
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#69645B] sm:text-base">
              Explore our four service areas. Each engagement begins with understanding your
              requirements and agreeing on a clear way forward.
            </p>
          </div>

          <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2">
            {services.map((service, index) => (
              <article
                key={service.number}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group overflow-hidden border border-[#E3D9C8] bg-white shadow-[0_10px_35px_rgba(25,20,10,0.07)] transition-all duration-500 hover:-translate-y-2 hover:border-[#C99A36] hover:shadow-[0_20px_45px_rgba(125,92,25,0.16)]"
              >
                <div className="relative h-56 overflow-hidden sm:h-64">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />
                  <span className="absolute left-5 top-5 border border-white/30 bg-black/30 px-3 py-2 text-[11px] font-semibold tracking-[0.18em] text-white backdrop-blur-sm">
                    {service.number} / 04
                  </span>
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8C879]">
                      {service.tag}
                    </p>
                    <h3 className="mt-2 max-w-lg font-serif text-2xl leading-tight text-white sm:text-3xl">
                      {service.shortTitle}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-sm leading-7 text-[#625D54]">{service.description}</p>
                  <div className="mt-6">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A78324]">
                      How We Can Support
                    </p>
                    <ul className="mt-4 space-y-3">
                      {service.suitable.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#45413A]">
                          <Check aria-hidden="true" size={16} className="mt-1 shrink-0 text-[#A78324]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={`#service-${service.number}`}
                    className="mt-8 inline-flex items-center gap-3 border-b border-[#C99A36] pb-2 text-sm font-semibold text-[#171717] transition-colors hover:text-[#A78324]"
                  >
                    Explore Service <ArrowRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SERVICE DETAILS */}
        {services.map((service, index) => {
          const isLight = index % 2 === 1

          return (
          <section
            id={`service-${service.number}`}
            key={`${service.number}-details`}
            className={`scroll-mt-16 px-5 py-20 sm:px-8 lg:px-10 lg:py-24 ${
              isLight ? 'bg-white text-[#11100E]' : 'bg-[#11100E] text-white'
            }`}
          >
            <div className="mx-auto max-w-7xl">
              <div data-aos="fade-up" className="max-w-3xl">
                <p className={`text-xs font-bold uppercase tracking-[0.24em] ${isLight ? 'text-[#A78324]' : 'text-[#D4AF37]'}`}>
                  Service {service.number} — {service.tag}
                </p>
                <h2 className={`mt-4 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl ${isLight ? 'text-[#11100E]' : 'text-white'}`}>
                  {service.shortTitle}
                </h2>
                <p className={`mt-5 max-w-2xl text-sm leading-7 sm:text-base ${isLight ? 'text-[#625D54]' : 'text-white/65'}`}>
                  {service.description}
                </p>
              </div>

              {/* DELIVERABLES */}
              <div className="mt-14">
                <div data-aos="fade-up" className="mb-7">
                  <p className={`text-xs font-bold uppercase tracking-[0.2em] ${isLight ? 'text-[#A78324]' : 'text-[#D4AF37]'}`}>
                    What You Can Expect
                  </p>
                  <h3 className={`mt-3 font-serif text-2xl sm:text-3xl ${isLight ? 'text-[#11100E]' : 'text-white'}`}>
                    Our Areas of Support
                  </h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {service.deliverables.map((item, itemIndex) => (
                    <article
                      key={item.title}
                      data-aos="fade-up"
                      data-aos-delay={itemIndex * 70}
                      className={`group border p-6 transition-all duration-300 hover:-translate-y-1 ${
                        isLight
                          ? 'border-[#E6DFD2] bg-white hover:border-[#C99A36]/70 hover:bg-[#F7F3EA]'
                          : 'border-white/10 bg-white/[0.035] hover:border-[#D4AF37]/70 hover:bg-white/[0.07]'
                      }`}
                    >
                      <span className={`flex h-10 w-10 items-center justify-center border font-serif text-sm ${
                        isLight
                          ? 'border-[#C99A36]/60 bg-[#C99A36]/10 text-[#A78324]'
                          : 'border-[#D4AF37]/60 bg-[#D4AF37]/10 text-[#E8C879]'
                      }`}>
                        {String(itemIndex + 1).padStart(2, '0')}
                      </span>
                      <h4 className={`mt-5 font-semibold transition-colors ${
                        isLight ? 'text-[#76581F] group-hover:text-[#11100E]' : 'text-[#E8C879] group-hover:text-white'
                      }`}>
                        {item.title}
                      </h4>
                      <p className={`mt-3 text-sm leading-7 ${isLight ? 'text-[#625D54]' : 'text-white/60'}`}>{item.text}</p>
                    </article>
                  ))}
                </div>
              </div>

              {/* PROCESS */}
              <div className="mt-16">
                <div data-aos="fade-up" className="mb-7">
                  <p className={`text-xs font-bold uppercase tracking-[0.2em] ${isLight ? 'text-[#A78324]' : 'text-[#D4AF37]'}`}>
                    How It Works
                  </p>
                  <h3 className={`mt-3 font-serif text-2xl sm:text-3xl ${isLight ? 'text-[#11100E]' : 'text-white'}`}>
                    A Clear Process
                  </h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {service.process.map((step, stepIndex) => (
                    <article
                      key={step.title}
                      data-aos="fade-up"
                      data-aos-delay={stepIndex * 70}
                      className={`border-t-2 border-[#D4AF37] p-5 transition-all duration-300 hover:-translate-y-1 ${
                        isLight ? 'bg-[#F7F3EA] hover:bg-[#F2EBDD]' : 'bg-white/[0.04] hover:bg-white/[0.08]'
                      }`}
                    >
                      <p className={`font-serif text-3xl ${isLight ? 'text-[#A78324]' : 'text-[#D4AF37]'}`}>
                        {String(stepIndex + 1).padStart(2, '0')}
                      </p>
                      <h4 className={`mt-4 text-sm font-bold ${isLight ? 'text-[#11100E]' : 'text-white'}`}>{step.title}</h4>
                      <p className={`mt-3 text-xs leading-6 ${isLight ? 'text-[#625D54]' : 'text-white/55'}`}>{step.text}</p>
                    </article>
                  ))}
                </div>
              </div>

              {/* CLIENT INFORMATION */}
              <div
                data-aos="fade-up"
                className={`mt-16 grid gap-8 border p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:p-10 ${
                  isLight
                    ? 'border-[#E6DFD2] bg-[#F7F3EA]'
                    : 'border-[#D4AF37]/40 bg-gradient-to-br from-[#242116] to-[#171612]'
                }`}
              >
                <div>
                  <p className={`text-xs font-bold uppercase tracking-[0.2em] ${isLight ? 'text-[#A78324]' : 'text-[#E8C879]'}`}>
                    Let’s Get Started
                  </p>
                  <h3 className={`mt-3 font-serif text-2xl sm:text-3xl ${isLight ? 'text-[#11100E]' : 'text-white'}`}>
                    What We Need to Know
                  </h3>
                  <p className={`mt-4 text-sm leading-7 ${isLight ? 'text-[#625D54]' : 'text-white/60'}`}>
                    Share a few details about your requirements. This helps us understand your
                    needs and discuss a suitable scope before moving forward.
                  </p>
                </div>
                <ul className="space-y-4">
                  {service.clientInfo.map((item) => (
                    <li key={item} className={`flex items-start gap-3 text-sm leading-6 ${isLight ? 'text-[#45413A]' : 'text-white/80'}`}>
                      <Check aria-hidden="true" size={17} className={`mt-1 shrink-0 ${isLight ? 'text-[#A78324]' : 'text-[#E8C879]'}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* SERVICE FAQ */}
              <div className="mt-16">
                <div data-aos="fade-up" className="mb-7">
                  <p className={`text-xs font-bold uppercase tracking-[0.2em] ${isLight ? 'text-[#A78324]' : 'text-[#D4AF37]'}`}>
                    Frequently Asked Questions
                  </p>
                  <h3 className={`mt-3 font-serif text-2xl sm:text-3xl ${isLight ? 'text-[#11100E]' : 'text-white'}`}>
                    {service.shortTitle} FAQs
                  </h3>
                </div>
                <div data-aos="fade-up">
                  <ServiceAccordion items={service.faqs} idPrefix={`service-${service.number}`} isLight={isLight} />
                </div>
              </div>

              <div className={`mt-10 flex flex-col items-start justify-between gap-5 border p-6 sm:flex-row sm:items-center sm:p-8 ${
                isLight ? 'border-[#E6DFD2] bg-[#F7F3EA]' : 'border-white/10 bg-white/[0.035]'
              }`}>
                <div>
                  <h3 className={`font-serif text-xl ${isLight ? 'text-[#11100E]' : 'text-white'}`}>Discuss Your Requirements</h3>
                  <p className={`mt-2 text-sm leading-6 ${isLight ? 'text-[#625D54]' : 'text-white/55'}`}>
                    Tell us what you need and let’s explore the next steps.
                  </p>
                </div>
                <a
                  href="/contact"
                  className="inline-flex shrink-0 items-center gap-3 bg-[#D4AF37] px-6 py-3.5 text-sm font-semibold text-[#11100E] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8C879]"
                >
                  Make an Enquiry <ArrowRight aria-hidden="true" size={16} />
                </a>
              </div>
            </div>
          </section>
          )
        })}

        {/* SHARED PROCESS */}
        <section className="relative isolate overflow-hidden bg-[#090909] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,154,54,0.16),transparent_60%)]" />
          <div data-aos="fade-up" className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
              A Clear Way Forward
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              From First Conversation to Follow-Up
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/60">
              A straightforward approach helps keep requirements, responsibilities, and
              expectations clear at every stage.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {sharedProcess.map((step, index) => (
              <article
                key={step.number}
                data-aos="fade-up"
                data-aos-delay={index * 80}
                className="border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/70 hover:bg-white/[0.07]"
              >
                <span className="font-serif text-3xl text-[#D4AF37]">{step.number}</span>
                <h3 className="mt-4 font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-xs leading-6 text-white/55">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* GENERAL FAQ */}
        <section className="bg-white px-5 py-20 text-[#11100E] sm:px-8 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-3xl">
            <div data-aos="fade-up" className="mb-9 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#A78324]">
                Need More Information?
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
                General Service FAQs
              </h2>
            </div>
            <div data-aos="fade-up">
              <ServiceAccordion items={generalFaqs} idPrefix="general" isLight />
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative isolate overflow-hidden bg-[#090909] px-5 py-20 text-center text-white sm:px-8 lg:px-10 lg:py-24">
          <div aria-hidden="true" className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full border border-[#D4AF37]/20" />
          <div aria-hidden="true" className="absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full border border-[#D4AF37]/10" />
          <div data-aos="fade-up" className="relative mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              Let’s Talk Business
            </p>
            <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-5xl">
              Have a Requirement?
              <span className="mt-2 block text-[#D4AF37]">Let’s Move Forward Together.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              Tell us about your goals and requirements. Our team will review your enquiry and
              discuss the appropriate next steps.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 border border-[#D4AF37] bg-[#D4AF37] px-8 py-4 text-sm font-bold text-[#090909] transition-all duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-[#D4AF37]"
            >
              Contact Our Team <ArrowRight aria-hidden="true" size={17} />
            </a>
            <p className="mt-5 text-xs leading-6 text-white/35">
              Scope, availability, pricing, timelines, and deliverables are confirmed for each enquiry.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Services
