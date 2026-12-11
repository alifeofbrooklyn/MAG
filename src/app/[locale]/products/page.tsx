import { redirect } from "next/navigation";

/** ผลงานเด่น (Products) ย้ายไปอยู่หน้า Experience แล้ว — ลิงก์เก่าพาไปหน้านั้น */
export default function ProductsPage() {
  redirect("/en/experience#products");
}
