'use client'

import { useEffect, useState } from 'react'
import SectionHeading from './SectionHeading'
import { ArrowLeft, ArrowRight, Megaphone, Stethoscope, UserRoundSearch, UsersRound } from 'lucide-react'

const services = [
  {
    number: '01',
    title: 'B2B Lead Generation',
    text: 'Connect with relevant businesses and decision-makers through focused prospect research, audience targeting, and organised lead generation support.',
    href: '/services#service-01',
    action: 'Explore this service',
    icon: UsersRound,
    tags: ['Audience research', 'Prospect identification', 'Lead qualification'],
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Business professionals collaborating around a table',
  },
  {
    number: '02',
    title: '360° Digital Branding & Marketing Solutions',
    text: 'Build a connected digital presence with branding and marketing support planned around your business identity, audience, and communication goals.',
    href: '/services#service-02',
    action: 'Explore this service',
    icon: Megaphone,
    tags: ['Brand identity', 'Digital presence', 'Marketing coordination'],
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Creative team planning a marketing strategy',
  },
  {
    number: '03',
    title: 'End-to-End Healthcare Equipment Solutions',
    text: 'A coordinated approach to healthcare equipment requirements, helping organisations discuss their needs, identify suitable options, and plan the next steps.',
    href: '/services#service-03',
    action: 'Explore this service',
    icon: Stethoscope,
    tags: ['Requirements', 'Equipment options', 'Delivery coordination'],
    image:
      'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Modern healthcare equipment in a clinical environment',
  },
  {
    number: '04',
    title: 'Overseas Recruitment and Staffing Solutions',
    text: 'Support overseas workforce requirements through structured role discussions, candidate sourcing coordination, and recruitment process support based on the agreed scope.',
    href: '/services#service-04',
    action: 'Explore this service',
    icon: UserRoundSearch,
    tags: ['Workforce planning', 'Candidate sourcing', 'Interview coordination'],
    image:
      'https://i.pinimg.com/736x/02/d4/35/02d4358a9642b37aaaf3edea6f86fe72.jpg',
    imageAlt: 'Recruitment professionals discussing candidate requirements',
  },
]

