import Link from "next/link";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/store/product-card";
import { Button } from "@/components/ui/button";

export function ProductRail({
  title,
  subtitle,
  products,
  href,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  href?: string;
}) {
  if (!products.length) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight">{title}</h2>
          {subtitle && (
            <p className="mt-2 text-sm text-muted-foreground max-w-lg">{subtitle}</p>
          )}
        </div>
        {href && (
          <Button variant="outline" asChild>
            <Link href={href}>View all</Link>
          </Button>
        )}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
