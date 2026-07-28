"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Order = {
  order_number: string;
  full_name: string;
  phone: string;
  email: string;
  address_line1: string;
  city: string;
  province?: string;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  payment_method: string;
  payment_status: string;
  status: string;
  created_at: string;
  coupon_code?: string | null;
  items: {
    product_name: string;
    product_slug: string;
    product_image: string | null;
    unit_price: number;
    quantity: number;
    total: number;
  }[];
};

export default function OrderDetailPage() {
  const params = useParams<{ order_number: string }>();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem("bags-orders") || "[]") as Order[];
    setOrder(orders.find((o) => o.order_number === params.order_number) || null);
  }, [params.order_number]);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-muted-foreground mb-4">Order not found.</p>
        <Button asChild>
          <Link href="/account">Back to Account</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
        Order Tracking
      </p>
      <h1 className="font-display text-4xl tracking-tight mb-2">
        #{order.order_number}
      </h1>
      <p className="text-sm text-muted-foreground capitalize mb-8">
        Status: {order.status} · Payment: {order.payment_status.replace("_", " ")} (
        {order.payment_method.replace("_", " ")})
      </p>

      <div className="border border-border divide-y divide-border mb-8">
        {order.items.map((item, i) => (
          <div key={i} className="flex gap-4 p-4">
            <div className="relative h-20 w-16 bg-muted overflow-hidden shrink-0">
              {item.product_image && (
                <Image
                  src={item.product_image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              )}
            </div>
            <div className="flex-1">
              <Link href={`/product/${item.product_slug}`} className="text-sm font-medium hover:text-accent">
                {item.product_name}
              </Link>
              <p className="text-xs text-muted-foreground mt-1">
                Qty {item.quantity} · {formatPrice(item.unit_price)}
              </p>
            </div>
            <p className="text-sm font-semibold">{formatPrice(item.total)}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 text-sm mb-8">
        <div>
          <h2 className="font-medium mb-2">Shipping</h2>
          <p>{order.full_name}</p>
          <p className="text-muted-foreground">{order.phone}</p>
          <p className="text-muted-foreground">
            {order.address_line1}, {order.city}
            {order.province ? `, ${order.province}` : ""}
          </p>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Discount</span>
              <span>-{formatPrice(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
          </div>
          <div className="flex justify-between font-semibold pt-2 border-t border-border">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      <Button variant="outline" asChild>
        <Link href="/account">Back to Account</Link>
      </Button>
    </div>
  );
}
