"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Building, Building2, Home, Hotel, type LucideIcon } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { projects, type ProjectCategory } from "@/data/projects";

/**
 * Experience แบบ projectsasia.co.th
 * แถบ "Highlighted Projects" → ไอคอนหมวด → แบนเนอร์หมวด → รายการโครงการ
 * (รูปใหญ่ซ้าย ข้อความขวา คั่นแต่ละโครงการด้วยเส้นเข้ม)
 * หมวดและลำดับมาจาก src/data/projects.ts / ชื่อหมวดอยู่ที่ src/i18n/en.ts → projects.categories
 */
const ICONS: Partial<Record<ProjectCategory, LucideIcon>> = {
  hotel: Hotel,
  residential: Home,
  mixedUse: Building2,
  commercial: Building,
};

const SERVICE: Record<string, string> = { pm: "Project Management", cm: "Construction Management", qs: "Quantity Surveying" };

export default function Experience({ t, locale }: { t: Dictionary; locale: Locale }) {
  const cats = useMemo(() => {
    const seen: ProjectCategory[] = [];
    projects.forEach((p) => !seen.includes(p.category) && seen.push(p.category));
    return seen;
  }, []);
  const [cat, setCat] = useState<ProjectCategory>(cats[0]);

  const label = (k: ProjectCategory) => t.projects.categories[k];
  const list = projects
    .filter((p) => p.category === cat)
    .map((p) => ({
      key: p.image,
      image: p.image,
      name: p.name[locale],
      place: p.location?.[locale],
      info: p.services.map((s) => SERVICE[s]).join(" · "),
      detail: p.detail?.[locale],
      desc: p.description?.[locale],
    }));

  return (
    <div>
      <div className="bg-brand-dark px-5 py-6 sm:px-8 lg:px-10">
        <h1 className="pa-h2 text-white">Highlighted Projects</h1>
      </div>

      <nav aria-label="Project categories" className="bg-brand px-4 py-6">
        <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-4 gap-y-5 sm:gap-x-8">
          {cats.map((k) => {
            const Icon = ICONS[k] ?? Building;
            const on = k === cat;
            return (
              <li key={k}>
                <button type="button" onClick={() => setCat(k)} aria-pressed={on} className="group flex w-[110px] flex-col items-center gap-2 text-center">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                      on ? "bg-white text-brand" : "bg-white/15 text-white group-hover:bg-white/25"
                    }`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className={`text-[14px] font-light leading-[1.3] ${on ? "text-white" : "text-white/75"}`}>{label(k)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="relative h-[220px] overflow-hidden bg-brand-dark sm:h-[260px]">
        {list[0] ? <Image key={list[0].image} src={list[0].image} alt="" fill sizes="100vw" className="object-cover opacity-75" /> : null}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-dark/25 to-brand-dark/75" />
        <p className="absolute right-6 top-1/2 max-w-[14ch] -translate-y-1/2 pa-title text-right text-white sm:right-12">{label(cat)}</p>
      </div>

      {/* รายการโครงการ: รูปใหญ่ซ้าย (~40%) / ชื่อ+รายละเอียดอยู่กึ่งกลางแนวตั้ง / เส้นคั่นเข้ม 2px ยาวเกือบเต็มจอ */}
      <ul className="px-5 sm:px-8 lg:px-10">
        {list.map((p) => (
          <li key={p.key} className="border-b-2 border-navy last:border-b-0">
            <div className="mx-auto grid max-w-6xl gap-6 py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-10 md:py-12">
              <div className="relative aspect-[4/3] overflow-hidden bg-tint md:aspect-[5/6]">
                <Image src={p.image} alt={p.name} fill sizes="(min-width: 1152px) 470px, (min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="pa-text text-navy">
                <h2 className="pa-h3 mb-[15px] text-navy">{p.name}</h2>
                <dl>
                  {p.place ? (
                    <div>
                      <dt className="inline">Place : </dt>
                      <dd className="inline">{p.place}</dd>
                    </div>
                  ) : null}
                  {p.info ? (
                    <div>
                      <dt className="inline">Services : </dt>
                      <dd className="inline">{p.info}</dd>
                    </div>
                  ) : null}
                </dl>
                {p.detail ? <p className="mt-[15px]">{p.detail}</p> : null}
                {p.desc ? <p className="mt-[15px]">{p.desc}</p> : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
