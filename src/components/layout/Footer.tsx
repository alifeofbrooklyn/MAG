import type { Dictionary, Locale } from "@/i18n";
import { site } from "@/data/site";

/** Footer แบบ projectsasia.co.th — ชื่อบริษัท ที่อยู่ โทร อีเมล อยู่กึ่งกลาง */
export default function Footer({ t }: { t: Dictionary; locale: Locale; home?: boolean }) {
  return (
    <footer className="bg-navy-900 px-5 py-10 text-center text-[0.8rem] font-light leading-7 text-white/85">
      <p className="text-[0.95rem] text-accent-light">{site.name}</p>
      <p className="mx-auto mt-2 max-w-xl">{t.company.address}</p>
      <p>
        Tel.{" "}
        <a href={site.phoneHref} className="hover:text-white hover:underline">
          {site.phone}
        </a>
      </p>
      <p>
        E-mail :{" "}
        <a href={`mailto:${site.email}`} className="underline underline-offset-2 hover:text-white">
          {site.email}
        </a>
      </p>
      <p className="mt-5 text-[0.72rem] text-white/45">© copyright {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
