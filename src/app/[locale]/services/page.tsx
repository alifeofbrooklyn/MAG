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
  // คำอธิบายบริการแบบบทความ (ข้อมูลเดียวกับรายการเดิม)
  const prose: Record<string, string> = {
    PM: "We set the project objectives and plan together with the client, coordinate the design team and all stakeholders, review the programme and progress throughout the development, and coordinate the project close-out.",
    CM: "We coordinate construction delivery on site, review progress against the programme, check the quality of work against the specifications, and coordinate completion and handover to the client.",
    QS: "We prepare the budget and cost plan, measure quantities and review costs, support tendering and commercial matters, and review variations through to the final account.",
  };
  const Service = ({ s }: { s: typeof pm }) => (
    <TextTile title={s.title}>
      <p>{s.lead}</p>
      <p>{prose[s.key]}</p>
    </TextTile>
  );

  return (
    <PageShell t={t} locale={locale}>
      <PageBanner src="/images/products/hero-volvo.webp" alt="" title={pageTitle(t, "services")} />
      {/* แถวบน: รูป 2 ช่อง + คำคมกึ่งกลาง (จอกลาง: คำคมเต็มแถว) */}
      <TileGrid>
        <ImageTile src="/images/products/hero-openplan.webp" alt="Interior project" />
        <ImageTile src="/images/projects/mag-kene.webp" alt="Kene Hotel Bangkok" />
        <QuoteTile quote={t.hero.tagline} className="md:col-span-2 lg:col-span-1" />
      </TileGrid>

      {/* บริการเรียง PM → QS → CM ในคอลัมน์ซ้ายเสมอ รูปอยู่ด้านขวา */}
      <TileGrid>
        <Service s={pm} />
        <ImageTile src="/images/projects/mag-setthasiri.webp" alt="Setthasiri Pattanakarn Clubhouse" />
        <ImageTile src="/images/projects/mag-suradet.webp" alt="Residential project" className="hidden lg:block" />

        <Service s={qs} />
        <ImageTile src="/images/projects/mag-vista.webp" alt="Vista Hotel" />
        <ImageTile src="/images/projects/mag-plume.webp" alt="Residential project" className="hidden lg:block" />

        <Service s={cm} />
        <ImageTile src="/images/projects/mag-philo.webp" alt="Philo" />
        <ImageTile src="/images/gallery/baan100-08.webp" alt="Baan 100 – Royal Bangkok Sports Club" className="hidden lg:block" />
      </TileGrid>

      <TileGrid cols={2}>
        <TextTile title={t.process.title} className="md:col-span-2">
          <div className="max-w-[70ch] space-y-[15px] text-[15px] leading-[1.6]">
            <p>{t.process.intro}</p>
            <p>
              We start by defining goals, scope, budget and programme with the client from day one. We then coordinate designers,
              consultants and stakeholders around one clear plan, and track progress against the programme to keep the project on
              course. Finally, we manage completion, handover and close-out so that nothing is left behind.
            </p>
          </div>
        </TextTile>
      </TileGrid>
    </PageShell>
  );
}
