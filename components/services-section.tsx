import {
  CalendarCheck,
  Gauge,
  MonitorSmartphone,
  Palette,
  Search,
  Wrench,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const services = [
  {
    icon: Palette,
    title: 'Custom Website Design',
    description:
      'A bespoke design built around your brand, your work, and the clients you want to attract. No templates, no lookalikes.',
  },
  {
    icon: CalendarCheck,
    title: 'Online Booking Systems',
    description:
      'Integrated scheduling with deposits, service packages, and automated reminders so your calendar fills itself.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Mobile-First Builds',
    description:
      'Most detailing clients find you on their phone. Every site is designed for flawless mobile browsing and one-tap calls.',
  },
  {
    icon: Search,
    title: 'Local SEO Setup',
    description:
      'Rank for "car detailing near me" with structured data, Google Business integration, and location-focused pages.',
  },
  {
    icon: Gauge,
    title: 'Performance Optimization',
    description:
      'Lightning-fast load times with optimized galleries — because heavy before/after photos should never slow you down.',
  },
  {
    icon: Wrench,
    title: 'Care & Maintenance',
    description:
      'Ongoing updates, gallery refreshes, and technical upkeep so your site stays as clean as the cars you deliver.',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Services
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-balance text-4xl font-bold tracking-tight md:text-5xl">
            Everything a detailing business needs to win online
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 80}>
              <div className="glass group h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                <div className="mb-5 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-transform duration-300 group-hover:scale-110">
                  <service.icon size={22} aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
