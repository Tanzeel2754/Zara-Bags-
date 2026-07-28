"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { discountPercent, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";

export function QuickView({
  product,
  open,
  onOpenChange,
}: {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [qty, setQty] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const img = product.images?.find((i) => i.is_primary) ?? product.images?.[0];
  const pct = discountPercent(product.price, product.compare_at_price);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden sm:grid sm:grid-cols-2">
        <div className="relative aspect-[4/5] bg-muted">
          {img && (
            <Image src={img.url} alt={product.name} fill className="object-cover" sizes="400px" />
          )}
        </div>
        <div className="p-6 flex flex-col">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-medium leading-tight">
              {product.name}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-xl font-semibold">{formatPrice(product.price)}</span>
            {product.compare_at_price && product.compare_at_price > product.price && (
              <>
                <span className="text-muted-foreground line-through">
                  {formatPrice(product.compare_at_price)}
                </span>
                {pct && <span className="text-accent text-sm font-semibold">{pct}% OFF</span>}
              </>
            )}
          </div>
          <p className="mt-4 text-sm text-muted-foreground line-clamp-4 leading-relaxed">
            {product.description}
          </p>
          <p className="mt-3 text-sm">
            {product.stock > 0 ? (
              <span className="text-green-700">In stock ({product.stock})</span>
            ) : (
              <span className="text-destructive">Out of stock</span>
            )}
          </p>
          <div className="mt-auto pt-6 space-y-3">
            <div className="flex items-center border border-border w-fit">
              <button className="px-3 py-2" onClick={() => setQty(Math.max(1, qty - 1))}>
                −
              </button>
              <span className="w-10 text-center text-sm">{qty}</span>
              <button
                className="px-3 py-2"
                onClick={() => setQty(Math.min(product.stock || 99, qty + 1))}
              >
                +
              </button>
            </div>
            <Button
              className="w-full"
              disabled={product.stock <= 0}
              onClick={() => {
                addItem(product, qty);
                toast.success("Added to cart");
                onOpenChange(false);
              }}
            >
              Add to Cart
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href={`/product/${product.slug}`} onClick={() => onOpenChange(false)}>
                View Details
              </Link>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
