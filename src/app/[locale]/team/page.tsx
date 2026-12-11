import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import { pageMetadata, pageTitle } from "@/lib/pageMeta";
import { teamList } from "@/data/team";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "team");

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/**
 * The Management Team — รูปทีมผู้บริหารใหญ่ด้านบน + ช่องชื่อหน้า + การ์ดรายชื่อ (แสดงแค่ชื่อ)
 * แก้รายชื่อ / ใส่รูปที่ teamList ใน src/data/team.ts
 */
export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <PageShell t={t} locale={locale}>
      {/* รูปหลักทีมผู้บริหาร — เต็มความกว้าง มือถือแสดงทั้งรูป / จอใหญ่ครอปเป็นภาพกว้าง */}
      <figure className="relative aspect-[16/9] w-full overflow-hidden bg-navy lg:aspect-[21/9]">
        <Image
          src="/images/team/management-team.webp"
          alt="MAG CONSULTANT management team"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_25%]"
        />
      </figure>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <div className="reveal flex flex-col justify-center bg-tint px-8 py-14 sm:col-span-2 lg:col-span-1 lg:px-10">
          <h1 className="pa-title-lg text-navy">{pageTitle(t, "team")}</h1>
        </div>
        {teamList.map((m) => (
          <figure key={m.name} className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-brand to-navy-900">
            {m.photo ? (
              <Image src={m.photo} alt={m.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-[50%_25%]" />
            ) : (
              <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-[64px] font-thin tracking-[2px] text-white/85">
                {initials(m.name)}
              </span>
            )}
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent px-5 pb-5 pt-14 text-[20px] font-light tracking-[1px] text-white">
              {m.name}
            </figcaption>
          </figure>
        ))}
      </div>
    </PageShell>
  );
}
