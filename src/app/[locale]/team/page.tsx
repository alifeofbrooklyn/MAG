import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import PageHero from "@/components/layout/PageHero";
import CtaBanner from "@/components/sections/CtaBanner";
import { pageMetadata, pageTitle } from "@/lib/pageMeta";
import { team } from "@/data/team";

/**
 * หน้า The Management Team — แสดงแค่ รูป / ชื่อ / ตำแหน่ง
 * แก้ข้อมูลที่ src/data/team.ts  (ใส่รูป: วางไฟล์ใน public/images/team/ แล้วกรอก photo)
 */
export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "team");

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <PageShell t={t} locale={locale}>
      <PageHero locale={locale} title={pageTitle(t, "team")} subtitle={t.team.intro} />

      <section className="bg-white py-20 sm:py-28">
        <div className="container max-w-6xl">
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <li key={m.initials} className="reveal group text-center" style={{ ["--d" as string]: `${i * 100}ms` }}>
                <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-navy shadow-card transition-shadow duration-500 group-hover:shadow-lift">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={m.name[locale]}
                      fill
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center text-6xl font-semibold tracking-wide text-white/90">
                      {m.initials}
                    </span>
                  )}
                </div>
                <h2 className="mt-6 text-xl font-semibold text-navy">{m.name[locale]}</h2>
                <p className="mt-1.5 text-sm font-medium uppercase tracking-[0.14em] text-brand">{m.role[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner t={t} locale={locale} />
    </PageShell>
  );
}
