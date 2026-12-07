import type { ReactNode } from "react";
import type { Dictionary, Locale } from "@/i18n";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";
import SmoothScroll from "@/components/motion/SmoothScroll";
import FloatingActions from "@/components/motion/FloatingActions";
import { site } from "@/data/site";

/** โครงหน้าที่ใช้ร่วมกันทุกหน้า: Header (สูง 72px) + เนื้อหา + Footer + ปุ่มลอย */
export default function PageShell({ t, locale, children }: { t: Dictionary; locale: Locale; children: ReactNode }) {
  return (
    <>
      <Header t={t} locale={locale} />
      <main id="main" className="bg-white lg:pt-[72px]">{children}</main>
      <Footer t={t} locale={locale} />
      <Reveal />
      <SmoothScroll />
      <FloatingActions phoneHref={site.phoneHref} phoneLabel={t.contact.phoneLabel} topLabel={t.footer.backToTop} />
    </>
  );
}
