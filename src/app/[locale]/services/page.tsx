import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import PageBanner from "@/components/pa/PageBanner";
import { ImageTile, QuoteTile, TextTile, TileGrid } from "@/components/pa/Tiles";
import { pageMetadata, pageTitle } from "@/lib/pageMeta";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "services");

/** What We Do — แบนเนอร์ + ประวัติบริษัท / พันธกิจ / นโยบายคุณภาพ / บริการ PM · CM · QS / แนวทางการทำงาน */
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

  return (
    <PageShell t={t} locale={locale}>
      <PageBanner src="/images/site/work-04.webp" alt="" title={pageTitle(t, "services")} />
      <TileGrid>
        {/* แถว 1: ประวัติบริษัท (กว้าง 2 ช่อง) + คำคม (สูง 2 แถว) */}
        <TextTile title="Company History" className="md:col-span-2">
          <p>
            MAG CONSULTANT (MAG) is one of the expert Project Management Companies in Thailand and a specialist in all kinds of
            commercial developments and renovation – office, condominiums, hotel, hospital, retail, education, recreation &amp;
            leisure, factory &amp; warehouse. MAG are consist of the professional in Project Management Skill (PM), Construction
            Management Skill (CM) and Quantity Surveyor Skill (QS) to ensure that all client&rsquo;s requirement and objectives are
            delivered.
          </p>
          <p>
            With over twenty years of personal experience, our team has provided services on more than 100 projects. We offer
            expertise and assistance during the entire development process, from initial concept to final close-out, and beyond.
          </p>
        </TextTile>
        <QuoteTile quote={t.hero.tagline} className="lg:row-span-2" />

        {/* แถว 2: พันธกิจ + นโยบายคุณภาพ */}
        <TextTile title="Mission">
          <p className="font-normal">Manage to Achieve Goal</p>
          <p>
            Our responsibility is to Manage and develop an appropriate method to Achieve the project Goal which are completion on
            time, within budget and to the specified quality.
          </p>
        </TextTile>
        <TextTile title="Quality Policy">
          <p>
            &ldquo;We aim to create a quality, professional service. With international standards Focus on developing the knowledge
            of the personnel to be effective in order to meet all the needs of customers. And achieve maximum satisfaction on the
            basis of continuous efficiency improvements&rdquo;
          </p>
        </TextTile>

        {/* แถว 3: บริการ PM · QS · CM รวมอยู่ในช่องเดียว (กว้างเต็มแถว) */}
        <div className="reveal bg-tint px-5 py-8 sm:p-8 sm:pt-10 md:col-span-2 lg:col-span-3">
          <div className="grid gap-y-10 md:grid-cols-3 md:gap-x-10">
            {[pm, qs, cm].map((s) => (
              <div key={s.key}>
                <h2 className="pa-h4 text-navy">{s.title}</h2>
                <div className="pa-text text-navy">
                  <p>{s.lead}</p>
                  <p>{prose[s.key]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* แถว 4: แนวทางการทำงาน (กว้าง 2 ช่อง) + รูป 1 รูป */}
        <TextTile title={t.process.title} className="md:col-span-2">
          <p>{t.process.intro}</p>
          <p>
            We start by defining goals, scope, budget and programme with the client from day one. We then coordinate designers,
            consultants and stakeholders around one clear plan, and track progress against the programme to keep the project on
            course. Finally, we manage completion, handover and close-out so that nothing is left behind.
          </p>
        </TextTile>
        <ImageTile src="/images/site/work-06.webp" alt="Excavation and drainage works" className="md:col-span-2 lg:col-span-1" />
      </TileGrid>
    </PageShell>
  );
}
