'use client'

function ContentCards({ items, columns = 'md:grid-cols-2' }) {
  return (
    <div className={`grid gap-5 ${columns}`}>
      {items.map(({ title, text, label }) => (
        <article key={title} className="border border-[#E6DFD2] bg-white p-6 sm:p-8">
          {label && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8D6925]">
              {label}
            </p>
          )}
          <h2 className="mt-3 font-serif text-2xl text-[#11100E]">{title}</h2>
          <p className="mt-3 text-sm leading-7 text-[#6C665B]">{text}</p>
        </article>
      ))}
    </div>
  )
}

export default ContentCards
