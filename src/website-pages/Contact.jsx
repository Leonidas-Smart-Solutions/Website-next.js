'use client'

import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import { WHATSAPP_URL } from '../utils/contact'
import GoldHeroParticles from '../Components/GoldHeroParticles'

const contactDetails = [
  {
    label: 'Registered office',
    icon: MapPin,
    content: (
      <address className="not-italic leading-6">
        Leonidas Smart Solutions<br />
        207/E BKC Complex<br />
        Bandra East, Mumbai, Maharashtra 400051
      </address>
    ),
  },
  {
    label: 'Email',
    icon: Mail,
    content: <a href="mailto:leonidassmartsolutions@gmail.com" className="break-all transition hover:text-[#E8C879]">leonidassmartsolutions@gmail.com</a>,
  },
  {
    label: 'Phone',
    icon: Phone,
    content: <a href="tel:+916361578948" className="transition hover:text-[#E8C879]">+91 6361578948</a>,
  },
  {
    label: 'WhatsApp',
    icon: SiWhatsapp,
    content: (
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="transition hover:text-[#E8C879]"
      >
        Chat on WhatsApp · +91 6361578948
      </a>
    ),
  },
]

function Contact() {
  function handleEnquirySubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const message = [
      'Hello Leonidas Smart Solutions, I would like to enquire about your services.',
      '',
      `Name: ${formData.get('name')}`,
      `Business email: ${formData.get('email')}`,
      `Company: ${formData.get('company') || 'Not provided'}`,
      `Phone / WhatsApp: ${formData.get('phone') || 'Not provided'}`,
      `Service: ${formData.get('service')}`,
      `Business goal / brief: ${formData.get('brief') || 'Not provided'}`,
    ].join('\n')

    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <main id="main-content" className="bg-[#F7F3EA] text-[#11100E]">
      <section className="relative isolate flex min-h-[280px] items-center overflow-hidden bg-[#11100E] text-white sm:min-h-[330px] lg:min-h-[380px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-[#11100E]/65 to-[#C99A36]/60" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#C99A36]/40 via-[#C99A36]/10 to-black/25" />
        <div aria-hidden="true" className="absolute -right-24 top-0 -z-10 h-full w-2/3 bg-[radial-gradient(ellipse_at_center,rgba(201,154,54,0.38),transparent_70%)]" />
        <GoldHeroParticles />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
          <div className="contact-reveal mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">Leonidas Smart Solutions</p>
            <h1 className="mx-auto mt-3 max-w-3xl font-serif text-5xl leading-none sm:text-6xl lg:text-7xl">Contact</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              Tell us what your business needs. Share your goals, preferred service, and a little context so we can discuss a practical next step.
            </p>
            <a href="#contact-details" className="mx-auto mt-7 inline-flex min-h-12 items-center gap-3 bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] transition hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]">
              Get in touch <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="contact-details" className="scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div
          className="mx-auto grid max-w-7xl gap-4 lg:gap-5"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' }}
        >
          {contactDetails.map(({ label, icon: Icon, content }, index) => (
            <article key={label} className="contact-reveal group min-h-[170px] min-w-0 border border-[#E6DFD2] bg-white p-4 shadow-[0_8px_24px_rgba(30,27,20,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A36] hover:shadow-[0_14px_30px_rgba(91,68,30,0.12)] sm:p-5" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex h-10 w-10 items-center justify-center bg-[#C99A36]/15 text-[#76581F] transition-colors group-hover:bg-[#C99A36] group-hover:text-[#11100E]">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8D6925]">{label}</p>
              <div className="mt-2 text-sm leading-6 text-[#302D28]">{content}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#E6DFD2] bg-white px-5 py-14 sm:px-8 sm:py-18 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="contact-reveal mx-auto mb-8 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">Make an enquiry</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#11100E] sm:text-4xl">Start with a clear brief.</h2>
            <p className="mt-4 text-sm leading-7 text-[#6C665B] sm:text-base">
              Tell us which service you are interested in and what outcome you have in mind.
            </p>
           
          </div>

          <form
            className="contact-reveal mx-auto max-w-3xl border border-[#E6DFD2] bg-[#F7F3EA] p-5 shadow-[0_12px_34px_rgba(30,27,20,0.07)] sm:p-8"
            style={{ animationDelay: '140ms' }}
            onSubmit={handleEnquirySubmit}
          >
            <h2 className="font-serif text-2xl text-[#11100E]">Enquiry form</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium text-[#302D28]">
                Full name <span className="text-[#8D6925]">*</span>
                <input required name="name" autoComplete="name" className="mt-2 min-h-11 w-full border border-[#D8D0C2] bg-white px-3 text-[#11100E] outline-none focus:border-[#C99A36] focus:ring-2 focus:ring-[#C99A36]/20" />
              </label>
              <label className="text-sm font-medium text-[#302D28]">
                Business email <span className="text-[#8D6925]">*</span>
                <input required type="email" name="email" autoComplete="email" className="mt-2 min-h-11 w-full border border-[#D8D0C2] bg-white px-3 text-[#11100E] outline-none focus:border-[#C99A36] focus:ring-2 focus:ring-[#C99A36]/20" />
              </label>
              <label className="text-sm font-medium text-[#302D28]">
                Company name
                <input name="company" autoComplete="organization" className="mt-2 min-h-11 w-full border border-[#D8D0C2] bg-white px-3 text-[#11100E] outline-none focus:border-[#C99A36] focus:ring-2 focus:ring-[#C99A36]/20" />
              </label>
              <label className="text-sm font-medium text-[#302D28]">
                Phone / WhatsApp
                <input type="tel" name="phone" autoComplete="tel" className="mt-2 min-h-11 w-full border border-[#D8D0C2] bg-white px-3 text-[#11100E] outline-none focus:border-[#C99A36] focus:ring-2 focus:ring-[#C99A36]/20" />
              </label>
              <label className="text-sm font-medium text-[#302D28] sm:col-span-2">
                Service interested in <span className="text-[#8D6925">*</span>
                <select required name="service" defaultValue="" className="mt-2 min-h-11 w-full border border-[#D8D0C2] bg-white px-3 text-[#11100E] outline-none focus:border-[#C99A36] focus:ring-2 focus:ring-[#C99A36]/20">
                  <option value="" disabled>Select a service</option>
                  <option>B2B Lead Generation</option>
                  <option>Business Solutions</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label className="text-sm font-medium text-[#302D28] sm:col-span-2">
                Business goal / brief
                <textarea name="brief" rows="4" className="mt-2 w-full border border-[#D8D0C2] bg-white p-3 text-[#11100E] outline-none focus:border-[#C99A36] focus:ring-2 focus:ring-[#C99A36]/20" />
              </label>
              <label className="flex items-start gap-3 text-sm leading-6 text-[#6C665B] sm:col-span-2">
                <input required type="checkbox" name="privacy" className="mt-1 accent-[#C99A36]" />
                <span>I have read the <a href="/privacy-policy" className="underline decoration-[#C99A36] underline-offset-2">privacy information</a>. <span className="text-[#8D6925">*</span></span>
              </label>
            </div>
            <button type="submit" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-[#C99A36] px-6 py-3 text-sm font-semibold text-[#11100E] transition hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A36]">
              Continue to WhatsApp <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>

      <section aria-labelledby="office-location" className="px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="contact-reveal mb-8">
           
          </div>
          <div className="contact-reveal overflow-hidden border border-[#E6DFD2] bg-white shadow-[0_12px_34px_rgba(30,27,20,0.07)]">
            <iframe
              title="Map showing Leonidas Smart Solutions in Bandra East, Mumbai"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.885089675229!2d72.8653937788576!3d19.068789236069257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c917bd441273%3A0x11b5ed1dbaedcab!2sLEONIDAS%20SMART%20SOLUTIONS!5e0!3m2!1sen!2sin!4v1796642984851!5m2!1sen!2sin"
              width="600"
              height="450"
              className="block h-[320px] w-full sm:h-[420px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>

      <style>{`
        @keyframes contactReveal {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .contact-reveal {
          opacity: 0;
          animation: contactReveal 650ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-reveal {
            animation: none;
            opacity: 1;
            transition: none;
          }
        }
      `}</style>
    </main>
  )
}

export default Contact