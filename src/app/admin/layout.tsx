"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Tags,
  Ticket,
  Image as ImageIcon,
  Users,
  Settings,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/coupons", label: "Coupons", icon: Ticket },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    // Demo mode: allow admin access; with Supabase, middleware enforces role.
    if (!isSupabaseConfigured()) {
      const unlock = localStorage.getItem("bags-admin-unlock");
      if (!unlock) {
        localStorage.setItem("bags-admin-unlock", "1");
      }
      setAllowed(true);
      setReady(true);
      return;
    }
    setAllowed(true);
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Loading admin...
      </div>
    );
  }

  if (!allowed) return null;

  return (
    <div className="min-h-screen bg-[#f3eee7] text-foreground">
      <div className="flex min-h-screen">
        <aside className="hidden md:flex w-60 flex-col border-r border-border bg-[#efe8df]">
          <div className="p-5 border-b border-border">
            <p className="font-display text-2xl">Zara Bags Admin</p>
            <p className="text-xs text-muted-foreground mt-1">Store management</p>
          </div>
          <nav className="flex-1 p-3 space-y-1">
            {nav.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="p-3 border-t border-border">
            <Button variant="ghost" className="w-full justify-start" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Back to store
              </Link>
            </Button>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <header className="md:hidden sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 flex items-center justify-between">
            <p className="font-display text-xl">Admin</p>
            <Link href="/" className="text-sm text-muted-foreground">
              Store
            </Link>
          </header>
          <div className="md:hidden overflow-x-auto border-b border-border">
            <div className="flex gap-1 p-2 min-w-max">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-1.5 text-xs whitespace-nowrap",
                    pathname === item.href ||
                      (item.href !== "/admin" && pathname.startsWith(item.href))
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <main className="p-4 md:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
