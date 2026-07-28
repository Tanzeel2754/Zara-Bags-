"use client";

import { useState } from "react";
import { toast } from "sonner";
import { demoCoupons } from "@/lib/demo-data";
import type { Coupon } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/utils";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(demoCoupons);
  const [form, setForm] = useState({
    code: "",
    discount_type: "percent" as "percent" | "fixed",
    discount_value: "",
    min_order_amount: "",
  });

  function addCoupon(e: React.FormEvent) {
    e.preventDefault();
    const coupon: Coupon = {
      id: `cp-${Date.now()}`,
      code: form.code.toUpperCase(),
      discount_type: form.discount_type,
      discount_value: Number(form.discount_value),
      min_order_amount: form.min_order_amount
        ? Number(form.min_order_amount)
        : null,
      max_uses: null,
      used_count: 0,
      is_active: true,
      expires_at: null,
    };
    setCoupons([coupon, ...coupons]);
    setForm({
      code: "",
      discount_type: "percent",
      discount_value: "",
      min_order_amount: "",
    });
    toast.success("Coupon created");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Coupons</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Discount codes for checkout
        </p>
      </div>

      <form
        onSubmit={addCoupon}
        className="grid gap-3 sm:grid-cols-4 border border-border p-4 bg-card/50"
      >
        <div>
          <Label>Code</Label>
          <Input
            required
            className="mt-1"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
          />
        </div>
        <div>
          <Label>Type</Label>
          <select
            className="mt-1 flex h-11 w-full border border-border bg-background px-3 text-sm"
            value={form.discount_type}
            onChange={(e) =>
              setForm({
                ...form,
                discount_type: e.target.value as "percent" | "fixed",
              })
            }
          >
            <option value="percent">Percent</option>
            <option value="fixed">Fixed</option>
          </select>
        </div>
        <div>
          <Label>Value</Label>
          <Input
            required
            type="number"
            className="mt-1"
            value={form.discount_value}
            onChange={(e) =>
              setForm({ ...form, discount_value: e.target.value })
            }
          />
        </div>
        <div className="flex items-end">
          <Button type="submit" className="w-full">
            Create
          </Button>
        </div>
      </form>

      <div className="border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="p-3">Code</th>
              <th className="p-3">Discount</th>
              <th className="p-3">Min order</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c.id} className="border-t border-border">
                <td className="p-3 font-medium">{c.code}</td>
                <td className="p-3">
                  {c.discount_type === "percent"
                    ? `${c.discount_value}%`
                    : formatPrice(c.discount_value)}
                </td>
                <td className="p-3">
                  {c.min_order_amount ? formatPrice(c.min_order_amount) : "—"}
                </td>
                <td className="p-3">{c.is_active ? "Active" : "Off"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
