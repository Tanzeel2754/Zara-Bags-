"use client";

import { useState } from "react";
import { toast } from "sonner";
import { demoSettings } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

export default function AdminSettingsPage() {
  const [form, setForm] = useState(demoSettings);

  function save(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem("bags-site-settings", JSON.stringify(form));
    toast.success("Settings saved (local demo)");
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-display text-4xl tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Store identity, announcement, and policies
        </p>
      </div>

      <form onSubmit={save} className="space-y-4 border border-border p-5 bg-card/50">
        <div>
          <Label>Store Name</Label>
          <Input
            className="mt-1"
            value={form.store_name}
            onChange={(e) => setForm({ ...form, store_name: e.target.value })}
          />
        </div>
        <div className="flex items-center gap-2">
          <Checkbox
            id="ann"
            checked={form.announcement_active}
            onCheckedChange={(c) =>
              setForm({ ...form, announcement_active: !!c })
            }
          />
          <Label htmlFor="ann">Show announcement bar</Label>
        </div>
        <div>
          <Label>Announcement</Label>
          <Input
            className="mt-1"
            value={form.announcement || ""}
            onChange={(e) => setForm({ ...form, announcement: e.target.value })}
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <Label>Email</Label>
            <Input
              className="mt-1"
              value={form.store_email || ""}
              onChange={(e) => setForm({ ...form, store_email: e.target.value })}
            />
          </div>
          <div>
            <Label>Phone</Label>
            <Input
              className="mt-1"
              value={form.store_phone || ""}
              onChange={(e) => setForm({ ...form, store_phone: e.target.value })}
            />
          </div>
        </div>
        <div>
          <Label>Shipping Info</Label>
          <Textarea
            className="mt-1"
            value={form.shipping_info || ""}
            onChange={(e) => setForm({ ...form, shipping_info: e.target.value })}
          />
        </div>
        <div>
          <Label>Return Policy</Label>
          <Textarea
            className="mt-1"
            value={form.return_policy || ""}
            onChange={(e) => setForm({ ...form, return_policy: e.target.value })}
          />
        </div>
        <Button type="submit">Save Settings</Button>
      </form>
    </div>
  );
}
