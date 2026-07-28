import { AnnouncementBar, StoreFooter } from "@/components/store/announcement-footer";
import { Navbar } from "@/components/store/navbar";
import { CartDrawer } from "@/components/store/cart-drawer";
import { MobileTabBar } from "@/components/store/mobile-tab-bar";
import { getCategories, getSettings } from "@/lib/catalog";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, categories] = await Promise.all([
    getSettings(),
    getCategories(),
  ]);

  return (
    <>
      {settings.announcement_active && (
        <AnnouncementBar text={settings.announcement} />
      )}
      <Navbar storeName="Zara Bags" categories={categories} />
      <main className="flex-1 pb-16 md:pb-0">{children}</main>
      <StoreFooter settings={settings} />
      <CartDrawer />
      <MobileTabBar />
    </>
  );
}
