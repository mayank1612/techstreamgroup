import type { Metadata } from "next";
import { Award, Settings2, Globe2, ShieldCheck, Headphones, BadgeDollarSign } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export const metadata: Metadata = {
  title: "Why Choose Techstream Group",
  description:
    "Six reasons manufacturers worldwide trust Techstream Group: experience, customization, global delivery, certified quality, support and competitive pricing.",
  alternates: { canonical: "https://techstreamgroup.com/why-us" },
  openGraph: {
    title: "Why Choose Techstream Group",
    description: "Why businesses trust Techstream Group.",
    url: "https://techstreamgroup.com/why-us",
  },
};

const reasons = [
  {
    icon: Award,
    title: "Decades of Industry Experience",
    desc: "20+ years engineering chocolate and industrial machinery for global manufacturers.",
  },
  {
    icon: Settings2,
    title: "End-to-End Customization",
    desc: "From recipe-specific lines to bespoke tonnages — we build to your exact spec.",
  },
  {
    icon: Globe2,
    title: "Global Delivery & Installation",
    desc: "Shipping, commissioning and training in 30+ countries with local-language support.",
  },
  {
    icon: ShieldCheck,
    title: "Certified Quality Standards",
    desc: "Food-grade hygiene, ISO-aligned processes and traceable documentation.",
  },
  {
    icon: Headphones,
    title: "Dedicated After-Sales Support",
    desc: "Lifetime spares, remote diagnostics and 24/7 technical assistance.",
  },
  {
    icon: BadgeDollarSign,
    title: "Competitive Pricing",
    desc: "Indian engineering economics with international build quality.",
  },
];

export default function WhyUsPage() {
  return (
    <SiteLayout>
      <section className="container mx-auto px-4 py-20 md:px-6 md:py-28">
        <div className="max-w-3xl">
          <div className="text-sm font-semibold uppercase tracking-wider text-accent">Why Us</div>
          <h1 className="mt-3 font-display text-5xl font-bold text-foreground md:text-6xl">
            Why businesses trust <span className="text-accent">Techstream Group</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Six reasons manufacturers across continents choose Techstream as their long-term
            engineering partner.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <div key={r.title} className="card-lift rounded-xl border border-border bg-card p-7">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <r.icon className="h-5 w-5" />
                </div>
                <span className="font-display text-sm font-bold text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{r.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
