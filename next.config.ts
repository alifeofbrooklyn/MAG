import type { NextConfig } from "next";

/** URL ที่ตรงกับชื่อหน้า → โฟลเดอร์หน้าในโค้ด (src/app/[locale]/...) */
const pageUrls: Record<string, string> = {
  "who-we-are": "about",
  "what-we-do": "services",
  "the-management-team": "team",
  experience: "projects",
  "contact-us": "contact",
};

const nextConfig: NextConfig = {
  // URL เก่า (/en/about ฯลฯ) → พาไป URL ใหม่แบบถาวร
  async redirects() {
    return Object.entries(pageUrls).map(([url, folder]) => ({
      source: `/:locale(en|th)/${folder}`,
      destination: `/en/${url}`,
      permanent: true,
    }));
  },
  // URL ใหม่ → แสดงหน้าจากโฟลเดอร์เดิม (ที่อยู่บนเบราว์เซอร์ยังเป็น URL ใหม่)
  async rewrites() {
    return Object.entries(pageUrls).map(([url, folder]) => ({
      source: `/en/${url}`,
      destination: `/en/${folder}`,
    }));
  },
  images: {
    // อนุญาตรูปจาก Unsplash (รูปตัวอย่าง) — ถ้าเปลี่ยนเป็นรูปของบริษัทใน /public/images แล้ว ลบส่วนนี้ได้
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
