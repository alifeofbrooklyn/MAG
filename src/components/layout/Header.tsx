"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { pageHref, type PageKey } from "@/data/site";

/**
 * Header แบบ projectsasia.co.th
 * - แถบสี PMS 300 สูง 72px ติดด้านบนตลอด
 * - โลโก้ซ้าย / เมนูขวา คั่นแต่ละเมนูด้วยเส้นแนวตั้ง ตัวหนังสือชิดล่าง
 * - เมนูของหน้าที่เปิดอยู่เป็นตัวหนา
 */
export default function Header({ t, locale }: { t: Dictionary; locale: Locale; home?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const active = pathname.split("/")[2] || "home";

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
    document.body.style.overflow = open ? "hidden" : "";
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand text-white shadow-[0_2px_14px_rgba(0,0,0,.18)]">
      <div className="flex h-[72px] items-stretch justify-between pl-5 sm:pl-8">
        <Link href={pageHref(locale, "home")} className="flex items-center" aria-label="MAG CONSULTANT — Home">
          <Image src="/images/logo-white.png" alt="MAG CONSULTANT CO., LTD." width={120} height={62} priority className="h-11 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex h-full">
            {items.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id} className="h-full border-l border-white/30">
                  <Link
                    href={pageHref(locale, l.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex h-full items-end px-4 pb-3 text-[0.88rem] tracking-[0.01em] transition-colors xl:px-5 ${
                      isActive ? "bg-white/10 font-semibold text-white" : "font-light text-white/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.nav.close : t.nav.menu}
          className="flex w-[72px] items-center justify-center border-l border-white/30 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* เมนูมือถือ */}
      <nav id="mobile-menu" hidden={!open} aria-label="Mobile" className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/20 bg-brand-dark lg:hidden">
        <ul>
          {items.map((l) => (
            <li key={l.id} className="border-b border-white/10">
              <Link
                href={pageHref(locale, l.id)}
                onClick={() => setOpen(false)}
                className={`block px-6 py-4 text-base ${active === l.id ? "font-semibold text-white" : "font-light text-white/85"}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
