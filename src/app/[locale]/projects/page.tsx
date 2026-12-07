import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import Experience from "@/components/pa/Experience";
import { pageMetadata } from "@/lib/pageMeta";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "projects");

/** Experience — โครงการแยกตามหมวด + ผลงานเด่น (Featured Products) */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <PageShell t={t} locale={locale}>
      <Experience t={t} locale={locale} />
    </PageShell>
  );
}
