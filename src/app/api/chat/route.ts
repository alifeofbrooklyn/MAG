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
export const maxDuration = 60; // วินาที — เผื่อเวลาให้ลองหลายรุ่นเมื่อ AI ไม่ว่าง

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

/** ข้อผิดพลาดจาก AI พร้อมรหัสสถานะ (ส่งกลับไปให้หน้าเว็บแบบย่อ เพื่อหาสาเหตุได้ — ไม่มีคีย์หลุด) */
class AiError extends Error {
  constructor(public detail: string) {
    super(detail);
  }
}

// ลองรุ่น Gemini ตามลำดับ (รุ่นเร็วก่อน) — ถ้ารุ่นไหนไม่ว่าง/ไม่มีแล้ว/ช้าเกิน จะลองรุ่นถัดไปให้อัตโนมัติ
const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-flash-lite-latest", "gemini-flash-latest", "gemini-2.5-flash-lite"];

/** เรียก Gemini 1 ครั้ง — thinking: ปิดการ "คิดก่อนตอบ" ให้ตอบเร็วขึ้น (บางรุ่นไม่รองรับ จะลองใหม่แบบไม่ปิด) */
function callGemini(key: string, model: string, msgs: Msg[], thinkingOff: boolean, timeout: number) {
  return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: msgs.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      generationConfig: {
        maxOutputTokens: 1024,
        temperature: 0.3,
        ...(thinkingOff ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
      },
    }),
    signal: AbortSignal.timeout(timeout),
  });
}

async function askGemini(key: string, msgs: Msg[]) {
  const models = process.env.CHAT_MODEL ? [process.env.CHAT_MODEL, ...GEMINI_MODELS] : GEMINI_MODELS;
  const tried: string[] = [];
  const start = Date.now();
  for (const model of models) {
    // ใช้เวลารวมไม่เกิน ~40 วิ / รุ่นละไม่เกิน 12 วิ
    const left = 40_000 - (Date.now() - start);
    if (left < 4_000) break;
    let res: Response;
    try {
      res = await callGemini(key, model, msgs, true, Math.min(12_000, left));
      // รุ่นที่ไม่ให้ปิด thinking จะตอบ 400 → ลองรุ่นเดิมอีกครั้งแบบไม่ปิด
      if (res.status === 400) res = await callGemini(key, model, msgs, false, Math.min(12_000, 40_000 - (Date.now() - start)));
    } catch {
      tried.push(`${model}:timeout`);
      continue;
    }
    if (res.ok) {
      const data = await res.json();
      const text: string = (data?.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? "").join("").trim();
      if (text) {
        if (tried.length) console.warn(`[chat] gemini fallback used ${model} after: ${tried.join(", ")}`);
        return { text, model, tried };
      }
      tried.push(`${model}:empty:${data?.candidates?.[0]?.finishReason ?? data?.promptFeedback?.blockReason ?? "?"}`);
      continue;
    }
    const body = (await res.text()).slice(0, 300);
    console.error(`[chat] gemini ${model} ${res.status}: ${body}`);
    tried.push(`${model}:${res.status}`);
    // 400 (ซ้ำ)/401/403 = คีย์ผิดหรือไม่มีสิทธิ์ → ลองรุ่นอื่นก็ไม่ช่วย
    // 404 รุ่นไม่มีแล้ว / 429 โควตารุ่นนี้เต็ม / 500, 503 เซิร์ฟเวอร์ Google ไม่ว่าง → ลองรุ่นถัดไป
    if ([401, 403].includes(res.status) || (res.status === 400 && /API key/i.test(body))) break;
  }
  throw new AiError(`gemini ${tried.join(", ") || "no-attempt"}`);
}

async function askClaude(key: string, msgs: Msg[]) {
  const model = process.env.CHAT_MODEL || "claude-haiku-5-5";
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model, max_tokens: 500, temperature: 0.3, system: SYSTEM, messages: msgs }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) {
    console.error(`[chat] claude ${model} ${res.status}: ${(await res.text()).slice(0, 300)}`);
    throw new AiError(`claude:${model}:${res.status}`);
  }
  const data = await res.json();
  const text: string = (data?.content ?? []).map((b: { type: string; text?: string }) => (b.type === "text" ? b.text : "")).join("").trim();
  if (!text) throw new AiError(`claude:${model}:empty`);
  return { text, model, tried: [] as string[] };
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
    const r = GEMINI_API_KEY ? await askGemini(GEMINI_API_KEY, msgs) : await askClaude(ANTHROPIC_API_KEY!, msgs);
    // model / tried = รุ่นที่ตอบ และรุ่นที่ลองแล้วไม่สำเร็จ (ไว้ดูสาเหตุถ้าตอบช้า)
    return NextResponse.json({ ok: true, reply: r.text, model: r.model, tried: r.tried });
  } catch (err) {
    console.error("[chat]", err);
    const detail = err instanceof AiError ? err.detail : "network";
    return NextResponse.json({ ok: false, error: "ai_error", detail }, { status: 502 });
  }
}
