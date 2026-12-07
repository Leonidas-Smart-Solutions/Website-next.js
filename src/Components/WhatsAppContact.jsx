'use client'

import { useEffect, useRef, useState } from 'react'
import { Mail, MessageSquare, Phone, UserRound, X } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import { WHATSAPP_URL } from '../utils/contact'

function WhatsAppIcon({ className = 'h-6 w-6' }) {
  return <SiWhatsapp aria-hidden="true" className={className} />
}

function WhatsAppContact() {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    closeRef.current?.focus()

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const message = [
      'Hello, I would like to get in touch.',
      '',
      `Name: ${formData.get('name')}`,
      `Mobile: ${formData.get('mobile')}`,
      `Email: ${formData.get('email')}`,
      `Message: ${formData.get('message') || 'Not provided'}`,
    ].join('\n')

    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-[70] sm:bottom-6 sm:right-6">
      {isOpen && (
        <section
          aria-labelledby="whatsapp-contact-title"
          aria-modal="true"
          className="absolute bottom-[calc(100%+0.75rem)] right-0 flex max-h-[calc(100dvh-4rem)] w-[calc(100vw-2rem)] max-w-[420px] flex-col overflow-hidden rounded-xl border border-[#E6DFD2] bg-white shadow-[0_18px_60px_rgba(17,16,14,0.24)]"
          role="dialog"
        >
          <header className="flex min-h-14 items-center justify-between gap-3 bg-[#1B1915] px-4 py-2.5 text-white sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <WhatsAppIcon className="h-7 w-7 flex-none text-[#E8C879]" />
              <h2 id="whatsapp-contact-title" className="text-base font-semibold sm:text-lg">
                Contact via WhatsApp
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close WhatsApp contact form"
              onClick={() => setIsOpen(false)}
              className="flex h-9 w-9 flex-none items-center justify-center rounded-full text-white transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X aria-hidden="true" className="h-6 w-6" />
            </button>
          </header>

          <form onSubmit={handleSubmit} className="overflow-y-auto p-3.5 sm:p-4">
            <div className="grid gap-x-3 gap-y-3 sm:grid-cols-2">
              <label className="block text-sm font-medium text-[#302D28]">
                <span className="mb-1 flex items-center gap-2"><UserRound aria-hidden="true" className="h-4 w-4 text-[#8D6925]" />Name</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  placeholder="Your Name"
                  className="h-11 w-full rounded-md border border-[#D8D0C2] bg-white px-3.5 text-sm text-[#11100E] outline-none transition placeholder:text-[#858585] focus:border-[#C99A36] focus:ring-2 focus:ring-[#C99A36]/20"
                />
              </label>

              <label className="block text-sm font-medium text-[#302D28]">
                <span className="mb-1 flex items-center gap-2"><Phone aria-hidden="true" className="h-4 w-4 text-[#8D6925]" />Mobile</span>
                <input
                  required
                  type="tel"
                  name="mobile"
                  autoComplete="tel"
                  placeholder="Your Mobile"
                  className="h-11 w-full rounded-md border border-[#D8D0C2] bg-white px-3.5 text-sm text-[#11100E] outline-none transition placeholder:text-[#858585] focus:border-[#C99A36] focus:ring-2 focus:ring-[#C99A36]/20"
                />
              </label>

              <label className="block text-sm font-medium text-[#302D28] sm:col-span-2">
                <span className="mb-1 flex items-center gap-2"><Mail aria-hidden="true" className="h-4 w-4 text-[#8D6925]" />Email Address</span>
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Your Email Address"
                  className="h-11 w-full rounded-md border border-[#D8D0C2] bg-white px-3.5 text-sm text-[#11100E] outline-none transition placeholder:text-[#858585] focus:border-[#C99A36] focus:ring-2 focus:ring-[#C99A36]/20"
                />
              </label>

              <label className="block text-sm font-medium text-[#302D28] sm:col-span-2">
                <span className="mb-1 flex items-center gap-2"><MessageSquare aria-hidden="true" className="h-4 w-4 text-[#8D6925]" />Message (Optional)</span>
                <textarea
                  name="message"
                  rows="2"
                  placeholder="Your Message (Optional)"
                  className="min-h-20 w-full resize-y rounded-md border border-[#D8D0C2] bg-white px-3.5 py-2.5 text-sm text-[#11100E] outline-none transition placeholder:text-[#858585] focus:border-[#C99A36] focus:ring-2 focus:ring-[#C99A36]/20"
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-md bg-[#C99A36] px-4 text-sm font-semibold text-[#11100E] transition hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A36] sm:text-base"
            >
              <WhatsAppIcon className="h-6 w-6" />
              Send to WhatsApp
            </button>
          </form>
        </section>
      )}

      <button
        ref={triggerRef}
        type="button"
        aria-label={isOpen ? 'Close WhatsApp contact form' : 'Open WhatsApp contact form'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C99A36] text-[#11100E] shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition hover:scale-105 hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99A36]"
      >
        {isOpen ? (
          <span aria-hidden="true" className="text-3xl leading-none">×</span>
        ) : (
          <WhatsAppIcon className="h-8 w-8" />
        )}
      </button>
    </div>
  )
}

export default WhatsAppContact