import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Locale } from "@/i18n";
import { pageHref } from "@/data/site";

/** แถบหัวของหน้าย่อย — ชื่อหน้า + เส้นทาง (หน้าแรก › ชื่อหน้า) */
export default function PageHero({ locale, title, subtitle }: { locale: Locale; title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 pb-14 pt-[calc(4.5rem+3.5rem)] text-white sm:pb-16 sm:pt-[calc(4.5rem+4.5rem)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
      <div className="container relative max-w-8xl">
        <nav aria-label="Breadcrumb" className="hero-in">
          <ol className="flex items-center gap-1.5 text-sm text-slate-400">
            <li>
              <Link href={pageHref(locale, "home")} className="transition-colors hover:text-white">
                {(locale as string) === "th" ? "หน้าแรก" : "Home"}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-accent-light">
              {title}
            </li>
          </ol>
        </nav>
        <h1 className="hero-in mt-4 text-4xl font-semibold tracking-tight sm:text-5xl" style={{ ["--d" as string]: "80ms" }}>
          {title}
        </h1>
        {subtitle ? <p className="hero-in mt-4 max-w-2xl text-lg text-slate-300">{subtitle}</p> : null}
        <span aria-hidden="true" className="mt-8 block h-1 w-16 rounded-full bg-accent" />
      </div>
    </section>
  );
}
