import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import PageHero from "@/components/layout/PageHero";
import { pageMetadata, pageTitle } from "@/lib/pageMeta";
import About from "@/components/sections/About";
import Mission from "@/components/sections/Mission";
import QualityPolicy from "@/components/sections/QualityPolicy";
import CtaBanner from "@/components/sections/CtaBanner";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "about");

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <PageShell t={t} locale={locale}>
      <PageHero locale={locale} title={pageTitle(t, "about")} />
      <About t={t} locale={locale} />
      <Mission t={t} />
      <QualityPolicy t={t} />
      <CtaBanner t={t} locale={locale} />
    </PageShell>
  );
}
