import Image from "next/image";
import banner from "../../../public/images/home-banner.jpg";

/**
 * แบนเนอร์หน้าแรก — รูปเดียวเต็มความกว้าง (แทน Hero เดิม)
 * เปลี่ยนรูปได้ที่ public/images/home-banner.jpg (สัดส่วนประมาณ 2034 × 773)
 */
export default function HomeBanner({ alt }: { alt: string }) {
  return (
    <section aria-label={alt} className="bg-navy-900 pt-[4.5rem]">
      <Image src={banner} alt={alt} priority sizes="100vw" placeholder="blur" className="block h-auto w-full" />
    </section>
  );
}
