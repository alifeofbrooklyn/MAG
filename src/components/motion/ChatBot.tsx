"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Send, X } from "lucide-react";
import { pageHref } from "@/data/site";

/**
 * แชตบอตมุมขวาล่าง — พิมพ์ถาม = ให้ AI ตอบจากข้อมูลบริษัท (/api/chat) / ปุ่มคำถามด่วน = ตอบจาก FAQ ทันที
 * ถ้ายังไม่ได้ตั้งค่าคีย์ AI ใน Vercel จะตอบจาก FAQ แทนทั้งหมด
 * - กดปุ่มคำถามด่วน หรือพิมพ์ถาม (รองรับคำค้นทั้งอังกฤษและไทย)
 * - ถ้าไม่เข้าใจคำถาม จะแนะนำให้ติดต่อบริษัทโดยตรง
 * - มีมาสคอต MAG (public/images/mascot/) ที่ปุ่ม หัวแชต และคำทักทายที่เด้งขึ้นมาตอนเข้าเว็บ
 * แก้คำตอบ / เพิ่มคำถาม ได้ที่ TOPICS ด้านล่าง / แก้คำทักทายที่ GREETING
 */

const GREETING = "Hi there! Welcome to MAG CONSULTANT.";
const GREETING_SUB = "Need help with your project? Ask me anything!";
const HEAD = "/images/mascot/head.webp";
const WAVE = "/images/mascot/wave.webp";
/** ภาพมาสคอตรอบตัว (หน้า → เฉียง → ข้าง → หลัง → หลังเฉียง) ใช้หมุนแบบ 3D ตอนเอาเมาส์ชี้ */
const TURN = ["front", "q1", "side", "back", "q3"].map((n) => `/images/mascot/${n}.webp`);

/**
 * มาสคอตทั้งตัวแบบ 3D: ลอยขึ้นลง + เงาที่พื้น / เอียงตามเมาส์ (perspective) / ชี้แล้วหมุนรอบตัว
 * pose: "front" ปกติ, "wave" ตอนทักทาย
 */
