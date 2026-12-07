import Image from "next/image";

/** แบนเนอร์รูปเต็มจอด้านบนของแต่ละหน้า + ชื่อหน้าตัวบางมุมซ้ายบน (แบบ projectsasia.co.th) */
export default function PageBanner({ src, title, alt, tall = false }: { src: string; title?: string; alt: string; tall?: boolean }) {
  return (
    <section className={`relative w-full overflow-hidden bg-navy-900 ${tall ? "h-[220px] sm:h-[46vh] sm:min-h-[300px] lg:h-[560px]" : "h-[220px] sm:h-[38vh] sm:min-h-[260px] lg:h-[460px]"}`}>
      <Image src={src} alt={alt} fill priority sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-navy-900/45 via-transparent to-transparent" />
      {title ? (
        <h1 className="pa-title hero-in absolute left-5 top-7 max-w-[10ch] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,.35)] sm:left-[35px] sm:top-[58px]">
          {title}
        </h1>
      ) : null}
    </section>
  );
}
