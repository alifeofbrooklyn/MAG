// ภาษาที่เว็บรองรับ — ภาษาแรกคือภาษาเริ่มต้น
// เว็บใช้ภาษาอังกฤษภาษาเดียว (ไฟล์ th.ts ยังเก็บไว้ ถ้าวันหลังอยากเปิดภาษาไทยให้เพิ่ม "th" กลับเข้าไป)
export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
