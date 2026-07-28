import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/types";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <div className="mb-10 max-w-xl">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Browse
        </p>
        <h2 className="font-display text-4xl md:text-5xl tracking-tight">Top Categories</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
        {categories.map((cat, i) => (
          <Link
            key={cat.id}
            href={`/shop/${cat.slug}`}
            className={`group relative overflow-hidden bg-muted ${
              i === 0 ? "md:row-span-2 min-h-[280px] md:min-h-full" : "aspect-[4/5]"
            }`}
          >
            {cat.image_url && (
              <Image
                src={cat.image_url}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width:768px) 50vw, 33vw"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 text-white">
              <h3 className="font-display text-2xl md:text-3xl">{cat.name}</h3>
              <p className="mt-1 text-xs text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                Shop collection
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
