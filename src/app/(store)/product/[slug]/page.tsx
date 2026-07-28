import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getRelatedProducts,
  getSettings,
} from "@/lib/catalog";
import { ProductDetails } from "@/components/store/product-details";
import { ProductRail } from "@/components/home/product-rail";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description?.slice(0, 160),
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [related, settings] = await Promise.all([
    getRelatedProducts(product),
    getSettings(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
      <ProductDetails
        product={product}
        shippingInfo={settings.shipping_info}
        returnPolicy={settings.return_policy}
      />
      <div className="mt-8">
        <ProductRail title="You may also like" products={related} />
      </div>
    </div>
  );
}
