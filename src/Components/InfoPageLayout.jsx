'use client'

import SectionHeading from './SectionHeading'

function InfoPageLayout({ eyebrow, title, description, children }) {
  return (
    <main id="main-content" className="min-h-[65vh] bg-[#F7F3EA]">
      <section className="border-b border-[#C99A36]/20 bg-[#11100E] px-5 py-12 text-[#F7F3EA] sm:px-8 sm:py-14 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} light />
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        {children}
      </div>
    </main>
  )
}

export default InfoPageLayout
