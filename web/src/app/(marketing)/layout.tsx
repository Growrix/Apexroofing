import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader transparent />
      <main id="main-content" className="page-wrapper" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <MobileBottomNav />
    </>
  );
}
