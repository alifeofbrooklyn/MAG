"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { pageHref, pages, type PageKey } from "@/data/site";

/**
 * Header แบบ projectsasia.co.th
 * - แถบสี PMS 300 สูง 72px ติดด้านบนตลอด
 * - โลโก้ซ้าย / เมนูขวา คั่นแต่ละเมนูด้วยเส้นแนวตั้ง ตัวหนังสือชิดล่าง
 * - เมนูของหน้าที่เปิดอยู่เป็นตัวหนา
 */
export default function Header({ t, locale }: { t: Dictionary; locale: Locale; home?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  // หา key ของหน้าที่เปิดอยู่จาก URL (เช่น /en/who-we-are → about)
  const seg = pathname.split("/")[2] || "";
  // (บางครั้ง Next คืนชื่อโฟลเดอร์เดิม เช่น /en/services จึงเทียบทั้ง URL ใหม่และชื่อ key)
  const active = (Object.keys(pages) as PageKey[]).find((k) => k !== "home" && (pages[k] === seg || k === seg)) ?? "home";

  // เมนูหลัก — เพิ่ม/ลบ/สลับลำดับได้ที่นี่ (key ตรงกับ pages ใน src/data/site.ts)
  const items: { id: PageKey; label: string }[] = [
    { id: "home", label: (locale as string) === "th" ? "หน้าแรก" : "Home" },
    { id: "about", label: t.nav.about },
    { id: "services", label: t.nav.services },
    { id: "team", label: t.nav.team },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="relative z-50 bg-brand text-white lg:fixed lg:inset-x-0 lg:top-0 lg:shadow-[0_2px_14px_rgba(0,0,0,.18)]">
      {/* ===== มือถือ / แท็บเล็ต (แบบ projectsasia): โลโก้กลาง + ปุ่ม Menu กลาง + รายการเมนูลงมา ===== */}
      <div className="flex flex-col items-center px-5 pb-6 pt-7 lg:hidden">
        <Link href={pageHref(locale, "home")} aria-label="MAG CONSULTANT — Home">
          <Image src="/images/logo-mag.webp" alt="MAG CONSULTANT CO., LTD." width={389} height={181} priority className="h-[60px] w-auto" />
        </Link>
        <div className="relative mt-6 w-[200px]">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-9 w-full items-center border border-white/50 bg-white/15 px-2.5 text-[15px] font-light text-white"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            <span className="flex-1 pr-6 text-center">{t.nav.menu}</span>
          </button>
          <nav id="mobile-menu" hidden={!open} aria-label="Mobile" className="absolute inset-x-0 top-full border border-t-0 border-white/50 bg-white shadow-lg">
            <ul className="py-1.5">
              {items.map((l) => (
                <li key={l.id}>
                  <Link
                    href={pageHref(locale, l.id)}
                    onClick={() => setOpen(false)}
                    aria-current={active === l.id ? "page" : undefined}
                    className={`block px-3 py-2 text-center text-[13px] ${active === l.id ? "bg-sky-soft font-normal text-brand" : "font-light text-navy/80"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* ===== จอคอม: โลโก้ซ้าย เมนูขวา คั่นด้วยเส้น ===== */}
      <div className="hidden h-[72px] items-stretch justify-between pl-8 lg:flex">
        <Link href={pageHref(locale, "home")} className="flex items-center" aria-label="MAG CONSULTANT — Home">
          <Image src="/images/logo-mag.webp" alt="MAG CONSULTANT CO., LTD." width={389} height={181} priority className="h-12 w-auto" />
        </Link>
        <nav aria-label="Main">
          <ul className="flex h-full">
            {items.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id} className="h-full border-l border-white/30">
                  <Link
                    href={pageHref(locale, l.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex h-full items-end px-[15px] pb-[14px] text-[14px] leading-[1.2] transition-colors ${
                      isActive ? "bg-white/10 font-bold text-white" : "font-light text-white/90 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
