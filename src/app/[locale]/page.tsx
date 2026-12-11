import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import HomeBanner from "@/components/sections/HomeBanner";
import { ImageTile, TextTile, TileGrid } from "@/components/pa/Tiles";
import { site } from "@/data/site";

/**
 * หน้าแรก (โครงแบบ projectsasia.co.th)
 * แบนเนอร์ → ตาราง 3 คอลัมน์ ช่องข้อความสลับช่องรูป
 */
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <PageShell t={t} locale={locale}>
      {/* หัวข้อหลักของหน้า (ซ่อนจากสายตา แต่ Google และโปรแกรมอ่านหน้าจอใช้) */}
      <h1 className="sr-only">{site.name} — Project Management, Construction Management &amp; Quantity Surveying</h1>
      <HomeBanner alt={`${site.name} — Design & Project Consultant`} />
      <TileGrid>
        <TextTile title={site.shortName}>
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
        </TextTile>
        <ImageTile src="/images/products/hero-ratchawong.webp" alt="The Ratchawong Hotel" />
        <ImageTile src="/images/projects/mag-oblique.webp" alt="OBLIQUE RESIDENCE" />

        <TextTile title={t.intro.eyebrow}>
          <p>{t.intro.statement}</p>
          <p>{t.serviceDetail.intro}</p>
        </TextTile>
        <ImageTile src="/images/projects/mag-avani.webp" alt="Avani Samui" />
        <ImageTile src="/images/products/hero-harn.webp" alt="Harn Office Building" />

        <ImageTile src="/images/projects/mag-baan100.webp" alt="Baan 100 – Royal Bangkok Sports Club" />
        <TextTile title={t.mission.eyebrow}>
          <p>{t.mission.lead}</p>
          <p>Every project is delivered on time, within budget and to the specified quality.</p>
          <p>{t.quality.quote}</p>
        </TextTile>
        <ImageTile src="/images/projects/mag-yannawa.webp" alt="Yannawa Residence" />
      </TileGrid>
    </PageShell>
  );
}
