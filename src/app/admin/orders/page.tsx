"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Order = {
  order_number: string;
  full_name: string;
  phone: string;
  city: string;
  total: number;
  status: string;
  payment_method: string;
  payment_status: string;
  payment_reference?: string;
  created_at: string;
  items: { product_name: string; quantity: number }[];
};

const statuses = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const paymentStatuses = ["pending", "verified", "failed", "refunded"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  function load() {
    setOrders(JSON.parse(localStorage.getItem("bags-orders") || "[]"));
  }

  useEffect(() => {
    load();
  }, []);

  function updateOrder(orderNumber: string, patch: Partial<Order>) {
    const next = orders.map((o) =>
      o.order_number === orderNumber ? { ...o, ...patch } : o
    );
    setOrders(next);
    localStorage.setItem("bags-orders", JSON.stringify(next));
    toast.success("Order updated");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Orders</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Update fulfillment status and verify manual payments
        </p>
      </div>

      {orders.length === 0 ? (
        <p className="text-sm text-muted-foreground border border-dashed border-border p-10 text-center">
          No orders yet.
        </p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <article key={o.order_number} className="border border-border bg-card/60 p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-medium">#{o.order_number}</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {o.full_name} · {o.phone} · {o.city}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(o.created_at).toLocaleString()} ·{" "}
                    {o.payment_method.replace("_", " ")}
                    {o.payment_reference ? ` · Ref: ${o.payment_reference}` : ""}
                  </p>
                  <ul className="mt-2 text-sm text-muted-foreground">
                    {o.items?.map((item, i) => (
                      <li key={i}>
                        {item.quantity}× {item.product_name}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="font-semibold">{formatPrice(o.total)}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-3 items-end">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Order status</p>
                  <Select
                    value={o.status}
                    onValueChange={(v) => updateOrder(o.order_number, { status: v })}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Payment</p>
                  <Select
                    value={o.payment_status}
                    onValueChange={(v) =>
                      updateOrder(o.order_number, { payment_status: v })
                    }
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentStatuses.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {o.payment_status !== "verified" && o.payment_method !== "cod" && (
                  <Button
                    size="sm"
                    onClick={() =>
                      updateOrder(o.order_number, {
                        payment_status: "verified",
                        status: o.status === "pending" ? "confirmed" : o.status,
                      })
                    }
                  >
                    Verify Payment
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
