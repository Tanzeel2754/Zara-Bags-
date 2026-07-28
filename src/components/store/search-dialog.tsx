"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { demoCategories, demoProducts } from "@/lib/demo-data";
import { formatPrice } from "@/lib/utils";

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) {
      return {
        products: demoProducts.filter((p) => p.is_trending).slice(0, 5),
        categories: demoCategories.slice(0, 4),
      };
    }
    return {
      products: demoProducts
        .filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.color?.toLowerCase().includes(query) ||
            p.category?.name.toLowerCase().includes(query)
        )
        .slice(0, 8),
      categories: demoCategories.filter((c) =>
        c.name.toLowerCase().includes(query)
      ),
    };
  }, [q]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0 overflow-hidden top-[20%] translate-y-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Search</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search bags, categories..."
            className="border-0 focus-visible:ring-0 h-14 px-0"
          />
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {results.categories.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Categories
              </p>
              <div className="flex flex-wrap gap-2">
                {results.categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/shop/${c.slug}`}
                    onClick={() => onOpenChange(false)}
                    className="border border-border px-3 py-1.5 text-sm hover:bg-muted"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
              {q ? "Products" : "Trending Now"}
            </p>
            <ul className="space-y-2">
              {results.products.map((p) => {
                const img = p.images?.find((i) => i.is_primary) ?? p.images?.[0];
                return (
                  <li key={p.id}>
                    <Link
                      href={`/product/${p.slug}`}
                      onClick={() => onOpenChange(false)}
                      className="flex items-center gap-3 p-2 hover:bg-muted"
                    >
                      <div className="relative h-14 w-12 bg-muted overflow-hidden">
                        {img && (
                          <Image
                            src={img.url}
                            alt={p.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm truncate">{p.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatPrice(p.price)}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
              {results.products.length === 0 && (
                <p className="text-sm text-muted-foreground py-4">No results found.</p>
              )}
            </ul>
            {q && (
              <Link
                href={`/search?q=${encodeURIComponent(q)}`}
                onClick={() => onOpenChange(false)}
                className="mt-3 inline-block text-sm text-accent hover:underline"
              >
                View all results
              </Link>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
