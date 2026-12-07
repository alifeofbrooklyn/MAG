import type { Dictionary, Locale } from "@/i18n";
import { site } from "@/data/site";

/** Footer — พื้น PMS 300 ข้อความกึ่งกลาง: ชื่อบริษัท / ที่อยู่ / โทร / อีเมล / ลิขสิทธิ์ */
export default function Footer({ t }: { t: Dictionary; locale: Locale; home?: boolean }) {
  return (
    <footer className="bg-brand px-5 py-3.5 text-center text-[12px] font-light leading-[1.6] text-white">
      <p className="mb-[6px] text-[14px] leading-none tracking-[1px] text-[#9FD4FF]">Mag Consultant Co., Ltd</p>
      <p className="mt-0.5">{t.company.address}</p>
      <p>
        Tel.{" "}
        <a href={site.phoneHref} className="hover:underline">
          {site.phone}
        </a>
      </p>
      <p>
        E-mail :{" "}
        <a href={`mailto:${site.email}`} className="hover:underline">
          {site.email}
        </a>
      </p>
      <p className="mt-2.5">© copyright {new Date().getFullYear()} MAG Consultant</p>
    </footer>
  );
}
