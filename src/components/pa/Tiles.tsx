import Image from "next/image";
import type { ReactNode } from "react";

/**
 * ตารางช่องแบบ projectsasia.co.th — 3 คอลัมน์ ชิดกันไม่มีช่องว่าง
 * ช่องข้อความ (TextTile) สลับกับช่องรูป (ImageTile)
 */
export function TileGrid({ children, cols = 3, className = "" }: { children: ReactNode; cols?: 2 | 3 | 4; className?: string }) {
  const c = cols === 4 ? "lg:grid-cols-4 sm:grid-cols-2" : cols === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return <div className={`grid grid-cols-1 ${c} auto-rows-[minmax(300px,auto)] lg:auto-rows-[minmax(340px,auto)] ${className}`}>{children}</div>;
}

export function TextTile({
  title,
  children,
  className = "",
  center = false,
}: {
  title?: string;
  children?: ReactNode;
  className?: string;
  center?: boolean;
}) {
  return (
    <div className={`reveal flex flex-col bg-tint px-6 py-10 sm:px-8 lg:px-10 ${center ? "justify-center" : "justify-center"} ${className}`}>
      {title ? <h2 className="text-[1.6rem] font-light leading-tight tracking-[0.02em] text-navy">{title}</h2> : null}
      <div className="pa-copy mt-4 space-y-4 text-[0.95rem] leading-relaxed text-navy/80">{children}</div>
    </div>
  );
}

export function ImageTile({ src, alt, className = "", caption }: { src: string; alt: string; className?: string; caption?: string }) {
  return (
    <div className={`group relative min-h-[300px] overflow-hidden bg-navy ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
      />
      {caption ? (
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-10 text-sm font-light text-white">{caption}</span>
      ) : null}
    </div>
  );
}

export function QuoteTile({ quote, className = "" }: { quote: string; className?: string }) {
  return (
    <div className={`reveal flex flex-col items-center justify-center bg-tint px-10 py-14 text-center ${className}`}>
      <span aria-hidden="true" className="font-serif text-6xl leading-none text-brand/40">&ldquo;</span>
      <p className="mt-2 max-w-sm text-2xl font-light leading-snug tracking-[0.02em] text-navy">{quote}</p>
      <span aria-hidden="true" className="mt-4 font-serif text-6xl leading-none text-brand/40">&rdquo;</span>
    </div>
  );
}
