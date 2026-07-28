"use client";

import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { demoBanners } from "@/lib/demo-data";
import type { Banner } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>(demoBanners);
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    image_url: "",
    cta_text: "Shop Now",
    cta_link: "/shop",
  });

  function addBanner(e: React.FormEvent) {
    e.preventDefault();
    const banner: Banner = {
      id: `b-${Date.now()}`,
      title: form.title,
      subtitle: form.subtitle || null,
      image_url: form.image_url,
      cta_text: form.cta_text,
      cta_link: form.cta_link,
      sort_order: banners.length,
      is_active: true,
    };
    setBanners([...banners, banner]);
    setForm({
      title: "",
      subtitle: "",
      image_url: "",
      cta_text: "Shop Now",
      cta_link: "/shop",
    });
    toast.success("Banner added");
  }

  function toggle(id: string) {
    setBanners(
      banners.map((b) => (b.id === id ? { ...b, is_active: !b.is_active } : b))
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Banners</h1>
        <p className="text-sm text-muted-foreground mt-1">Homepage hero slides</p>
      </div>

      <form onSubmit={addBanner} className="grid gap-3 border border-border p-4 bg-card/50 max-w-2xl">
        <div>
          <Label>Title</Label>
          <Input
            required
            className="mt-1"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>
        <div>
          <Label>Subtitle</Label>
          <Input
            className="mt-1"
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          />
        </div>
        <div>
          <Label>Image URL</Label>
          <Input
            required
            className="mt-1"
            value={form.image_url}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>CTA Text</Label>
            <Input
              className="mt-1"
              value={form.cta_text}
              onChange={(e) => setForm({ ...form, cta_text: e.target.value })}
            />
          </div>
          <div>
            <Label>CTA Link</Label>
            <Input
              className="mt-1"
              value={form.cta_link}
              onChange={(e) => setForm({ ...form, cta_link: e.target.value })}
            />
          </div>
        </div>
        <Button type="submit">Add Banner</Button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {banners.map((b) => (
          <article key={b.id} className="border border-border overflow-hidden bg-card/50">
            <div className="relative aspect-[16/9] bg-muted">
              <Image src={b.image_url} alt={b.title} fill className="object-cover" sizes="400px" />
            </div>
            <div className="p-4 flex items-start justify-between gap-3">
              <div>
                <p className="font-medium">{b.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{b.subtitle}</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => toggle(b.id)}>
                {b.is_active ? "Active" : "Hidden"}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
