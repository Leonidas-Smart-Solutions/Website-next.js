'use client'

import { useEffect, useRef, useState } from 'react'
import { Bot, X } from 'lucide-react'
import { WHATSAPP_URL } from '../utils/contact'

const faqCategories = [
  {
    name: 'About Our Company',
    questions: [
      ['What does your company do?', 'We are a lead generation and business development company helping businesses connect with potential customers and generate quality sales opportunities. We support our clients through prospect research, lead generation, appointment setting, and business development services.'],
      ['What services do you offer?', 'We offer four main services: B2B Lead Generation, 360° Digital Branding & Marketing Solutions, End-to-End Healthcare Equipment Solutions, and Overseas Recruitment and Staffing Solutions.'],
      ['Which industries do you serve?', "We work with businesses across different industries. Our approach is customized based on the client's target audience, industry, business objectives, and lead generation requirements."],
      ['Do you work with startups as well as established businesses?', 'Yes! We work with businesses at different stages of growth, including startups, small and medium-sized businesses, and established organizations.'],
      ['Where is your company located?', 'Leonidas Smart Solutions is registered at 207/E BKC Complex, Bandra East, Mumbai, Maharashtra 400051.'],
    ],
  },
  {
    name: 'Services and Lead Generation',
    questions: [
      ['What is B2B lead generation?', 'B2B lead generation includes target audience research, prospect identification, lead data organisation, lead qualification, data review, and a structured handover. It helps identify relevant businesses and decision-makers based on agreed criteria.'],
      ['How do you generate leads for clients?', 'We follow a structured approach that includes understanding your target audience, identifying relevant prospects, reaching out through calls and other agreed channels, qualifying their requirements, and scheduling appointments with interested prospects.'],
      ['Do you provide qualified leads?', 'Yes. We focus on identifying and engaging prospects based on the criteria agreed upon with our clients, including industry, company size, decision-maker profile, and business requirements.'],
      ['Do you provide appointment-setting services?', 'Yes. Our team connects with potential prospects, understands their initial requirements, and schedules appointments for further discussions with our clients’ sales teams.'],
      ['Can you generate leads for a specific industry or target audience?', 'Yes. We can customize lead generation campaigns according to your target industry, geography, company size, decision-makers, and other specific requirements.'],
      ['Do you handle the complete sales process?', 'Our B2B scope is focused on prospect research and a structured lead handover. Outreach or appointment support is only included when confirmed and agreed as part of the scope.'],
    ],
  },
  {
    name: 'Process and Operations',
    questions: [
      ['How does your lead generation process work?', 'Our process generally follows these steps: understanding your business and objectives; defining your ideal customer profile; identifying and researching potential prospects; connecting with prospects through outreach; understanding their initial business requirements; scheduling appointments with interested prospects; and sharing relevant appointment details with your team.'],
      ['How do you ensure lead quality?', 'We work according to mutually agreed qualification criteria. Our team engages with prospects to understand their requirements and checks their suitability before passing the opportunity to your sales team.'],
      ['How frequently will I receive updates?', 'We can provide regular campaign updates and reports based on the reporting frequency agreed upon during onboarding.'],
      ['Can I customize my lead generation campaign?', 'Absolutely! Campaigns can be customized according to your target audience, geography, industry, calling requirements, qualification criteria, and business goals.'],
      ['How soon can we start working together?', 'The timeline depends on your campaign requirements, target audience, and onboarding process. Our team will share the expected launch timeline after understanding your requirements.'],
    ],
  },
  {
    name: 'Pricing and Engagement',
    questions: [
      ['How much do your services cost?', 'Our pricing depends on the scope of work, campaign requirements, target audience, and engagement model. Please share your requirements, and our team will get in touch with a suitable proposal.'],
      ['Do you offer customized packages?', 'Yes. We offer customized engagement options based on your business needs, campaign objectives, and expected deliverables.'],
      ['Is there a minimum contract period?', 'The engagement period depends on the services and campaign requirements. Please connect with our team to understand the available engagement options.'],
      ['How can I get a quotation?', 'You can submit your details through our website contact form or request a consultation. Our team will connect with you to understand your requirements and share a proposal.'],
    ],
  },
  {
    name: 'Contact and Enquiries',
    questions: [
      ['How can I get started?', 'Getting started is simple! Share your business details and requirements through our website enquiry form. Our team will contact you to understand your objectives and discuss the next steps.'],
      ['Can I schedule a meeting with your team?', 'Certainly! Please share your preferred date, time, and contact details. Our team will coordinate with you to schedule a discussion.'],
      ['How can I contact your sales team?', 'You can reach our team through the WhatsApp contact button on this website or by submitting an enquiry on the Contact page.'],
      ['How long will it take for someone to respond to my enquiry?', 'Our team will review your enquiry and get back to you as soon as possible during business hours.'],
    ],
  },
  {
    name: 'Lead Capture',
    questions: [
      ['What information will you ask me for?', 'You can share your name, company, business email, contact number, preferred service, and requirements through the Contact page or directly with our team on WhatsApp.'],
      ['What services can I ask about?', 'You can enquire about B2B Lead Generation, Appointment Setting, Cold Calling, Business Development, or other services.'],
      ['Can I schedule a consultation?', 'We would be happy to discuss your requirements. Contact our team on WhatsApp or use the enquiry form on the Contact page to request a consultation.'],
    ],
  },
  {
    name: 'More Help',
    questions: [
      ['What if the chatbot does not understand my question?', 'Choose a topic to browse the available answers, or contact our team on WhatsApp for further assistance.'],
      ['Can I speak to a human representative?', 'Of course! Choose “Talk to our team” to contact us on WhatsApp.'],
      ['I have a question that is not listed here.', 'Please contact our team on WhatsApp and share your question with us.'],
    ],
  },
]

