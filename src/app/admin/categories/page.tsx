"use client";

import { useState } from "react";
import { toast } from "sonner";
import { demoCategories } from "@/lib/demo-data";
import type { Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { slugify } from "@/lib/utils";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(demoCategories);
  const [name, setName] = useState("");

  function addCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const cat: Category = {
      id: `c-${Date.now()}`,
      name: name.trim(),
      slug: slugify(name),
      description: null,
      image_url: null,
      sort_order: categories.length + 1,
      is_active: true,
    };
    setCategories([...categories, cat]);
    setName("");
    toast.success("Category added");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Categories</h1>
        <p className="text-sm text-muted-foreground mt-1">Organize your catalog</p>
      </div>

      <form onSubmit={addCategory} className="flex gap-3 max-w-md">
        <div className="flex-1">
          <Label className="sr-only">Name</Label>
          <Input
            placeholder="New category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <Button type="submit">Add</Button>
      </form>

      <ul className="border border-border divide-y divide-border">
        {categories.map((c) => (
          <li key={c.id} className="flex items-center justify-between p-4 text-sm">
            <div>
              <p className="font-medium">{c.name}</p>
              <p className="text-xs text-muted-foreground">/{c.slug}</p>
            </div>
            <span className="text-xs text-muted-foreground">
              {c.is_active ? "Active" : "Hidden"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
