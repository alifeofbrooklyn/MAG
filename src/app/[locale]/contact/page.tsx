import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import PageHero from "@/components/layout/PageHero";
import { pageMetadata, pageTitle } from "@/lib/pageMeta";
import Contact from "@/components/sections/Contact";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "contact");

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <PageShell t={t} locale={locale}>
      <PageHero locale={locale} title={pageTitle(t, "contact")} />
      <Contact t={t} locale={locale} />
    </PageShell>
  );
}
