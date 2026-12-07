'use client'

import ContentCards from '../Components/ContentCards'
import { ArrowRight, BriefcaseBusiness, RefreshCw, ShieldCheck, Target, UserRoundCheck } from 'lucide-react'

const values = [
  { title: 'Integrity', text: 'Clear commitments and honest communication.' },
  { title: 'Relevance', text: 'Focus on the client’s agreed objectives and target audience.' },
  { title: 'Professionalism', text: 'Organised delivery, respectful communication, and dependable processes.' },
  { title: 'Adaptability', text: 'A considered approach shaped around the approved scope.' },
  { title: 'Continuous improvement', text: 'Review feedback and refine the workflow where appropriate.' },
]

const aboutFocusCards = [
  {
    title: 'Our mission',
    text: 'To support businesses with thoughtful solutions and relevant business connections that help them pursue their goals with greater clarity.',
    image: 'https://i.pinimg.com/1200x/76/a1/24/76a1243924c88032321b1bfeedea3a0c.jpg',
    imageAlt: 'Colleagues working through a business plan together',
  },
  {
    title: 'Our vision',
    text: 'To become a trusted business solutions partner recognised for professionalism, adaptability, and a client-focused approach.',
    image: 'https://i.pinimg.com/1200x/62/22/55/62225517d608d26e69841ef3e63eaab1.jpg',
    imageAlt: 'Business colleagues collaborating around a table',
  },
]

const teamProfiles = [
  {
    name: 'Alex Morgan',
    role: 'Leadership · ',
    bio: 'Sample leadership biography focused on clear direction, client goals, and professional delivery.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Portrait photo for a sample leadership profile',
  },
  {
    name: 'Jordan Lee',
    role: 'Business Solutions · ',
    bio: 'Sample team biography about understanding requirements and shaping practical project scope.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Portrait photo for a sample business solutions profile',
  },
  {
    name: 'Taylor Kim',
    role: 'Lead Research · ',
    bio: 'Sample team biography about structured prospect research and clear information handovers.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Portrait photo for a sample lead research profile',
  },
]

