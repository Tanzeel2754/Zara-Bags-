import {
  getCategories,
  getProducts,
} from "@/lib/catalog";
import { ProductCard } from "@/components/store/product-card";
import { ShopFilters } from "@/components/store/shop-filters";
import { getFilterOptions } from "@/lib/catalog";
import { Suspense } from "react";
import { notFound } from "next/navigation";

type Params = Promise<{ category: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ params }: { params: Params }) {
  const { category } = await params;
  const categories = await getCategories();
  const cat = categories.find((c) => c.slug === category);
  return {
    title: cat?.name || "Shop",
    description: cat?.description || undefined,
  };
}

export default async function CategoryShopPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { category } = await params;
  const sp = await searchParams;
  const categories = await getCategories();
  const cat = categories.find((c) => c.slug === category);
  if (!cat) notFound();

  const get = (key: string) => {
    const v = sp[key];
    return Array.isArray(v) ? v[0] : v;
  };

  const products = await getProducts({
    category,
    color: get("color"),
    material: get("material"),
    sort: get("sort") || "newest",
    inStock: get("inStock") === "1",
    sale: get("sale") === "1",
  });
  const options = getFilterOptions();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Collection
        </p>
        <h1 className="font-display text-4xl md:text-5xl tracking-tight">
          {cat.name}
        </h1>
        {cat.description && (
          <p className="mt-2 text-sm text-muted-foreground max-w-xl">
            {cat.description}
          </p>
        )}
        <p className="mt-2 text-sm text-muted-foreground">
          {products.length} products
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
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
