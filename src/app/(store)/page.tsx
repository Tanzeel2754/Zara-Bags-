import { HeroSlider } from "@/components/home/hero-slider";
import { CategoryGrid } from "@/components/home/category-grid";
import { ProductRail } from "@/components/home/product-rail";
import { Newsletter } from "@/components/home/newsletter";
import { Testimonials } from "@/components/home/testimonials";
import {
  getApprovedReviews,
  getBanners,
  getCategories,
  getProducts,
} from "@/lib/catalog";

export default async function HomePage() {
  const [banners, categories, trending, newest, reviews] = await Promise.all([
    getBanners(),
    getCategories(),
    getProducts({ trending: true }),
    getProducts({ newest: true }),
    getApprovedReviews(),
  ]);

  return (
    <>
      <HeroSlider banners={banners} />
      <CategoryGrid categories={categories} />
      <ProductRail
        title="Hot Products"
        subtitle="Pieces our customers can't stop carrying."
        products={trending.slice(0, 8)}
        href="/shop?sort=popularity"
      />
      <ProductRail
        title="New Launches"
        subtitle="New arrivals just dropped — explore the latest bags in fresh colors and styles."
        products={newest.slice(0, 8)}
        href="/shop?new=1"
      />
      <Testimonials reviews={reviews} />
      <Newsletter />
    </>
  );
}
