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
          <p>
            Every project is delivered against three commitments: on time, to the agreed completion programme; within budget, to the
            approved project budget; and to the specified quality required for the project.
          </p>
        </TextTile>
        <ImageTile src="/images/gallery/yannawa-01.webp" alt="Yannawa Residence" className="lg:row-span-2" />

        <TextTile title={t.why.title}>
          <p>
            Our experienced professional team brings more than 20 years of personal experience across over 100 projects. Through
            structured planning and close progress monitoring we keep schedules on track, while quantity surveying and financial
            control keep costs within budget throughout the project lifecycle.
          </p>
          <p>
            Our approach is quality-focused, based on international standards and continuous improvement. We maintain clear
            communication and coordination between owners, designers and contractors, and support our clients end-to-end — from
            concept and planning through construction to final close-out.
          </p>
        </TextTile>
        <div id={sectionIds.quality} className="contents">
          <TextTile title={t.quality.eyebrow}>
            <p>&ldquo;{t.quality.quote}&rdquo;</p>
            <p>Our work is guided by international standards, continuous improvement and customer satisfaction.</p>
          </TextTile>
        </div>
      </TileGrid>
    </PageShell>
  );
}
