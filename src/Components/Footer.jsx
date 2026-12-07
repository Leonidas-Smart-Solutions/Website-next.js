'use client'

import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
} from 'react-icons/fa'
import { SiWhatsapp } from 'react-icons/si'

const footerLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'B2B Lead Generation', href: '/b2b-lead-generation' },
  { label: 'Business Solutions', href: '/business-solutions' },
  { label: 'How We Work', href: '/how-we-work' },
  { label: 'Industries', href: '/industries' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms-of-use' },
]

function Footer() {
  return (
    <footer className="footer-pattern min-h-[420px] border-t border-white/10 text-[#F7F3EA]">
      <div className="mx-auto grid min-h-[320px] max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-[1.2fr_1fr_1fr] lg:px-10 lg:py-20">
        <div>
          <a href="/" className="inline-block" aria-label="Leonidas Smart Solutions home">
            <img
              src="/logo.png"
              alt="Leonidas Smart Solutions"
              className="h-20 w-auto object-contain object-left sm:h-25"
            />
          </a>
          <p className="mt-5 max-w-sm text-sm leading-6 text-[#C4BCA9]">
            Practical business solutions and B2B lead generation support,
            shaped around clear goals and professional communication.
          </p>
          <p className="mt-4 font-serif text-sm italic text-[#E8C879]">
            “Change Your Way, Not Your Goals.”
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">
            Quick Links
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
            {footerLinks.map(({ label, href }) => (
              <li key={href}>
                <a className="text-sm text-[#C4BCA9] transition hover:text-[#E8C879]" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">
            Contact
          </h2>
          <div className="mt-4 space-y-3 text-sm text-[#C4BCA9]">
            <address className="flex items-start gap-3 not-italic leading-6">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-[#E8C879]" aria-hidden="true" />
              <span>
                <span className="block font-medium text-[#F7F3EA]">LEONIDAS SMART SOLUTIONS</span>
                <span className="block">Registered Office: 207/E BKC Complex</span>
                <span className="block">Bandra East, Mumbai, Maharashtra 400051</span>
              </span>
            </address>
            <a
              className="flex items-center gap-3 transition hover:text-[#E8C879]"
              href="mailto:leonidassmartsolutions@gmail.com"
            >
              <FaEnvelope className="shrink-0 text-[#E8C879]" aria-hidden="true" />
              leonidassmartsolutions@gmail.com
            </a>
            <a
              className="flex items-center gap-3 transition hover:text-[#E8C879]"
              href="https://wa.me/916361578948"
              target="_blank"
              rel="noreferrer"
            >
              <SiWhatsapp className="shrink-0 text-[#E8C879]" aria-hidden="true" />
              +91 6361578948
            </a>
            <nav className="pt-1" aria-label="Social media">
              <ul className="flex items-center gap-3">
                <li>
                  <a
                    className="flex size-9 items-center justify-center rounded-full border border-[#E8C879]/50 text-[#E8C879] transition hover:bg-[#E8C879] hover:text-[#11100E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]"
                    href="https://www.linkedin.com/company/leonidas-smart-solutions/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn aria-hidden="true" size={18} />
                  </a>
                </li>
                <li>
                  <a
                    className="flex size-9 items-center justify-center rounded-full border border-[#E8C879]/50 text-[#E8C879] transition hover:bg-[#E8C879] hover:text-[#11100E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]"
                    href="https://www.facebook.com/share/1b6FEpiyBe/?mibextid=wwXIfr"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                  >
                    <FaFacebookF aria-hidden="true" size={18} />
                  </a>
                </li>
                <li>
                  <a
                    className="flex size-9 items-center justify-center rounded-full border border-[#E8C879]/50 text-[#E8C879] transition hover:bg-[#E8C879] hover:text-[#11100E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]"
                    href="https://www.instagram.com/leonidas_smart_solutions?mdxt=ZXo0YXdid2F4ZDRh&utm_source=qr"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                  >
                    <FaInstagram aria-hidden="true" size={18} />
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-[#8F897E] sm:px-8">
        © 2026 Leonidas Smart Solutions. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
