'use client'


import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { SiWhatsapp } from 'react-icons/si'
import { WHATSAPP_URL } from '../utils/contact'

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'B2B Lead Generation', href: '/b2b-lead-generation' },
  { label: 'Insights', href: '/insights' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const pathname = usePathname()
  const isHomePage = pathname === '/'

  const [isScrolled, setIsScrolled] = useState(!isHomePage)

  useEffect(() => {
    if (!isHomePage) return

    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 24)
    }

    window.addEventListener('scroll', updateScrollState, {
      passive: true,
    })

    updateScrollState()

    return () => {
      window.removeEventListener('scroll', updateScrollState)
    }
  }, [isHomePage])

  // Close menu when screen becomes desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Close menu on Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const isHomeTop = isHomePage && !isScrolled

  return (
    <header
      className={`
        ${isHomePage ? 'fixed inset-x-0 top-0' : 'sticky top-0'}
        z-50 w-full transition-all duration-300
        ${isHomeTop ? 'shadow-none' : 'shadow-xl shadow-black/30'}
      `}
    >

      {/* TOP BAR */}
      <div
        className={`
          overflow-hidden transition-all duration-300
          ${isHomePage && isScrolled
            ? 'max-h-0 opacity-0'
            : 'max-h-20 opacity-100'
          }
        `}
      >
        <div className="border-b border-[#11100E]/15 bg-gradient-to-r from-[#E8C879] via-[#C99A36] to-[#B98522] text-[#11100E]">

          <div className="mx-auto flex min-h-9 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-10">

            {/* Animated Marquee */}
            <div
              aria-hidden="true"
              className="topbar-marquee min-w-0 flex-1 overflow-hidden"
            >
              <div className="topbar-marquee-track">

                {[1, 2].map((item) => (
                  <div key={item} className="topbar-marquee-content">

                    <span>Change Your Way, Not Your Goals.</span>

                    <span className="topbar-marquee-separator">✦</span>

                    <span>
                      Business Solutions &amp; B2B Lead Generation
                    </span>

                    <span className="topbar-marquee-separator">✦</span>

                    <span>
                      Practical Support. Stronger Business Connections.
                    </span>

                    <span className="topbar-marquee-separator">✦</span>

                  </div>
                ))}

              </div>
            </div>

            {/* Contact Details */}
            <div className="flex shrink-0 items-center gap-2 border-l border-[#11100E]/20 pl-2 text-[9px] font-semibold sm:gap-4 sm:pl-4 sm:text-[11px]">

              <a
                href="mailto:leonidassmartsolutions@gmail.com"
                className="inline-flex items-center gap-1 whitespace-nowrap transition hover:text-[#4B3510] sm:gap-1.5"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M3 5.5h14v9H3z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="m3.5 6 6.5 5 6.5-5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>

                <span className="hidden sm:inline">
                  leonidassmartsolutions@gmail.com
                </span>

                <span className="sm:hidden">Email</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with Leonidas Smart Solutions on WhatsApp"
                className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-[#4B3510]"
              >
                <SiWhatsapp aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />

                <span>WhatsApp: +91 6361578948</span>
              </a>

            </div>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div
        className={`
          w-full transition-all duration-300
          ${isHomeTop
            ? 'border-b border-transparent bg-transparent'
            : 'border-b border-white/10 border-t-2 border-[#C99A36] bg-[#11100E]/95 backdrop-blur-xl'
          }
        `}
      >

        <nav
          aria-label="Main navigation"
          className="relative mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:min-h-[84px] sm:px-6 lg:px-10"
        >

          {/* LOGO */}
          <a
            href="/"
            aria-label="Leonidas Smart Solutions home"
            className="inline-flex min-w-0 shrink items-center"
          >
            <img
              src="/logo.png"
              alt="Leonidas Smart Solutions"
              className="h-12 w-auto max-w-[190px] object-contain sm:h-16 sm:max-w-[230px] lg:h-[4.5rem] lg:max-w-[250px]"
            />
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-4 lg:flex xl:gap-6 2xl:gap-7">

            {links.map(({ label, href }) => {
              const active =
                pathname === href

              return (
                <a
                  key={href}
                  href={href}
                  className={`
                    group relative whitespace-nowrap py-2 text-xs font-medium
                    tracking-wide transition-all duration-300 xl:text-sm
                    ${active
                      ? 'text-[#E8C879]'
                      : 'text-[#E8E2D6] hover:text-[#E8C879]'
                    }
                  `}
                >
                  {label}

                  <span
                    className={`
                      absolute bottom-0 left-0 h-[2px] bg-[#C99A36]
                      transition-all duration-300
                      ${active ? 'w-full' : 'w-0 group-hover:w-full'}
                    `}
                  />
                </a>
              )
            })}

            {/* CONTACT BUTTON */}
            <a
              href="/contact"
              className="ml-1 inline-flex min-h-10 items-center justify-center gap-2 bg-[#C99A36] px-5 py-2.5 text-xs font-bold tracking-wide text-[#11100E] shadow-lg shadow-[#C99A36]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8C879] hover:shadow-[#C99A36]/30 xl:px-6 xl:text-sm"
            >
              Contact Now

              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#C99A36]/50 bg-[#11100E]/50 text-[#E8C879] transition-all duration-300 hover:border-[#E8C879] hover:bg-[#C99A36]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879] lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  d="m6 6 12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>

          {/* MOBILE / TABLET MENU */}
          <div
            id="mobile-navigation"
            className={`
              absolute left-0 right-0 top-full z-50
              overflow-hidden border-b border-[#C99A36]/30
              bg-[#11100E]/[0.98] shadow-xl shadow-black/40
              backdrop-blur-xl transition-all duration-300
              lg:hidden
              ${menuOpen
                ? 'visible max-h-[500px] translate-y-0 opacity-100'
                : 'invisible max-h-0 -translate-y-2 opacity-0'
              }
            `}
          >

            <div className="flex flex-col gap-1 px-5 pb-5 pt-4 sm:px-8">

              {links.map(({ label, href }) => {
                const active =
                  pathname === href

                return (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`
                      flex items-center justify-between border-b
                      border-white/10 px-3 py-3.5 text-sm
                      font-medium transition-all duration-200
                      ${active
                        ? 'bg-[#C99A36]/10 text-[#E8C879]'
                        : 'text-[#E8E2D6] hover:bg-[#C99A36]/10 hover:text-[#E8C879]'
                      }
                    `}
                  >
                    {label}

                    <span className="text-[#C99A36]">→</span>
                  </a>
                )
              })}

              {/* MOBILE CONTACT BUTTON */}
              <a
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-3 flex min-h-12 items-center justify-center gap-2 bg-[#C99A36] px-5 py-3 text-sm font-bold text-[#11100E] transition-all duration-300 hover:bg-[#E8C879]"
              >
                Contact Now

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              {/* MOBILE CONTACT DETAILS */}
              <div className="mt-3 flex flex-col gap-2 border-t border-[#C99A36]/20 pt-4 text-xs text-[#CFC5B1]">

                <a
                  href="mailto:leonidassmartsolutions@gmail.com"
                  className="break-all transition hover:text-[#E8C879]"
                >
                  ✉ leonidassmartsolutions@gmail.com
                </a>

                <a
                  href="tel:+916361578948"
                  className="transition hover:text-[#E8C879]"
                >
                  ☎ +91 6361578948
                </a>

              </div>

            </div>
          </div>

        </nav>
      </div>

      {/* MARQUEE ANIMATION */}
      <style>{`

        .topbar-marquee {
          display: flex;
          white-space: nowrap;
        }

        .topbar-marquee-track {
          display: flex;
          width: max-content;
          animation: topbarScroll 35s linear infinite;
        }

        .topbar-marquee-content {
          display: flex;
          align-items: center;
          gap: 18px;
          padding-right: 18px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.06em;
        }

        .topbar-marquee-separator {
          font-size: 11px;
          color: #fff4cf;
        }

        @keyframes topbarScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 640px) {
          .topbar-marquee-content {
            gap: 12px;
            font-size: 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .topbar-marquee-track {
            animation: none;
          }
        }

      `}</style>

    </header>
  )
}

export default Navbar