const stopWords = new Set(['a', 'an', 'and', 'are', 'can', 'do', 'for', 'how', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'our', 'the', 'to', 'we', 'what', 'when', 'where', 'which', 'who', 'with', 'you', 'your'])
const synonyms = {
  price: ['pricing', 'cost', 'quotation', 'quote', 'fee', 'charges'],
  pricing: ['price', 'cost', 'quotation', 'quote', 'fee', 'charges'],
  cost: ['price', 'pricing', 'quotation', 'quote', 'fee', 'charges'],
  offer: ['service', 'services', 'provide'],
  offers: ['service', 'services', 'provide'],
  based: ['location', 'located', 'office', 'mumbai'],
  lead: ['leads', 'prospect', 'prospects'],
  leads: ['lead', 'prospect', 'prospects'],
  location: ['located', 'office', 'mumbai', 'address'],
  located: ['location', 'office', 'mumbai', 'address'],
  start: ['started', 'begin', 'onboarding'],
  contact: ['phone', 'email', 'whatsapp', 'reach', 'sales'],
  phone: ['contact', 'number', 'mobile', 'whatsapp'],
  appointment: ['meeting', 'consultation', 'schedule'],
  meeting: ['appointment', 'consultation', 'schedule'],
  industry: ['industries', 'sector', 'market'],
  industries: ['industry', 'sector', 'market'],
  service: ['services', 'offer', 'offering'],
}

function tokenize(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word))
}

