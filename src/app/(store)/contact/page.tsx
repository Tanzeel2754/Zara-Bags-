"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("Message sent — we'll get back to you soon.");
      setLoading(false);
      (e.target as HTMLFormElement).reset();
    }, 600);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <h1 className="font-display text-5xl tracking-tight mb-3">Contact</h1>
      <p className="text-muted-foreground mb-10">
        Questions about an order, sizing, or a custom request? Send us a note.
      </p>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" required className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required className="mt-1.5" />
          </div>
        </div>
        <div>
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" required className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" required className="mt-1.5 min-h-[140px]" />
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </Button>
      </form>
      <div className="mt-12 text-sm text-muted-foreground space-y-1">
        <p>Email: hello@bags.pk</p>
        <p>Phone: +92 300 1234567</p>
        <p>Lahore, Pakistan</p>
      </div>
    </div>
  );
}
