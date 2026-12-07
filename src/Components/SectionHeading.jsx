'use client'

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
  eyebrowClassName = '',
  titleClassName = '',
  descriptionClassName = '',
}) {
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl`}>
      {eyebrow && (
        <p className={`text-xs font-semibold uppercase tracking-[0.22em] text-[#C99A36] ${eyebrowClassName}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-4 font-serif text-3xl leading-tight sm:text-4xl ${light ? 'text-[#F7F3EA]' : 'text-[#11100E]'} ${titleClassName}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-2xl text-base leading-7 ${centered ? 'mx-auto' : ''} ${light ? 'text-[#C4BCA9]' : 'text-[#6C665B]'} ${descriptionClassName}`}>
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
