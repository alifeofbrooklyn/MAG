import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

/**
 * เว็บใช้ภาษาอังกฤษภาษาเดียว: ทุก URL ที่ไม่มี /en นำหน้าจะพาไป /en
 * ลิงก์เก่าภาษาไทย (/th/...) จะพาไปหน้าเดียวกันภาษาอังกฤษ (/en/...)
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (isLocale(first)) return NextResponse.next();
  const rest = first === "th" ? pathname.slice(3) : pathname === "/" ? "" : pathname;
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${rest}`;
  return NextResponse.redirect(url, 308);
}
export const config = {
  // ไม่ redirect ไฟล์ระบบ, api, รูปภาพ และไฟล์ที่มีนามสกุล
  matcher: ["/((?!api|_next|images|favicon.ico|icon|apple-icon|robots.txt|sitemap.xml|.*\\..*).*)"],
};