function Mascot3D({ pose, onClick, open }: { pose: "front" | "wave"; onClick: () => void; open: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [frame, setFrame] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const spin = useRef<number | null>(null);

  // เอียงตัวตามตำแหน่งเมาส์ (เฉพาะคอม และไม่ได้ตั้งค่าลดการเคลื่อนไหว)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
        const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
        setTilt({ x: Math.max(-1, Math.min(1, dy)) * -10, y: Math.max(-1, Math.min(1, dx)) * 28 });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // ชี้เมาส์ = หมุนรอบตัว 1 รอบ
  const startSpin = () => {
    if (spin.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    spin.current = window.setInterval(() => {
      i += 1;
      setFrame(i % TURN.length);
      if (i >= TURN.length) {
        window.clearInterval(spin.current!);
        spin.current = null;
        setFrame(0);
      }
    }, 110);
  };
  useEffect(() => () => void (spin.current && window.clearInterval(spin.current)), []);

  const src = pose === "wave" && frame === 0 ? WAVE : TURN[frame];
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      onPointerEnter={startSpin}
      aria-label={open ? "Close chat" : "Chat with MAG assistant"}
      aria-expanded={open}
      className="mascot-3d fixed bottom-1 right-2 z-50 h-[132px] w-[80px] sm:right-3"
      style={{ perspective: "500px" }}
    >
      <span aria-hidden="true" className="mascot-shadow absolute bottom-1 left-1/2 h-3 w-14 -translate-x-1/2 rounded-[50%] bg-navy/40 blur-[3px]" />
      <span className="mascot-bob absolute inset-0 block">
        <span
          className="absolute inset-0 block transition-transform duration-200 ease-out"
          style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transformStyle: "preserve-3d" }}
        >
          {/* โหลดทุกท่าไว้ก่อน แล้วสลับด้วยการซ่อน/แสดง → หมุนลื่นไม่กระพริบ */}
          {[...TURN, WAVE].map((u) => (
            <Image
              key={u}
              src={u}
              alt=""
              fill
              sizes="80px"
              priority={u === TURN[0]}
              className={`object-contain object-bottom drop-shadow-[0_6px_10px_rgba(3,42,87,.25)] ${u === src ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </span>
      </span>
      {open ? (
        <span className="absolute -top-1 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white shadow-lift">
          <X className="h-4 w-4" aria-hidden="true" />
        </span>
      ) : null}
    </button>
  );
}

const Avatar = ({ size }: { size: number }) => (
  <span className="relative block shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-white/80" style={{ width: size, height: size }}>
    <Image src={HEAD} alt="" fill sizes={`${size}px`} className="object-cover" />
  </span>
);

type Info = { phone: string; phoneHref: string; email: string; address: string; hours: string; mapLink: string; locale: string };
type Topic = { id: string; label: string; keywords: string[]; answer: (i: Info) => ReactNode };

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="text-brand underline underline-offset-2">
    {children}
  </Link>
);

const TOPICS: Topic[] = [
  {
    id: "services",
    label: "Our services",
    keywords: ["service", "pm", "cm", "qs", "project management", "construction management", "quantity", "survey", "what do you do", "บริการ", "ทำอะไร", "งานอะไร", "ควบคุมงาน", "บริหารโครงการ", "ประมาณราคา", "ถอดแบบ"],
    answer: (i) => (
      <>
        We provide three core services: <b className="font-normal">Project Management (PM)</b>,{" "}
        <b className="font-normal">Construction Management (CM)</b> and <b className="font-normal">Quantity Surveying (QS)</b> — from initial
        concept to final close-out. More on <A href={pageHref(i.locale, "services")}>What We Do</A>.
      </>
    ),
  },
  {
    id: "projects",
    label: "Our projects",
    keywords: ["project", "experience", "portfolio", "hotel", "resort", "residential", "retail", "factory", "warehouse", "work", "ผลงาน", "โครงการ", "โรงแรม", "รีสอร์ท", "บ้าน", "ที่พักอาศัย", "อาคาร"],
    answer: (i) => (
      <>
        Our team has worked on more than 100 projects — hotels &amp; resorts, residential, mixed-use, offices &amp; retail, and factories &amp; warehouses.
        See highlights on <A href={pageHref(i.locale, "projects")}>Experience</A>.
      </>
    ),
  },
  {
    id: "contact",
    label: "Contact details",
    keywords: ["contact", "phone", "call", "tel", "email", "e-mail", "mail", "reach", "line", "ติดต่อ", "เบอร์", "โทร", "อีเมล", "เมล", "ไลน์"],
    answer: (i) => (
      <>
        Tel. <a href={i.phoneHref} className="text-brand underline underline-offset-2">{i.phone}</a>
        <br />
        E-mail: <a href={`mailto:${i.email}`} className="text-brand underline underline-offset-2">{i.email}</a>
        <br />
        Or send us a message on <A href={pageHref(i.locale, "contact")}>Contact Us</A>.
      </>
    ),
  },
  {
    id: "hours",
    label: "Office hours",
    keywords: ["hour", "open", "time", "when", "office hours", "เวลา", "เปิด", "ปิด", "ทำการ", "วันไหน", "กี่โมง"],
    answer: (i) => <>Our office hours are {i.hours}.</>,
  },
  {
    id: "location",
    label: "Office location",
    keywords: ["where", "address", "location", "located", "map", "direction", "office", "ที่อยู่", "อยู่ที่ไหน", "อยู่ไหน", "ที่ตั้ง", "ตั้งอยู่", "ตำแหน่ง", "แผนที่", "ออฟฟิศ", "สำนักงาน", "เดินทาง", "ไปยังไง", "พิกัด"],
    answer: (i) => (
      <>
        {i.address}
        <br />
        <a href={i.mapLink} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">
          Open in Google Maps
        </a>
      </>
    ),
  },
  {
    id: "quote",
    label: "Request a quotation",
    keywords: ["quote", "quotation", "price", "cost", "fee", "budget", "hire", "proposal", "ราคา", "ค่าบริการ", "ใบเสนอราคา", "จ้าง", "เท่าไหร่", "เท่าไร", "ค่าใช้จ่าย"],
    answer: (i) => (
      <>
        Every project is different, so we prepare a proposal based on your scope. Please share your project details on{" "}
        <A href={pageHref(i.locale, "contact")}>Contact Us</A> or call <a href={i.phoneHref} className="text-brand underline underline-offset-2">{i.phone}</a>.
      </>
    ),
  },
  {
    id: "team",
    label: "Management team",
    keywords: ["team", "management", "who", "people", "director", "ceo", "ทีม", "ผู้บริหาร", "ผู้จัดการ", "เจ้าของ", "ใครบ้าง"],
    answer: (i) => (
      <>
        Our management team is led by Sirichai Prasitsangaree, Witsanu Baikasem and Watcharasak Hirunroj. Meet them on{" "}
        <A href={pageHref(i.locale, "team")}>The Management Team</A>.
      </>
    ),
  },
  {
    id: "about",
    label: "About MAG",
    keywords: ["about", "company", "mag", "history", "who are you", "experience year", "เกี่ยวกับ", "บริษัท", "ประวัติ"],
    answer: (i) => (
      <>
        MAG CONSULTANT is a project management consultancy in Thailand with over twenty years of team experience. Read more on{" "}
        <A href={pageHref(i.locale, "about")}>Who We Are</A>.
      </>
    ),
  },
];

const QUICK = ["services", "projects", "quote", "contact", "hours", "location"];

/** text = ข้อความล้วนที่ส่งไปเป็นประวัติแชตให้ AI */
type Msg = { from: "bot" | "user"; body: ReactNode; text: string };

const WELCOME = "Hi there! Welcome to MAG CONSULTANT. I'm here to help — ask me about our services, projects, or how to get in touch.";

/** แปลงคำตอบจาก AI (ข้อความล้วน) เป็นลิงก์ที่กดได้: URL / อีเมล / เบอร์โทร */
function Linkify({ text }: { text: string }) {
  const re = /(https?:\/\/[^\s)]+[^\s).,!?]|[\w.+-]+@[\w-]+\.[\w.]+[\w]|\+66[\d\s-]{8,13}\d)/g;
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    const v = m[0];
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const href = v.startsWith("http") ? v : v.includes("@") ? `mailto:${v}` : `tel:${v.replace(/[\s-]/g, "")}`;
    out.push(
      <a key={i} href={href} target={v.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="break-all text-brand underline underline-offset-2">
        {v.replace(/^https?:\/\/(www\.)?/, "")}
      </a>,
    );
    last = i + v.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <span className="whitespace-pre-line">{out}</span>;
}

function match(text: string) {
  const q = text.toLowerCase();
  let best: Topic | undefined;
  let score = 0;
  for (const tp of TOPICS) {
    const s = tp.keywords.reduce((n, k) => (q.includes(k) ? n + k.length : n), 0);
    if (s > score) (best = tp), (score = s);
  }
  return best;
}

export default function ChatBot(info: Info) {
  const [open, setOpen] = useState(false);
  const [greet, setGreet] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", body: WELCOME, text: WELCOME }]);
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // คำทักทายเด้งขึ้นหลังเข้าเว็บ 1.5 วิ (ปิดแล้วจะไม่ขึ้นอีกจนกว่าจะปิดแท็บ)
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("mag-greet") === "1";
    } catch {}
    if (seen) return;
    const id = window.setTimeout(() => setGreet(true), 1500);
    return () => window.clearTimeout(id);
  }, []);
  const hideGreet = () => {
    setGreet(false);
    try {
      sessionStorage.setItem("mag-greet", "1");
    } catch {}
  };
  const toggle = () => {
    hideGreet();
    setOpen((o) => !o);
  };

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open, busy]);

  useEffect(() => {
    if (!open) return;
    // โฟกัสช่องพิมพ์เฉพาะคอม (มือถือจะเด้งคีย์บอร์ดบังหน้าจอ)
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // คำตอบสำรองจาก FAQ (ใช้เมื่อกดปุ่มคำถามด่วน หรือ AI ไม่พร้อมใช้งาน)
  const faqAnswer = (userText: string, topic?: Topic): Msg => {
    const tp = topic ?? match(userText);
    if (tp) return { from: "bot", body: tp.answer(info), text: `(Shared information about: ${tp.label})` };
    if (/[\u0E00-\u0E7F]/.test(userText))
      return {
        from: "bot",
        text: "ขออภัยครับ ยังตอบคำถามนี้ไม่ได้ กรุณาติดต่อทีมงานทางโทรศัพท์ อีเมล หรือหน้า Contact Us",
        body: (
          <>
            ขออภัยครับ ยังตอบคำถามนี้ไม่ได้ ทีมงานยินดีช่วยครับ — โทร{" "}
            <a href={info.phoneHref} className="text-brand underline underline-offset-2">{info.phone}</a> อีเมล{" "}
            <a href={`mailto:${info.email}`} className="text-brand underline underline-offset-2">{info.email}</a> หรือ{" "}
            <A href={pageHref(info.locale, "contact")}>Contact Us</A>
          </>
        ),
      };
    return {
      from: "bot",
      text: "Sorry, I'm not sure about that. Please contact our team by phone, e-mail or the Contact Us page.",
      body: (
        <>
          Sorry, I&rsquo;m not sure about that. Our team will be happy to help — call{" "}
          <a href={info.phoneHref} className="text-brand underline underline-offset-2">{info.phone}</a>, e-mail{" "}
          <a href={`mailto:${info.email}`} className="text-brand underline underline-offset-2">{info.email}</a> or use{" "}
          <A href={pageHref(info.locale, "contact")}>Contact Us</A>.
        </>
      ),
    };
  };

  // ปุ่มคำถามด่วน → ตอบทันทีจาก FAQ
  const quick = (tp: Topic) => setMsgs((m) => [...m, { from: "user", body: tp.label, text: tp.label }, faqAnswer(tp.label, tp)]);

  // พิมพ์ถาม → ถาม AI (ถ้ายังไม่ตั้งค่า AI หรือ AI ล่ม จะตอบจาก FAQ แทน)
  const ask = async (userText: string) => {
    const userMsg: Msg = { from: "user", body: userText, text: userText };
    const history = [...msgs, userMsg];
    setMsgs(history);
    setBusy(true);
    let bot: Msg;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(1).map((m) => ({ role: m.from === "user" ? "user" : "assistant", content: m.text })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && typeof data.reply === "string") bot = { from: "bot", body: <Linkify text={data.reply} />, text: data.reply };
      else if (data.error === "rate_limited")
        bot = { from: "bot", body: "You're sending messages very quickly — please wait a moment and try again.", text: "Rate limited." };
      else {
        if (data.detail) console.warn("[chatbot] AI unavailable:", data.detail);
        bot = faqAnswer(userText);
      }
    } catch {
      bot = faqAnswer(userText);
    }
    setMsgs((m) => [...m, bot]);
    setBusy(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const v = input.trim();
    if (!v) return;
    if (busy) return;
    setInput("");
    void ask(v);
  };

  return (
    <>
      {open ? (
        <div
          role="dialog"
          aria-label="Chat with MAG CONSULTANT"
          className="fixed bottom-[142px] right-4 z-50 flex h-[min(500px,calc(100dvh-170px))] w-[min(360px,calc(100vw-32px))] flex-col overflow-hidden bg-white shadow-lift ring-1 ring-navy/10 sm:right-5"
        >
          <div className="flex items-center justify-between bg-brand px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <Avatar size={40} />
              <div>
              <p className="text-[15px] font-normal leading-tight">MAG CONSULTANT</p>
              <p className="text-[12px] font-light text-white/80">Ask us anything</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="p-1 hover:bg-white/15">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div ref={listRef} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto bg-tint px-4 py-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`flex items-end gap-2 ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                {m.from === "bot" ? <Avatar size={28} /> : null}
                <div
                  className={`max-w-[85%] px-3 py-2 text-[14px] font-light leading-[1.5] ${
                    m.from === "user" ? "bg-brand text-white" : "bg-white text-navy ring-1 ring-navy/10"
                  }`}
                >
                  {m.body}
                </div>
              </div>
            ))}
            {busy ? (
              <div className="flex items-end gap-2" aria-label="Assistant is typing">
                <Avatar size={28} />
                <div className="flex gap-1 bg-white px-3 py-3 ring-1 ring-navy/10">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand/70" style={{ animationDelay: `${d * 150}ms` }} />
                  ))}
                </div>
              </div>
            ) : null}
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK.map((id) => {
                const tp = TOPICS.find((x) => x.id === id)!;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => quick(tp)}
                    disabled={busy}
                    className="border border-brand/40 bg-white px-3 py-1 text-[13px] font-light text-brand hover:bg-brand hover:text-white disabled:opacity-50"
                  >
                    {tp.label}
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-navy/10 bg-white p-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              aria-label="Your question"
              className="min-w-0 flex-1 px-2 py-2 text-[16px] font-light text-navy outline-none placeholder:text-navy/40 sm:text-[14px]"
            />
            <button type="submit" aria-label="Send" className="flex h-9 w-9 items-center justify-center bg-brand text-white hover:bg-brand-dark">
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : null}

      {/* คำทักทาย + มาสคอตโบกมือ (กดเพื่อเปิดแชต) */}
      {greet && !open ? (
        <div className="fixed bottom-16 right-[92px] z-50 sm:right-[100px]">
          <div className="relative max-w-[min(240px,calc(100vw-120px))] bg-white px-4 py-3 text-navy shadow-lift ring-1 ring-navy/10">
            <button
              type="button"
              onClick={hideGreet}
              aria-label="Dismiss greeting"
              className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-navy text-white hover:bg-brand"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button type="button" onClick={toggle} className="text-left">
              <span className="block text-[14px] font-normal leading-snug">{GREETING}</span>
              <span className="mt-1 block text-[13px] font-light leading-snug text-navy/80">{GREETING_SUB}</span>
            </button>
          </div>
          {/* หางคำพูดชี้ไปที่มาสคอต */}
          <span aria-hidden="true" className="absolute -right-2 bottom-4 h-4 w-4 rotate-45 bg-white" />
        </div>
      ) : null}

      <Mascot3D pose={greet && !open ? "wave" : "front"} onClick={toggle} open={open} />
    </>
  );
}
