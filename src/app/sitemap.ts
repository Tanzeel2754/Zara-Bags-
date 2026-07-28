import type { MetadataRoute } from "next";
import { demoCategories, demoProducts } from "@/lib/demo-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const staticRoutes = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/wishlist",
    "/cart",
    "/policies/shipping",
    "/policies/returns",
    "/policies/privacy",
    "/policies/terms",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const products = demoProducts.map((p) => ({
    url: `${base}/product/${p.slug}`,
    lastModified: new Date(),
  }));

  const categories = demoCategories.map((c) => ({
    url: `${base}/shop/${c.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...products, ...categories];
}
