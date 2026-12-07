'use client'


function HomeIntroduction() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F7F3EA] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#C99A36]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-[#C99A36]/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

        {/* Image Section */}
        <div
          data-aos="fade-left"
          className="group relative pb-7 pr-4 sm:pr-7"
        >
          <div className="absolute -right-0 top-0 h-32 w-2/5 border-r-2 border-t-2 border-[#C99A36] sm:h-44" />

          <div className="relative h-[380px] overflow-hidden rounded-tl-sm rounded-tr-[90px] rounded-br-sm rounded-bl-sm bg-[#E5D8C0] shadow-xl sm:h-[480px] lg:h-[560px]">
            <img
              src="./about2.png"
              alt="Business professionals collaborating together"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#211C14]/75 via-transparent to-black/5" />

            <div className="absolute left-5 top-5 border border-white/50 bg-black/20 px-4 py-2 text-[10px] tracking-[3px] text-white backdrop-blur-md sm:left-7 sm:top-7">
              OUR PHILOSOPHY
            </div>

            <div className="absolute bottom-7 left-6 right-5 sm:bottom-9 sm:left-9">
              <div className="mb-3 h-[2px] w-12 bg-[#D9AE59]" />
              <p className="font-serif text-xl text-white sm:text-2xl">
                Building meaningful connections
              </p>
              <p className="mt-2 text-sm text-white/75">
                A thoughtful approach to business growth
              </p>
            </div>
          </div>

        
         
        </div>

        {/* Content Section */}
        <div data-aos="fade-left" data-aos-delay="150">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#C99A36] ring-4 ring-[#C99A36]/15" />
            <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#94702C] sm:text-xs">
              A Thoughtful Business Partner
            </span>
          </div>

          <h2 className="max-w-2xl font-serif text-4xl font-medium leading-[1.17] tracking-tight text-[#29271F] sm:text-5xl lg:text-[58px]">
            Growth starts with a
            <span className="text-[#A47B2E]">
              {' '}clearer conversation.
            </span>
          </h2>

          <p className="mt-7 text-base leading-8 text-[#5E594F] sm:text-lg">
            We help businesses organise their approach to growth,
            identify relevant prospects, and build stronger business
            connections. Every engagement begins by understanding
            your objectives and agreeing on a practical scope.
          </p>

          <p className="mt-4 text-base leading-8 text-[#71695C]">
            Our focus is on thoughtful strategy, meaningful relationships,
            and practical opportunities that move your business forward.
          </p>

          {/* Brand Quote */}
          <div className="group/quote mt-8 flex items-center gap-4 border-l-2 border-[#C99A36] bg-white/60 px-5 py-5 transition-all duration-300 hover:bg-white hover:pl-7">
            <span className="font-serif text-5xl leading-none text-[#C99A36]">
              “
            </span>
            <p className="font-serif text-lg italic leading-relaxed text-[#8D6925] sm:text-xl">
              Change Your Way, Not Your Goals.
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-4">
            {[
              'Strategic thinking',
              'Meaningful partnerships',
              'Purposeful growth',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-[#514B40] transition-colors duration-300 hover:text-[#A47B2E]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E9DDC3] text-xs font-bold text-[#866321]">
                  ✓
                </span>
                {item}
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <a
            href="/about"
            className="group/link mt-9 inline-flex min-h-12 items-center gap-3 border border-[#C99A36] bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] shadow-[0_8px_20px_rgba(201,154,54,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:gap-4 hover:bg-[#E8C879] hover:shadow-[0_10px_24px_rgba(201,154,54,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#11100E]"
          >
            Discover our approach
            <span aria-hidden="true" className="text-xl text-[#11100E] transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Tailwind Arbitrary Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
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

export default HomeIntroduction
