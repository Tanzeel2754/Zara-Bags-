import { getSettings } from "@/lib/catalog";

export default async function ShippingPolicyPage() {
  const settings = await getSettings();
  return (
    <PolicyShell title="Shipping Policy">
      <p>{settings.shipping_info}</p>
      <p>
        Orders are typically processed within 1–2 business days. Delivery times
        may vary by city. You will receive tracking updates once your order ships.
      </p>
    </PolicyShell>
  );
}

function PolicyShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <h1 className="font-display text-4xl tracking-tight mb-6">{title}</h1>
      <div className="space-y-4 text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
}
