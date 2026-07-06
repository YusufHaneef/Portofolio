import { Reveal } from '@/components/reveal'

const points = [
  {
    title: 'Industry-only focus',
    description:
      'I only design for detailing and automotive care businesses. I know your services, your customers, and what makes them book.',
  },
  {
    title: 'Design and code, one person',
    description:
      'No agencies, no handoffs. You work directly with the person designing and building your site from kickoff to launch.',
  },
  {
    title: 'Built to convert',
    description:
      'Every layout decision is made to drive one outcome: more booked details at higher ticket prices.',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              About
            </p>
            <h2 className="font-display mt-3 text-balance text-4xl font-bold tracking-tight md:text-5xl">
              The detailer&apos;s web designer
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              I&apos;m Jordan Reyes, a freelance web designer and developer.
              After building sites across a dozen industries, I noticed
              detailing businesses were consistently underserved — incredible
              craftsmanship represented by generic, dated websites.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              So I went all-in on one niche. Today I partner exclusively with
              detailing studios, ceramic coating specialists, and mobile
              detailers to build sites that match the quality of their work —
              and fill their calendars while they&apos;re busy polishing.
            </p>
          </Reveal>

          <div className="flex flex-col gap-6">
            {points.map((point, i) => (
              <Reveal key={point.title} delay={i * 100}>
                <div className="glass rounded-2xl p-7 transition-colors duration-300 hover:border-primary/30">
                  <h3 className="font-display flex items-center gap-3 text-lg font-semibold">
                    <span
                      className="h-2 w-2 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    {point.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
