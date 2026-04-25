import type { Metadata } from "next";
import { Star } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What our clients say about Techstream Group — feedback from confectionery and industrial manufacturers across 30+ countries.",
  alternates: { canonical: "https://techstreamgroup.com/testimonials" },
  openGraph: {
    title: "Testimonials — Techstream Group",
    description: "What our clients say about working with Techstream Group.",
    url: "https://techstreamgroup.com/testimonials",
  },
};

const testimonials = [
  {
    initials: "JM",
    name: "John M.",
    company: "ChocoWorld Inc., USA",
    quote:
      "Their tempering line transformed our throughput. Build quality is exceptional and the support team is always one call away.",
  },
  {
    initials: "PS",
    name: "Priya S.",
    company: "Metro Industries, India",
    quote:
      "We've sourced three crushers from Techstream. Robust, reliable, and delivered on time — every single time.",
  },
  {
    initials: "AK",
    name: "Ahmed K.",
    company: "Levant Confectionery, UAE",
    quote:
      "The custom enrobing line was tailored exactly to our recipe. Beautiful engineering and a partner we trust.",
  },
  {
    initials: "LR",
    name: "Luca R.",
    company: "Dolce Forno, Italy",
    quote:
      "Precision-engineered moulding line. Their attention to food-grade detail rivals European OEMs at a fraction of the cost.",
  },
  {
    initials: "EM",
    name: "Eunice M.",
    company: "Savanna Cocoa, Ghana",
    quote:
      "From bean roasting to bar wrapping, Techstream supplied the entire line. Commissioning was seamless.",
  },
  {
    initials: "TH",
    name: "Thomas H.",
    company: "Nordic Aggregates, Sweden",
    quote:
      "The vibrating screen has run 18 months without a single unplanned stop. That tells you everything.",
  },
];

export default function TestimonialsPage() {
  return (
    <SiteLayout>
      <section className="container mx-auto px-4 py-20 md:px-6 md:py-28">
        <div className="max-w-3xl">
          <div className="text-sm font-semibold uppercase tracking-wider text-accent">
            Testimonials
          </div>
          <h1 className="mt-3 font-display text-5xl font-bold text-foreground md:text-6xl">
            What our clients say
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Real feedback from manufacturers running Techstream equipment in production lines across
            the world.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="card-lift flex flex-col rounded-xl border border-border bg-card p-7"
            >
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm text-foreground">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full gradient-navy font-display text-sm font-bold text-primary-foreground">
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
