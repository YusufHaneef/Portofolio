'use client'

import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="glass-strong overflow-hidden rounded-3xl">
          <div className="grid lg:grid-cols-2">
            <div className="bg-primary/5 p-8 md:p-12">
              <Reveal>
                <p className="text-sm font-medium uppercase tracking-widest text-primary">
                  Contact
                </p>
                <h2 className="font-display mt-3 text-balance text-4xl font-bold tracking-tight md:text-5xl">
                  Let&apos;s build your site
                </h2>
                <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
                  Tell me about your detailing business and what you&apos;re
                  looking for. I&apos;ll reply within one business day with next
                  steps and a free, no-pressure quote.
                </p>

                <div className="mt-10 flex flex-col gap-5">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-primary/10 p-3 text-primary">
                      <Mail size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">hello@kinetic.studio</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-primary/10 p-3 text-primary">
                      <MapPin size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Based in</p>
                      <p className="font-medium">Austin, TX — working worldwide</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="p-8 md:p-12">
              {submitted ? (
                <div className="animate-fade-up flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                    <Send size={24} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold">
                    Message sent
                  </h3>
                  <p className="mt-3 max-w-sm text-muted-foreground">
                    Thanks for reaching out. I&apos;ll get back to you within one
                    business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        required
                        autoComplete="name"
                        className="rounded-xl border border-input bg-secondary px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="rounded-xl border border-input bg-secondary px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="business" className="text-sm font-medium">
                      Business name
                    </label>
                    <input
                      id="business"
                      name="business"
                      autoComplete="organization"
                      className="rounded-xl border border-input bg-secondary px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                      placeholder="Your detailing business"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Project details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="resize-none rounded-xl border border-input bg-secondary px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                      placeholder="Tell me about your business and what you need..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
                  >
                    Send Message
                    <Send size={16} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
