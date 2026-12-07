'use client'

import { useEffect, useState } from 'react'

const testimonials = [
  {
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&h=240&q=80',
    name: 'Aarav Mehta',
    title: 'Head of Sales',
    company: 'Northstar Commerce',
    quote:
      'The team took time to understand the companies we wanted to reach. The agreed criteria helped keep the prospect research focused, and the final handover was clear and easy for us to review.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&h=240&q=80',
    name: 'Maya Kapoor',
    title: 'Research Manager',
    company: 'BrightPath Consulting',
    quote:
      'We needed a more organised way to approach prospect research. Having the target profile and required information agreed up front made the process easier to follow.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&h=240&q=80',
    name: 'Rohan Sharma',
    title: 'Business Director',
    company: 'Meridian Works',
    quote:
      'The conversations helped us break down a broad business challenge into practical next steps. The recommendations were presented clearly and kept our priorities in focus.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&h=240&q=80',
    name: 'Ananya Rao',
    title: 'Growth Lead',
    company: 'Summit Trade Group',
    quote:
      'It was helpful to agree on what a relevant prospect meant for our business before the research began. The sample review gave us a chance to align on the details.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=240&h=240&q=80',
    name: 'Kabir Patel',
    title: 'Operations Manager',
    company: 'Clearline Partners',
    quote:
      'Communication stayed straightforward throughout the project. We could ask questions, share feedback, and make sure the work stayed aligned with the agreed scope.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=240&h=240&q=80',
    name: 'Diya Nair',
    title: 'Founder',
    company: 'Oakwell Business Co.',
    quote:
      'The support felt considered and well organised. We started by discussing what our team needed, then worked through the plan and deliverables together.',
  },
]

function getVisibleCount() {
  if (window.innerWidth >= 1024) return 3
  if (window.innerWidth >= 640) return 2
  return 1
}

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [visibleCount, setVisibleCountState] = useState(1)
  const [expandedIndex, setExpandedIndex] = useState(null)
  const [isPaused, setIsPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const updateVisibleCount = () => setVisibleCountState(getVisibleCount())

    updateVisibleCount()
    window.addEventListener('resize', updateVisibleCount)
    return () => window.removeEventListener('resize', updateVisibleCount)
  }, [])

  useEffect(() => {
    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    const updateMotionPreference = () =>
      setReducedMotion(motionPreference.matches)

    updateMotionPreference()
    motionPreference.addEventListener('change', updateMotionPreference)

    return () =>
      motionPreference.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    if (isPaused || reducedMotion) return undefined

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % testimonials.length)
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [isPaused, reducedMotion])

  useEffect(() => {
    setExpandedIndex(null)
  }, [activeIndex, visibleCount])

  function showPrevious() {
    setActiveIndex((index) =>
      index === 0 ? testimonials.length - 1 : index - 1,
    )
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % testimonials.length)
  }

  const visibleTestimonials = Array.from({ length: visibleCount }, (_, slot) => {
    const index = (activeIndex + slot) % testimonials.length
    return { ...testimonials[index], index }
  })

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="pointer-events-none absolute -left-32 top-12 h-80 w-80 rounded-full bg-[#C99A36]/10 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#C99A36]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl" data-aos="fade-up-right">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-3 text-sm font-semibold text-[#8D6925]">
            Testimonials
            <span className="h-[3px] w-12 rounded-full bg-[#C99A36]" />
          </p>

          <h2
            id="testimonials-heading"
            className="mt-4 font-serif text-3xl font-medium leading-tight text-[#11100E] sm:text-4xl lg:text-5xl"
          >
            What Our Clients <span className="italic text-[#8D6925]">Say</span>
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-[#6C665B] sm:text-base">
            Discover how thoughtful prospect research and practical business
            support can help teams move forward with greater clarity.
          </p>
        </div>

        <p
          role="note"
          className="mx-auto mt-6 max-w-4xl text-center text-xs leading-5 text-[#6C665B] sm:text-sm"
        >
          Sample review copy and illustrative portraits — replace with real
          client feedback and approved photos before presenting these as
          testimonials.
        </p>

        <div
          className="relative mx-auto mt-10 max-w-6xl px-1 sm:px-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false)
            }
          }}
        >
          <div
            key={`${activeIndex}-${visibleCount}`}
            aria-live="polite"
            className="grid items-stretch gap-5 sm:gap-6 lg:gap-7 animate-[testimonialSlideIn_0.4s_ease-out_both]"
            style={{
              gridTemplateColumns: `repeat(${visibleCount}, minmax(0, 1fr))`,
            }}
          >
            {visibleTestimonials.map((testimonial) => {
              const isExpanded = expandedIndex === testimonial.index

              return (
                <article
                  key={testimonial.index}
                  className="flex min-w-0 flex-col pt-3"
                >
                  <div className="rounded-t-[1.75rem] border border-[#C99A36]/30 bg-[#11100E] px-4 pb-8 pt-5 text-white shadow-lg shadow-black/15 sm:px-5 sm:pt-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={testimonial.image}
                        alt="Illustrative sample client portrait"
                        className="h-12 w-12 shrink-0 rounded-full border-2 border-[#E8C879] object-cover sm:h-14 sm:w-14"
                        loading="lazy"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-[#F7F3EA] sm:text-base">
                          {testimonial.name}
                        </h3>
                        <p className="mt-1 truncate text-xs text-[#E8C879] sm:text-sm">
                          {testimonial.title} · {testimonial.company}
                        </p>
                        <p className="mt-1 text-[11px] text-white/55">
                          Illustrative profile
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="-mt-5 flex flex-1 flex-col rounded-[1.75rem] border border-[#E9E4D9] bg-white px-5 pb-5 pt-5 shadow-[0_14px_30px_rgba(17,16,14,0.12)] sm:px-6 sm:pb-6">
                    <p
                      aria-label="Illustrative sample rating: 5 out of 5 stars"
                      className="text-sm tracking-[0.2em] text-[#C99A36] sm:text-base"
                    >
                      ★★★★★
                    </p>

                    <blockquote
                      className={`mt-3 text-sm leading-6 text-[#292725] ${
                        isExpanded ? '' : 'line-clamp-3'
                      }`}
                    >
                      “{testimonial.quote}”
                    </blockquote>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedIndex(isExpanded ? null : testimonial.index)
                      }
                      aria-expanded={isExpanded}
                      className="mt-4 w-fit text-sm font-semibold text-[#8D6925] underline-offset-4 transition hover:text-[#5B4218] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A36]"
                    >
                      {isExpanded ? 'Read less' : 'Read more'}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <button
            type="button"
            onClick={showPrevious}
            aria-label="Show previous reviews"
            className="absolute -left-2 top-[42%] z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E4D9] bg-white text-xl text-[#11100E] shadow-lg transition hover:border-[#C99A36] hover:bg-[#C99A36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A36] sm:-left-1"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={showNext}
            aria-label="Show next reviews"
            className="absolute -right-2 top-[42%] z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E4D9] bg-white text-xl text-[#11100E] shadow-lg transition hover:border-[#C99A36] hover:bg-[#C99A36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A36] sm:-right-1"
          >
            ›
          </button>

          <div className="mt-8 flex items-center justify-center gap-2">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.company}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show review ${index + 1}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A36] ${
                  index === activeIndex
                    ? 'w-7 bg-[#C99A36]'
                    : 'w-2.5 bg-[#11100E]/20 hover:bg-[#C99A36]/70'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes testimonialSlideIn {
          from {
            opacity: 0;
            transform: translateX(12px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-\\[testimonialSlideIn_0\\.4s_ease-out_both\\] {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}

export default Testimonials