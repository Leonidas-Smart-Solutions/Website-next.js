'use client'

function NotFound() {
  return (
    <main id="main-content" className="flex min-h-[65vh] items-center justify-center bg-[#F7F3EA] px-5 py-20 text-center">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">404 / Page not found</p>
        <h1 className="mt-4 font-serif text-4xl text-[#11100E]">This page isn’t here.</h1>
        <p className="mt-4 text-sm text-[#6C665B]">The page may have moved. Return home to continue exploring.</p>
        <a href="/" className="mt-7 inline-flex bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] hover:bg-[#E8C879]">
          Back to home
        </a>
      </div>
    </main>
  )
}

export default NotFound
