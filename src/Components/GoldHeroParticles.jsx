'use client'

const particles = [
  ['8%', '18%', '7px', '0s'],
  ['12%', '48%', '4px', '1.6s'],
  ['17%', '72%', '5px', '1.2s'],
  ['23%', '12%', '6px', '0.5s'],
  ['29%', '35%', '9px', '2.1s'],
  ['34%', '61%', '4px', '2.8s'],
  ['39%', '82%', '6px', '0.7s'],
  ['45%', '25%', '7px', '1.1s'],
  ['48%', '91%', '5px', '2.4s'],
  ['52%', '16%', '5px', '1.8s'],
  ['57%', '48%', '4px', '0.3s'],
  ['63%', '70%', '8px', '0.4s'],
  ['68%', '10%', '6px', '1.9s'],
  ['72%', '88%', '5px', '0.8s'],
  ['75%', '28%', '6px', '2.5s'],
  ['80%', '55%', '4px', '1.5s'],
  ['86%', '76%', '9px', '1.4s'],
  ['90%', '17%', '6px', '2.2s'],
  ['94%', '42%', '5px', '0.9s'],
  ['97%', '90%', '4px', '1.3s'],
]

function GoldHeroParticles() {
  return (
    <div aria-hidden="true" className="gold-hero-particles pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {particles.map(([left, top, size, delay]) => (
        <span
          key={`${left}-${top}`}
          className="gold-hero-particle absolute border border-[#E8C879]/60 bg-[#C99A36]/25"
          style={{ left, top, width: size, height: size, animationDelay: delay }}
        />
      ))}
    </div>
  )
}

export default GoldHeroParticles
