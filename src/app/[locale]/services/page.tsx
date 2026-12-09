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
  const Service = ({ s, className = "" }: { s: typeof pm; className?: string }) => (
    <TextTile title={s.title} className={className}>
      <p>{s.lead}</p>
      <p>{prose[s.key]}</p>
    </TextTile>
  );

  return (
    <PageShell t={t} locale={locale}>
      <PageBanner src="/images/site/work-04.webp" alt="" title={pageTitle(t, "services")} />
      <TileGrid>
        <ImageTile src="/images/site/work-02.webp" alt="Construction site – beach pavilion" />
        <ImageTile src="/images/site/work-03.webp" alt="Night concrete works" />
        <QuoteTile quote={t.hero.tagline} className="lg:row-span-2" />

        <Service s={pm} />
        <ImageTile src="/images/site/work-01.webp" alt="High-rise reinforcement works" />

        <ImageTile src="/images/site/work-05.webp" alt="Beachfront structure works" />
        <Service s={qs} />
        <ImageTile src="/images/site/work-07.webp" alt="Bored pile works" />

        {/* มือถือ: CM มาก่อน A coordinated approach / จอกลางขึ้นไป: A coordinated approach อยู่ซ้าย CM อยู่กลาง */}
        <Service s={cm} className="md:order-1" />
        <TextTile title={t.process.title}>
          <div className="max-w-[62ch] space-y-[15px] text-[15px] leading-[1.6]">
            <p>{t.process.intro}</p>
            <p>
              We start by defining goals, scope, budget and programme with the client from day one. We then coordinate designers,
              consultants and stakeholders around one clear plan, and track progress against the programme to keep the project on
              course. Finally, we manage completion, handover and close-out so that nothing is left behind.
            </p>
          </div>
        </TextTile>
        <ImageTile src="/images/site/work-06.webp" alt="Excavation and drainage works" className="md:order-2" />
      </TileGrid>
    </PageShell>
  );
}
