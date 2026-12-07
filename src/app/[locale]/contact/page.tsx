import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import PageBanner from "@/components/pa/PageBanner";
import { ImageTile } from "@/components/pa/Tiles";
import ContactForm from "@/components/sections/ContactForm";
import { pageMetadata } from "@/lib/pageMeta";
import { site } from "@/data/site";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "contact");

/** Contact Us — รูปใหญ่ + (ซ้าย) รูปผลงาน 3 ช่อง / (ขวา) ข้อมูลบริษัทและฟอร์ม */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <PageShell t={t} locale={locale}>
      <PageBanner src="/images/products/hero-kene.webp" alt="" tall />
      <div className="grid lg:grid-cols-2">
        <div className="grid grid-cols-2 grid-rows-2">
          <ImageTile src="/images/projects/mag-vista.webp" alt="Vista Hotel" caption="Vista Hotel (Pattaya)" className="row-span-2" />
          <ImageTile src="/images/projects/mag-ratchawong.webp" alt="The Ratchawong Hotel" caption="The Ratchawong Hotel" />
          <ImageTile src="/images/projects/mag-setthasiri.webp" alt="Setthasiri Pattanakarn Clubhouse" caption="Setthasiri Pattanakarn Clubhouse" />
        </div>
        <div className="bg-tint px-6 py-12 sm:px-10 lg:px-14">
          <h1 className="text-[1.6rem] font-light tracking-[0.02em] text-navy">{site.name}</h1>
          <address className="mt-3 text-[0.92rem] font-light not-italic leading-relaxed text-navy/80">
            {t.company.address}
            <br />
            Tel. <a href={site.phoneHref} className="hover:underline">{site.phone}</a>
            <br />
            E-mail : <a href={`mailto:${site.email}`} className="underline underline-offset-2">{site.email}</a>
            <br />
            {t.contact.hoursLabel} : {t.contact.hours}
            <br />
            <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">
              {t.contact.mapLabel}
            </a>
          </address>
          <div className="mt-8 max-w-xl">
            <ContactForm t={t} locale={locale} />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
