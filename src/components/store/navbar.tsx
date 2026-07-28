"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/types";
import { SearchDialog } from "@/components/store/search-dialog";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?new=1", label: "New Arrivals" },
  { href: "/shop?sale=1", label: "Sale" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({
  storeName,
  categories,
}: {
  storeName: string;
  categories: Category[];
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const cartCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const openCart = useCartStore((s) => s.openCart);
  const wishCount = useWishlistStore((s) => s.items.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b border-transparent transition-all",
          scrolled && "border-border bg-background/95 backdrop-blur-md shadow-sm"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <button
            className="md:hidden p-2 -ml-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="shrink-0">
            <span className="flex items-center gap-2">
              <Image
                src="/logo.jpg"
                alt="Zara Bags logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover shadow-md ring-1 ring-black/10"
                priority
              />
              <span className="font-display text-3xl tracking-tight">{storeName}</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm">
            {links.map((link) =>
              link.label === "Shop" ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setShopOpen(true)}
                  onMouseLeave={() => setShopOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "hover:text-accent transition-colors",
                      pathname.startsWith("/shop") && "text-accent"
                    )}
                  >
                    Shop
                  </Link>
                  {shopOpen && (
                    <div className="absolute left-0 top-full pt-3">
                      <div className="min-w-[200px] border border-border bg-card p-3 shadow-lg">
                        {categories.map((c) => (
                          <Link
                            key={c.id}
                            href={`/shop/${c.slug}`}
                            className="block px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                          >
                            {c.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              className="p-2 hover:text-accent"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link href="/wishlist" className="relative p-2 hover:text-accent" aria-label="Wishlist">
              <Heart className="h-5 w-5" />
              {wishCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] text-accent-foreground">
                  {wishCount}
                </span>
              )}
            </Link>
            <button
              className="relative p-2 hover:text-accent"
              onClick={openCart}
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] text-accent-foreground">
                  {cartCount}
                </span>
              )}
            </button>
            <Link href="/account" className="p-2 hover:text-accent hidden sm:inline-flex" aria-label="Account">
              <User className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm bg-background p-6 shadow-xl">
            <div className="mb-8 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Image
                  src="/logo.jpg"
                  alt="Zara Bags logo"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover shadow-md ring-1 ring-black/10"
                />
                <span className="font-display text-2xl">{storeName}</span>
              </span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-4 text-base">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="py-1">
                  {l.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-border">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  Categories
                </p>
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/shop/${c.slug}`}
                    className="block py-2 text-muted-foreground"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
              <Link href="/account" className="pt-4">
                Account
              </Link>
            </nav>
          </div>
        </div>
      )}

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
