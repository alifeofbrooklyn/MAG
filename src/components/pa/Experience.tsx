"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Building, Building2, Gem, Home, Hotel, Palmtree, type LucideIcon } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { projects, type ProjectCategory } from "@/data/projects";
import { products } from "@/data/products";

/**
 * Experience แบบ projectsasia.co.th
 * แถบ "Highlighted Projects" → ไอคอนหมวด → แบนเนอร์หมวด → รายการโครงการ (รูปซ้าย ข้อความขวา)
 */
type Key = ProjectCategory | "featured";

const ICONS: Partial<Record<Key, LucideIcon>> = {
  hotel: Hotel,
  resort: Palmtree,
  residential: Home,
  mixedUse: Building2,
  commercial: Building,
  featured: Gem,
};

const SERVICE: Record<string, string> = { pm: "Project Management", cm: "Construction Management", qs: "Quantity Surveying" };

export default function Experience({ t, locale }: { t: Dictionary; locale: Locale }) {
  const cats = useMemo(() => {
    const seen: ProjectCategory[] = [];
    projects.forEach((p) => !seen.includes(p.category) && seen.push(p.category));
    return [...seen, "featured"] as Key[];
  }, []);
  const [cat, setCat] = useState<Key>(cats[0]);

  // เปิดจากลิงก์ #products (หน้า Products เดิม) → ไปหมวดผลงานเด่น
  useEffect(() => {
    if (location.hash === "#products") setCat("featured");
  }, []);

  const label = (k: Key) => (k === "featured" ? t.products.title : t.projects.categories[k]);
  const list =
    cat === "featured"
      ? products.map((p) => ({ key: p.slug, image: p.image, name: p.name, place: undefined as string | undefined, info: p.type[locale], detail: undefined as string | undefined, desc: undefined as string | undefined }))
      : projects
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
    <div id="products">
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
        <p className="absolute right-6 top-1/2 max-w-[14ch] -translate-y-1/2 pa-title text-right text-white sm:right-12">
          {label(cat)}
        </p>
      </div>

      <ul className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
        {list.map((p) => (
          <li key={p.key} className="grid gap-8 border-b border-navy/25 py-10 last:border-b-0 md:grid-cols-[minmax(0,380px)_1fr] md:items-center">
            <div className="relative aspect-[4/3] overflow-hidden bg-tint">
              <Image src={p.image} alt={p.name} fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover" />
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
                <div>
                  <dt className="inline">{cat === "featured" ? "Type : " : "Services : "}</dt>
                  <dd className="inline">{p.info}</dd>
                </div>
              </dl>
              {p.detail ? <p className="mt-[15px]">{p.detail}</p> : null}
              {p.desc ? <p className="mt-[15px] line-clamp-4">{p.desc}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
