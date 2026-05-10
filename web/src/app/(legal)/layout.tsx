import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="pt-24 lg:pt-32" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
