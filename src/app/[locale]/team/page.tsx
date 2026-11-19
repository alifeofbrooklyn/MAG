import { redirect } from "next/navigation";

/**
 * หน้า Meet Our Team ถูกนำออกแล้ว (ไม่แสดงรายชื่อผู้บริหารบนเว็บ)
 * ลิงก์เก่า /th/team หรือ /en/team จะพากลับไปหน้าแรก
 */
export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect(`/${locale === "en" ? "en" : "th"}`);
}
