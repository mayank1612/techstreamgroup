import type { Metadata } from "next";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { chocolateProducts, machineryProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Explore the full Techstream Group range: chocolate tempering machines, enrobers and depositors, plus hydraulic presses, conveyors, crushers and dryers.",
  alternates: { canonical: "https://techstreamgroup.com/products" },
  openGraph: {
    title: "Our Products | Techstream Group",
    description: "Chocolate processing equipment and industrial machinery from Techstream Group.",
    url: "https://techstreamgroup.com/products",
  },
};

const productGroups = [
  {
    id: "chocolate-equipment",
    title: "Chocolate Equipment",
    text: "Food-grade equipment for every stage of chocolate processing, from bean to bar.",
    products: chocolateProducts,
  },
  {
    id: "industrial-machinery",
    title: "Industrial Machinery",
    text: "Heavy-duty equipment for processing, material handling and manufacturing.",
    products: machineryProducts,
  },
];

export default function ProductsPage() {
  return (
    <SiteLayout>
      <section className="container mx-auto px-4 pt-20 md:px-6 md:pt-28">
        <div className="max-w-3xl">
          <div className="text-sm font-semibold uppercase tracking-wider text-accent">
            Techstream Group
          </div>
          <h1 className="mt-3 font-display text-5xl font-bold text-foreground md:text-6xl">
            Our Products
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Chocolate processing equipment and industrial machinery, all from one company.
          </p>
        </div>
      </section>

      {productGroups.map((g) => (
        <section
          key={g.id}
          id={g.id}
          className="container mx-auto scroll-mt-16 px-4 pt-16 md:px-6"
        >
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">{g.title}</h2>
          <p className="mt-2 text-muted-foreground">{g.text}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {g.products.map((p) => (
              <ProductCard key={p.name} product={p} />
            ))}
          </div>
        </section>
      ))}
    </SiteLayout>
  );
}
