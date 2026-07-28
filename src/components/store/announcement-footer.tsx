import Link from "next/link";

export function AnnouncementBar({ text }: { text: string | null }) {
  if (!text) return null;
  return (
    <div className="bg-foreground text-background text-center text-xs tracking-wide py-2.5 px-4">
      {text}
    </div>
  );
}

export function StoreFooter({
  settings,
}: {
  settings: {
    store_name: string;
    store_email: string | null;
    store_phone: string | null;
    store_address: string | null;
    facebook_url: string | null;
    instagram_url: string | null;
    whatsapp_url: string | null;
  };
}) {
  return (
    <footer className="mt-auto border-t border-border bg-[#efe8df]">
      <div className="mx-auto max-w-7xl px-4 py-16 grid gap-10 md:grid-cols-4">
        <div>
          <p className="font-display text-3xl tracking-tight">{settings.store_name}</p>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Premium women&apos;s bags designed for everyday elegance — handbags,
            crossbody, canvas, tote, and more.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] mb-4">Shop</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/shop" className="hover:text-foreground">All Products</Link></li>
            <li><Link href="/shop?new=1" className="hover:text-foreground">New Arrivals</Link></li>
            <li><Link href="/shop?sale=1" className="hover:text-foreground">Sale</Link></li>
            <li><Link href="/shop/handbags" className="hover:text-foreground">Handbags</Link></li>
            <li><Link href="/shop/crossbody" className="hover:text-foreground">Crossbody</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] mb-4">Support</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
            <li><Link href="/policies/shipping" className="hover:text-foreground">Shipping</Link></li>
            <li><Link href="/policies/returns" className="hover:text-foreground">Returns</Link></li>
            <li><Link href="/policies/privacy" className="hover:text-foreground">Privacy</Link></li>
            <li><Link href="/policies/terms" className="hover:text-foreground">Terms</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] mb-4">Contact</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {settings.store_email && <li>{settings.store_email}</li>}
            {settings.store_phone && <li>{settings.store_phone}</li>}
            {settings.store_address && <li>{settings.store_address}</li>}
          </ul>
          <div className="mt-4 flex gap-4 text-sm">
            {settings.instagram_url && (
              <a href={settings.instagram_url} className="hover:text-accent" target="_blank" rel="noreferrer">
                Instagram
              </a>
            )}
            {settings.facebook_url && (
              <a href={settings.facebook_url} className="hover:text-accent" target="_blank" rel="noreferrer">
                Facebook
              </a>
            )}
            {settings.whatsapp_url && (
              <a href={settings.whatsapp_url} className="hover:text-accent" target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {settings.store_name}. All rights reserved.
      </div>
    </footer>
  );
}
