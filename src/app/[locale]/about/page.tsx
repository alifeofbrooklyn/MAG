import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import PageBanner from "@/components/pa/PageBanner";
import { ImageTile, TextTile, TileGrid } from "@/components/pa/Tiles";
import { pageMetadata, pageTitle } from "@/lib/pageMeta";
import { sectionIds } from "@/data/site";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "about");

/** Who We Are — แบนเนอร์ + ข้อความ 2 คอลัมน์ (4 หัวข้อ) + รูปคอลัมน์ขวา */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <PageShell t={t} locale={locale}>
      <PageBanner src="/images/products/hero-house.webp" alt="" title={pageTitle(t, "about")} tall />
      <TileGrid>
        <TextTile title={t.about.title}>
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
        </TextTile>
        <TextTile title={t.mission.eyebrow}>
          <p>{t.mission.lead}</p>
          <ul className="space-y-1">
            {t.mission.items.map((m) => (
              <li key={m.title}>
                <span className="font-medium text-navy">{m.title}</span> — {m.desc}
              </li>
            ))}
          </ul>
        </TextTile>
        <ImageTile src="/images/about.webp" alt={t.about.imageAlt} className="lg:row-span-2" />

        <TextTile title={t.why.title}>
          <ul className="space-y-2">
            {t.why.items.map((w) => (
              <li key={w.title}>
                <span className="font-medium text-navy">{w.title}</span> — {w.desc}
              </li>
            ))}
          </ul>
        </TextTile>
        <div id={sectionIds.quality} className="contents">
          <TextTile title={t.quality.eyebrow}>
            <p>&ldquo;{t.quality.quote}&rdquo;</p>
            <p>{t.quality.pillars.join(" · ")}</p>
          </TextTile>
        </div>
      </TileGrid>
    </PageShell>
  );
}
