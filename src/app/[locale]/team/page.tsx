import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import PageBanner from "@/components/pa/PageBanner";
import { pageMetadata, pageTitle } from "@/lib/pageMeta";
import { team } from "@/data/team";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "team");

/**
 * The Management Team — รูปใหญ่ด้านบน + ตาราง 4 คอลัมน์ (ช่องชื่อหน้า กว้าง 2 ช่อง + รูปผู้บริหาร)
 * ใส่รูปผู้บริหาร: วางไฟล์ใน public/images/team/ แล้วกรอก photo ใน src/data/team.ts
 */
export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <PageShell t={t} locale={locale}>
      <PageBanner src="/images/products/hero-driveway.webp" alt="" tall />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <div className="reveal flex flex-col justify-center bg-tint px-8 py-14 sm:col-span-2 lg:col-span-1 lg:px-10">
          <h1 className="text-4xl font-extralight leading-tight tracking-[0.03em] text-navy">{pageTitle(t, "team")}</h1>
          <p className="mt-4 max-w-md text-[0.95rem] font-light leading-relaxed text-navy/80">{t.team.intro}</p>
        </div>
        {team.map((m) => (
          <figure key={m.initials} className="group relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-brand to-navy-900">
            {m.photo ? (
              <Image src={m.photo} alt={m.name[locale]} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            ) : (
              <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-6xl font-extralight tracking-[0.08em] text-white/85">
                {m.initials}
              </span>
            )}
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent px-5 pb-5 pt-14 text-white">
              <p className="text-lg font-light">{m.name[locale]}</p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-white/75">{m.role[locale]}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </PageShell>
  );
}
