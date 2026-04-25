import type { Metadata } from "next";
import { Hammer, Settings2, Truck, LifeBuoy } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { machineryProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Techstream Machineries — Heavy Industrial Equipment",
  description:
    "Hydraulic presses, conveyors, crushers, dryers and custom industrial machinery built for performance, durability and scale.",
  alternates: { canonical: "https://techstreamgroup.com/machineries" },
  openGraph: {
    title: "Techstream Machineries",
    description: "Heavy industry. Precision built.",
    url: "https://techstreamgroup.com/machineries",
  },
};

const features = [
  {
    icon: Hammer,
    title: "Robust Engineering",
    desc: "Built to handle continuous duty in the harshest plant environments.",
  },
  {
    icon: Settings2,
    title: "Custom Fabrication",
    desc: "Bespoke layouts, tonnages and capacities engineered to your spec.",
  },
  {
    icon: Truck,
    title: "Timely Delivery",
    desc: "Dependable lead times with full project tracking and documentation.",
  },
  {
    icon: LifeBuoy,
    title: "Technical Support",
    desc: "On-site commissioning and lifetime technical assistance.",
  },
];

export default function MachineriesPage() {
  return (
    <SiteLayout>
      <section className="gradient-steel relative overflow-hidden text-primary-foreground">
        <div className="absolute inset-0 bg-grid opacity-15" />
        <div className="container relative mx-auto px-4 py-24 md:px-6 md:py-32">
          <div className="text-sm font-semibold uppercase tracking-wider text-electric">
            A Techstream Group Company
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-bold md:text-6xl">
            Techstream <span className="text-electric">Machineries</span>
          </h1>
          <p className="mt-5 max-w-2xl text-xl text-primary-foreground/80">
            Heavy Industry. Precision Built.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 md:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <div className="text-sm font-semibold uppercase tracking-wider text-electric">About</div>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground">
              Industrial machinery, engineered to last
            </h2>
          </div>
          <p className="text-lg text-muted-foreground">
            Techstream Machineries designs and manufactures heavy industrial equipment for processing,
            material handling and manufacturing operations. Our in-house fabrication, machining and
            assembly facilities deliver custom engineering solutions — from individual machines to
            fully integrated production lines — backed by rigorous quality control and field-proven
            durability.
          </p>
        </div>
      </section>

      <section className="bg-muted/40 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-10">
            <div className="text-sm font-semibold uppercase tracking-wider text-electric">
              Catalogue
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              Our Machinery
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {machineryProducts.map((p) => (
              <ProductCard key={p.name} product={p} accent="electric" />
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 md:px-6">
        <div className="text-center">
          <div className="text-sm font-semibold uppercase tracking-wider text-electric">Why Us</div>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
            Why choose Techstream Machineries
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-card p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[color-mix(in_oklab,var(--electric)_18%,transparent)] text-electric">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20 md:px-6">
        <div className="gradient-steel flex flex-col items-center justify-between gap-6 rounded-2xl p-10 text-center text-primary-foreground md:flex-row md:text-left">
          <div>
            <h3 className="font-display text-2xl font-bold">
              Looking for industrial machinery solutions?
            </h3>
            <p className="mt-1 text-primary-foreground/70">
              Share your specifications — our engineers will design to fit.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-electric px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Contact Us
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
