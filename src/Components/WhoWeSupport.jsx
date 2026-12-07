'use client'

import SectionHeading from './SectionHeading'

const supportPoints = [
  'Your business objective and current challenge',
  'The audience or market you want to understand',
  'The kind of support and scope you have in mind',
]

function WhoWeSupport() {
  return (
    <section className="relative isolate overflow-hidden bg-[#11100E] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#C99A36]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#C99A36]/10 blur-[120px]" />

      <div
        className="relative mx-auto max-w-7xl"
        data-aos="fade-zoom-in"
        data-aos-easing="ease-in-back"
        data-aos-delay="300"
        data-aos-offset="0"
      >
        {/* Section heading and content */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left content */}
          <div className="animate-[supportFadeIn_0.8s_ease-out_both]">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#C99A36]/30 bg-[#C99A36]/[0.07] px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#C99A36]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C99A36]">
                Who we support
              </span>
            </div>

            <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              For teams looking for a{' '}
              <span className="italic text-[#C99A36]">
                more considered approach.
              </span>
            </h2>

            <div className="mt-6 h-px w-24 bg-gradient-to-r from-[#C99A36] to-transparent" />

            <p className="mt-6 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              If your business is clarifying its target audience, organising
              prospect research, or exploring practical business support, start
              by telling us what you need.
            </p>

            {/* Image with elegant overlay */}
            <div className="group relative mt-9 overflow-hidden rounded-2xl border border-white/10 bg-[#1B1915] shadow-2xl shadow-black/30">
              <img
                src="/image.png"
                alt="Business team reviewing strategy and support needs"
                className="h-52 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-64 md:h-[20rem]"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#11100E]/90 via-[#11100E]/15 to-transparent" />

              <div className="absolute bottom-0 left-0 p-5 sm:p-7">
                <div className="mb-2 h-1 w-10 rounded-full bg-[#C99A36]" />
                <p className="font-serif text-xl text-white sm:text-2xl">
                  Thoughtful support. Clear direction.
                </p>
                <p className="mt-2 text-sm text-white/65">
                  Focused on understanding your business needs.
                </p>
              </div>

              {/* Gold corner accent */}
              <div className="pointer-events-none absolute right-0 top-0 h-16 w-16 border-r-2 border-t-2 border-[#C99A36]/70 transition-all duration-500 group-hover:h-24 group-hover:w-24" />
            </div>
          </div>

          {/* Right information card */}
          <div className="animate-[supportFadeIn_1s_ease-out_0.15s_both] lg:mt-28">
            <div className="group relative overflow-hidden rounded-2xl border border-[#C99A36]/25 bg-[#1B1915] p-6 shadow-2xl shadow-black/20 transition-all duration-500 hover:-translate-y-1 hover:border-[#C99A36]/60 hover:shadow-[#C99A36]/10 sm:p-8 lg:p-10">

              {/* Decorative glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#C99A36]/10 blur-3xl transition duration-700 group-hover:bg-[#C99A36]/20" />

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C99A36]">
                    A good first conversation
                  </p>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C99A36]/25 bg-[#C99A36]/10 text-[#C99A36] transition duration-500 group-hover:rotate-6 group-hover:bg-[#C99A36]/20">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="h-6 w-6"
                      aria-hidden="true"
                    >
                      <path
                        d="M8 10h8M8 14h5m-7 6-3 1 1-4a8 8 0 1 1 3 3Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                <h3 className="mt-6 font-serif text-2xl text-white sm:text-3xl">
                  Let's understand what matters to your business.
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/55">
                  Start with the essentials and build a clear understanding of
                  the support you need.
                </p>

                <div className="my-7 h-px bg-gradient-to-r from-[#C99A36]/50 via-white/10 to-transparent" />

                <ul className="space-y-5">
                  {supportPoints.map((point, index) => (
                    <li
                      key={point}
                      className="group/item flex items-start gap-4 rounded-xl border border-transparent p-2 transition-all duration-300 hover:border-[#C99A36]/20 hover:bg-white/[0.03] sm:p-3"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C99A36]/30 bg-[#C99A36]/10 text-sm font-semibold text-[#C99A36] transition-all duration-300 group-hover/item:border-[#C99A36] group-hover/item:bg-[#C99A36] group-hover/item:text-[#11100E]">
                        0{index + 1}
                      </span>

                      <span className="pt-1 text-sm leading-7 text-white/75 transition-colors duration-300 group-hover/item:text-white sm:text-base">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="/contact"
                  className="group/link mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#C99A36] px-6 py-4 text-sm font-bold text-[#11100E] shadow-lg shadow-[#C99A36]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E0B653] hover:shadow-xl hover:shadow-[#C99A36]/20 sm:w-auto"
                >
                  Start a conversation

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Small supporting detail */}
            <div className="mt-5 flex items-center gap-3 px-2 text-xs leading-6 text-white/45 sm:text-sm">
              <span className="h-px w-8 shrink-0 bg-[#C99A36]/60" />
              A thoughtful starting point for your next business conversation.
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes supportFadeIn {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-\\[supportFadeIn_0\\.8s_ease-out_both\\],
          .animate-\\[supportFadeIn_1s_ease-out_0\\.15s_both\\] {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}

export default WhoWeSupport