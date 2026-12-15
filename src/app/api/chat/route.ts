import { NextResponse } from "next/server";
import { buildSystemPrompt } from "@/lib/chatKnowledge";

/**
 * API ของแชตบอต — ส่งคำถามไปให้ AI ตอบ โดยใช้ข้อมูลบริษัทจาก src/lib/chatKnowledge.ts
 *
 * ตั้งค่าใน Vercel → Settings → Environment Variables (เลือกอย่างใดอย่างหนึ่ง):
 *   GEMINI_API_KEY     = คีย์ Google Gemini (มีแบบใช้ฟรี) → https://aistudio.google.com/apikey
 *   ANTHROPIC_API_KEY  = คีย์ Claude (เสียเงินตามการใช้งาน) → https://platform.claude.com
 *   CHAT_MODEL         = (ไม่ใส่ก็ได้) ชื่อโมเดลที่ต้องการใช้แทนค่าเริ่มต้น
 * ถ้าไม่ได้ตั้งคีย์ไว้ แชตบอตจะตอบจากคำถามที่พบบ่อย (FAQ) แทน
 */
export const runtime = "nodejs";

type Msg = { role: "user" | "assistant"; content: string };

const SYSTEM = buildSystemPrompt();
const MAX_MSGS = 12;
const MAX_LEN = 800;

// จำกัดการใช้งานแบบง่ายๆ ต่อ IP (กันคนยิงคำถามรัวๆ จนเปลืองค่า API)
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 30; // เกิน 30 ข้อความ / 10 นาที
}

async function askGemini(key: string, msgs: Msg[]) {
  const model = process.env.CHAT_MODEL || "gemini-flash-latest";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: msgs.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      generationConfig: { maxOutputTokens: 500, temperature: 0.3 },
    }),
  });
  if (!res.ok) throw new Error(`gemini ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const data = await res.json();
  const text: string = (data?.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? "").join("").trim();
  if (!text) throw new Error("gemini empty");
  return text;
}

async function askClaude(key: string, msgs: Msg[]) {
  const model = process.env.CHAT_MODEL || "claude-haiku-5-5";
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model, max_tokens: 500, temperature: 0.3, system: SYSTEM, messages: msgs }),
  });
  if (!res.ok) throw new Error(`claude ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const data = await res.json();
  const text: string = (data?.content ?? []).map((b: { type: string; text?: string }) => (b.type === "text" ? b.text : "")).join("").trim();
  if (!text) throw new Error("claude empty");
  return text;
}

export async function POST(req: Request) {
  const { GEMINI_API_KEY, ANTHROPIC_API_KEY } = process.env;
  if (!GEMINI_API_KEY && !ANTHROPIC_API_KEY) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // รับเฉพาะข้อความล่าสุด สลับ user/assistant และต้องจบด้วยคำถามของผู้ใช้
  const raw = Array.isArray(body.messages) ? body.messages : [];
  let msgs: Msg[] = raw
    .filter((m): m is Msg => !!m && typeof m === "object" && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_LEN) }))
    .filter((m) => m.content)
    .slice(-MAX_MSGS);
  while (msgs.length && msgs[0].role !== "user") msgs = msgs.slice(1);
  // รวมข้อความที่บทบาทเดียวกันติดกัน (AI ต้องการ user/assistant สลับกัน)
  msgs = msgs.reduce<Msg[]>((acc, m) => {
    const last = acc[acc.length - 1];
    if (last && last.role === m.role) last.content += `\n${m.content}`;
    else acc.push({ ...m });
    return acc;
  }, []);
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  try {
    const reply = GEMINI_API_KEY ? await askGemini(GEMINI_API_KEY, msgs) : await askClaude(ANTHROPIC_API_KEY!, msgs);
    return NextResponse.json({ ok: true, reply });
  } catch (err) {
    console.error("[chat]", err);
    return NextResponse.json({ ok: false, error: "ai_error" }, { status: 502 });
  }
}
