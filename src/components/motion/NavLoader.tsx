"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * ตัวโหลดตอนเปลี่ยนหน้า — จุด 8 จุดไล่กันแบบ iOS (Dots Chase)
 * - กดลิงก์ไปหน้าอื่นในเว็บ → แสดงตัวโหลด
 * - หน้าใหม่พร้อมแล้ว (URL เปลี่ยน) → ค่อย ๆ จางหาย
 * - แสดงอย่างน้อย MIN_MS เพื่อไม่ให้กระพริบ
 * ปรับสี/ขนาดได้ที่ globals.css (หัวข้อ NAV LOADER)
 */
const MIN_MS = 450;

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
  const [show, setShow] = useState(false);
  const shownAt = useRef(0);

  // กดลิงก์ภายในเว็บที่พาไปหน้าอื่น → แสดงตัวโหลด
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto|tel):/i.test(href)) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      shownAt.current = Date.now();
      setShow(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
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
    <div className="nav-loader" data-show={show} aria-hidden={!show}>
      <DotsChase />
    </div>
  );
}
