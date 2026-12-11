import type { Metadata } from "next";
import { getDictionary, isLocale } from "@/i18n";
import { pages, site, type PageKey } from "@/data/site";

/** ชื่อหน้า (ใช้ทั้งเมนู แถบหัว และ <title>) */
export function pageTitle(t: ReturnType<typeof getDictionary>, key: PageKey) {
  const map: Record<PageKey, string> = {
    home: t.meta.title,
    about: t.nav.about,
    services: t.nav.services,
    team: t.nav.team,
    projects: t.nav.projects,
    contact: t.nav.contact,
  };
  return map[key];
}

/** metadata ของแต่ละหน้า: title / canonical / ลิงก์ภาษาอื่น */
export async function pageMetadata(params: Promise<{ locale: string }>, key: PageKey): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  const p = pages[key] ? `/${pages[key]}` : "";
  const title = `${pageTitle(t, key)} | ${site.shortName}`;
  return {
    title,
    alternates: { canonical: `/${locale}${p}` },
    openGraph: { title, url: `${site.url}/${locale}${p}`, siteName: site.name, type: "website", images: ["/images/home-banner.jpg"] },
  };
}
