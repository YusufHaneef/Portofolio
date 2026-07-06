'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const faqs = [
  {
    question: 'How long does a project take?',
    answer:
      'A single-page Detail Starter site typically launches in 2–3 weeks. Full Correction projects run 4–6 weeks, and Ceramic Tier builds 6–10 weeks depending on scope. You get a clear timeline before we start.',
  },
  {
    question: 'Do you only work with car detailing businesses?',
    answer:
      'Yes — detailing studios, mobile detailers, ceramic coating specialists, PPF and tint shops, and auto spas. Specializing means I already know what converts in your industry, so you skip the education phase entirely.',
  },
  {
    question: 'Can you add online booking with deposits?',
    answer:
      'Absolutely. Booking with deposit collection is included in the Full Correction package and above. Clients pick a package, choose a time, and pay a deposit — which dramatically cuts no-shows.',
  },
  {
    question: "What if I don't have professional photos of my work?",
    answer:
      "No problem. I'll guide you through capturing effective before/after shots with your phone, and I can supplement with premium automotive imagery until your own gallery is built up.",
  },
  {
    question: 'Do I own the website after launch?',
    answer:
      "100%. You own the domain, the code, and all content. No lock-in, no hostage situations. If you ever want to move on, everything comes with you.",
  },
  {
    question: 'What about updates after launch?',
    answer:
      'Every project includes post-launch support. Beyond that, the Ceramic Tier includes ongoing monthly maintenance, or you can add a care plan to any package for gallery updates, content changes, and technical upkeep.',
  },
]

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="glass rounded-2xl transition-colors duration-300 hover:border-primary/25">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-6 text-left"
      >
        <span className="font-display font-semibold">{question}</span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`shrink-0 text-primary transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">
            {answer}
          </p>
        </div>
      </div>
    </div>
  )
}

export function FaqSection() {
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="text-center text-sm font-medium uppercase tracking-widest text-primary">
            FAQ
          </p>
          <h2 className="font-display mt-3 text-balance text-center text-4xl font-bold tracking-tight md:text-5xl">
            Common questions
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 60}>
              <FaqItem question={faq.question} answer={faq.answer} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
