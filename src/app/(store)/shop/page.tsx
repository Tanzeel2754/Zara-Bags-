import { Suspense } from "react";
import {
  getCategories,
  getFilterOptions,
  getProducts,
} from "@/lib/catalog";
import { ProductCard } from "@/components/store/product-card";
import { ShopFilters } from "@/components/store/shop-filters";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

async function ShopContent({
  category,
  searchParams,
}: {
  category?: string;
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const get = (key: string) => {
    const v = searchParams[key];
    return Array.isArray(v) ? v[0] : v;
  };

  const filters = {
    category,
    color: get("color"),
    material: get("material"),
    sort: get("sort") || "newest",
    q: get("q"),
    inStock: get("inStock") === "1",
    newest: get("new") === "1",
    sale: get("sale") === "1",
    trending: get("trending") === "1",
    minPrice: get("min") ? Number(get("min")) : undefined,
    maxPrice: get("max") ? Number(get("max")) : undefined,
  };

  const [products, categories] = await Promise.all([
    getProducts(filters),
    getCategories(),
  ]);
  const options = getFilterOptions();

  const title = category
    ? categories.find((c) => c.slug === category)?.name || category
    : get("new") === "1"
      ? "New Arrivals"
      : get("sale") === "1"
        ? "Sale"
        : "Shop All";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Collection
        </p>
        <h1 className="font-display text-4xl md:text-5xl tracking-tight capitalize">
          {title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {products.length} product{products.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        <Suspense fallback={null}>
          <ShopFilters
            categories={categories}
            colors={options.colors}
            materials={options.materials}
            activeCategory={category}
          />
        </Suspense>
        <div>
          {products.length === 0 ? (
            <p className="text-muted-foreground py-20 text-center">
              No products match your filters.
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  return <ShopContent searchParams={params} />;
}
