import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import PageBanner from "@/components/pa/PageBanner";
import { ImageTile, QuoteTile, TextTile, TileGrid } from "@/components/pa/Tiles";
import { pageMetadata, pageTitle } from "@/lib/pageMeta";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "services");

/** What We Do — แบนเนอร์ + ตาราง: รูป / รูป / คำคม แล้วสลับบริการ PM · CM · QS กับรูป */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const [pm, cm, qs] = t.serviceDetail.tabs;
  const Service = ({ s }: { s: typeof pm }) => (
    <TextTile title={s.title}>
      <p>{s.lead}</p>
      <ul className="space-y-1">
        {s.points.map((p) => (
          <li key={p}>– {p}</li>
        ))}
      </ul>
    </TextTile>
  );

  return (
    <PageShell t={t} locale={locale}>
      <PageBanner src="/images/products/hero-dplus-office.webp" alt="" title={pageTitle(t, "services")} />
      <TileGrid>
        <ImageTile src="/images/products/hero-openplan.webp" alt="Interior project" />
        <ImageTile src="/images/projects/mag-kene.webp" alt="Kene Hotel Bangkok" />
        <QuoteTile quote={t.hero.tagline} />

        <Service s={pm} />
        <ImageTile src="/images/service.webp" alt="Project meeting" />
        <Service s={cm} />

        <ImageTile src="/images/projects/mag-harn.webp" alt="Harn Office Building" />
        <Service s={qs} />
        <ImageTile src="/images/projects/mag-vista.webp" alt="Vista Hotel" />

        <TextTile title={t.process.title} className="lg:col-span-2">
          <p>{t.process.intro}</p>
          <ol className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {t.process.steps.map((s, i) => (
              <li key={s.title}>
                <span className="font-medium text-navy">
                  {i + 1}. {s.title}
                </span>
                <br />
                {s.desc}
              </li>
            ))}
          </ol>
        </TextTile>
        <ImageTile src="/images/projects/mag-volvo.webp" alt="Show Room VOLVO" />
      </TileGrid>
    </PageShell>
  );
}
