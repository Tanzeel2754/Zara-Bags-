"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { cn, discountPercent, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useRouter } from "next/navigation";

export function ProductDetails({
  product,
  shippingInfo,
  returnPolicy,
}: {
  product: Product;
  shippingInfo?: string | null;
  returnPolicy?: string | null;
}) {
  const images = product.images?.length
    ? product.images
    : [];
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const wished = has(product.id);
  const router = useRouter();
  const pct = discountPercent(product.price, product.compare_at_price);

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-3">
        <div className="relative aspect-[4/5] bg-muted overflow-hidden">
          {images[active] && (
            <Image
              src={images[active].url}
              alt={images[active].alt || product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          )}
          {pct && (
            <Badge variant="sale" className="absolute left-4 top-4">
              {pct}% OFF
            </Badge>
          )}
        </div>
        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setActive(i)}
                className={cn(
                  "relative aspect-square overflow-hidden bg-muted border-2",
                  i === active ? "border-foreground" : "border-transparent"
                )}
              >
                <Image src={img.url} alt="" fill className="object-cover" sizes="120px" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        {product.category && (
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
            {product.category.name}
          </p>
        )}
        <h1 className="font-display text-4xl md:text-5xl tracking-tight leading-tight">
          {product.name}
        </h1>

        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-2xl font-semibold">{formatPrice(product.price)}</span>
          {product.compare_at_price && product.compare_at_price > product.price && (
            <span className="text-muted-foreground line-through">
              {formatPrice(product.compare_at_price)}
            </span>
          )}
        </div>

        <p className="mt-4 text-sm">
          {product.stock > 0 ? (
            <span className="text-green-700">In stock — {product.stock} available</span>
          ) : (
            <span className="text-destructive">Out of stock</span>
          )}
        </p>

        {(product.color || product.material) && (
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {product.color && (
              <div>
                <dt className="text-muted-foreground">Colour</dt>
                <dd>{product.color}</dd>
              </div>
            )}
            {product.material && (
              <div>
                <dt className="text-muted-foreground">Material</dt>
                <dd>{product.material}</dd>
              </div>
            )}
          </dl>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="flex items-center border border-border">
            <button
              className="p-3 hover:bg-muted"
              onClick={() => setQty(Math.max(1, qty - 1))}
              aria-label="Decrease"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center text-sm">{qty}</span>
            <button
              className="p-3 hover:bg-muted"
              onClick={() => setQty(Math.min(product.stock || 99, qty + 1))}
              aria-label="Increase"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <Button
            className="flex-1 min-w-[140px]"
            disabled={product.stock <= 0}
            onClick={() => {
              addItem(product, qty);
              toast.success("Added to cart");
            }}
          >
            Add to Cart
          </Button>
          <Button
            variant="accent"
            className="flex-1 min-w-[140px]"
            disabled={product.stock <= 0}
            onClick={() => {
              addItem(product, qty);
              router.push("/checkout");
            }}
          >
            Buy Now
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              toggle(product);
              toast.success(wished ? "Removed from wishlist" : "Added to wishlist");
            }}
            aria-label="Wishlist"
          >
            <Heart className={cn("h-4 w-4", wished && "fill-accent text-accent")} />
          </Button>
        </div>

        <Tabs defaultValue="description" className="mt-12">
          <TabsList>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="specs">Specifications</TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
            <TabsTrigger value="returns">Returns</TabsTrigger>
          </TabsList>
          <TabsContent value="description">
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </TabsContent>
          <TabsContent value="features">
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {product.features || "—"}
            </p>
          </TabsContent>
          <TabsContent value="specs">
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {product.specifications || "—"}
            </p>
          </TabsContent>
          <TabsContent value="shipping">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {shippingInfo || "Nationwide delivery within 3–5 business days."}
            </p>
          </TabsContent>
          <TabsContent value="returns">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {returnPolicy || "Returns accepted within 7 days of delivery."}
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
