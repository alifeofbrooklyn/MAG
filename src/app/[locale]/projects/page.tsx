import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import PageHero from "@/components/layout/PageHero";
import { pageMetadata, pageTitle } from "@/lib/pageMeta";
import Products from "@/components/sections/Products";
import Projects from "@/components/sections/Projects";
import CtaBanner from "@/components/sections/CtaBanner";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "projects");

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <PageShell t={t} locale={locale}>
      <PageHero locale={locale} title={pageTitle(t, "projects")} />
      <Products t={t} locale={locale} />
      <Projects t={t} locale={locale} />
      <CtaBanner t={t} locale={locale} />
    </PageShell>
  );
}
