"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { demoProducts } from "@/lib/demo-data";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type LocalOrder = {
  order_number: string;
  total: number;
  status: string;
  payment_status: string;
  full_name: string;
  created_at: string;
};

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<LocalOrder[]>([]);

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem("bags-orders") || "[]"));
  }, []);

  const revenue = orders.reduce((s, o) => s + (o.total || 0), 0);
  const pendingPayments = orders.filter((o) => o.payment_status === "pending").length;
  const lowStock = demoProducts.filter((p) => p.stock < 15).length;

  const stats = [
    { label: "Orders", value: String(orders.length) },
    { label: "Revenue", value: formatPrice(revenue) },
    { label: "Pending payments", value: String(pendingPayments) },
    { label: "Low stock SKUs", value: String(lowStock) },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Overview of store performance
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/products">Add Product</Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border border-border bg-card/70 p-5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              {s.label}
            </p>
            <p className="mt-2 font-display text-3xl">{s.value}</p>
          </div>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm text-accent hover:underline">
            View all
          </Link>
        </div>
        {orders.length === 0 ? (
          <p className="text-sm text-muted-foreground border border-dashed border-border p-8 text-center">
            No orders yet. Place a test order from checkout.
          </p>
        ) : (
          <div className="border border-border overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/60 text-left">
                <tr>
                  <th className="p-3 font-medium">Order</th>
                  <th className="p-3 font-medium">Customer</th>
                  <th className="p-3 font-medium">Status</th>
                  <th className="p-3 font-medium">Payment</th>
                  <th className="p-3 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 8).map((o) => (
                  <tr key={o.order_number} className="border-t border-border">
                    <td className="p-3">
                      <Link
                        href="/admin/orders"
                        className="hover:text-accent font-medium"
                      >
                        #{o.order_number}
                      </Link>
                    </td>
                    <td className="p-3">{o.full_name}</td>
                    <td className="p-3 capitalize">{o.status}</td>
                    <td className="p-3 capitalize">{o.payment_status}</td>
                    <td className="p-3 text-right">{formatPrice(o.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
