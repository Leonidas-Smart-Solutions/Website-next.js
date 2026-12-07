'use client'

import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Footer from './Footer'
import Navbar from './Navbar'
import WhatsAppContact from './WhatsAppContact'

function SiteShell({ children }) {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })
  }, [])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[60] bg-[#C99A36] p-3 text-[#11100E] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      {children}
      <Footer />
      <WhatsAppContact />
    </>
  )
}

export default SiteShell
