import { Suspense } from "react";
import { getProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/store/product-card";
import { SearchClient } from "@/components/store/search-client";

type SearchParams = Promise<{ q?: string }>;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { q = "" } = await searchParams;
  const products = q ? await getProducts({ q, sort: "popularity" }) : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
      <h1 className="font-display text-4xl tracking-tight mb-6">Search</h1>
      <Suspense>
        <SearchClient initialQuery={q} />
      </Suspense>
      {q && (
        <>
          <p className="mt-8 mb-6 text-sm text-muted-foreground">
            {products.length} result{products.length === 1 ? "" : "s"} for &ldquo;{q}&rdquo;
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
