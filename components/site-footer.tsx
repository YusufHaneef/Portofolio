export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
        <p className="font-display font-semibold text-foreground">
          Kinetic<span className="text-primary">.</span>Studio
        </p>
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-6">
          <a href="#services" className="transition-colors hover:text-foreground">
            Services
          </a>
          <a href="#portfolio" className="transition-colors hover:text-foreground">
            Portfolio
          </a>
          <a href="#pricing" className="transition-colors hover:text-foreground">
            Pricing
          </a>
          <a href="#contact" className="transition-colors hover:text-foreground">
            Contact
          </a>
        </nav>
        <p>&copy; {new Date().getFullYear()} Kinetic Studio. All rights reserved.</p>
      </div>
    </footer>
  )
}
