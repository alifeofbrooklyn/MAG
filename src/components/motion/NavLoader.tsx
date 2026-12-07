"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * ตัวโหลดตอนเปลี่ยนหน้า — จุด 8 จุดไล่กันแบบ iOS (Dots Chase)
 * - กดลิงก์ไปหน้าอื่นในเว็บ → แสดงตัวโหลด
 * - หน้าใหม่พร้อมแล้ว (URL เปลี่ยน) → ค่อย ๆ จางหาย
 * - เปิดเว็บ / รีเฟรชหน้า → แสดงตัวโหลดเต็มจอจนหน้าโหลดเสร็จ (ยกเว้นตอนมี Intro โลโก้)
 * - แสดงอย่างน้อย MIN_MS เพื่อไม่ให้กระพริบ
 * ปรับสี/ขนาดได้ที่ globals.css (หัวข้อ NAV LOADER)
 */
const MIN_MS = 600;

export function DotsChase({ label }: { label?: string }) {
  return (
    <div className="ld-ios" role="status" aria-label={label ?? "Loading"}>
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}

export default function NavLoader() {
  const pathname = usePathname();
  const [show, setShow] = useState(true); // เริ่มแสดงตั้งแต่โหลดหน้าแรก
  const [first, setFirst] = useState(true);
  const shownAt = useRef(0);

  // โหลดหน้าครั้งแรก: ซ่อนเมื่อรูปและไฟล์โหลดครบ (window load)
  useEffect(() => {
    if (document.documentElement.classList.contains("intro")) {
      setShow(false);
      setFirst(false);
      return;
    }
    const start = performance.now();
    const done = () => {
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      setTimeout(() => {
        setShow(false);
        setTimeout(() => setFirst(false), 400);
      }, wait);
    };
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);

  // กดลิงก์ภายในเว็บที่พาไปหน้าอื่น → แสดงตัวโหลด
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto|tel):/i.test(href)) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      shownAt.current = Date.now();
      setShow(true);
    };
    // capture: ทำงานก่อน Next Link (ซึ่งเรียก preventDefault)
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // URL เปลี่ยนแล้ว (หน้าใหม่แสดงผล) → ซ่อนตัวโหลด
  useEffect(() => {
    if (!show) return;
    const wait = Math.max(0, MIN_MS - (Date.now() - shownAt.current));
    const id = setTimeout(() => setShow(false), wait);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // กันค้าง: ถ้าโหลดไม่สำเร็จภายใน 10 วินาที ให้ซ่อนเอง
  useEffect(() => {
    if (!show) return;
    const id = setTimeout(() => setShow(false), 10000);
    return () => clearTimeout(id);
  }, [show]);

  return (
    <div className="nav-loader" data-show={show} data-first={first} aria-hidden={!show}>
      <DotsChase />
    </div>
  );
}
