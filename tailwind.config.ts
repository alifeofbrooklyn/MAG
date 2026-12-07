import type { Config } from "tailwindcss";

/**
 * สีหลักของแบรนด์ MAG CONSULTANT — PMS 300 (#005EB8) แก้ที่นี่ที่เดียว ทั้งเว็บจะเปลี่ยนตาม
 * brand/accent = PMS 300, navy = น้ำเงินเข้มโทนเดียวกัน (พื้นหลังส่วนสีเข้ม)
 */
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" } },
    extend: {
      colors: {
        navy: { DEFAULT: "#032A57", 900: "#021B3A", 800: "#032A57", 700: "#0A3A73" },
        brand: { DEFAULT: "#005EB8", dark: "#004A92" },
        accent: { DEFAULT: "#005EB8", light: "#5FA3E8" },
        sky: { soft: "#E8F1FB" },
        // พื้นช่องข้อความแบบ projectsasia (โทนฟ้าอ่อนของ PMS 300)
        tint: "#EEF4FB",
        ink: "#1F2933",
        mist: "#F3F7FC",
      },
      fontFamily: {
        // ฟอนต์แบบเว็บ projectsasia.co.th = Helvetica Neue
        // Mac / iPhone / iPad มี Helvetica Neue ในเครื่อง → ใช้ตัวจริง
        // Windows / Android ไม่มี → ใช้ Inter (มีน้ำหนักบาง 100–300 จริง ให้ตัวหนังสือเรียวบางแบบ Helvetica Neue Light)
        sans: ['"Helvetica Neue"', '"Inter Variable"', "Helvetica", "Arial", "sans-serif"],
      },
      maxWidth: { "8xl": "88rem" },
      boxShadow: {
        card: "0 1px 2px rgba(3,42,87,.04), 0 8px 24px -12px rgba(3,42,87,.18)",
        lift: "0 2px 4px rgba(3,42,87,.06), 0 20px 40px -16px rgba(3,42,87,.28)",
      },
    },
  },
  plugins: [],
};
export default config;
