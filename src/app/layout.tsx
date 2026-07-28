import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Zara Bags | Crossbody, Tote & Handbags",
    template: "%s | Zara Bags",
  },
  description:
    "Shop premium women's handbags, crossbody bags, totes, canvas bags, shoulder bags, and wallets. Nationwide delivery across Pakistan.",
  openGraph: {
    title: "Zara Bags | Crossbody, Tote & Handbags",
    description: "Premium women's bags for everyday and occasion.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased bg-atmosphere">
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