function findAnswer(question) {
  const websiteAnswers = [
    {
      patterns: /\b(digital\s*branding|digital\s*marketing|branding|brand\s*identity|social\s*media)\b/i,
      answer: 'Our 360° Digital Branding & Marketing Solutions support brand discovery, brand identity, digital presence planning, content and creative direction, marketing coordination, and performance review. The exact channels and deliverables are agreed based on your goals.',
    },
    {
      patterns: /\b(healthcare\s*equipment|medical\s*equipment|hospital\s*equipment|clinic|diagnostic|healthcare)\b/i,
      answer: 'Our End-to-End Healthcare Equipment Solutions cover requirement discussion, equipment category mapping, option identification, supplier coordination, quotation and documentation support, and delivery coordination. Availability, specifications, and timelines are confirmed for each requirement.',
    },
    {
      patterns: /\b(overseas|recruitment|recruiting|staffing|hiring|vacanc(y|ies)|candidate|visa|workforce)\b/i,
      answer: 'Our Overseas Recruitment and Staffing Solutions cover workforce requirement review, role and candidate criteria, candidate sourcing support, profile coordination, interview coordination, and process follow-up. Hiring, visa, work-authorisation, and placement outcomes are subject to the relevant employer and authorities.',
    },
    {
      patterns: /\b(address|office|where|located|location|mumbai|bandra)\b/i,
      answer: 'Leonidas Smart Solutions is located at 207/E BKC Complex, Bandra East, Mumbai, Maharashtra 400051.',
    },
    {
      patterns: /\b(email|mail)\b/i,
      answer: 'You can email Leonidas Smart Solutions at leonidassmartsolutions@gmail.com.',
    },
    {
      patterns: /\b(phone|mobile|contact\s*number|call)\b/i,
      answer: 'You can call or WhatsApp Leonidas Smart Solutions at +91 6361578948.',
    },
    {
      patterns: /\b(pric(e|ing)|cost|quotation|quote|charges|fee|budget)\b/i,
      answer: 'Pricing and timelines depend on the service, scope, volume, location, and specific requirements. Pricing is not fixed on the website; please share your requirement so our team can review it and provide a suitable proposal.',
    },
    {
      patterns: /\b(start|begin|get\s*started|onboarding|first\s*step|next\s*step)\b/i,
      answer: 'You can start by sharing your requirements through the Contact page or by using “Share my requirements” in this chat. We first understand your need, discuss the scope, and then agree the deliverables and next steps.',
    },
    {
      patterns: /\b(guarantee|guaranteed|guarantees|sales|conversion|result|revenue)\b/i,
      answer: 'No specific sales, marketing, recruitment, placement, or delivery outcome is guaranteed. The scope, responsibilities, availability, and deliverables are agreed for each engagement. Sales conversions also depend on factors such as your offer and follow-up process.',
    },
  ]

  for (const { patterns, answer } of websiteAnswers) {
    if (patterns.test(question)) return answer
  }

  if (/\b(what|who)\s+(does|do)\s+(your|the|this)?\s*(company|business)?\s*(do|offer|provide)\b/i.test(question)) {
    return faqCategories[0].questions[0][1]
  }

  const queryWords = new Set(tokenize(question))
  const expandedQueryWords = new Set(queryWords)
  queryWords.forEach((word) => {
    ;(synonyms[word] || []).forEach((synonym) => expandedQueryWords.add(synonym))
  })

  let bestMatch = null
  let bestScore = 0
  faqCategories.forEach((category) => {
    category.questions.forEach(([faqQuestion, answer]) => {
      const questionWords = new Set(tokenize(faqQuestion))
      const answerWords = new Set(tokenize(answer))
      let score = 0
      expandedQueryWords.forEach((word) => {
        if (questionWords.has(word)) score += 3
        else if (answerWords.has(word)) score += 0.5
      })
      if (score > bestScore) {
        bestScore = score
        bestMatch = answer
      }
    })
  })
  return bestScore >= 3 ? bestMatch : null
}

function makeMessage(text, sender = 'bot') {
  return { id: `${Date.now()}-${Math.random()}`, text, sender }
}

function WebsiteChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    makeMessage('Hi! I’m the Leonidas virtual assistant. Choose a topic or question below to learn about our services, process, or pricing.'),
  ])
  const [quickReplies, setQuickReplies] = useState([
    ...faqCategories.map((category) => ({ label: category.name, action: 'category', value: category.name })),
    { label: 'Share my requirements', action: 'whatsapp', value: 'Hello, I would like to share my requirements.' },
  ])
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    closeRef.current?.focus()
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) panelRef.current?.scrollTo({ top: panelRef.current.scrollHeight, behavior: 'smooth' })
  }, [isOpen, messages, quickReplies])

  function handleQuestion(question) {
    setMessages((current) => [...current, makeMessage(question, 'visitor')])
    const answer = findAnswer(question)
    if (answer) {
      setMessages((current) => [...current, makeMessage(answer)])
      setQuickReplies([
        { label: 'Share my requirements', action: 'whatsapp', value: 'Hello, I would like to share my requirements.' },
        { label: 'Ask another question', action: 'categories' },
        { label: 'Talk to our team', action: 'whatsapp', value: 'Hello, I would like to speak with your team.' },
      ])
      return
    }

    setMessages((current) => [...current, makeMessage('Please choose a topic to browse the available answers, or contact our team on WhatsApp.')])
    setQuickReplies([
      { label: 'Choose a topic', action: 'categories' },
      { label: 'Share my requirements', action: 'whatsapp', value: 'Hello, I would like to share my requirements.' },
      { label: 'Talk to our team', action: 'whatsapp', value: 'Hello, I have a question and would like assistance.' },
    ])
  }

  function handleQuickReply(reply) {
    if (reply.action === 'category') {
      const category = faqCategories.find((item) => item.name === reply.value)
      if (!category) return
      setMessages((current) => [...current, makeMessage(reply.label, 'visitor'), makeMessage(`Here are some questions about ${reply.label.toLowerCase()}. Tap one to see the answer.`)])
      setQuickReplies(category.questions.map(([question]) => ({ label: question, action: 'question', value: question })))
    } else if (reply.action === 'question') {
      handleQuestion(reply.value)
    } else if (reply.action === 'categories') {
      setQuickReplies(faqCategories.map((category) => ({ label: category.name, action: 'category', value: category.name })))
    } else if (reply.action === 'whatsapp') {
      window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(reply.value)}`, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="fixed bottom-[5.25rem] right-4 z-[80] sm:bottom-[6rem] sm:right-6">
      {isOpen && (
        <section
          aria-labelledby="website-chatbot-title"
          aria-modal="true"
          className="absolute bottom-full right-0 translate-y-5 flex h-[min(480px,calc(100dvh-9rem))] w-[calc(100vw-2rem)] max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[#E6DFD2] bg-white shadow-[0_18px_60px_rgba(17,16,14,0.3)] sm:right-14"
          role="dialog"
        >
          <header className="flex min-h-16 items-center justify-between gap-3 bg-[#1B1915] px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C99A36] text-[#11100E]">
                <Bot aria-hidden="true" className="h-6 w-6" />
              </span>
              <div>
                <h2 id="website-chatbot-title" className="text-sm font-semibold">Leonidas Assistant</h2>
                <p className="mt-0.5 text-xs text-white/65">Here to help with your enquiry</p>
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close chatbot"
              onClick={() => setIsOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </header>

          <div ref={panelRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F7F5F0] p-4" aria-live="polite">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === 'visitor' ? 'justify-end' : 'justify-start'}`}>
                <p className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${message.sender === 'visitor' ? 'rounded-br-sm bg-[#C99A36] text-[#11100E]' : 'rounded-bl-sm border border-[#E6DFD2] bg-white text-[#302D28]'}`}>
                  {message.text}
                </p>
              </div>
            ))}
            {quickReplies.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {quickReplies.map((reply) => (
                  <button
                    key={`${reply.action}-${reply.label}`}
                    type="button"
                    onClick={() => handleQuickReply(reply)}
                    className="rounded-full border border-[#C99A36]/70 bg-white px-3 py-2 text-left text-xs font-medium leading-4 text-[#302D28] transition hover:bg-[#F4E9CE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C99A36]"
                  >
                    {reply.label}
                  </button>
                ))}
              </div>
            )}
          </div>

        </section>
      )}

      <button
        type="button"
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="peer flex h-[54px] w-[54px] items-center justify-center overflow-hidden rounded-full bg-[#1B1915] text-[#E8C879] shadow-[0_6px_20px_rgba(0,0,0,0.3)] ring-2 ring-white transition hover:scale-105 hover:bg-[#302D28] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99A36]"
      >
        {isOpen ? (
          <X aria-hidden="true" className="h-7 w-7" />
        ) : (
          <iframe
            aria-hidden="true"
            className="pointer-events-none h-[110%] w-[110%] max-w-none flex-none border-0"
            loading="eager"
            src="https://lottie.host/embed/0dabdf5b-ffc3-4d28-9b42-d090de9d47fb/RVfR3DeLWo.lottie?fit=contain"
            title="Chatbot animation"
          />
        )}
      </button>
      {!isOpen && (
        <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#1B1915] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg ring-1 ring-white/15 transition-opacity peer-hover:opacity-100 peer-focus-visible:opacity-100">
          Need help? We’re here to help!
        </span>
      )}
    </div>
  )
}

export default WebsiteChatbot