function About() {
  return (
    <main id="main-content" className="bg-[#F7F3EA] text-[#11100E]">
      <section className="relative isolate flex min-h-[270px] items-center overflow-hidden bg-[#11100E] text-[#F7F3EA] sm:min-h-[310px] lg:min-h-[360px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-[#11100E]/65 to-[#C99A36]/60" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#C99A36]/40 via-[#C99A36]/10 to-black/25" />
        <div aria-hidden="true" className="absolute -right-24 top-0 -z-10 h-full w-2/3 bg-[radial-gradient(ellipse_at_center,rgba(201,154,54,0.38),transparent_70%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />

        <div aria-hidden="true" className="about-hero-particles pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {[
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
          ].map(([left, top, size, delay]) => (
            <span
              key={`${left}-${top}`}
              className="about-hero-particle absolute border border-[#E8C879]/60 bg-[#C99A36]/25"
              style={{ left, top, width: size, height: size, animationDelay: delay }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="mx-auto max-w-3xl text-center" data-aos="fade-down">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">Leonidas Smart Solutions</p>
            <h1 className="mt-3 font-serif text-5xl leading-none text-white sm:text-6xl lg:text-7xl">
              About
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              A thoughtful partner for stronger business connections.
            </p>
            <a href="/contact" className="mx-auto mt-8 inline-flex min-h-12 items-center gap-3 bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] transition hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]">
              Talk with our team <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="group relative min-h-64 overflow-hidden rounded-lg sm:min-h-72 md:min-h-[390px]" data-aos="fade-left">
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85"
              alt="Bright professional workspace with a meeting table"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#11100E]/20 to-transparent" />
          </div>
          <div className="flex flex-col justify-center py-2 md:py-8" data-aos="fade-right">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">About us</p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl italic leading-[1.08] text-[#11100E] sm:text-5xl">
                About Leonidas Smart Solutions
              </h2>
              <div aria-hidden="true" className="mt-5 h-1 w-16 bg-[#C99A36]" />
              <p className="mt-6 max-w-xl text-sm leading-6 text-[#4C473F] sm:text-base sm:leading-7">
                Leonidas Smart Solutions is a business solutions and B2B lead generation company focused on helping organisations approach business growth with clearer processes and stronger business connections. We aim to understand each client’s objectives, agree on a practical scope, and deliver work with professionalism and transparent communication.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E6DFD2] bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">Our direction</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#11100E] sm:text-4xl">Mission and vision</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {aboutFocusCards.map(({ title, text, image, imageAlt }, index) => (
              <article
                key={title}
                data-aos="flip-left"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="900"
                data-aos-delay={index * 150}
                className="group overflow-hidden border border-[#E6DFD2] bg-[#F7F3EA] shadow-[0_8px_24px_rgba(30,27,20,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#C99A36] hover:shadow-[0_18px_40px_rgba(201,154,54,0.24)] focus-within:border-[#C99A36] focus-within:shadow-[0_18px_40px_rgba(201,154,54,0.24)]"
              >
                <div className="relative h-60 overflow-hidden sm:h-72 lg:h-80">
                  <img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                  <div aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-16 bg-[#C99A36] transition-all duration-500 group-hover:w-full" />
                </div>
                <div className="relative isolate px-6 py-6 sm:px-8 sm:py-8">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-0 origin-top scale-y-0 bg-[#11100E] transition-transform duration-700 ease-out group-hover:scale-y-100 group-focus-within:scale-y-100 motion-reduce:transition-none"
                  />
                  <div className="relative z-10">
                    <h3 className="font-serif text-2xl text-[#11100E] transition-colors duration-300 group-hover:text-[#E8C879] group-focus-within:text-[#E8C879]">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#6C665B] transition-colors duration-300 group-hover:text-[#E8E2D6] group-focus-within:text-[#E8E2D6] sm:text-base">{text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">What guides us</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#11100E] sm:text-4xl">Values behind every engagement</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ title, text }, index) => {
              const ValueIcon = [ShieldCheck, Target, BriefcaseBusiness, UserRoundCheck, RefreshCw][index]

              return (
                <article
                  key={title}
                  data-aos="flip-left"
                  data-aos-easing="ease-out-cubic"
                  data-aos-duration="900"
                  data-aos-delay={index * 100}
                  className="group relative isolate min-h-[210px] overflow-hidden border border-[#E6DFD2] bg-white p-6 shadow-[0_8px_24px_rgba(30,27,20,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#C99A36] hover:shadow-[0_18px_40px_rgba(201,154,54,0.24)] focus-within:border-[#C99A36] focus-within:shadow-[0_18px_40px_rgba(201,154,54,0.24)]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-0 origin-top scale-y-0 bg-[#11100E] transition-transform duration-700 ease-out group-hover:scale-y-100 group-focus-within:scale-y-100 motion-reduce:transition-none"
                  />
                  <span aria-hidden="true" className="absolute left-0 top-0 z-20 h-1 w-12 bg-[#C99A36] transition-all duration-500 group-hover:w-full group-focus-within:w-full" />
                  <div className="relative z-10">
                    <div className="flex h-11 w-11 items-center justify-center bg-[#C99A36]/15 text-[#76581F] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#C99A36] group-hover:text-[#11100E] group-focus-within:bg-[#C99A36] group-focus-within:text-[#11100E]">
                      <ValueIcon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-[#11100E] transition-colors duration-300 group-hover:text-[#E8C879] group-focus-within:text-[#E8C879]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#6C665B] transition-colors duration-300 group-hover:text-[#E8E2D6] group-focus-within:text-[#E8E2D6]">{text}</p>
                    <a
                      href="/contact"
                      className="mt-4 inline-flex min-h-9 items-center gap-2 bg-[#C99A36] px-3 py-2 text-xs font-semibold text-[#11100E] opacity-100 transition-all duration-300 hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879] sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100"
                    >
                      Talk with us <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[#E6DFD2] bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D6925]">Leadership &amp; team</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#11100E] sm:text-4xl">The people behind the work</h2>
            </div>
            
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamProfiles.map(({ name, role, bio, image, imageAlt }, index) => (
              <article
                key={name}
                data-aos="flip-left"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="900"
                data-aos-delay={index * 120}
                className="group overflow-hidden border border-[#E6DFD2] bg-[#F7F3EA] shadow-[0_8px_24px_rgba(30,27,20,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#C99A36] hover:shadow-[0_18px_40px_rgba(201,154,54,0.24)] focus-within:border-[#C99A36] focus-within:shadow-[0_18px_40px_rgba(201,154,54,0.24)]"
              >
                <div className="relative h-64 overflow-hidden sm:h-72">
                  <img
                    src={image}
                    alt={imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  
                  <div aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-14 bg-[#C99A36] transition-all duration-500 group-hover:w-full" />
                </div>
                <div className="relative isolate px-5 py-5 sm:px-6 sm:py-6">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-0 origin-top scale-y-0 bg-[#11100E] transition-transform duration-700 ease-out group-hover:scale-y-100 group-focus-within:scale-y-100 motion-reduce:transition-none"
                  />
                  <div className="relative z-10">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8D6925] transition-colors duration-300 group-hover:text-[#E8C879] group-focus-within:text-[#E8C879]">{role}</p>
                    <h3 className="mt-2 font-serif text-2xl text-[#11100E] transition-colors duration-300 group-hover:text-[#E8C879] group-focus-within:text-[#E8C879]">{name}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#6C665B] transition-colors duration-300 group-hover:text-[#E8E2D6] group-focus-within:text-[#E8E2D6]">{bio}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#11100E] px-5 py-14 text-[#F7F3EA] sm:px-8 sm:py-16 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 -z-10 h-72 w-72 rounded-full border border-[#C99A36]/20" />
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C879]">Start a conversation</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">Tell us what your business needs.</h2>
            <p className="mt-3 text-sm leading-6 text-[#C4BCA9] sm:text-base">
              Share your goals and we can discuss a practical next step together.
            </p>
          </div>
          <a href="/contact" className="inline-flex min-h-12 w-fit flex-none items-center gap-3 bg-[#C99A36] px-5 py-3 text-sm font-semibold text-[#11100E] transition hover:bg-[#E8C879] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C879]">
            Contact us <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>

      <style>{`
        @keyframes aboutHeroParticleFloat {
          0%, 100% {
            opacity: 0.25;
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            opacity: 0.8;
            transform: translate3d(8px, -14px, 0) rotate(45deg);
          }
        }

        .about-hero-particle {
          animation: aboutHeroParticleFloat 5s ease-in-out infinite;
        }

        @keyframes aboutPageReveal {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-reveal {
          opacity: 0;
          animation: aboutPageReveal 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        .about-value {
          opacity: 0;
          animation: aboutPageReveal 600ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .about-hero-particle {
            animation: none;
          }

          .about-reveal {
            animation: none;
            opacity: 1;
          }

          .about-value {
            animation: none;
            opacity: 1;
            transition: none;
          }
        }
      `}</style>
    </main>
  )
}

export default About
