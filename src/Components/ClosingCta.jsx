'use client'

function ClosingCta() {
  return (
    <section className="bg-[#C99A36] px-5 py-14 text-[#11100E] sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em]">Start a conversation</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight sm:text-4xl">
            Let’s discuss your business goals.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#302719]">
            Share a little about what you need. We can explore the right next step together.
          </p>
        </div>
        <a
          href="/contact"
          className="inline-flex min-h-12 shrink-0 items-center justify-center border border-[#11100E] px-6 py-3 text-sm font-semibold text-[#11100E] transition hover:bg-[#11100E] hover:text-[#F7F3EA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#11100E]"
        >
          Discuss Your Business Goals <span aria-hidden="true" className="ml-2">→</span>
        </a>
      </div>
    </section>
  )
}

export default ClosingCta
