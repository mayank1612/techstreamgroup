import type { Metadata } from "next";
import { ShieldCheck, Settings2, Headphones, Globe2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { chocolateProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Techstream Chocolate Solutions — Bean to Bar Equipment",
  description:
    "Tempering machines, enrobers, cooling tunnels, depositors and complete chocolate processing lines engineered for confectionery manufacturers.",
  alternates: { canonical: "https://techstreamgroup.com/chocolate" },
  openGraph: {
    title: "Techstream Chocolate Solutions",
    description: "Precision chocolate processing equipment, from bean to bar.",
    url: "https://techstreamgroup.com/chocolate",
  },
};

const features = [
  {
    icon: ShieldCheck,
    title: "Food-Grade Quality",
    desc: "Sanitary stainless construction and certified components throughout.",
  },
  {
    icon: Settings2,
    title: "Customization",
    desc: "Tailored capacities, layouts and recipes for your production line.",
  },
  {
    icon: Headphones,
    title: "After-Sales Support",
    desc: "Lifetime spares, remote diagnostics and on-site engineers.",
  },
  {
    icon: Globe2,
    title: "Global Delivery",
    desc: "Installation and commissioning across 30+ countries.",
  },
];

export default function ChocolatePage() {
  return (
    <SiteLayout>
      <section className="gradient-navy relative overflow-hidden text-primary-foreground">
        <div className="absolute inset-0 bg-grid opacity-15" />
        <div className="container relative mx-auto px-4 py-24 md:px-6 md:py-32">
          <div className="text-sm font-semibold uppercase tracking-wider text-accent">
            A Techstream Group Company
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-bold md:text-6xl">
            Techstream <span className="text-accent">Chocolate Solutions</span>
          </h1>
          <p className="mt-5 max-w-2xl text-xl text-primary-foreground/80">
            From Bean to Bar — Precision at Every Stage.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 md:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <div className="text-sm font-semibold uppercase tracking-wider text-accent">About</div>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground">
              Specialists in chocolate processing
            </h2>
          </div>
          <p className="text-lg text-muted-foreground">
            With two decades of expertise, Techstream Chocolate Solutions designs and manufactures the
            full spectrum of chocolate processing equipment — refiners, conches, tempering machines,
            enrobers, cooling tunnels, depositors and storage systems. Every machine is engineered for
            food-grade hygiene, energy efficiency and the consistent quality that confectionery brands
            depend on.
          </p>
        </div>
      </section>

      <section className="bg-muted/40 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-10">
            <div className="text-sm font-semibold uppercase tracking-wider text-accent">Catalogue</div>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              Our Products
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {chocolateProducts.map((p) => (
              <ProductCard key={p.name} product={p} accent="gold" />
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 md:px-6">
        <div className="text-center">
          <div className="text-sm font-semibold uppercase tracking-wider text-accent">Why Us</div>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
            Why choose Techstream Chocolate Solutions
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-card p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent/15 text-accent">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20 md:px-6">
        <div className="gradient-navy flex flex-col items-center justify-between gap-6 rounded-2xl p-10 text-center text-primary-foreground md:flex-row md:text-left">
          <div>
            <h3 className="font-display text-2xl font-bold">
              Interested in our chocolate machinery?
            </h3>
            <p className="mt-1 text-primary-foreground/70">
              Tell us about your line — we&apos;ll respond within one business day.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground hover:bg-accent/90"
          >
            Contact Us
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
