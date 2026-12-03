import { redirect } from "next/navigation";

/** หน้า Company Profile ถูกนำออกแล้ว — ลิงก์เก่าพากลับหน้าแรก */
export default function ProfilePage() {
  redirect("/en");
}
