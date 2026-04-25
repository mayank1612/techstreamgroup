import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Factory, Globe2, Wrench, Star } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Techstream Group — Engineering Excellence Across Industries" },
      {
        name: "description",
        content:
          "Techstream Group delivers world-class chocolate processing equipment and heavy industrial machinery, engineered in India and trusted across 30+ countries.",
      },
      { property: "og:title", content: "Techstream Group" },
      {
        property: "og:description",
        content: "World-class chocolate processing and industrial machinery solutions.",
      },
    ],
  }),
  component: HomePage,
});

const stats = [
  { icon: Award, label: "20+ Years of Experience" },
  { icon: Factory, label: "500+ Machines Delivered" },
  { icon: Globe2, label: "30+ Countries Served" },
  { icon: Wrench, label: "24/7 After-Sales Support" },
];

const previewTestimonials = [
  {
    initials: "JM",
    name: "John M.",
    company: "ChocoWorld Inc.",
    quote:
      "Their tempering line transformed our throughput. Build quality is exceptional and the support team is always one call away.",
  },
  {
    initials: "PS",
    name: "Priya S.",
    company: "Metro Industries",
    quote:
      "We've sourced three crushers from Techstream. Robust, reliable, and delivered on time — every single time.",
  },
  {
    initials: "AK",
    name: "Ahmed K.",
    company: "Levant Confectionery",
    quote:
      "The custom enrobing line was tailored exactly to our recipe. Beautiful engineering and a partner we trust.",
  },
];

function HomePage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-accent/20 blur-3xl" />
        <div className="container relative mx-auto px-4 py-24 md:px-6 md:py-32 lg:py-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              The Techstream Group of Companies
            </div>
            <h1 className="mt-6 text-balance font-display text-5xl font-bold leading-[1.05] text-foreground md:text-6xl lg:text-7xl">
              Engineering Excellence <span className="text-accent">Across Industries</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Techstream Group delivers world-class solutions in chocolate processing and industrial
              machinery — engineered in India, trusted globally.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/chocolate"
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Explore Chocolate Solutions
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/machineries"
                className="group inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Explore Machineries
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Subsidiaries */}
      <section className="container mx-auto px-4 py-20 md:px-6">
        <div className="mb-12 max-w-2xl">
          <div className="text-sm font-semibold uppercase tracking-wider text-accent">Our Companies</div>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
            Two specialized divisions. One standard of excellence.
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Chocolate */}
          <div className="card-lift group relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-10">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[oklch(0.78_0.14_75)]/15 blur-3xl" />
            <div className="relative">
              <div className="inline-flex items-center rounded-md bg-[color-mix(in_oklab,var(--gold)_18%,transparent)] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[oklch(0.45_0.09_50)]">
                Chocolate Solutions
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground md:text-3xl">
                Techstream Chocolate Solutions
              </h3>
              <p className="mt-3 text-muted-foreground">
                Precision-engineered chocolate processing equipment for confectionery manufacturers
                worldwide — from bean to bar.
              </p>
              <Link
                to="/chocolate"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent"
              >
                View Details & Catalogue <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          {/* Machineries */}
          <div className="card-lift group relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-10">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[oklch(0.62_0.18_245)]/15 blur-3xl" />
            <div className="relative">
              <div className="inline-flex items-center rounded-md bg-[color-mix(in_oklab,var(--electric)_18%,transparent)] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-electric">
                Industrial Machinery
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground md:text-3xl">
                Techstream Machineries
              </h3>
              <p className="mt-3 text-muted-foreground">
                Heavy-duty industrial machinery built for performance, durability, and scale across
                manufacturing, mining, and processing.
              </p>
              <Link
                to="/machineries"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-electric"
              >
                View Details & Catalogue <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="gradient-navy py-14 text-primary-foreground">
        <div className="container mx-auto grid grid-cols-2 gap-8 px-4 md:grid-cols-4 md:px-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center">
              <s.icon className="h-8 w-8 text-accent" />
              <div className="mt-3 font-display text-base font-semibold md:text-lg">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials preview */}
      <section className="container mx-auto px-4 py-20 md:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-sm font-semibold uppercase tracking-wider text-accent">Testimonials</div>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              Trusted by manufacturers worldwide
            </h2>
          </div>
          <Link to="/testimonials" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent">
            View All Testimonials <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {previewTestimonials.map((t) => (
            <div key={t.name} className="rounded-xl border border-border bg-card p-6">
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm text-foreground">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
