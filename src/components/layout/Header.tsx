"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n";
import { pageHref, type PageKey } from "@/data/site";
import Logo from "@/components/ui/Logo";

/**
 * Header — เมนูหลักแยกเป็นหน้า ๆ (เกี่ยวกับเรา / บริการ / ผลงานเด่น / ผลงานอ้างอิง / Company Profile / ติดต่อเรา)
 * - หน้าแรก: ลอยโปร่งใสทับ Hero แล้วเปลี่ยนเป็นพื้นขาว/เบลอเมื่อเลื่อนลง
 * - หน้าอื่น: พื้นขาวตลอด และไฮไลต์เมนูของหน้าที่เปิดอยู่
 */
export default function Header({ t, locale }: { t: Dictionary; locale: Locale; home?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const current = pathname.split("/")[2] || "";
  const home = current === "";

  // เมนูหลัก — เรียงแบบ projectsasia.co.th: Home → ... → Contact Us (ปิดท้าย)
  // เพิ่ม/ลบ/สลับลำดับได้ที่นี่ (key ตรงกับ pages ใน src/data/site.ts)
  const items: { id: PageKey; label: string }[] = [
    { id: "home", label: (locale as string) === "th" ? "หน้าแรก" : "Home" },
    { id: "about", label: t.nav.about },
    { id: "services", label: t.nav.services },
    { id: "team", label: t.nav.team },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];
  const links = items.map((l) => ({ ...l, href: pageHref(locale, l.id) }));
  const active = current || "home";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ปิดเมนูมือถือเมื่อเปลี่ยนหน้า
  useEffect(() => setOpen(false), [pathname]);

  // ปิดเมนูมือถือเมื่อกด Esc / ล็อกการเลื่อนหน้าเวลาเปิดเมนู
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // หน้าแรกเป็นแบนเนอร์รูปภาพ → Header พื้นขาวทุกหน้า (ไม่โปร่งใสทับรูป)
  const transparent = false;

  return (
    <header
      data-transparent={transparent}
      className={`group fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent"
          : "border-b border-slate-200/70 bg-white/80 shadow-[0_8px_30px_-12px_rgba(3,42,87,.18)] backdrop-blur-xl dark:border-white/10 dark:bg-navy-900/80"
      }`}
    >
      <div
        className={`container flex max-w-8xl items-center justify-between gap-4 transition-all duration-500 ${
          transparent ? "h-[5.25rem]" : "h-[4.5rem]"
        }`}
      >
        <Logo href={`/${locale}`} />

        {/* แสดงเมนูเต็มตั้งแต่จอ 1024px (MacBook / โน้ตบุ๊ก) — จอเล็กกว่านั้นใช้ปุ่มเมนู */}
        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-0 xl:gap-1">
            {links.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id}>
                  <Link
                    href={l.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative whitespace-nowrap rounded-md px-2 py-2 text-[0.85rem] font-medium xl:px-3 xl:text-[0.9rem] transition-colors
                      after:absolute after:inset-x-2 xl:after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:transition-transform after:duration-300 ${transparent ? "after:bg-white" : "after:bg-accent"}
                      ${isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}
                      ${
                        transparent
                          ? "text-white/85 hover:text-white"
                          : `hover:text-brand dark:hover:text-white ${isActive ? "text-brand dark:text-white" : "text-slate-700 dark:text-slate-300"}`
                      }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md lg:hidden ${
              transparent ? "text-white hover:bg-white/10" : "text-navy hover:bg-sky-soft dark:text-white dark:hover:bg-white/10"
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* เมนูมือถือ */}
      <div id="mobile-menu" hidden={!open} className="border-t border-slate-200 bg-white lg:hidden dark:border-white/10 dark:bg-navy-900">
        <nav aria-label="Mobile" className="container max-h-[calc(100dvh-4.5rem)] overflow-y-auto py-4">
          <ul className="flex flex-col">
            {links.map((l, i) => (
              <li key={l.id} className="card-in" style={{ ["--d" as string]: `${i * 50}ms` }}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-slate-100 py-3.5 text-base font-medium text-navy dark:border-white/5 dark:text-white"
                >
                  {l.label}
                  <span className={`h-1.5 w-1.5 rounded-full ${active === l.id ? "bg-accent" : "bg-transparent"}`} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
