"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { discountPercent, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { QuickView } from "@/components/store/quick-view";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const [quickOpen, setQuickOpen] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const wished = has(product.id);

  const primary =
    product.images?.find((i) => i.is_primary) ?? product.images?.[0];
  const hover =
    product.images?.find((i) => i.is_hover) ?? product.images?.[1] ?? primary;
  const pct = discountPercent(product.price, product.compare_at_price);

  return (
    <>
      <article className="group relative">
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <Link href={`/product/${product.slug}`}>
            {primary && (
              <Image
                src={primary.url}
                alt={product.name}
                fill
                className="object-cover transition-opacity duration-500 group-hover:opacity-0"
                sizes="(max-width:768px) 50vw, 25vw"
              />
            )}
            {hover && (
              <Image
                src={hover.url}
                alt=""
                fill
                className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                sizes="(max-width:768px) 50vw, 25vw"
              />
            )}
          </Link>

          {pct && (
            <Badge variant="sale" className="absolute left-3 top-3 z-10">
              {pct}% OFF
            </Badge>
          )}

          <div className="absolute right-3 top-3 z-10 flex flex-col gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <button
              className={cn(
                "flex h-9 w-9 items-center justify-center bg-card/95 shadow-sm hover:text-accent",
                wished && "text-accent"
              )}
              onClick={() => {
                toggle(product);
                toast.success(wished ? "Removed from wishlist" : "Added to wishlist");
              }}
              aria-label="Wishlist"
            >
              <Heart className={cn("h-4 w-4", wished && "fill-current")} />
            </button>
            <button
              className="flex h-9 w-9 items-center justify-center bg-card/95 shadow-sm hover:text-accent"
              onClick={() => setQuickOpen(true)}
              aria-label="Quick view"
            >
              <Eye className="h-4 w-4" />
            </button>
            <button
              className="flex h-9 w-9 items-center justify-center bg-card/95 shadow-sm hover:text-accent"
              onClick={() => {
                addItem(product);
                toast.success("Added to cart");
              }}
              aria-label="Add to cart"
              disabled={product.stock <= 0}
            >
              <ShoppingBag className="h-4 w-4" />
            </button>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden md:block">
            <Button
              className="w-full"
              size="sm"
              onClick={() => {
                addItem(product);
                toast.success("Added to cart");
              }}
              disabled={product.stock <= 0}
            >
              {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
            </Button>
          </div>
        </div>

        <div className="mt-3 space-y-1">
          <Link
            href={`/product/${product.slug}`}
            className="block text-sm font-medium leading-snug hover:text-accent line-clamp-2"
          >
            {product.name}
          </Link>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold">{formatPrice(product.price)}</span>
            {product.compare_at_price && product.compare_at_price > product.price && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.compare_at_price)}
              </span>
            )}
          </div>
        </div>
      </article>

      <QuickView product={product} open={quickOpen} onOpenChange={setQuickOpen} />
    </>
  );
}
