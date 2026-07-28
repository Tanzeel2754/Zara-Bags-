"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import type { PaymentMethod } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { demoCoupons } from "@/lib/demo-data";

const paymentMethods: { id: PaymentMethod; label: string; hint: string }[] = [
  { id: "cod", label: "Cash on Delivery", hint: "Pay when your order arrives." },
  {
    id: "bank_transfer",
    label: "Bank Transfer",
    hint: "Transfer to our account — admin will verify payment.",
  },
  {
    id: "easypaisa",
    label: "EasyPaisa",
    hint: "Send to our EasyPaisa number and share the reference.",
  },
  {
    id: "jazzcash",
    label: "JazzCash",
    hint: "Send to our JazzCash number and share the reference.",
  },
];

const SHIPPING_FLAT = 250;
const FREE_SHIPPING_MIN = 5000;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();
  const cartTotal = subtotal();
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    city: "",
    province: "",
    postal_code: "",
    notes: "",
    payment_reference: "",
  });

  const discount = useMemo(() => {
    if (!appliedCoupon) return 0;
    const coupon = demoCoupons.find((c) => c.code === appliedCoupon);
    if (!coupon) return 0;
    if (coupon.min_order_amount && cartTotal < coupon.min_order_amount) return 0;
    if (coupon.discount_type === "percent") {
      return Math.round((cartTotal * coupon.discount_value) / 100);
    }
    return coupon.discount_value;
  }, [appliedCoupon, cartTotal]);

  const shipping = cartTotal - discount >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FLAT;
  const total = Math.max(0, cartTotal - discount + shipping);

  function applyCoupon() {
    const code = couponCode.trim().toUpperCase();
    const coupon = demoCoupons.find((c) => c.code === code && c.is_active);
    if (!coupon) {
      toast.error("Invalid coupon code");
      return;
    }
    if (coupon.min_order_amount && cartTotal < coupon.min_order_amount) {
      toast.error(`Minimum order ${formatPrice(coupon.min_order_amount)}`);
      return;
    }
    setAppliedCoupon(code);
    toast.success("Coupon applied");
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!items.length) {
      toast.error("Your cart is empty");
      return;
    }
    if (!form.full_name || !form.phone || !form.address_line1 || !form.city) {
      toast.error("Please fill required fields");
      return;
    }
    setLoading(true);

    const orderNumber = `BG${Date.now().toString().slice(-8)}`;
    const order = {
      id: crypto.randomUUID(),
      order_number: orderNumber,
      ...form,
      subtotal: cartTotal,
      discount,
      shipping,
      total,
      coupon_code: appliedCoupon,
      payment_method: paymentMethod,
      payment_status: paymentMethod === "cod" ? "pending" : "pending",
      status: "pending",
      created_at: new Date().toISOString(),
      items: items.map((i) => ({
        product_id: i.productId,
        product_name: i.product.name,
        product_slug: i.product.slug,
        product_image:
          i.product.images?.find((im) => im.is_primary)?.url ??
          i.product.images?.[0]?.url ??
          null,
        unit_price: i.product.price,
        quantity: i.quantity,
        total: i.product.price * i.quantity,
      })),
    };

    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
    } catch {
      // local fallback below
    }

    const existing = JSON.parse(localStorage.getItem("bags-orders") || "[]");
    localStorage.setItem("bags-orders", JSON.stringify([order, ...existing]));
    clearCart();
    toast.success("Order placed successfully");
    router.push(`/account/orders/${order.order_number}`);
    setLoading(false);
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl mb-4">Checkout</h1>
        <p className="text-muted-foreground mb-6">Your cart is empty.</p>
        <Button asChild>
          <Link href="/shop">Shop Now</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <h1 className="font-display text-4xl tracking-tight mb-8">Checkout</h1>
      <form onSubmit={placeOrder} className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="font-display text-2xl">Shipping Address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="full_name">Full Name *</Label>
                <Input
                  id="full_name"
                  required
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone *</Label>
                <Input
                  id="phone"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address">Address *</Label>
                <Input
                  id="address"
                  required
                  value={form.address_line1}
                  onChange={(e) =>
                    setForm({ ...form, address_line1: e.target.value })
                  }
                  className="mt-1.5"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address2">Apartment, suite, etc.</Label>
                <Input
                  id="address2"
                  value={form.address_line2}
                  onChange={(e) =>
                    setForm({ ...form, address_line2: e.target.value })
                  }
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="province">Province</Label>
                <Input
                  id="province"
                  value={form.province}
                  onChange={(e) => setForm({ ...form, province: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="postal">Postal Code</Label>
                <Input
                  id="postal"
                  value={form.postal_code}
                  onChange={(e) =>
                    setForm({ ...form, postal_code: e.target.value })
                  }
                  className="mt-1.5"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="notes">Order Notes</Label>
                <Textarea
                  id="notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="mt-1.5"
                />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl">Payment</h2>
            <div className="space-y-3">
              {paymentMethods.map((m) => (
                <label
                  key={m.id}
                  className={`flex cursor-pointer gap-3 border p-4 ${
                    paymentMethod === m.id ? "border-foreground bg-card" : "border-border"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === m.id}
                    onChange={() => setPaymentMethod(m.id)}
                    className="mt-1"
                  />
                  <div>
                    <p className="font-medium text-sm">{m.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{m.hint}</p>
                  </div>
                </label>
              ))}
            </div>
            {paymentMethod !== "cod" && (
              <div>
                <Label htmlFor="ref">Payment Reference / Transaction ID</Label>
                <Input
                  id="ref"
                  placeholder="Optional — add after transferring"
                  value={form.payment_reference}
                  onChange={(e) =>
                    setForm({ ...form, payment_reference: e.target.value })
                  }
                  className="mt-1.5"
                />
              </div>
            )}
          </section>
        </div>

        <aside className="border border-border bg-card/50 p-6 h-fit space-y-5">
          <h2 className="font-display text-2xl">Order Summary</h2>
          <ul className="space-y-3 max-h-64 overflow-y-auto">
            {items.map((item) => {
              const img =
                item.product.images?.find((i) => i.is_primary) ??
                item.product.images?.[0];
              return (
                <li key={item.productId} className="flex gap-3 text-sm">
                  <div className="relative h-14 w-12 shrink-0 bg-muted overflow-hidden">
                    {img && (
                      <Image src={img.url} alt="" fill className="object-cover" sizes="48px" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="line-clamp-2">{item.product.name}</p>
                    <p className="text-muted-foreground">Qty {item.quantity}</p>
                  </div>
                  <p>{formatPrice(item.product.price * item.quantity)}</p>
                </li>
              );
            })}
          </ul>

          <div className="flex gap-2">
            <Input
              placeholder="Coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
            />
            <Button type="button" variant="outline" onClick={applyCoupon}>
              Apply
            </Button>
          </div>

          <div className="space-y-2 text-sm border-t border-border pt-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-accent">
                <span>Discount ({appliedCoupon})</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between font-semibold text-base pt-2">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Placing order..." : "Place Order"}
          </Button>
        </aside>
      </form>
    </div>
  );
}
