"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const { items, remove } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
      <h1 className="font-display text-4xl tracking-tight mb-8">Wishlist</h1>
      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground mb-6">Your wishlist is empty.</p>
          <Button asChild>
            <Link href="/shop">Browse Products</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {items.map((product) => {
            const img =
              product.images?.find((i) => i.is_primary) ?? product.images?.[0];
            return (
              <article key={product.id} className="group">
                <Link
                  href={`/product/${product.slug}`}
                  className="relative block aspect-[4/5] bg-muted overflow-hidden"
                >
                  {img && (
                    <Image
                      src={img.url}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                  )}
                </Link>
                <div className="mt-3 space-y-2">
                  <Link href={`/product/${product.slug}`} className="text-sm font-medium line-clamp-2 hover:text-accent">
                    {product.name}
                  </Link>
                  <p className="text-sm">{formatPrice(product.price)}</p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => {
                        addItem(product);
                        toast.success("Added to cart");
                      }}
                    >
                      Add to Cart
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => remove(product.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
