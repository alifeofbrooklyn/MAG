"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { site } from "@/data/site";

/**
 * โลโก้บริษัท (พื้นหลังโปร่งใส) แบบ "ละลาย"
 * - ตอนโลโก้โผล่บนจอ: ละลายเข้ามา (บิดแรง → ค่อย ๆ นิ่งเป็นโลโก้คมชัด)
 * - หลังจากนั้น: ไหวเป็นของเหลวเบา ๆ ตลอดเวลา (ยังอ่านออกชัด)
 * - ใช้ SVG <image> + filter ภายใน SVG จึงทำงานได้ทั้ง Chrome, Edge, Safari (Mac) และ Firefox
 * - ผู้ใช้ที่ตั้ง "ลดการเคลื่อนไหว" จะเห็นโลโก้นิ่ง ๆ
 *
 * public/images/logo-navy.png  → ใช้บนพื้นสว่าง
 * public/images/logo-white.png → ใช้บนพื้นเข้ม
 * tone="auto": บน Header — โปร่งใสทับ Hero หรือโหมดมืด = ขาว, เลื่อนลงบนพื้นขาว = น้ำเงิน
 * tone="white": ขาวเสมอ (เช่น Footer)
 */
export default function Logo({ href, tone = "auto", className = "" }: { href: string; tone?: "auto" | "white"; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const fid = `mag-liquid-${uid}`;
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const anims = Array.from(svg.querySelectorAll<SVGAnimationElement>("animate"));
    if (reduce) {
      // ปิดเอฟเฟกต์ทั้งหมด → โลโก้นิ่ง
      anims.forEach((a) => a.remove());
      svg.querySelectorAll("image").forEach((im) => im.removeAttribute("filter"));
      svg.style.opacity = "1";
      return;
    }
    const entry = svg.querySelector<SVGAnimationElement>("[data-entry]");
    const loop = svg.querySelector<SVGAnimationElement>("[data-loop]");
    let loopTimer = 0;
    let started = false;
    const play = () => {
      if (started) return;
      started = true;
      // ถ้ายังมี intro เต็มจออยู่ ให้รอจนม่านเปิดก่อนแล้วค่อยละลายเข้า
      const wait = document.documentElement.classList.contains("intro") ? 4300 : 0;
      window.setTimeout(() => {
        svg.style.opacity = "1";
        entry?.beginElement();
        // ละลายเข้าเสร็จ (1.8 วิ) → ไหวแบบของเหลวต่อไปเรื่อย ๆ
        loopTimer = window.setTimeout(() => loop?.beginElement(), 1800);
      }, wait);
    };
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && (play(), io.disconnect()), { threshold: 0.3 });
    io.observe(svg);
    return () => {
      io.disconnect();
      window.clearTimeout(loopTimer);
    };
  }, []);

  const img = "h-10 w-auto sm:h-11 overflow-visible opacity-0 transition-opacity duration-500";

  return (
    <Link href={href} aria-label={`${site.shortName} — home`} className={`inline-flex shrink-0 items-center ${className}`}>
      <svg ref={svgRef} viewBox="0 0 699 402" className={img} role="img" aria-label={site.name}>
        <defs>
          <filter id={fid} x="-15%" y="-25%" width="130%" height="150%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.045" numOctaves="2" seed="7" result="noise">
              <animate attributeName="baseFrequency" dur="7s" repeatCount="indefinite" values="0.012 0.045;0.02 0.06;0.012 0.045" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="160" xChannelSelector="R" yChannelSelector="G">
              {/* 1) ละลายเข้า: บิดแรงแล้วค่อย ๆ นิ่ง (เริ่มเมื่อโลโก้อยู่บนจอ) */}
              <animate
                data-entry=""
                attributeName="scale"
                begin="indefinite"
                dur="1.8s"
                values="160;40;0"
                keyTimes="0;0.55;1"
                calcMode="spline"
                keySplines="0.2 0.8 0.2 1;0.2 0.8 0.2 1"
                fill="freeze"
              />
              {/* 2) ไหวแบบของเหลวเบา ๆ ตลอดเวลา */}
              <animate
                data-loop=""
                attributeName="scale"
                begin="indefinite"
                dur="4.5s"
                values="0;26;8;30;0"
                keyTimes="0;0.3;0.5;0.75;1"
                repeatCount="indefinite"
              />
            </feDisplacementMap>
          </filter>
        </defs>
        {tone === "white" ? (
          <image href="/images/logo-white.png" width="699" height="402" filter={`url(#${fid})`} />
        ) : (
          <>
            <image
              href="/images/logo-navy.png"
              width="699"
              height="402"
              filter={`url(#${fid})`}
              className="dark:hidden group-data-[transparent=true]:hidden"
            />
            <image
              href="/images/logo-white.png"
              width="699"
              height="402"
              filter={`url(#${fid})`}
              className="hidden dark:block group-data-[transparent=true]:block"
            />
          </>
        )}
      </svg>
    </Link>
  );
}
