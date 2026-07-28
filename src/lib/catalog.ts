import { isSupabaseConfigured } from "@/lib/supabase/client";
import {
  demoBanners,
  demoCategories,
  demoCoupons,
  demoProducts,
  demoReviews,
  demoSettings,
  getDemoProduct,
  getDemoProducts,
} from "@/lib/demo-data";
import type {
  Banner,
  Category,
  Coupon,
  Product,
  Review,
  SiteSettings,
} from "@/lib/types";

export type ProductFilters = {
  category?: string;
  color?: string;
  material?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort?: string;
  q?: string;
  trending?: boolean;
  newest?: boolean;
  featured?: boolean;
  sale?: boolean;
};

async function trySupabase<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!isSupabaseConfigured()) return fallback;
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

export async function getSettings(): Promise<SiteSettings> {
  return trySupabase(async () => {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data } = await supabase.from("site_settings").select("*").limit(1).single();
    return (data as SiteSettings) ?? demoSettings;
  }, demoSettings);
}

export async function getCategories(): Promise<Category[]> {
  return trySupabase(async () => {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data } = await supabase
      .from("categories")
      .select("*")
      .eq("is_active", true)
      .order("sort_order");
    return (data as Category[])?.length ? (data as Category[]) : demoCategories;
  }, demoCategories);
}

export async function getBanners(): Promise<Banner[]> {
  return trySupabase(async () => {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data } = await supabase
      .from("banners")
      .select("*")
      .eq("is_active", true)
      .order("sort_order");
    return (data as Banner[])?.length ? (data as Banner[]) : demoBanners;
  }, demoBanners);
}

export async function getProducts(filters?: ProductFilters): Promise<Product[]> {
  return trySupabase(async () => {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    let query = supabase
      .from("products")
      .select("*, category:categories(*), images:product_images(*)")
      .eq("status", "active");

    if (filters?.category) {
      const { data: cat } = await supabase
        .from("categories")
        .select("id")
        .eq("slug", filters.category)
        .single();
      if (cat) query = query.eq("category_id", cat.id);
    }
    if (filters?.color) query = query.ilike("color", filters.color);
    if (filters?.material) query = query.ilike("material", filters.material);
    if (filters?.minPrice != null) query = query.gte("price", filters.minPrice);
    if (filters?.maxPrice != null) query = query.lte("price", filters.maxPrice);
    if (filters?.inStock) query = query.gt("stock", 0);
    if (filters?.trending) query = query.eq("is_trending", true);
    if (filters?.newest) query = query.eq("is_new", true);
    if (filters?.featured) query = query.eq("is_featured", true);
    if (filters?.q) query = query.or(`name.ilike.%${filters.q}%,description.ilike.%${filters.q}%`);

    switch (filters?.sort) {
      case "price-asc":
        query = query.order("price", { ascending: true });
        break;
      case "price-desc":
        query = query.order("price", { ascending: false });
        break;
      case "popularity":
        query = query.order("is_trending", { ascending: false });
        break;
      default:
        query = query.order("created_at", { ascending: false });
    }

    const { data } = await query;
    if (!data?.length) return getDemoProducts(filters);
    let products = data as Product[];
    if (filters?.sale) {
      products = products.filter(
        (p) => p.compare_at_price != null && p.compare_at_price > p.price
      );
    }
    return products.map((p) => ({
      ...p,
      images: [...(p.images ?? [])].sort((a, b) => a.sort_order - b.sort_order),
    }));
  }, getDemoProducts(filters));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return trySupabase(async () => {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data } = await supabase
      .from("products")
      .select("*, category:categories(*), images:product_images(*)")
      .eq("slug", slug)
      .eq("status", "active")
      .single();
    if (!data) return getDemoProduct(slug) ?? null;
    const product = data as Product;
    return {
      ...product,
      images: [...(product.images ?? [])].sort((a, b) => a.sort_order - b.sort_order),
    };
  }, getDemoProduct(slug) ?? null);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const all = await getProducts({ category: product.category?.slug });
  return all.filter((p) => p.id !== product.id).slice(0, limit);
}

export async function searchSuggestions(q: string) {
  if (!q.trim()) return { products: [] as Product[], categories: [] as Category[] };
  const products = (await getProducts({ q, sort: "popularity" })).slice(0, 6);
  const categories = (await getCategories()).filter((c) =>
    c.name.toLowerCase().includes(q.toLowerCase())
  );
  return { products, categories };
}

export async function getCoupon(code: string): Promise<Coupon | null> {
  const upper = code.toUpperCase();
  return trySupabase(async () => {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data } = await supabase
      .from("coupons")
      .select("*")
      .eq("code", upper)
      .eq("is_active", true)
      .single();
    return (data as Coupon) ?? demoCoupons.find((c) => c.code === upper) ?? null;
  }, demoCoupons.find((c) => c.code === upper) ?? null);
}

export async function getApprovedReviews(productId?: string): Promise<Review[]> {
  if (productId) {
    return demoReviews.filter((r) => r.product_id === productId && r.is_approved);
  }
  return demoReviews.filter((r) => r.is_approved);
}

export function getFilterOptions(products: Product[] = demoProducts) {
  const colors = [...new Set(products.map((p) => p.color).filter(Boolean))] as string[];
  const materials = [
    ...new Set(products.map((p) => p.material).filter(Boolean)),
  ] as string[];
  const prices = products.map((p) => p.price);
  return {
    colors,
    materials,
    minPrice: Math.min(...prices, 0),
    maxPrice: Math.max(...prices, 5000),
  };
}

export { demoProducts, demoCategories, demoCoupons };