function ServicesOverview() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [flippedServices, setFlippedServices] = useState([])
  const isPaused = isHovered || isFocused
  const slideCount = Math.ceil(services.length / 2)

  function setServiceFlipped(number, isFlipped) {
    setFlippedServices((current) =>
      isFlipped
        ? [...new Set([...current, number])]
        : current.filter((serviceNumber) => serviceNumber !== number),
    )
  }

  useEffect(() => {
    if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveSlide((slide) => (slide + 1) % slideCount)
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [isPaused, slideCount])

  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-[#C99A36]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#F7F3EA] blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <div className="animate-[servicesFadeUp_0.8s_ease-out_both]">
          <SectionHeading
            eyebrow="What we do"
            title="Support built around your next step."
            description="Start with the business need. We will clarify the scope and the right way to move forward."
            eyebrowClassName="!text-sm sm:!text-base"
            titleClassName="!text-3xl sm:!text-4xl"
            descriptionClassName="!text-xs sm:!text-sm"
          />
        </div>

        <div
          role="region"
          aria-label="Our services"
          aria-roledescription="carousel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false)
            }
          }}
        >
          <div className="mt-8 flex items-center justify-end gap-3">
            <span className="mr-2 text-sm font-medium text-[#6C665B]" aria-live="off">
              {String(activeSlide + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label="Previous services"
              onClick={() => setActiveSlide((slide) => Math.max(0, slide - 1))}
              disabled={activeSlide === 0}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6DFD2] text-[#76581F] transition-colors hover:border-[#C99A36] hover:bg-[#11100E] hover:text-[#E8C879] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E6DFD2] disabled:hover:bg-transparent disabled:hover:text-[#76581F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A36]"
            >
              <ArrowLeft aria-hidden="true" size={18} />
            </button>
            <button
              type="button"
              aria-label="Next services"
              onClick={() => setActiveSlide((slide) => Math.min(slideCount - 1, slide + 1))}
              disabled={activeSlide === slideCount - 1}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6DFD2] text-[#76581F] transition-colors hover:border-[#C99A36] hover:bg-[#11100E] hover:text-[#E8C879] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#E6DFD2] disabled:hover:bg-transparent disabled:hover:text-[#76581F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A36]"
            >
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          </div>

          <div
            key={activeSlide}
            className="mt-5 grid animate-[servicesFadeUp_0.4s_ease-out_both] gap-7 md:grid-cols-2 lg:mt-8 lg:gap-9"
            aria-live={isPaused ? 'polite' : 'off'}
          >
            {services
              .slice(activeSlide * 2, activeSlide * 2 + 2)
              .map(({ number, title, text, href, action, image, imageAlt, icon: Icon, tags }) => (
                <article
                  key={number}
                  className={`service-flip-card h-[480px] rounded-[1.75rem] [perspective:1200px] [touch-action:manipulation] ${
                    flippedServices.includes(number) ? 'is-flipped' : ''
                  }`}
                  tabIndex={0}
                  aria-label={`${title}. Activate to ${flippedServices.includes(number) ? 'show image' : 'show service details'}.`}
                  onMouseEnter={() => setServiceFlipped(number, true)}
                  onMouseLeave={() => setServiceFlipped(number, false)}
                  onFocus={() => setServiceFlipped(number, true)}
                  onBlur={() => setServiceFlipped(number, false)}
                  onClick={() => setServiceFlipped(number, !flippedServices.includes(number))}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setServiceFlipped(number, !flippedServices.includes(number))
                    }
                  }}
                >
                  <div className="service-flip-inner relative h-full w-full transition-transform duration-700 ease-out [transform-style:preserve-3d]">
                    <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] border border-[#E6DFD2] bg-[#11100E] shadow-[0_8px_24px_rgba(30,27,20,0.08)] [backface-visibility:hidden]">
                      <img
                        src={image}
                        alt={imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#11100E]/80 via-transparent to-black/10" />
                      <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/50 bg-[#11100E]/75 font-semibold text-[#E8C879] shadow-sm backdrop-blur-sm sm:right-6 sm:top-6">
                        {number}
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                        <h3 className="max-w-md text-2xl font-bold leading-tight text-white sm:text-3xl">
                          {title}
                        </h3>
                      </div>
                    </div>

                    <div className="absolute inset-0 flex flex-col justify-center rounded-[1.75rem] border border-[#C99A36]/50 bg-[#11100E] px-6 py-7 text-[#F7F3EA] shadow-[0_18px_40px_rgba(201,154,54,0.24)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:px-8">
                      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl border border-[#E8C879] bg-[#C99A36] text-[#11100E]">
                        <Icon aria-hidden="true" className="h-7 w-7" strokeWidth={2} />
                      </div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E8C879]">
                        Service {number}
                      </p>
                      <h3 className="text-2xl font-bold leading-tight text-[#E8C879] sm:text-3xl">
                        {title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-[#E8E2D6] sm:text-base">
                        {text}
                      </p>
                      <ul aria-label={`${title} service areas`} className="mt-5 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <li key={tag} className="rounded-full border border-[#C99A36]/60 bg-[#C99A36]/10 px-3 py-1.5 text-xs font-semibold text-[#E8C879]">
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={href}
                        onClick={(event) => event.stopPropagation()}
                        className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-[#E8C879] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99A36]"
                      >
                        {action}
                        <span aria-hidden="true" className="text-lg">→</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </div>

      <style>{`
        .service-flip-card,
        .service-flip-card * {
          -webkit-tap-highlight-color: transparent;
        }

        .service-flip-card.is-flipped .service-flip-inner,
        .service-flip-card:focus-within .service-flip-inner {
          transform: rotateY(180deg);
        }

        @media (hover: hover) and (pointer: fine) {
          .service-flip-card:hover .service-flip-inner {
            transform: rotateY(180deg);
          }
        }

        @keyframes servicesFadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </section>
  )
}

export default ServicesOverview
