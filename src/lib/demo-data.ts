import type {
  Banner,
  Category,
  Coupon,
  Product,
  ProductImage,
  Review,
  SiteSettings,
} from "@/lib/types";

const img = (id: string, w = 800, h = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const demoSettings: SiteSettings = {
  id: "1",
  announcement: "Free shipping on orders over Rs. 5,000 · Nationwide delivery",
  announcement_active: true,
  store_name: "Zara Bags",
  store_email: "hello@bags.pk",
  store_phone: "+92 300 1234567",
  store_address: "Lahore, Pakistan",
  facebook_url: "https://facebook.com",
  instagram_url: "https://instagram.com",
  whatsapp_url: "https://wa.me/923001234567",
  shipping_info:
    "We ship nationwide within 3–5 business days. Free shipping on orders over Rs. 5,000. Standard shipping is Rs. 250.",
  return_policy:
    "Returns accepted within 7 days of delivery for unused items in original packaging. Contact support to initiate a return.",
};

export const demoCategories: Category[] = [
  {
    id: "c1",
    name: "Handbags",
    slug: "handbags",
    description: "Elegant handbags for everyday and occasion wear.",
    image_url: img("photo-1584917865442-de89df76afd3", 800, 1000),
    sort_order: 1,
    is_active: true,
  },
  {
    id: "c2",
    name: "Crossbody",
    slug: "crossbody",
    description: "Hands-free crossbody bags for on-the-go style.",
    image_url: img("photo-1590874103328-eac38a683ce7", 800, 1000),
    sort_order: 2,
    is_active: true,
  },
  {
    id: "c3",
    name: "Canvas",
    slug: "canvas",
    description: "Durable canvas bags with everyday versatility.",
    image_url: img("photo-1548036328-c9fa89d128fa", 800, 1000),
    sort_order: 3,
    is_active: true,
  },
  {
    id: "c4",
    name: "Tote",
    slug: "tote",
    description: "Spacious totes for work, travel, and weekends.",
    image_url: img("photo-1591561954557-26941169b49e", 800, 1000),
    sort_order: 4,
    is_active: true,
  },
  {
    id: "c5",
    name: "Shoulder",
    slug: "shoulder",
    description: "Classic shoulder bags with modern silhouettes.",
    image_url: img("photo-1566150905458-1bf1fc113f0d", 800, 1000),
    sort_order: 5,
    is_active: true,
  },
  {
    id: "c6",
    name: "Wallets",
    slug: "wallets",
    description: "Compact wallets and clutches.",
    image_url: img("photo-1627123424574-724758594e93", 800, 1000),
    sort_order: 6,
    is_active: true,
  },
];

function makeImages(
  productId: string,
  primary: string,
  hover: string
): ProductImage[] {
  return [
    {
      id: `${productId}-i1`,
      product_id: productId,
      url: img(primary),
      alt: "Primary",
      sort_order: 0,
      is_primary: true,
      is_hover: false,
    },
    {
      id: `${productId}-i2`,
      product_id: productId,
      url: img(hover),
      alt: "Hover",
      sort_order: 1,
      is_primary: false,
      is_hover: true,
    },
    {
      id: `${productId}-i3`,
      product_id: productId,
      url: img(primary, 900, 1100),
      alt: "Detail",
      sort_order: 2,
      is_primary: false,
      is_hover: false,
    },
  ];
}

const now = new Date().toISOString();

export const demoProducts: Product[] = [
  {
    id: "p1",
    name: "Oceya Handbag - Tan",
    slug: "oceya-handbag-tan",
    description:
      "The Oceya Handbag is designed to upgrade your everyday style. Beautiful shape, high-quality woven design, and a classic front lock add a touch of luxury to daily outfits.",
    features: "Front lock closure\nInner zip pocket\nAdjustable strap\nSoft lining",
    specifications: "Material: Woven fabric\nDimensions: 22 × 16 × 8 cm\nWeight: 380g",
    price: 2499,
    compare_at_price: 3999,
    stock: 24,
    category_id: "c1",
    color: "Tan",
    material: "Woven",
    status: "active",
    is_featured: true,
    is_trending: true,
    is_new: true,
    created_at: now,
    updated_at: now,
    images: makeImages("p1", "photo-1584917865442-de89df76afd3", "photo-1590874103328-eac38a683ce7"),
  },
  {
    id: "p2",
    name: "Oceya Handbag - Black",
    slug: "oceya-handbag-black",
    description:
      "A sleek black Oceya handbag for polished everyday looks. Compact yet spacious enough for essentials.",
    features: "Front lock closure\nInner zip pocket\nAdjustable strap",
    specifications: "Material: Woven fabric\nDimensions: 22 × 16 × 8 cm",
    price: 2499,
    compare_at_price: 3999,
    stock: 18,
    category_id: "c1",
    color: "Black",
    material: "Woven",
    status: "active",
    is_featured: true,
    is_trending: true,
    is_new: true,
    created_at: now,
    updated_at: now,
    images: makeImages("p2", "photo-1548036328-c9fa89d128fa", "photo-1566150905458-1bf1fc113f0d"),
  },
  {
    id: "p3",
    name: "Mini Pixie Crossbody",
    slug: "mini-pixie-crossbody",
    description:
      "Your perfect companion for days when you want to travel light. Compact crossbody with a soft silhouette.",
    features: "Adjustable crossbody strap\nMagnetic closure\nCard slots inside",
    specifications: "Material: Faux leather\nDimensions: 18 × 12 × 6 cm",
    price: 1999,
    compare_at_price: 2799,
    stock: 32,
    category_id: "c2",
    color: "Black",
    material: "Faux Leather",
    status: "active",
    is_featured: true,
    is_trending: true,
    is_new: false,
    created_at: now,
    updated_at: now,
    images: makeImages("p3", "photo-1590874103328-eac38a683ce7", "photo-1584917865442-de89df76afd3"),
  },
  {
    id: "p4",
    name: "Nubi Shoulder - Beige",
    slug: "nubi-shoulder-beige",
    description:
      "Korean-inspired aesthetic for everyday looks. Soft structure with a refined finish.",
    features: "Soft structured body\nDetachable strap\nInner pocket",
    specifications: "Material: Nylon blend\nDimensions: 24 × 18 × 9 cm",
    price: 2199,
    compare_at_price: 3499,
    stock: 15,
    category_id: "c5",
    color: "Beige",
    material: "Nylon",
    status: "active",
    is_featured: true,
    is_trending: true,
    is_new: false,
    created_at: now,
    updated_at: now,
    images: makeImages("p4", "photo-1566150905458-1bf1fc113f0d", "photo-1591561954557-26941169b49e"),
  },
  {
    id: "p5",
    name: "Clutch Empress",
    slug: "clutch-empress",
    description:
      "Add elegance to any outfit with this stylish canvas box clutch. Designed for casual and formal events.",
    features: "Box silhouette\nDetachable chain\nMagnetic flap",
    specifications: "Material: Canvas\nDimensions: 20 × 12 × 6 cm",
    price: 1499,
    compare_at_price: 2999,
    stock: 40,
    category_id: "c6",
    color: "Cream",
    material: "Canvas",
    status: "active",
    is_featured: false,
    is_trending: true,
    is_new: false,
    created_at: now,
    updated_at: now,
    images: makeImages("p5", "photo-1627123424574-724758594e93", "photo-1548036328-c9fa89d128fa"),
  },
  {
    id: "p6",
    name: "Desert Bloom Canvas Tote",
    slug: "desert-bloom-canvas-tote",
    description:
      "Spacious canvas tote with botanical-inspired print. Perfect for markets, campus, and weekends.",
    features: "Open top with snap\nInner pocket\nReinforced handles",
    specifications: "Material: Heavy canvas\nDimensions: 38 × 35 × 12 cm",
    price: 1799,
    compare_at_price: 2499,
    stock: 28,
    category_id: "c3",
    color: "Navy",
    material: "Canvas",
    status: "active",
    is_featured: false,
    is_trending: false,
    is_new: true,
    created_at: now,
    updated_at: now,
    images: makeImages("p6", "photo-1591561954557-26941169b49e", "photo-1548036328-c9fa89d128fa"),
  },
  {
    id: "p7",
    name: "Solenne Crossbody - Beige",
    slug: "solenne-crossbody-beige",
    description:
      "Refined crossbody with clean lines and soft hardware. Everyday elegance in a compact form.",
    features: "Adjustable strap\nZip top\nMultiple compartments",
    specifications: "Material: Faux leather\nDimensions: 21 × 14 × 7 cm",
    price: 2199,
    compare_at_price: 2999,
    stock: 12,
    category_id: "c2",
    color: "Beige",
    material: "Faux Leather",
    status: "active",
    is_featured: true,
    is_trending: false,
    is_new: true,
    created_at: now,
    updated_at: now,
    images: makeImages("p7", "photo-1590874103328-eac38a683ce7", "photo-1566150905458-1bf1fc113f0d"),
  },
  {
    id: "p8",
    name: "Metro Handbag - Olive",
    slug: "metro-handbag-olive",
    description:
      "Urban-ready handbag in olive. Structured enough for work, soft enough for weekends.",
    features: "Top handle + shoulder strap\nZip closure\nOrganizer pockets",
    specifications: "Material: Faux leather\nDimensions: 26 × 18 × 10 cm",
    price: 2299,
    compare_at_price: 3299,
    stock: 20,
    category_id: "c1",
    color: "Olive",
    material: "Faux Leather",
    status: "active",
    is_featured: false,
    is_trending: false,
    is_new: true,
    created_at: now,
    updated_at: now,
    images: makeImages("p8", "photo-1584917865442-de89df76afd3", "photo-1591561954557-26941169b49e"),
  },
  {
    id: "p9",
    name: "Artisan Flora Tote",
    slug: "artisan-flora-tote",
    description:
      "Statement canvas tote with floral artisan print. Roomy and lightweight.",
    features: "Printed canvas\nInner zip pocket\nLong handles",
    specifications: "Material: Canvas\nDimensions: 40 × 36 × 14 cm",
    price: 1999,
    compare_at_price: 2699,
    stock: 16,
    category_id: "c4",
    color: "Multi",
    material: "Canvas",
    status: "active",
    is_featured: false,
    is_trending: false,
    is_new: true,
    created_at: now,
    updated_at: now,
    images: makeImages("p9", "photo-1548036328-c9fa89d128fa", "photo-1591561954557-26941169b49e"),
  },
  {
    id: "p10",
    name: "Stella Knot Handbag",
    slug: "stella-knot-handbag",
    description:
      "Sculptural knot detail with a soft body. A modern classic for evenings and brunches.",
    features: "Knot accent\nMagnetic closure\nDetachable strap",
    specifications: "Material: Soft faux leather\nDimensions: 23 × 15 × 8 cm",
    price: 2199,
    compare_at_price: 3199,
    stock: 9,
    category_id: "c1",
    color: "Black",
    material: "Faux Leather",
    status: "active",
    is_featured: true,
    is_trending: true,
    is_new: false,
    created_at: now,
    updated_at: now,
    images: makeImages("p10", "photo-1566150905458-1bf1fc113f0d", "photo-1584917865442-de89df76afd3"),
  },
  {
    id: "p11",
    name: "Mini City Shoulder - Tea Pink",
    slug: "mini-city-tea-pink",
    description:
      "Sleek and modern shoulder bag designed for effortless style and versatility.",
    features: "Compact city size\nAdjustable strap\nZip pocket",
    specifications: "Material: Nylon\nDimensions: 20 × 14 × 7 cm",
    price: 2099,
    compare_at_price: 2999,
    stock: 22,
    category_id: "c5",
    color: "Tea Pink",
    material: "Nylon",
    status: "active",
    is_featured: true,
    is_trending: true,
    is_new: false,
    created_at: now,
    updated_at: now,
    images: makeImages("p11", "photo-1590874103328-eac38a683ce7", "photo-1627123424574-724758594e93"),
  },
  {
    id: "p12",
    name: "Eva Wallet",
    slug: "eva-wallet",
    description:
      "Slim wallet with room for cards and cash. Soft finish with secure zip.",
    features: "Card slots\nCash compartment\nZip closure",
    specifications: "Material: Faux leather\nDimensions: 19 × 10 × 2 cm",
    price: 999,
    compare_at_price: 1499,
    stock: 50,
    category_id: "c6",
    color: "Brown",
    material: "Faux Leather",
    status: "active",
    is_featured: false,
    is_trending: false,
    is_new: true,
    created_at: now,
    updated_at: now,
    images: makeImages("p12", "photo-1627123424574-724758594e93", "photo-1548036328-c9fa89d128fa"),
  },
].map((p) => ({
  ...p,
  category: demoCategories.find((c) => c.id === p.category_id) ?? null,
})) as Product[];

export const demoBanners: Banner[] = [
  {
    id: "b1",
    title: "Summer Collection",
    subtitle: "Light tones, soft structures — bags made for warmer days.",
    image_url: img("photo-1590874103328-eac38a683ce7", 1600, 900),
    cta_text: "Shop Now",
    cta_link: "/shop?sort=newest",
    sort_order: 0,
    is_active: true,
  },
  {
    id: "b2",
    title: "New Arrivals",
    subtitle: "Fresh drops in handbags, crossbody, and canvas.",
    image_url: img("photo-1584917865442-de89df76afd3", 1600, 900),
    cta_text: "Explore",
    cta_link: "/shop?new=1",
    sort_order: 1,
    is_active: true,
  },
  {
    id: "b3",
    title: "Canvas Edit",
    subtitle: "Everyday totes with artisan prints and durable build.",
    image_url: img("photo-1548036328-c9fa89d128fa", 1600, 900),
    cta_text: "Shop Canvas",
    cta_link: "/shop/canvas",
    sort_order: 2,
    is_active: true,
  },
];

export const demoCoupons: Coupon[] = [
  {
    id: "cp1",
    code: "BAGS10",
    discount_type: "percent",
    discount_value: 10,
    min_order_amount: 2000,
    max_uses: 1000,
    used_count: 0,
    is_active: true,
    expires_at: null,
  },
  {
    id: "cp2",
    code: "WELCOME500",
    discount_type: "fixed",
    discount_value: 500,
    min_order_amount: 3000,
    max_uses: 500,
    used_count: 0,
    is_active: true,
    expires_at: null,
  },
];

export const demoReviews: Review[] = [
  {
    id: "r1",
    product_id: "p1",
    user_id: "u1",
    rating: 5,
    title: "Absolutely love it",
    body: "Beautiful quality and the tan color matches everything. Shipping was fast.",
    is_approved: true,
    created_at: now,
    profile: {
      id: "u1",
      email: "aisha@example.com",
      full_name: "Aisha K.",
      phone: null,
      role: "customer",
      avatar_url: null,
      created_at: now,
    },
  },
  {
    id: "r2",
    product_id: "p3",
    user_id: "u2",
    rating: 5,
    title: "Perfect everyday bag",
    body: "Light, cute, and holds my phone and keys. Great for shopping trips.",
    is_approved: true,
    created_at: now,
    profile: {
      id: "u2",
      email: "sara@example.com",
      full_name: "Sara M.",
      phone: null,
      role: "customer",
      avatar_url: null,
      created_at: now,
    },
  },
  {
    id: "r3",
    product_id: "p6",
    user_id: "u3",
    rating: 4,
    title: "Spacious and stylish",
    body: "Used it as a weekend bag. Print is gorgeous. Wish there was a zip top.",
    is_approved: true,
    created_at: now,
    profile: {
      id: "u3",
      email: "hiba@example.com",
      full_name: "Hiba R.",
      phone: null,
      role: "customer",
      avatar_url: null,
      created_at: now,
    },
  },
];

export function getDemoProduct(slug: string) {
  return demoProducts.find((p) => p.slug === slug);
}

export function getDemoProducts(filters?: {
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
}) {
  let list = [...demoProducts];

  if (filters?.category) {
    const cat = demoCategories.find((c) => c.slug === filters.category);
    if (cat) list = list.filter((p) => p.category_id === cat.id);
  }
  if (filters?.color) {
    list = list.filter(
      (p) => p.color?.toLowerCase() === filters.color!.toLowerCase()
    );
  }
  if (filters?.material) {
    list = list.filter(
      (p) => p.material?.toLowerCase() === filters.material!.toLowerCase()
    );
  }
  if (filters?.minPrice != null) {
    list = list.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters?.maxPrice != null) {
    list = list.filter((p) => p.price <= filters.maxPrice!);
  }
  if (filters?.inStock) {
    list = list.filter((p) => p.stock > 0);
  }
  if (filters?.trending) {
    list = list.filter((p) => p.is_trending);
  }
  if (filters?.newest) {
    list = list.filter((p) => p.is_new);
  }
  if (filters?.featured) {
    list = list.filter((p) => p.is_featured);
  }
  if (filters?.sale) {
    list = list.filter(
      (p) => p.compare_at_price != null && p.compare_at_price > p.price
    );
  }
  if (filters?.q) {
    const q = filters.q.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.color?.toLowerCase().includes(q) ||
        p.category?.name.toLowerCase().includes(q)
    );
  }

  switch (filters?.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "popularity":
      list.sort((a, b) => Number(b.is_trending) - Number(a.is_trending));
      break;
    case "discount":
      list.sort((a, b) => {
        const da = a.compare_at_price ? a.compare_at_price - a.price : 0;
        const db = b.compare_at_price ? b.compare_at_price - b.price : 0;
        return db - da;
      });
      break;
    case "newest":
    default:
      list.sort(
        (a, b) =>
          Number(b.is_new) - Number(a.is_new) ||
          b.created_at.localeCompare(a.created_at)
      );
  }

  return list;
}
