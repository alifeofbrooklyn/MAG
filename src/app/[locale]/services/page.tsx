import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/i18n";
import PageShell from "@/components/layout/PageShell";
import PageBanner from "@/components/pa/PageBanner";
import { ImageTile, QuoteTile, TextTile, TileGrid } from "@/components/pa/Tiles";
import { pageMetadata, pageTitle } from "@/lib/pageMeta";

export const generateMetadata = ({ params }: { params: Promise<{ locale: string }> }) => pageMetadata(params, "services");

/** What We Do — แบนเนอร์ + ประวัติบริษัท / คำคม / บริการ PM · QS · CM สลับกับรูป */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const [pm, cm, qs] = t.serviceDetail.tabs;
  // คำอธิบายบริการ: ประโยคสรุปสั้น 1 บรรทัด + รายละเอียด 1 ย่อหน้า (โครงสร้างเดียวกันทั้ง 3 บริการ)
  const copy: Record<string, { lead: string; body: string }> = {
    PM: {
      lead: "Leading the project from concept to close-out.",
      body: "We define the objectives, scope, budget and programme with the client, lead the design team and all stakeholders, and monitor progress at every stage through to completion and close-out.",
    },
    QS: {
      lead: "Controlling cost from budget to final account.",
      body: "We prepare the budget and cost plan, measure quantities, manage tendering and contracts, and assess variations to keep the project within budget through to the final account.",
    },
    CM: {
      lead: "Delivering quality work on site, on time.",
      body: "We manage construction on site, monitor progress against the programme, inspect work against the specifications, and oversee completion and handover to the client.",
    },
  };

  return (
    <PageShell t={t} locale={locale}>
      <PageBanner src="/images/site/work-04.webp" alt="" title={pageTitle(t, "services")} />
      <TileGrid>
        {/* แถว 1: ประวัติบริษัท (กว้าง 2 ช่อง) + รูป */}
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
        <ImageTile src="/images/site/work-02.webp" alt="Construction site – beach pavilion" />

        {/* แถว 2: รูป / คำคม / รูป */}
        <ImageTile src="/images/site/work-03.webp" alt="Night concrete works" />
        <QuoteTile quote={t.hero.tagline} />
        <ImageTile src="/images/site/work-01.webp" alt="High-rise reinforcement works" />

        {/* แถว 3: บริการ PM · QS · CM รวมอยู่ในช่องเดียว (กว้างเต็มแถว) */}
        <div className="reveal bg-tint px-5 py-8 sm:p-8 sm:pt-10 md:col-span-2 lg:col-span-3">
          <div className="grid gap-y-10 md:grid-cols-3 md:gap-x-10">
            {[pm, qs, cm].map((s) => (
              <div key={s.key}>
                <h2 className="pa-h4 text-navy">{s.title}</h2>
                <div className="pa-text text-navy">
                  {/* ประโยคสรุป + รายละเอียด อยู่ย่อหน้าเดียวกัน */}
                  <p>
                    <span className="font-normal">{copy[s.key].lead}</span> {copy[s.key].body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* แถว 4: รูป 3 รูป */}
        <ImageTile src="/images/site/work-05.webp" alt="Beachfront structure works" />
        <ImageTile src="/images/site/work-07.webp" alt="Bored pile works" />
        <ImageTile src="/images/site/work-06.webp" alt="Excavation and drainage works" className="md:col-span-2 lg:col-span-1" />
      </TileGrid>
    </PageShell>
  );
}
