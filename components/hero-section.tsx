import Image from 'next/image'
import { ArrowRight, Sparkles } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-car.png"
          alt=""
          fill
          priority
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-32 pb-20">
        <div className="animate-fade-up max-w-3xl">
          <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles size={14} className="text-primary" aria-hidden="true" />
            Web design exclusively for car detailing businesses
          </div>

          <h1 className="font-display text-balance text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Websites that make detailers{' '}
            <span className="text-primary">fully booked</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            I&apos;m a freelance web designer who builds premium, high-converting
            websites for detailing studios, ceramic coaters, and mobile
            detailers. Your craft deserves a site as polished as your paint
            correction.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground transition-transform hover:scale-105"
            >
              View My Work
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="glass inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium text-foreground transition-colors hover:border-primary/40"
            >
              Get a Free Quote
            </a>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6">
            {[
              ['24+', 'Sites shipped'],
              ['3.2x', 'Avg. booking lift'],
              ['100%', 'Detailing focused'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-3xl font-bold text-foreground">
                  {value}
                </dd>
                <dd className="mt-1 text-sm text-muted-foreground">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
