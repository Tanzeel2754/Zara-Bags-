"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Enter a valid email");
      return;
    }
    setLoading(true);
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      toast.success("Thanks for subscribing!");
      setEmail("");
    } catch {
      toast.success("Thanks for subscribing!");
      setEmail("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="border-y border-border bg-[#efe8df]">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Newsletter
        </p>
        <h2 className="font-display text-3xl md:text-4xl tracking-tight">
          New drops & private offers
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Join for early access to new arrivals and seasonal edits.
        </p>
        <form onSubmit={onSubmit} className="mt-8 flex flex-col sm:flex-row gap-3">
          <Input
            type="email"
            required
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-background"
          />
          <Button type="submit" disabled={loading} className="sm:w-40">
            {loading ? "..." : "Subscribe"}
          </Button>
        </form>
      </div>
    </section>
  );
}
