"use client";

import { useEffect, useMemo, useState } from "react";

type Order = {
  full_name: string;
  email: string;
  phone: string;
  city: string;
  created_at: string;
  total: number;
};

export default function AdminCustomersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem("bags-orders") || "[]"));
  }, []);

  const customers = useMemo(() => {
    const map = new Map<
      string,
      { name: string; email: string; phone: string; city: string; orders: number; spent: number }
    >();
    for (const o of orders) {
      const key = o.email || o.phone || o.full_name;
      const existing = map.get(key);
      if (existing) {
        existing.orders += 1;
        existing.spent += o.total;
      } else {
        map.set(key, {
          name: o.full_name,
          email: o.email || "—",
          phone: o.phone,
          city: o.city,
          orders: 1,
          spent: o.total,
        });
      }
    }
    return [...map.values()];
  }, [orders]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Customers</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Derived from placed orders
        </p>
      </div>

      {customers.length === 0 ? (
        <p className="text-sm text-muted-foreground border border-dashed border-border p-10 text-center">
          No customers yet.
        </p>
      ) : (
        <div className="border border-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Contact</th>
                <th className="p-3">City</th>
                <th className="p-3">Orders</th>
                <th className="p-3 text-right">Spent</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c, i) => (
                <tr key={i} className="border-t border-border">
                  <td className="p-3 font-medium">{c.name}</td>
                  <td className="p-3">
                    <div>{c.email}</div>
                    <div className="text-xs text-muted-foreground">{c.phone}</div>
                  </td>
                  <td className="p-3">{c.city}</td>
                  <td className="p-3">{c.orders}</td>
                  <td className="p-3 text-right">
                    Rs. {c.spent.toLocaleString("en-PK")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
