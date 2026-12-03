import { DotsChase } from "@/components/motion/NavLoader";

/** แสดงระหว่างรอหน้าใหม่จากเซิร์ฟเวอร์ */
export default function Loading() {
  return (
    <div className="nav-loader" data-show="true">
      <DotsChase />
    </div>
  );
}
