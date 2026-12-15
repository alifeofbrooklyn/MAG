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
        {/* รูปใหญ่ 1 รูป (กว้าง 2 ช่อง สูง 2 แถว) */}
        <ImageTile src="/images/projects/mag-plume-4k.webp" alt="Plume Townhome" className="md:row-span-2 lg:col-span-2" />

        <TextTile title={t.intro.eyebrow}>
          <p>{t.intro.statement}</p>
          <p>{t.serviceDetail.intro}</p>
        </TextTile>

        <ImageTile src="/images/projects/mag-baan100.webp" alt="Baan 100 – Royal Bangkok Sports Club" />
        <TextTile title="Philosophy">
          <p>
            To provide a consistent high standard of management on a Mag Consultant projects to ensure complete Client
            satisfaction and thus the enhancement of the Client&rsquo;s and Mag Consultant reputation
          </p>
        </TextTile>
        <ImageTile src="/images/projects/mag-yannawa.webp" alt="Yannawa Residence" className="md:col-span-2 lg:col-span-1" />
      </TileGrid>
    </PageShell>
  );
}
