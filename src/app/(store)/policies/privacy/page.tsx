export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <h1 className="font-display text-4xl tracking-tight mb-6">Privacy Policy</h1>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>
          We collect personal information you provide during checkout, account
          registration, and support requests — such as name, email, phone, and
          shipping address — solely to fulfill orders and improve your shopping
          experience.
        </p>
        <p>
          Payment details for bank transfer, EasyPaisa, and JazzCash are used for
          verification only. We do not store card gateway credentials for online
          payments in this MVP (manual payment methods).
        </p>
        <p>
          You may request access, correction, or deletion of your account data by
          contacting hello@bags.pk.
        </p>
      </div>
    </div>
  );
}
