import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";

const iconClass = "h-10 w-10";

function ProductIcon({ name }: { name: string }) {
  // Stylized geometric placeholder using initials
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div className="flex h-40 items-center justify-center bg-grid bg-muted">
      <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-border bg-card font-display text-2xl font-bold text-foreground shadow-sm">
        {initials}
      </div>
    </div>
  );
}

export function ProductCard({ product, accent = "gold" }: { product: Product; accent?: "gold" | "electric" }) {
  return (
    <div className="card-lift group flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <ProductIcon name={product.name} />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-base font-semibold text-foreground">{product.name}</h3>
        <p className="mt-1 flex-1 text-sm text-muted-foreground">{product.description}</p>
        <a
          href="#contact"
          className={`mt-4 inline-flex items-center gap-1 text-sm font-semibold transition-colors ${
            accent === "gold" ? "text-accent hover:text-accent/80" : "text-electric hover:opacity-80"
          }`}
        >
          Enquire Now <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}

// Suppress unused warning for icon class helper if any
void iconClass;
