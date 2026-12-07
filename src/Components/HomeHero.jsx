'use client'


import {
  BriefcaseBusiness,
  Target,
  ChartNoAxesCombined,
  ArrowUpRight,
} from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

function HomeHero() {
  const floatingCards = [
    {
      title: 'Business Growth',
      subtitle: 'Grow Your Business',
      icon: BriefcaseBusiness,
      position:
        'top-[8%] right-0 sm:top-[25%] sm:right-[-2%] lg:right-[-3%]',
      delay: '1s',
    },
    {
      title: 'More Opportunities',
      subtitle: 'Discover New Leads',
      icon: ChartNoAxesCombined,
      position:
        'bottom-[25%] left-0 sm:left-[-2%] lg:left-[-5%]',
      delay: '2s',
    },
    {
      title: 'Target Leads',
      subtitle: 'Connect With Clients',
      icon: Target,
      position:
        'bottom-[5%] right-[0%] lg:right-[-3%]',
      delay: '1.5s',
    },
  ]

  return (
    <section
      aria-label="Leonidas Smart Solutions"
      className="
        relative isolate flex w-full flex-col
        overflow-hidden bg-[#11100E]
        px-4 pt-10 pb-4 text-[#F7F3EA]
        min-h-0
        sm:px-6 sm:py-12
        md:px-8
        lg:min-h-[620px]
        lg:flex-row lg:items-center
        lg:px-16 lg:py-10
      "
    >

      {/* BACKGROUND VIDEO */}

      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        className="
          absolute inset-0 -z-20
          h-full w-full object-cover
          opacity-70 motion-reduce:hidden
        "
      >
        <source
          src="https://www.pexels.com/download/video/3141208/"
          type="video/mp4"
        />
      </video>

      {/* BACKGROUND OVERLAY */}

      <div className="
        absolute inset-0 -z-10
        bg-gradient-to-r
        from-[#11100E]/60
        via-[#11100E]/30
        to-[#11100E]/10
      " />

      <div className="
        absolute inset-0 -z-10
        bg-gradient-to-t
        from-[#11100E]/50
        via-transparent
        to-[#11100E]/10
      " />

      <nav
        className="absolute left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 lg:flex"
        aria-label="Social media"
      >
        {[
          { label: 'LinkedIn', href: 'https://www.linkedin.com/company/leonidas-smart-solutions/', Icon: FaLinkedinIn },
          { label: 'Facebook', href: 'https://www.facebook.com/share/1b6FEpiyBe/?mibextid=wwXIfr', Icon: FaFacebookF },
          { label: 'Instagram', href: 'https://www.instagram.com/leonidas_smart_solutions?mdxt=ZXo0YXdid2F4ZDRh&utm_source=qr', Icon: FaInstagram },
        ].map(({ label, href, Icon }) => (
          <a
            key={label}
            className="group flex h-9 w-9 items-center overflow-hidden rounded-full border border-[#E8C879]/50 bg-[#11100E]/80 text-[#E8C879] shadow-lg transition-all duration-300 hover:w-32 hover:border-[#E8C879] hover:bg-[#C99A36] hover:text-[#11100E] focus-visible:w-32 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]"
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center">
              <Icon size={17} aria-hidden="true" />
            </span>
            <span className="pr-4 text-sm font-semibold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {label}
            </span>
          </a>
        ))}
      </nav>

      {/* DECORATIVE BACKGROUND */}

      <div className="
        absolute -right-32 top-10 -z-10
        h-72 w-72 rounded-full
        bg-[#C99A36]/10 blur-[100px]
        sm:h-96 sm:w-96
      " />

      {/* MAIN CONTAINER */}

      <div className="
        relative mx-auto w-full max-w-7xl
      ">

        <div className="
          grid grid-cols-1 items-center
          gap-5
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-0
        ">

          {/* LEFT CONTENT */}

          <div className="
            order-1 lg:order-1
            relative z-20
            w-full max-w-4xl
            pt-16 sm:pt-0
            translate-y-8 sm:translate-y-13 md:translate-y-15
            animate-[heroText_0.9s_ease-out_both]
            lg:translate-y-8
          ">

            {/* EYEBROW */}

            <p className="
              flex items-center gap-2
              text-[10px] font-semibold
              uppercase tracking-[0.18em]
              text-[#E8C879]
              sm:gap-3 sm:text-xs
              sm:tracking-[0.24em]
            ">
              <span className="h-[2px] w-7 shrink-0 bg-[#C99A36] sm:w-9" />
              Leonidas Smart Solutions
            </p>

            {/* HEADING */}

            <h1 className="
              mt-5 font-serif
              text-[25px] leading-[1.15]
              min-[375px]:text-[28px]
              sm:mt-6 sm:text-[28px]
              md:text-[34px]
              lg:text-[34px]
              xl:text-[36px]
            ">

              <span className="inline-block hero-text hero-delay-1">
                Smart
              </span>{' '}

              <span className="inline-block hero-text hero-delay-2">
                Business
              </span>{' '}

              <span className="inline-block hero-text hero-delay-3">
                Solutions.
              </span>

              <span className="
                mt-2 block
                text-[#E8C879]
                sm:mt-3
                xl:whitespace-nowrap
              ">

                <span className="inline-block hero-text hero-delay-4">
                  Stronger
                </span>{' '}

                <span className="inline-block hero-text hero-delay-5">
                  Business
                </span>{' '}

                <span className="inline-block hero-text hero-delay-6">
                  Connections.
                </span>

              </span>

            </h1>

            {/* DESCRIPTION */}

            <p className="
              mt-5 max-w-2xl
              text-sm leading-7
              text-[#D1C9B9]
              sm:mt-6 sm:text-base sm:leading-8
              lg:text-base
            ">
              Leonidas Smart Solutions supports businesses with practical
              business solutions and B2B lead generation services designed to
              help teams connect with relevant opportunities and move forward
              with clarity.
            </p>

            {/* TAGLINE */}

            <p className="
              mt-4 font-serif
              text-sm italic
              text-[#E8C879]
              sm:mt-5
            ">
              “Change Your Way, Not Your Goals.”
            </p>

            {/* BUTTONS */}

            <div className="
              mt-6 flex flex-col gap-3
              sm:mt-7 sm:flex-row sm:flex-wrap
            ">

              <a
                href="/contact"
                className="
                  group inline-flex
                  min-h-12 w-full
                  items-center justify-center gap-2
                  bg-[#C99A36]
                  px-4 py-3
                  text-center text-xs font-bold
                  text-[#11100E]
                  shadow-[0_8px_25px_rgba(201,154,54,0.2)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-[#E8C879]
                  hover:shadow-[0_12px_30px_rgba(201,154,54,0.35)]
                  sm:w-auto sm:px-5 sm:text-sm
                  lg:px-6
                "
              >
                Discuss Your Business Goals

                <ArrowUpRight
                  size={18}
                  className="
                    shrink-0
                    transition-transform duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                  "
                />
              </a>

              <a
                href="/services"
                className="
                  inline-flex min-h-12 w-full
                  items-center justify-center
                  border border-[#C99A36]/60
                  px-5 py-3
                  text-center text-xs font-semibold
                  text-[#F7F3EA]
                  backdrop-blur-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#E8C879]
                  hover:bg-white/10
                  hover:text-[#E8C879]
                  sm:w-auto sm:text-sm
                "
              >
                Explore Our Services
              </a>

            </div>

          </div>

          {/* RIGHT IMAGE SECTION */}

          <div className="
            order-2 lg:order-2
            relative mx-auto
            flex h-[250px] w-full
            max-w-[700px]
            items-end justify-center
            sm:h-[375px]
            md:h-[480px]
            lg:h-[620px]
            lg:max-w-none
          ">

            {/* IMAGE GLOW */}

            <div className="
              absolute left-1/2 top-1/2
              h-[80%] w-[80%]
              -translate-x-1/2 -translate-y-1/2
              rounded-full
              bg-[#C99A36]/15
              blur-[70px]
              sm:blur-[90px]
            " />

            {/* DECORATIVE CIRCLE */}

            <div className="
              absolute left-1/2 top-1/2
              h-[75%] w-[75%]
              -translate-x-1/2 -translate-y-1/2
              rounded-full
              border border-dashed
              border-[#E8C879]/25
            " />

            {/* MAIN IMAGE */}

            <div className="
              absolute inset-0 z-10
              flex items-end justify-center
              translate-y-24
              sm:translate-y-28
              md:translate-y-28
              lg:translate-y-18
            ">

              <div className="flex h-full w-full items-end justify-center animate-[heroImageReveal_1.2s_ease-out_both]">
                <img
                  src="/IMG3.png"
                  alt="Leonidas Smart Solutions business professionals"
                  className="
                    h-[140%] w-[135%]
                    max-w-none
                    object-contain object-bottom
                    drop-shadow-[0_25px_45px_rgba(0,0,0,0.5)]
                    sm:h-[115%] sm:w-[125%]
                    md:h-[125%] md:w-[140%]
                    lg:h-[135%] lg:w-[155%]
                  "
                />
              </div>

            </div>

            {/* FLOATING CARDS */}

            {floatingCards.map((card) => {
              const Icon = card.icon

              return (
                <div
                  key={card.title}
                  style={{
                    animationDelay: card.delay,
                  }}
                  className={`
                    absolute z-30
                    scale-[0.72]
                    min-[375px]:scale-[0.80]
                    sm:scale-90
                    lg:scale-100
                    ${card.position}
                    animate-[floatingCard_4s_ease-in-out_infinite]
                  `}
                >

                  <div className="
                    group flex min-w-[125px]
                    items-center gap-2
                    rounded-lg
                    border border-[#E8C879]/40
                    bg-[#211D17]/95
                    px-2.5 py-2
                    shadow-[0_8px_25px_rgba(0,0,0,0.4)]
                    backdrop-blur-xl
                    transition-all duration-300
                    hover:scale-105
                    hover:border-[#E8C879]
                    hover:bg-[#342719]
                    sm:min-w-[150px]
                    sm:gap-2.5
                    sm:rounded-xl
                    sm:px-3 sm:py-2.5
                  ">

                    {/* ICON */}

                    <div className="
                      flex h-8 w-8 shrink-0
                      items-center justify-center
                      rounded-lg
                      bg-[#C99A36]/20
                      text-[#E8C879]
                      transition-all duration-300
                      group-hover:rotate-6
                      group-hover:bg-[#C99A36]
                      group-hover:text-[#17130D]
                      sm:h-10 sm:w-10
                    ">

                      <Icon
                        size={19}
                        strokeWidth={1.8}
                      />

                    </div>

                    {/* CARD CONTENT */}

                    <div className="min-w-0">

                      <h3 className="
                        whitespace-nowrap
                        text-[10px] font-bold
                        text-white
                        sm:text-xs
                      ">
                        {card.title}
                      </h3>

                      <p className="
                        mt-0.5 whitespace-nowrap
                        text-[8px]
                        text-[#D0C2A7]
                        sm:text-[10px]
                      ">
                        {card.subtitle}
                      </p>

                    </div>

                  </div>

                </div>
              )
            })}

          </div>

        </div>

        {/* BOTTOM INFORMATION */}

        <div className="
          relative z-20
          mt-5 border-t border-white/20
          pt-4 text-center
          text-[9px] uppercase
          tracking-[0.10em]
          text-[#E8E2D6]
          sm:mt-6 sm:pt-5
          sm:text-left sm:text-[10px]
          sm:tracking-[0.15em]
          lg:mt-0
          lg:text-xs
        ">

          Clear scope

          <span className="px-2 text-[#C99A36] sm:px-3">
            /
          </span>

          Thoughtful support

          <span className="px-2 text-[#C99A36] sm:px-3">
            /
          </span>

          Professional communication

        </div>

      </div>

      {/* ANIMATIONS */}

      <style>{`

        @keyframes heroImageReveal {
          from {
            opacity: 0;
            transform: translateY(35px) scale(0.94);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes floatingCard {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes heroText {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .hero-text {
          animation: heroText 0.8s ease-out both;
        }

        .hero-delay-1 { animation-delay: 0.1s; }
        .hero-delay-2 { animation-delay: 0.2s; }
        .hero-delay-3 { animation-delay: 0.3s; }
        .hero-delay-4 { animation-delay: 0.4s; }
        .hero-delay-5 { animation-delay: 0.5s; }
        .hero-delay-6 { animation-delay: 0.6s; }

        @media (max-width: 374px) {
          .hero-text {
            letter-spacing: -0.5px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }

      `}</style>

    </section>
  )
}

export default HomeHero
