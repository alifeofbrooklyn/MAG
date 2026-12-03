import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import HomeBanner from "@/components/sections/HomeBanner";
import Intro from "@/components/sections/Intro";
import ProjectMarquee from "@/components/sections/ProjectMarquee";
import Sectors from "@/components/sections/Sectors";
import WhyUs from "@/components/sections/WhyUs";
import CtaBanner from "@/components/sections/CtaBanner";
import IntroLoader from "@/components/motion/IntroLoader";

/**
 * หน้าแรก — ภาพรวมสั้น ๆ แล้วพาไปหน้าต่าง ๆ
 * (รายละเอียดแยกอยู่หน้า about / services / products / projects / profile / contact)
 */
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <PageShell t={t} locale={locale}>
      <HomeBanner alt="MAG CONSULTANT CO., LTD. — Design & Project Consultant" />
      <Intro t={t} />
      <ProjectMarquee t={t} locale={locale} />
      <Sectors t={t} locale={locale} />
      <WhyUs t={t} />
      <CtaBanner t={t} locale={locale} />
      <IntroLoader tagline={t.hero.tagline} />
    </PageShell>
  );
}
