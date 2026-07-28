"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import type { Category } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function ShopFilters({
  categories,
  colors,
  materials,
  activeCategory,
}: {
  categories: Category[];
  colors: string[];
  materials: string[];
  activeCategory?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function update(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") params.delete(key);
    else params.set(key, value);
    const base = activeCategory ? `/shop/${activeCategory}` : "/shop";
    const qs = params.toString();
    router.push(qs ? `${pathname.includes("/shop/") ? pathname : base}?${qs}` : pathname);
  }

  function toggleBool(key: string, checked: boolean) {
    const params = new URLSearchParams(searchParams.toString());
    if (checked) params.set(key, "1");
    else params.delete(key);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  function clearAll() {
    router.push(activeCategory ? `/shop/${activeCategory}` : "/shop");
  }

  return (
    <aside className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">Filters</h2>
        <Button variant="ghost" size="sm" onClick={clearAll}>
          Clear
        </Button>
      </div>

      <div>
        <Label className="mb-3 block text-xs uppercase tracking-wider text-muted-foreground">
          Sort
        </Label>
        <Select
          value={searchParams.get("sort") || "newest"}
          onValueChange={(v) => update("sort", v)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="popularity">Popularity</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="discount">Discount</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {!activeCategory && (
        <div>
          <Label className="mb-3 block text-xs uppercase tracking-wider text-muted-foreground">
            Category
          </Label>
          <ul className="space-y-2">
            {categories.map((c) => (
              <li key={c.id}>
                <button
                  className="text-sm text-muted-foreground hover:text-foreground"
                  onClick={() => router.push(`/shop/${c.slug}`)}
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <Label className="mb-3 block text-xs uppercase tracking-wider text-muted-foreground">
          Colour
        </Label>
        <ul className="space-y-2">
          {colors.map((color) => (
            <li key={color} className="flex items-center gap-2">
              <Checkbox
                id={`color-${color}`}
                checked={searchParams.get("color") === color}
                onCheckedChange={(checked) =>
                  update("color", checked ? color : null)
                }
              />
              <label htmlFor={`color-${color}`} className="text-sm cursor-pointer">
                {color}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <Label className="mb-3 block text-xs uppercase tracking-wider text-muted-foreground">
          Material
        </Label>
        <ul className="space-y-2">
          {materials.map((m) => (
            <li key={m} className="flex items-center gap-2">
              <Checkbox
                id={`mat-${m}`}
                checked={searchParams.get("material") === m}
                onCheckedChange={(checked) =>
                  update("material", checked ? m : null)
                }
              />
              <label htmlFor={`mat-${m}`} className="text-sm cursor-pointer">
                {m}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Checkbox
            id="instock"
            checked={searchParams.get("inStock") === "1"}
            onCheckedChange={(c) => toggleBool("inStock", !!c)}
          />
          <label htmlFor="instock" className="text-sm">
            In stock only
          </label>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox
            id="sale"
            checked={searchParams.get("sale") === "1"}
            onCheckedChange={(c) => toggleBool("sale", !!c)}
          />
          <label htmlFor="sale" className="text-sm">
            On sale
          </label>
        </div>
      </div>
    </aside>
  );
}
