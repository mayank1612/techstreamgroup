import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Factory, Globe2, Wrench, Star } from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ProductCard } from "@/components/ProductCard";
import { SiteLayout } from "@/components/SiteLayout";
import { chocolateProducts, machineryProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Engineering Excellence Across Industries",
  description:
    "Techstream Group delivers world-class chocolate processing equipment and heavy industrial machinery, engineered in India and trusted across 30+ countries.",
  alternates: { canonical: "https://techstreamgroup.com" },
  openGraph: {
    title: "Techstream Group — Engineering Excellence Across Industries",
    description: "World-class chocolate processing and industrial machinery solutions.",
    url: "https://techstreamgroup.com",
  },
};

const featuredProducts = [...chocolateProducts.slice(0, 2), ...machineryProducts.slice(0, 2)];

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

export default function HomePage() {
  return (
    <SiteLayout>
      <HeroCarousel />

      {/* Introduction and featured products */}
      <section className="container mx-auto px-4 py-20 md:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-sm font-semibold uppercase tracking-wider text-accent">
              Our Products
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              Techstream Group
            </h1>
            <p className="mt-3 text-muted-foreground">
              We design and manufacture chocolate processing equipment and heavy industrial
              machinery for manufacturers worldwide.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            View All Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((p) => (
            <ProductCard key={p.name} product={p} />
          ))}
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
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent"
          >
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
              <p className="mt-4 text-sm text-foreground">&ldquo;{t.quote}&rdquo;</p>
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
