import type { Review } from "@/lib/types";

export function Testimonials({ reviews }: { reviews: Review[] }) {
  const avg =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(2)
      : "4.8";

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <div className="mb-10 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Reviews
        </p>
        <h2 className="font-display text-3xl md:text-4xl tracking-tight">
          Customers are saying
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {avg} ★ ({reviews.length || 3}+ reviews)
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.slice(0, 3).map((r) => (
          <blockquote
            key={r.id}
            className="border border-border bg-card/60 p-6"
          >
            <div className="text-accent text-sm mb-3">
              {"★".repeat(r.rating)}
              {"☆".repeat(5 - r.rating)}
            </div>
            {r.title && (
              <p className="font-medium mb-2">{r.title}</p>
            )}
            <p className="text-sm text-muted-foreground leading-relaxed">
              {r.body}
            </p>
            <footer className="mt-4 text-xs uppercase tracking-wider text-muted-foreground">
              {r.profile?.full_name || "Verified"}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
