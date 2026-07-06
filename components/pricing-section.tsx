import { Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const plans = [
  {
    name: 'Detail Starter',
    price: '$1,900',
    description: 'A sharp one-page site that turns visitors into phone calls.',
    features: [
      'Single-page custom design',
      'Mobile-first responsive build',
      'Services & pricing sections',
      'Photo gallery',
      'Contact form + click-to-call',
      'Basic local SEO setup',
    ],
    featured: false,
  },
  {
    name: 'Full Correction',
    price: '$3,800',
    description:
      'The complete package for studios ready to dominate their local market.',
    features: [
      'Multi-page custom design',
      'Online booking with deposits',
      'Before/after showcase sliders',
      'Advanced local SEO + schema',
      'Google Business integration',
      'Review & testimonial system',
      '60 days of post-launch support',
    ],
    featured: true,
  },
  {
    name: 'Ceramic Tier',
    price: '$6,500+',
    description:
      'For multi-location operations and brands that need it all, plus ongoing care.',
    features: [
      'Everything in Full Correction',
      'Multi-location pages',
      'CMS for self-managed content',
      'E-commerce for products/gift cards',
      'Monthly maintenance & updates',
      'Quarterly performance reports',
    ],
    featured: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Pricing
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-balance text-4xl font-bold tracking-tight md:text-5xl">
            Transparent packages, no surprise invoices
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100}>
              <div
                className={`glass relative flex h-full flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                  plan.featured
                    ? 'border-primary/40 shadow-[0_0_50px_-12px] shadow-primary/20'
                    : 'hover:border-primary/25'
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
                <p className="font-display mt-4 text-4xl font-bold">
                  {plan.price}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {plan.description}
                </p>

                <ul className="mt-7 flex flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-transform hover:scale-105 ${
                    plan.featured
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border bg-secondary text-secondary-foreground'
                  }`}
                >
                  Get Started
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
