'use client'

import InfoPageLayout from '../Components/InfoPageLayout'

function Industries() {
  return (
    <InfoPageLayout
      eyebrow="Industries"
      title="Let's understand your market before we make assumptions."
      description="The sectors we support should reflect the company’s confirmed experience and delivery capacity. We do not list unverified industries as a promise."
    >
      <div className="max-w-3xl border border-[#E6DFD2] bg-white p-7 sm:p-10">
        <p className="text-base leading-8 text-[#4C473F]">
          Tell us what your business does, which market you serve, and the
          challenge you are looking to solve. We can discuss whether the
          requested support fits the agreed scope.
        </p>
        <a href="/contact" className="mt-7 inline-flex bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] hover:bg-[#E8C879]">
          Ask About Your Industry
        </a>
      </div>
    </InfoPageLayout>
  )
}

export default Industries
