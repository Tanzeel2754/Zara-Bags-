import { getSettings } from "@/lib/catalog";

export default async function ReturnsPolicyPage() {
  const settings = await getSettings();
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <h1 className="font-display text-4xl tracking-tight mb-6">Return Policy</h1>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>{settings.return_policy}</p>
        <p>
          To start a return, contact us with your order number. Refunds are issued
          after inspection of returned items.
        </p>
      </div>
    </div>
  );
}
