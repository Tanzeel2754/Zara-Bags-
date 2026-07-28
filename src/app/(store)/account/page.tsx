"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";

type DemoUser = {
  email: string;
  full_name?: string;
  phone?: string;
  role?: string;
};

type LocalOrder = {
  order_number: string;
  total: number;
  status: string;
  created_at: string;
};

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<DemoUser | null>(null);
  const [orders, setOrders] = useState<LocalOrder[]>([]);
  const [profile, setProfile] = useState({ full_name: "", phone: "", email: "" });

  useEffect(() => {
    async function load() {
      if (!isSupabaseConfigured()) {
        const raw = localStorage.getItem("bags-demo-user");
        if (!raw) {
          router.push("/login?redirect=/account");
          return;
        }
        const u = JSON.parse(raw) as DemoUser;
        setUser(u);
        setProfile({
          full_name: u.full_name || "",
          phone: u.phone || "",
          email: u.email,
        });
      } else {
        const supabase = createClient();
        const { data } = await supabase.auth.getUser();
        if (!data.user) {
          router.push("/login?redirect=/account");
          return;
        }
        setUser({
          email: data.user.email || "",
          full_name: data.user.user_metadata?.full_name,
        });
        setProfile({
          full_name: data.user.user_metadata?.full_name || "",
          phone: data.user.user_metadata?.phone || "",
          email: data.user.email || "",
        });
      }
      const localOrders = JSON.parse(
        localStorage.getItem("bags-orders") || "[]"
      ) as LocalOrder[];
      setOrders(localOrders);
    }
    load();
  }, [router]);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!isSupabaseConfigured()) {
      localStorage.setItem(
        "bags-demo-user",
        JSON.stringify({ ...user, ...profile })
      );
      toast.success("Profile updated");
      return;
    }
    const supabase = createClient();
    await supabase.auth.updateUser({
      data: { full_name: profile.full_name, phone: profile.phone },
    });
    toast.success("Profile updated");
  }

  async function signOut() {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    localStorage.removeItem("bags-demo-user");
    toast.success("Signed out");
    router.push("/");
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-muted-foreground">
        Loading account...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="font-display text-4xl tracking-tight">My Account</h1>
          <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/wishlist">Wishlist</Link>
          </Button>
          <Button variant="outline" onClick={signOut}>
            Sign Out
          </Button>
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl mb-4">Profile</h2>
          <form onSubmit={saveProfile} className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input
                className="mt-1.5"
                value={profile.full_name}
                onChange={(e) =>
                  setProfile({ ...profile, full_name: e.target.value })
                }
              />
            </div>
            <div>
              <Label>Phone</Label>
              <Input
                className="mt-1.5"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input className="mt-1.5" value={profile.email} disabled />
            </div>
            <Button type="submit">Save Changes</Button>
          </form>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-4">Orders</h2>
          {orders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No orders yet.</p>
          ) : (
            <ul className="divide-y divide-border border border-border">
              {orders.map((o) => (
                <li key={o.order_number}>
                  <Link
                    href={`/account/orders/${o.order_number}`}
                    className="flex items-center justify-between p-4 hover:bg-muted/50"
                  >
                    <div>
                      <p className="font-medium text-sm">#{o.order_number}</p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {o.status} · {new Date(o.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="text-sm font-semibold">{formatPrice(o.total)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
