"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCartStore();
  const total = subtotal();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:py-14">
      <h1 className="font-display text-4xl tracking-tight mb-8">Shopping Cart</h1>
      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground mb-6">Your cart is empty.</p>
          <Button asChild>
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <ul className="divide-y divide-border border-y border-border">
            {items.map((item) => {
              const img =
                item.product.images?.find((i) => i.is_primary) ??
                item.product.images?.[0];
              return (
                <li key={item.productId} className="flex gap-4 py-6">
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="relative h-28 w-24 shrink-0 bg-muted overflow-hidden"
                  >
                    {img && (
                      <Image
                        src={img.url}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    )}
                  </Link>
                  <div className="flex-1">
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="font-medium hover:text-accent"
                    >
                      {item.product.name}
                    </Link>
                    <p className="mt-1 text-sm">{formatPrice(item.product.price)}</p>
                    <div className="mt-3 flex items-center gap-4">
                      <div className="flex items-center border border-border">
                        <button
                          className="p-2"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          className="p-2"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-semibold">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </li>
              );
            })}
          </ul>
          <aside className="border border-border bg-card/50 p-6 h-fit space-y-4">
            <h2 className="font-display text-2xl">Order Summary</h2>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Shipping calculated at checkout. Free over Rs. 5,000.
            </p>
            <Button className="w-full" asChild>
              <Link href="/checkout">Proceed to Checkout</Link>
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
}
