"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { demoProducts } from "@/lib/demo-data";
import type { Product } from "@/lib/types";
import { formatPrice, slugify } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const STORAGE_KEY = "bags-admin-products";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState({
    name: "",
    price: "",
    compare_at_price: "",
    stock: "",
    color: "",
    material: "",
    description: "",
    image_url: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setProducts(JSON.parse(saved));
    else setProducts(demoProducts);
  }, []);

  function persist(next: Product[]) {
    setProducts(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function openCreate() {
    setEditing(null);
    setForm({
      name: "",
      price: "",
      compare_at_price: "",
      stock: "10",
      color: "",
      material: "",
      description: "",
      image_url: "",
    });
    setOpen(true);
  }

  function openEdit(p: Product) {
    setEditing(p);
    setForm({
      name: p.name,
      price: String(p.price),
      compare_at_price: p.compare_at_price ? String(p.compare_at_price) : "",
      stock: String(p.stock),
      color: p.color || "",
      material: p.material || "",
      description: p.description || "",
      image_url: p.images?.[0]?.url || "",
    });
    setOpen(true);
  }

  function saveProduct(e: React.FormEvent) {
    e.preventDefault();
    const now = new Date().toISOString();
    const imageUrl =
      form.image_url ||
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&h=1000&q=80";

    if (editing) {
      const next = products.map((p) =>
        p.id === editing.id
          ? {
              ...p,
              name: form.name,
              slug: slugify(form.name),
              price: Number(form.price),
              compare_at_price: form.compare_at_price
                ? Number(form.compare_at_price)
                : null,
              stock: Number(form.stock),
              color: form.color || null,
              material: form.material || null,
              description: form.description,
              updated_at: now,
              images: [
                {
                  id: `${p.id}-i1`,
                  product_id: p.id,
                  url: imageUrl,
                  alt: form.name,
                  sort_order: 0,
                  is_primary: true,
                  is_hover: false,
                },
                ...(p.images?.slice(1) || []),
              ],
            }
          : p
      );
      persist(next);
      toast.success("Product updated");
    } else {
      const id = `p-${Date.now()}`;
      const product: Product = {
        id,
        name: form.name,
        slug: slugify(form.name),
        description: form.description,
        features: null,
        specifications: null,
        price: Number(form.price),
        compare_at_price: form.compare_at_price
          ? Number(form.compare_at_price)
          : null,
        stock: Number(form.stock),
        category_id: "c1",
        color: form.color || null,
        material: form.material || null,
        status: "active",
        is_featured: false,
        is_trending: false,
        is_new: true,
        created_at: now,
        updated_at: now,
        images: [
          {
            id: `${id}-i1`,
            product_id: id,
            url: imageUrl,
            alt: form.name,
            sort_order: 0,
            is_primary: true,
            is_hover: false,
          },
        ],
      };
      persist([product, ...products]);
      toast.success("Product created");
    }
    setOpen(false);
  }

  function removeProduct(id: string) {
    persist(products.filter((p) => p.id !== id));
    toast.success("Product removed");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl tracking-tight">Products</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage catalog, pricing, and inventory
          </p>
        </div>
        <Button onClick={openCreate}>Add Product</Button>
      </div>

      <div className="border border-border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const img = p.images?.[0];
              return (
                <tr key={p.id} className="border-t border-border">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-10 bg-muted overflow-hidden shrink-0">
                        {img && (
                          <Image
                            src={img.url}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3">{formatPrice(p.price)}</td>
                  <td className="p-3">
                    <span className={p.stock < 15 ? "text-accent font-medium" : ""}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="p-3 capitalize">{p.status}</td>
                  <td className="p-3 text-right space-x-2">
                    <Button size="sm" variant="outline" onClick={() => openEdit(p)}>
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeProduct(p.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Product" : "Add Product"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={saveProduct} className="space-y-3">
            <div>
              <Label>Name</Label>
              <Input
                required
                className="mt-1"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Price</Label>
                <Input
                  required
                  type="number"
                  className="mt-1"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>
              <div>
                <Label>Compare at</Label>
                <Input
                  type="number"
                  className="mt-1"
                  value={form.compare_at_price}
                  onChange={(e) =>
                    setForm({ ...form, compare_at_price: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label>Stock</Label>
                <Input
                  type="number"
                  className="mt-1"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                />
              </div>
              <div>
                <Label>Colour</Label>
                <Input
                  className="mt-1"
                  value={form.color}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                />
              </div>
              <div>
                <Label>Material</Label>
                <Input
                  className="mt-1"
                  value={form.material}
                  onChange={(e) => setForm({ ...form, material: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label>Image URL</Label>
              <Input
                className="mt-1"
                placeholder="https://..."
                value={form.image_url}
                onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              />
              <p className="text-xs text-muted-foreground mt-1">
                With Supabase, upload to the product-images storage bucket.
              </p>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                className="mt-1"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>
            <Button type="submit" className="w-full">
              Save Product
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
