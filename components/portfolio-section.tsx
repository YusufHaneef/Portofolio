import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const projects = [
  {
    title: 'Apex Detail Co.',
    tag: 'Luxury Detailing Studio',
    description:
      'A concept site for a high-end studio specializing in exotic and luxury vehicles. Dark, cinematic art direction with a gold accent system, full-screen paint correction galleries, and a concierge-style inquiry flow.',
    image: '/images/project-apex.png',
    stack: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    demoUrl: '#contact',
  },
  {
    title: 'Lustre Mobile',
    tag: 'Mobile Detailing & Booking',
    description:
      'A booking-first concept for a mobile detailing fleet. Clients pick a package, drop a pin, and pay a deposit in under 60 seconds — with live availability and automated SMS reminders built in.',
    image: '/images/project-lustre.png',
    stack: ['Next.js', 'Tailwind CSS', 'Stripe'],
    demoUrl: '#contact',
  },
  {
    title: 'Obsidian Works',
    tag: 'Ceramic Coating Specialist',
    description:
      'An editorial-style concept for a ceramic coating shop. Interactive before/after sliders, coating package comparison tables, and long-form craftsmanship storytelling that justifies premium pricing.',
    image: '/images/project-obsidian.png',
    stack: ['Next.js', 'Tailwind CSS', 'Sanity CMS'],
    demoUrl: '#contact',
  },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Portfolio
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-balance text-4xl font-bold tracking-tight md:text-5xl">
            Concept projects built for the detailing industry
          </h2>
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Three fully realized concepts showing how I approach different
            detailing business models — from luxury studios to mobile fleets.
          </p>
        </Reveal>

        <div className="mt-14 flex flex-col gap-10">
          {projects.map((project, i) => (
            <Reveal key={project.title}>
              <article className="glass group grid overflow-hidden rounded-3xl transition-all duration-300 hover:border-primary/30 md:grid-cols-2">
                <div
                  className={`relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[22rem] ${
                    i % 2 === 1 ? 'md:order-2' : ''
                  }`}
                >
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={`${project.title} website concept mockup`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col justify-center p-8 md:p-12">
                  <p className="text-sm font-medium uppercase tracking-widest text-primary">
                    {project.tag}
                  </p>
                  <h3 className="font-display mt-3 text-2xl font-bold md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={project.demoUrl}
                    className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
                  >
                    View Live Demo
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
