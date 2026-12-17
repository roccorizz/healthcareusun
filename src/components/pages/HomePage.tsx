"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import PhotoImg from "@/components/PhotoImg";
import { HOME_STATS, homeCopy, type Audience } from "@/content/home";
import { useLang } from "@/lib/lang";
import { LEAD_ENDPOINT, LINE_URL, WHATSAPP_URL } from "@/lib/site";
import { useCountUp } from "@/lib/useCountUp";

const AUDIENCES: Audience[] = ["hospital", "dental", "aesthetics", "wellness"];
const TOOL_ICONS = ["chat", "radar", "layers"] as const;

type FormStatus = "idle" | "sending" | "sent" | "error";

export default function HomePage() {
  const { lang } = useLang();
  const [audience, setAudience] = useState<Audience>("hospital");
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [numRef, k] = useCountUp<HTMLDivElement>();

  const t = homeCopy(lang);
  const g = HOME_STATS[lang];
  const v = t.v[audience];
  const is = Object.fromEntries(AUDIENCES.map((a) => [a, a === audience])) as Record<Audience, boolean>;
  const chips = AUDIENCES.map((a) => ({
    label: t.chips[a],
    active: a === audience,
    inactive: a !== audience,
    pick: () => setAudience(a),
  }));
  const tools = t.tools.map((x, i) => ({ ...x, i: { [TOOL_ICONS[i]]: true } as Record<string, boolean> }));

  // Stats count up from zero when they scroll into view.
  const n = {
    a: Math.round(580000 * k).toLocaleString("en-US"),
    b: String(Math.round(65 * k)),
    c: Math.round(56 * k) + "M",
    d: (16.8 * k).toFixed(1) + "%",
  };

  // Chart geometry: revenue index line chart and audience bar chart.
  const ch = (() => {
    const xs = [60, 200, 340, 480];
    const yv = (val: number) => (220 - ((val - 95) / 35) * 180).toFixed(1);
    const grow = (vals: number[]) => vals.map((val) => 100 + (val - 100) * k);
    const I = grow([100, 108.5, 117.7, 127.7]);
    const T = grow([100, 101.3, 102.6, 103.9]);
    const pts = (vs: number[]) => vs.map((val, i) => xs[i] + "," + yv(val)).join(" ");
    const bar = (val: number, dec: number) => {
      const h = (val / 70) * 170 * k;
      return { h: h.toFixed(1), y: (210 - h).toFixed(1), ty: (200 - h).toFixed(1), v: (val * k).toFixed(dec) + "M" };
    };
    return {
      intl: pts(I),
      thai: pts(T),
      area: "60,220 " + pts(I) + " 480,220",
      dy: I.map((val) => yv(val)),
      l1: "+" + (27.7 * k).toFixed(1) + "%",
      l2: "+" + (3.9 * k).toFixed(1) + "%",
      ly1: (Number(yv(I[3])) - 12).toFixed(1),
      ly2: (Number(yv(T[3])) - 10).toFixed(1),
      b: [bar(65.4, 1), bar(56, 0), bar(51.0, 0)],
    };
  })();

  const formMsg: Record<Exclude<FormStatus, "idle">, string> =
    lang === "th"
      ? {
          sending: "กำลังส่ง...",
          sent: "ขอบคุณครับ ทีมงานจะติดต่อกลับภายใน 1 วันทำการ",
          error: "ส่งไม่สำเร็จ กรุณาลองอีกครั้ง หรือทักเราทาง WhatsApp",
        }
      : {
          sending: "Sending...",
          sent: "Thank you. Our team will reply within one business day.",
          error: "We could not send your request. Please try again or message us on WhatsApp.",
        };

  async function onLeadSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setFormStatus("sending");
    try {
      const fields = Object.fromEntries(new FormData(form)) as Record<string, string>;
      const res = await fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...fields,
          consent: fields.consent ? "Yes (PDPA)" : "No",
          language: lang,
          _subject: `Free growth audit request: ${fields.organisation}`,
          _template: "table",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(data.success) !== "true") throw new Error(String(res.status));
      form.reset();
      setFormStatus("sent");
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <div className="bg-white text-ink font-sans w-full relative overflow-hidden">
      <div className="ud-blob absolute -right-[160px] -top-[140px] w-[620px] h-[620px] rounded-full bg-cream"></div>
      <div className="ud-blob absolute -left-[180px] top-[520px] w-[360px] h-[360px] rounded-full bg-[#FFF8F1] [animation-delay:-7s]"></div>
      <div className="relative max-w-[1120px] mx-auto pt-[24px] pb-[80px] px-[32px]">
        <div className="flex flex-wrap items-center gap-[10px] mt-[40px] mb-[44px]">
          <span className="font-semibold text-[15px] leading-[1] text-muted mr-[6px]">
            {t.runA}
          </span>
          {chips.map((c, i1) => (
            <Fragment key={i1}>
              {c.active ? (
                <>
                  <button className="py-[12px] px-[20px] rounded-full border-[2px] border-ink bg-ink text-white font-semibold text-[15px] leading-[1] cursor-pointer" type="button" aria-pressed="true" onClick={c.pick}>
                    {c.label}
                  </button>
                </>
              ) : null}
              {c.inactive ? (
                <>
                  <button className="py-[12px] px-[20px] rounded-full border-[2px] border-line bg-white text-ink font-semibold text-[15px] leading-[1] cursor-pointer" type="button" aria-pressed="false" onClick={c.pick}>
                    {c.label}
                  </button>
                </>
              ) : null}
            </Fragment>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-[48px]">
          <div className="flex-[1_1_480px] min-w-0">
            <p className="ud-in mb-[20px]">
              <span className="inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
                {t.badge}
              </span>
            </p>
            <p className="ud-in ud-d1 mb-[12px] font-semibold text-[14px] leading-[1] tracking-[.08em] uppercase text-brand-deep">
              {v.eyebrow}
            </p>
            <h1 className="ud-in ud-d1 mb-[22px] font-display font-bold text-[34px] sm:text-[50px] leading-[1.15]">
              {v.h1}
            </h1>
            <p className="ud-in ud-d2 mb-[26px] font-normal text-[18px] leading-[1.65] text-muted max-w-[560px]">
              {v.sub}
            </p>
            <ul className="ud-in ud-d3 mb-[34px] list-none flex flex-col gap-[12px]">
              {v.bullets.map((b, i2) => (
                <Fragment key={i2}>
                  <li className="flex gap-[12px] items-start font-medium text-[16px] leading-[1.5]">
                    <svg className="flex-none mt-[1px]" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="11" fill="#FFE3CC" />
                      <path d="M7 12.5l3.2 3L17 9" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>
                      {b}
                    </span>
                  </li>
                </Fragment>
              ))}
            </ul>
            <div className="ud-in ud-d4 flex flex-wrap gap-[12px]">
              <a className="ud-shine ud-pulse inline-flex items-center py-[17px] px-[28px] rounded-full bg-brand text-ink font-semibold text-[16px] leading-[1]" href="#lead">
                {t.cta}
                <svg className="ud-arrow ml-[8px] align-[-3px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className="ud-pulse-g inline-flex items-center gap-[10px] py-[17px] px-[22px] rounded-full bg-whatsapp text-ink font-semibold text-[16px] leading-[1]" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M9 8c0 4 3 7 7 7l1-2-2.5-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1L10 8z" fill="#111111" />
                </svg>
                {t.wa}
              </a>
              <a className="inline-flex items-center gap-[10px] py-[17px] px-[22px] rounded-full bg-line-app text-ink font-semibold text-[16px] leading-[1]" href={LINE_URL} target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3C6.5 3 3 6.2 3 10c0 3.4 2.9 6.2 7 6.9l-.5 2.6 4.6-3.2C18 15.7 21 13.3 21 10c0-3.8-3.5-7-9-7z" fill="#111111" />
                </svg>
                {t.line}
              </a>
            </div>
            <p className="mt-[22px]">
              <Link className="font-semibold text-[15px] leading-[1]" href="/ai-agent-demo">
                {t.demo}
                {" →"}
              </Link>
            </p>
          </div>
          <div className="flex-[1_1_400px] min-w-0 flex flex-col gap-[16px]">
            <div className="ud-in ud-d2 ud-float border border-line rounded-[20px] bg-white p-[16px] shadow-[0_16px_48px_rgba(124,45,18,.10)]">
              {is.hospital ? (
                <>
                  <div className="relative aspect-[7/5] rounded-[14px] overflow-hidden">
                    <svg className="ud-pop block" viewBox="0 0 420 300" width="100%" role="img" aria-label="Hospital building with a heartbeat line">
                      <rect width="420" height="300" rx="24" fill="#FFF1E4" />
                      <circle cx="360" cy="50" r="70" fill="#FFE3CC" />
                      <circle cx="60" cy="280" r="70" fill="#FFE3CC" />
                      <g transform="translate(85 40) scale(1)">
                        <rect x="0" y="50" width="60" height="90" fill="#fff" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <rect x="190" y="50" width="60" height="90" fill="#fff" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <rect x="50" y="10" width="150" height="130" fill="#fff" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <path d="M116.66666666666667 22h16.666666666666668v16.666666666666668h16.666666666666668v16.666666666666668h-16.666666666666668v16.666666666666668h-16.666666666666668v-16.666666666666668h-16.666666666666668v-16.666666666666668h16.666666666666668z" fill="#F97316" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <g fill="#FFD7B5" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
                          <rect x="65" y="82" width="22" height="18" />
                          <rect x="114" y="82" width="22" height="18" />
                          <rect x="163" y="82" width="22" height="18" />
                        </g>
                        <rect x="110" y="105" width="30" height="35" fill="#F97316" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <g fill="#FFD7B5" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
                          <rect x="12" y="72" width="18" height="16" />
                          <rect x="12" y="102" width="18" height="16" />
                          <rect x="220" y="72" width="18" height="16" />
                          <rect x="220" y="102" width="18" height="16" />
                        </g>
                      </g>
                      <path d="M20 262H150l14-30 18 60 18-80 16 50H400" fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".5" />
                      <path d="M360 126L364.2 135.8L374 140L364.2 144.2L360 154L355.8 144.2L346 140L355.8 135.8z" fill="#F97316" />
                      <path d="M50 80L53.0 87.0L60 90L53.0 93.0L50 100L47.0 93.0L40 90L47.0 87.0z" fill="#C2410C" />
                      <g transform="translate(330 190)">
                        <path d="M0 0c-8-10-26-4-22 12 3 10 14 18 22 24 8-6 19-14 22-24 4-16-14-22-22-12z" fill="#F97316" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                      </g>
                    </svg>
                    <div className="absolute inset-0" role="img" aria-label="Patient coordinator welcoming an international couple at a Bangkok hospital" style={{ background: "url(/images/photos/hero-hospital.webp) center/cover no-repeat" }}></div>
                  </div>
                </>
              ) : null}
              {is.dental ? (
                <>
                  <div className="relative aspect-[7/5] rounded-[14px] overflow-hidden">
                    <svg className="ud-pop block" viewBox="0 0 420 300" width="100%" role="img" aria-label="Tooth and a confirmed appointment">
                      <rect width="420" height="300" rx="24" fill="#FFF1E4" />
                      <circle cx="360" cy="50" r="70" fill="#FFE3CC" />
                      <circle cx="60" cy="280" r="70" fill="#FFE3CC" />
                      <g transform="translate(70 30) scale(1.6)">
                        <path d="M70 18c-14-14-48-10-48 24 0 18 6 30 10 46 3 14 14 16 17 3l7-24c1-3 5-3 6 0l7 24c3 13 14 11 17-3 4-16 10-28 10-46 0-34-34-38-48-24z" fill="#fff" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <path d="M50 38q6-8 16-8" fill="none" stroke="#FFD7B5" strokeWidth="5" strokeLinecap="round" />
                      </g>
                      <g transform="translate(260 90)">
                        <rect width="96" height="86" rx="10" fill="#fff" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <path d="M0 26h96M24 -10v20M72 -10v20" fill="none" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <path d="M26 58l18 16 30 -34" fill="none" stroke="#F97316" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                      <path d="M240 26L244.2 35.8L254 40L244.2 44.2L240 54L235.8 44.2L226 40L235.8 35.8z" fill="#F97316" />
                      <path d="M380 219L383.3 226.7L391 230L383.3 233.3L380 241L376.7 233.3L369 230L376.7 226.7z" fill="#C2410C" />
                      <path d="M50 50L53.0 57.0L60 60L53.0 63.0L50 70L47.0 63.0L40 60L47.0 57.0z" fill="#F97316" />
                    </svg>
                    <div className="absolute inset-0" style={{ background: "url(/images/photos/hero-dental.webp) center/cover no-repeat" }}></div>
                  </div>
                </>
              ) : null}
              {is.aesthetics ? (
                <>
                  <div className="relative aspect-[7/5] rounded-[14px] overflow-hidden">
                    <svg className="ud-pop block" viewBox="0 0 420 300" width="100%" role="img" aria-label="Smiling face with sparkles">
                      <rect width="420" height="300" rx="24" fill="#FFF1E4" />
                      <circle cx="360" cy="50" r="70" fill="#FFE3CC" />
                      <circle cx="60" cy="280" r="70" fill="#FFE3CC" />
                      <circle cx="210" cy="150" r="78" fill="#FFD7B5" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                      <path d="M138 138c10-58 126-68 144 0-42-24-102-24-144 0z" fill="#111111" />
                      <path d="M172 150q8-8 16 0M232 150q8-8 16 0" fill="none" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                      <path d="M184 184q26 20 52 0" fill="none" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                      <circle cx="168" cy="174" r="10" fill="#FDBA74" opacity=".7" />
                      <circle cx="252" cy="174" r="10" fill="#FDBA74" opacity=".7" />
                      <path d="M330 48L336.6 63.4L352 70L336.6 76.6L330 92L323.4 76.6L308 70L323.4 63.4z" fill="#F97316" />
                      <path d="M90 64L94.8 75.2L106 80L94.8 84.8L90 96L85.2 84.8L74 80L85.2 75.2z" fill="#C2410C" />
                      <path d="M345 208L348.6 216.4L357 220L348.6 223.6L345 232L341.4 223.6L333 220L341.4 216.4z" fill="#F97316" />
                      <path d="M70 204L73.3 211.7L81 215L73.3 218.3L70 226L66.7 218.3L59 215L66.7 211.7z" fill="#F97316" />
                    </svg>
                    <div className="absolute inset-0" style={{ background: "url(/images/photos/hero-aesthetics.webp) center/cover no-repeat" }}></div>
                  </div>
                </>
              ) : null}
              {is.wellness ? (
                <>
                  <div className="relative aspect-[7/5] rounded-[14px] overflow-hidden">
                    <svg className="ud-pop block" viewBox="0 0 420 300" width="100%" role="img" aria-label="Lotus flower representing wellness">
                      <rect width="420" height="300" rx="24" fill="#FFF1E4" />
                      <circle cx="360" cy="50" r="70" fill="#FFE3CC" />
                      <circle cx="60" cy="280" r="70" fill="#FFE3CC" />
                      <g transform="translate(210 200)">
                        <path d="M0 0C-20-40-20-90 0-120 20-90 20-40 0 0z" fill="#F97316" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <path d="M0 0C-40-20-70-60-70-100-40-90-12-60 0 0z" fill="#FFD7B5" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <path d="M0 0C40-20 70-60 70-100 40-90 12-60 0 0z" fill="#FFD7B5" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <path d="M0 0C-50 0-100-20-120-50-80-60-30-40 0 0z" fill="#fff" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <path d="M0 0C50 0 100-20 120-50 80-60 30-40 0 0z" fill="#fff" stroke="#111111" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                        <path d="M-130 30q65-30 130 0t130 0" fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" opacity=".6" />
                      </g>
                      <path d="M80 46L84.2 55.8L94 60L84.2 64.2L80 74L75.8 64.2L66 60L75.8 55.8z" fill="#F97316" />
                      <path d="M350 78L353.6 86.4L362 90L353.6 93.6L350 102L346.4 93.6L338 90L346.4 86.4z" fill="#C2410C" />
                      <path d="M360 241L362.7 247.3L369 250L362.7 252.7L360 259L357.3 252.7L351 250L357.3 247.3z" fill="#F97316" />
                    </svg>
                    <div className="absolute inset-0" style={{ background: "url(/images/photos/hero-wellness.webp) center/cover no-repeat" }}></div>
                  </div>
                </>
              ) : null}
            </div>
            <div className="ud-in ud-d4 border border-line rounded-[20px] bg-white py-[22px] px-[24px] flex gap-[20px] items-center shadow-[0_16px_48px_rgba(124,45,18,.10)]">
              <p className="ud-pop flex-none font-display font-bold text-[34px] leading-[1] text-brand-deep">
                {v.stat}
              </p>
              <div>
                <p className="mb-[6px] font-medium text-[15px] leading-[1.45]">
                  {v.statLabel}
                </p>
                <p className="font-medium text-[12px] leading-[1.4] text-stone">
                  {t.source}
                  {": "}
                  {v.src}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="bg-ivory border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[44px] px-[32px] text-center">
          <p className="mb-[26px] font-semibold text-[12px] leading-[1] tracking-[.14em] uppercase text-muted">
            {t.logos}
          </p>
          <div className="ud-marquee overflow-hidden [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <div className="ud-track flex gap-[16px] w-[max-content]">
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/flame-house-halal-buffet.png" alt="Flame House Halal Buffet" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/al-barakah-restaurant.png" alt="Al Barakah Restaurant" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/bangkok-air-ambulance.png" alt="Bangkok Air Ambulance" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/thailand-elite-visa.png" alt="Thailand Elite Visa" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/global-trails-tourism.png" alt="Global Trails Tourism" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/thaimedics.png" alt="ThaiMedics" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/flame-house-halal-buffet.png" alt="" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/al-barakah-restaurant.png" alt="" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/bangkok-air-ambulance.png" alt="" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/thailand-elite-visa.png" alt="" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/global-trails-tourism.png" alt="" />
              </div>
              <div className="flex-[0_0_180px] h-[100px] rounded-[16px] bg-white border border-line p-[16px] flex items-center justify-center" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
<img className="max-w-full max-h-full object-contain block" src="/images/clients/thaimedics.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto p-[32px]">
          <div className="ud-stag flex flex-wrap gap-y-[14px] gap-x-[28px] justify-center">
            {g.trust.map((tr, i3) => (
              <Fragment key={i3}>
                <div className="flex items-center gap-[10px] font-semibold text-[15px] leading-[1.3]">
                  <svg className="flex-none" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" fill="#FFE3CC" />
                    <path className="ud-check" d="M7 12.5l3.2 3L17 9" fill="none" stroke="#C2410C" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    {tr}
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ivory border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-y-[24px] gap-x-[40px] mb-[40px]">
            <div className="ud-rev flex flex-col gap-[14px] mb-0 flex-[1_1_420px] min-w-0">
              <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="ud-blink w-[8px] h-[8px] rounded-full bg-brand"></span>
                {g.numEyebrow}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {g.numTitle}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/home-map.svg" alt={t.alt.map} photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_050054_b1b110ff-43d9-421f-aa32-796922122034.png" width="300" height="212" loading="lazy" />
          </div>
          <div className="ud-stag flex flex-wrap gap-[20px] mb-[20px]" ref={numRef}>
            <div className="ud-lift flex-[1_1_230px] min-w-0 border border-line rounded-[20px] bg-white p-[26px]">
              <div className="mb-[16px]">
                <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 2L11 13" />
                    <path d="M22 2l-7 20-4-9-9-4z" />
                  </svg>
                </div>
              </div>
              <p className="mb-[10px] font-display font-bold text-[40px] leading-[1] text-brand-deep">
                {n.a}
              </p>
              <p className="mb-[10px] font-medium text-[15px] leading-[1.45]">
                {g.n1}
              </p>
              <p className="font-medium text-[12px] leading-[1.4] text-stone">
                {t.source}
                : TAT, via The Nation
              </p>
            </div>
            <div className="ud-lift flex-[1_1_230px] min-w-0 border border-line rounded-[20px] bg-white p-[26px]">
              <div className="mb-[16px]">
                <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="9" r="6" />
                    <path d="M8.5 14L7 22l5-3 5 3-1.5-8" />
                  </svg>
                </div>
              </div>
              <p className="mb-[10px] font-display font-bold text-[40px] leading-[1] text-brand-deep">
                {n.b}
              </p>
              <p className="mb-[10px] font-medium text-[15px] leading-[1.45]">
                {g.n2}
              </p>
              <p className="font-medium text-[12px] leading-[1.4] text-stone">
                {t.source}
                : ITIJ
              </p>
            </div>
            <div className="ud-lift flex-[1_1_230px] min-w-0 border border-line rounded-[20px] bg-white p-[26px]">
              <div className="mb-[16px]">
                <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 5h16v11H9l-5 4z" />
                    <path d="M8 10h8" />
                  </svg>
                </div>
              </div>
              <p className="mb-[10px] font-display font-bold text-[40px] leading-[1] text-brand-deep">
                {n.c}
              </p>
              <p className="mb-[10px] font-medium text-[15px] leading-[1.45]">
                {g.n3}
              </p>
              <p className="font-medium text-[12px] leading-[1.4] text-stone">
                {t.source}
                : DataReportal, via Yespress
              </p>
            </div>
            <div className="ud-lift flex-[1_1_230px] min-w-0 border border-line rounded-[20px] bg-white p-[26px]">
              <div className="mb-[16px]">
                <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                  </svg>
                </div>
              </div>
              <p className="mb-[10px] font-display font-bold text-[40px] leading-[1] text-brand-deep">
                {n.d}
              </p>
              <p className="mb-[10px] font-medium text-[15px] leading-[1.45]">
                {g.n4}
              </p>
              <p className="font-medium text-[12px] leading-[1.4] text-stone">
                {t.source}
                : ttb analytics, via HDmall
              </p>
            </div>
          </div>
          <div className="ud-stag flex flex-wrap gap-[20px]">
            <div className="ud-lift flex-[1_1_440px] min-w-0 border border-line rounded-[20px] bg-white p-[28px]">
              <p className="mb-[4px] font-display font-semibold text-[19px] leading-[1.35]">
                {g.chA}
              </p>
              <p className="mb-[14px] font-normal text-[14px] leading-[1.5] text-muted">
                {g.chASub}
              </p>
              <div className="flex flex-wrap gap-y-[8px] gap-x-[20px] mb-[6px] font-medium text-[13px] leading-[1.2]">
                <span className="flex items-center gap-[8px]">
                  <span className="w-[22px] h-[4px] rounded-[2px] bg-brand"></span>
                  {g.legI}
                </span>
                <span className="flex items-center gap-[8px]">
                  <span className="w-[22px] h-0 border-t-[3px] border-dashed border-t-ink"></span>
                  {g.legT}
                </span>
              </div>
              <svg viewBox="0 0 520 260" width="100%" role="img" aria-label="Line chart: international patient revenue index rises to 127.7 after three years, Thai patient revenue to 103.9">
                <g>
                  <path d="M60 194.3H500" stroke="#F0E6DC" />
                  <text x="50" y="198.3" textAnchor="end" fontSize="12" fill="#7A746A" fontFamily="Inter,sans-serif">
                    100
                  </text>
                  <path d="M60 142.9H500" stroke="#F0E6DC" />
                  <text x="50" y="146.9" textAnchor="end" fontSize="12" fill="#7A746A" fontFamily="Inter,sans-serif">
                    110
                  </text>
                  <path d="M60 91.4H500" stroke="#F0E6DC" />
                  <text x="50" y="95.4" textAnchor="end" fontSize="12" fill="#7A746A" fontFamily="Inter,sans-serif">
                    120
                  </text>
                  <path d="M60 40.0H500" stroke="#F0E6DC" />
                  <text x="50" y="44.0" textAnchor="end" fontSize="12" fill="#7A746A" fontFamily="Inter,sans-serif">
                    130
                  </text>
                </g>
                <polygon points={ch.area} fill="#FFE3CC" opacity=".7" />
                <polyline points={ch.thai} fill="none" stroke="#111111" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
                <polyline points={ch.intl} fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="60" cy={ch.dy[0]} r="5" fill="#F97316" stroke="#fff" strokeWidth="2" />
                <circle cx="200" cy={ch.dy[1]} r="5" fill="#F97316" stroke="#fff" strokeWidth="2" />
                <circle cx="340" cy={ch.dy[2]} r="5" fill="#F97316" stroke="#fff" strokeWidth="2" />
                <circle cx="480" cy={ch.dy[3]} r="5" fill="#F97316" stroke="#fff" strokeWidth="2" />
                <text x="488" y={ch.ly1} textAnchor="end" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="16" fill="#C2410C">
                  {ch.l1}
                </text>
                <text x="488" y={ch.ly2} textAnchor="end" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="14" fill="#111111">
                  {ch.l2}
                </text>
                <text x="60" y="246" textAnchor="middle" fontSize="12" fill="#5A5750" fontFamily="Inter,IBM Plex Sans Thai,sans-serif">
                  {g.years[0]}
                </text>
                <text x="200" y="246" textAnchor="middle" fontSize="12" fill="#5A5750" fontFamily="Inter,IBM Plex Sans Thai,sans-serif">
                  {g.years[1]}
                </text>
                <text x="340" y="246" textAnchor="middle" fontSize="12" fill="#5A5750" fontFamily="Inter,IBM Plex Sans Thai,sans-serif">
                  {g.years[2]}
                </text>
                <text x="480" y="246" textAnchor="middle" fontSize="12" fill="#5A5750" fontFamily="Inter,IBM Plex Sans Thai,sans-serif">
                  {g.years[3]}
                </text>
              </svg>
              <p className="mt-[12px] font-medium text-[12px] leading-[1.5] text-stone">
                {g.chANote}
              </p>
            </div>
            <div className="ud-lift flex-[1_1_440px] min-w-0 border border-line rounded-[20px] bg-white p-[28px]">
              <p className="mb-[4px] font-display font-semibold text-[19px] leading-[1.35]">
                {g.chB}
              </p>
              <p className="mb-[14px] font-normal text-[14px] leading-[1.5] text-muted">
                {g.chBSub}
              </p>
              <svg viewBox="0 0 520 260" width="100%" role="img" aria-label="Bar chart: 65.4 million internet users, 56 million LINE users, 51 million social media identities in Thailand">
                <path d="M50 210H500" stroke="#EADFD3" strokeWidth="2" />
                <rect x="70" y={ch.b[0].y} width="90" height={ch.b[0].h} rx="10" fill="#F97316" />
                <text x="115" y={ch.b[0].ty} textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="18" fill="#111111">
                  {ch.b[0].v}
                </text>
                <text x="115" y="236" textAnchor="middle" fontSize="13" fill="#5A5750" fontFamily="Inter,IBM Plex Sans Thai,sans-serif">
                  {g.bars[0]}
                </text>
                <rect x="220" y={ch.b[1].y} width="90" height={ch.b[1].h} rx="10" fill="#06C755" />
                <text x="265" y={ch.b[1].ty} textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="18" fill="#111111">
                  {ch.b[1].v}
                </text>
                <text x="265" y="236" textAnchor="middle" fontSize="13" fill="#5A5750" fontFamily="Inter,IBM Plex Sans Thai,sans-serif">
                  {g.bars[1]}
                </text>
                <rect x="370" y={ch.b[2].y} width="90" height={ch.b[2].h} rx="10" fill="#FDBA74" />
                <text x="415" y={ch.b[2].ty} textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="18" fill="#111111">
                  {ch.b[2].v}
                </text>
                <text x="415" y="236" textAnchor="middle" fontSize="13" fill="#5A5750" fontFamily="Inter,IBM Plex Sans Thai,sans-serif">
                  {g.bars[2]}
                </text>
              </svg>
              <p className="mt-[12px] font-medium text-[12px] leading-[1.5] text-stone">
                {g.chBNote}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-y-[24px] gap-x-[40px] mb-[40px]">
            <div className="ud-rev flex flex-col gap-[14px] mb-0 flex-[1_1_420px] min-w-0">
              <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
                {t.toolsEyebrow}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {t.toolsTitle}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/home-chat.svg" alt={t.alt.chat} photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_050049_91b017ab-dbbb-42bf-bbf6-4354d5633850.png" width="300" height="212" loading="lazy" />
          </div>
          <div className="ud-stag flex flex-wrap gap-[20px]">
            {tools.map((x, i4) => (
              <Fragment key={i4}>
                <Link className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white p-[28px] flex flex-col gap-[14px] text-ink shadow-[0_10px_30px_rgba(124,45,18,.08)]" href={x.href}>
                  <div className="ud-ic w-[56px] h-[56px] rounded-[16px] bg-cream flex items-center justify-center">
                    {x.i.chat ? (
                      <>
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 5h16v11H9l-5 4z" />
                          <path d="M8 10h8" />
                        </svg>
                      </>
                    ) : null}
                    {x.i.radar ? (
                      <>
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <circle cx="12" cy="12" r="5" />
                          <path d="M12 12l6-6" />
                        </svg>
                      </>
                    ) : null}
                    {x.i.layers ? (
                      <>
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 3l9 5-9 5-9-5z" />
                          <path d="M3 13l9 5 9-5" />
                        </svg>
                      </>
                    ) : null}
                  </div>
                  <span className="block font-display font-semibold text-[21px] leading-[1.3]">
                    {x.title}
                  </span>
                  <span className="block font-normal text-[15px] leading-[1.6] text-ink-soft">
                    {x.desc}
                  </span>
                  <span className="inline-block self-start mt-auto py-[13px] px-[20px] rounded-full bg-brand font-semibold text-[15px] leading-[1]">
                    {x.cta}
                    {" →"}
                  </span>
                </Link>
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ivory border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-y-[24px] gap-x-[40px] mb-[40px]">
            <div className="ud-rev flex flex-col gap-[14px] mb-0 flex-[1_1_420px] min-w-0">
              <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
                {t.procEyebrow}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {t.procTitle}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/home-steps.svg" alt={t.alt.steps} photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_050049_47aa715f-6a88-4c77-9e66-6d94186aa12a.png" width="300" height="212" loading="lazy" />
          </div>
          <div className="ud-stag flex flex-wrap gap-[28px]">
            {t.steps.map((s, i5) => (
              <Fragment key={i5}>
                <div className="flex-[1_1_220px] min-w-0">
                  <div className="ud-pulse w-[54px] h-[54px] rounded-full bg-brand font-display font-bold text-[19px] leading-[54px] text-center mb-[18px]">
                    {s.n}
                  </div>
                  <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                    {s.title}
                  </h3>
                  <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                    {s.desc}
                  </p>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white border-t border-t-line-soft" id="lead">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap gap-[48px] items-start">
            <div className="ud-rev flex-[1_1_380px] min-w-0 flex flex-col gap-[18px]">
              <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
                {t.lead.eyebrow}
              </span>
              <h2 className="max-w-[560px] font-display font-bold text-[38px] leading-[1.2]">
                {t.lead.title}
              </h2>
              <p className="max-w-[520px] font-normal text-[17px] leading-[1.65] text-muted">
                {t.lead.sub}
              </p>
              <ul className="list-none flex flex-col gap-[12px]">
                <li className="flex gap-[12px] items-start font-normal text-[16px] leading-[1.5] text-ink-soft">
                  <svg className="flex-none mt-[2px]" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 12l3 3 5-6" />
                  </svg>
                  <span>
                    {t.lead.p1}
                  </span>
                </li>
                <li className="flex gap-[12px] items-start font-normal text-[16px] leading-[1.5] text-ink-soft">
                  <svg className="flex-none mt-[2px]" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 12l3 3 5-6" />
                  </svg>
                  <span>
                    {t.lead.p2}
                  </span>
                </li>
                <li className="flex gap-[12px] items-start font-normal text-[16px] leading-[1.5] text-ink-soft">
                  <svg className="flex-none mt-[2px]" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 12l3 3 5-6" />
                  </svg>
                  <span>
                    {t.lead.p3}
                  </span>
                </li>
              </ul>
              <PhotoImg className="w-[400px] max-w-full h-auto rounded-[22px] block" src="/images/illustrations/home-lead.svg" alt={t.lead.alt} photo="/images/photos/growth-audit.webp" width="400" height="283" loading="lazy" />
            </div>
            <form onSubmit={onLeadSubmit} className="flex-[1_1_440px] min-w-0 bg-ivory border border-line-soft rounded-[24px] p-[32px] flex flex-col gap-[18px] shadow-[0_10px_30px_rgba(124,45,18,.08)]">
              {/* Spam trap: people never see or fill this field. */}
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="flex flex-wrap gap-[18px]">
                <label className="flex flex-col gap-[8px] font-semibold text-[13px] leading-[1.3] text-ink-soft flex-[1_1_220px] min-w-0">
                  <span>
                    {t.lead.fName}
                  </span>
                  <input className="w-full py-[14px] px-[16px] border border-[#E7D9CB] rounded-[12px] bg-white font-normal text-[15px] leading-[1.4] text-ink" type="text" name="name" required placeholder={t.lead.pName} />
                </label>
                <label className="flex flex-col gap-[8px] font-semibold text-[13px] leading-[1.3] text-ink-soft flex-[1_1_220px] min-w-0">
                  <span>
                    {t.lead.fOrg}
                  </span>
                  <input className="w-full py-[14px] px-[16px] border border-[#E7D9CB] rounded-[12px] bg-white font-normal text-[15px] leading-[1.4] text-ink" type="text" name="organisation" required placeholder={t.lead.pOrg} />
                </label>
              </div>
              <div className="flex flex-wrap gap-[18px]">
                <label className="flex flex-col gap-[8px] font-semibold text-[13px] leading-[1.3] text-ink-soft flex-[1_1_220px] min-w-0">
                  <span>
                    {t.lead.fEmail}
                  </span>
                  <input className="w-full py-[14px] px-[16px] border border-[#E7D9CB] rounded-[12px] bg-white font-normal text-[15px] leading-[1.4] text-ink" type="email" name="email" required placeholder={t.lead.pEmail} />
                </label>
                <label className="flex flex-col gap-[8px] font-semibold text-[13px] leading-[1.3] text-ink-soft flex-[1_1_220px] min-w-0">
                  <span>
                    {t.lead.fPhone}
                  </span>
                  <input className="w-full py-[14px] px-[16px] border border-[#E7D9CB] rounded-[12px] bg-white font-normal text-[15px] leading-[1.4] text-ink" type="tel" name="whatsapp_or_line" required placeholder={t.lead.pPhone} />
                </label>
              </div>
              <div className="flex flex-wrap gap-[18px]">
                <label className="flex flex-col gap-[8px] font-semibold text-[13px] leading-[1.3] text-ink-soft flex-[1_1_220px] min-w-0">
                  <span>
                    {t.lead.fType}
                  </span>
                  <select className="w-full py-[14px] px-[16px] border border-[#E7D9CB] rounded-[12px] bg-white font-normal text-[15px] leading-[1.4] text-ink" name="type">
                    <option>
                      {t.lead.o1}
                    </option>
                    <option>
                      {t.lead.o2}
                    </option>
                    <option>
                      {t.lead.o3}
                    </option>
                    <option>
                      {t.lead.o4}
                    </option>
                  </select>
                </label>
                <label className="flex flex-col gap-[8px] font-semibold text-[13px] leading-[1.3] text-ink-soft flex-[1_1_220px] min-w-0">
                  <span>
                    {t.lead.fCountry}
                  </span>
                  <input className="w-full py-[14px] px-[16px] border border-[#E7D9CB] rounded-[12px] bg-white font-normal text-[15px] leading-[1.4] text-ink" type="text" name="target_countries" placeholder={t.lead.pCountry} />
                </label>
              </div>
              <label className="flex flex-col gap-[8px] font-semibold text-[13px] leading-[1.3] text-ink-soft">
                <span>
                  {t.lead.fMsg}
                </span>
                <textarea className="w-full py-[14px] px-[16px] border border-[#E7D9CB] rounded-[12px] bg-white font-normal text-[15px] leading-[1.4] text-ink resize-y" name="message" rows={3} placeholder={t.lead.pMsg} />
              </label>
              <label className="flex gap-[10px] items-start font-normal text-[13px] leading-[1.5] text-muted">
                <input className="w-[18px] h-[18px] mt-[2px] accent-brand" type="checkbox" name="consent" required />
                <span>
                  {t.lead.consent}
                </span>
              </label>
              <button className="ud-shine self-start cursor-pointer border-0 py-[17px] px-[28px] rounded-full bg-ink text-white font-semibold text-[16px] leading-[1]" type="submit">
                {t.lead.submit}
              </button>
              <p className="font-normal text-[13px] leading-[1.5] text-muted">
                {t.lead.note}
              </p>
              {formStatus !== "idle" ? (
                <p role="status" className={`text-[14px] leading-[1.5] ${formStatus === "error" ? "text-brand-deep" : "text-ink-soft"}`}>
                  {formMsg[formStatus]}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </section>
      <section className="bg-brand relative overflow-hidden" id="contact">
        <div className="ud-blob absolute -right-[80px] -top-[120px] w-[340px] h-[340px] rounded-full bg-[#FB923C] opacity-[.55]"></div>
        <div className="ud-blob absolute -left-[100px] -bottom-[160px] w-[300px] h-[300px] rounded-full bg-brand-light opacity-[.5] [animation-delay:-6s]"></div>
        <div className="ud-rev relative max-w-[1120px] mx-auto py-[72px] px-[32px] flex flex-wrap gap-[28px] items-center justify-between">
          <div className="flex-[1_1_460px] min-w-0">
            <h2 className="mb-[12px] font-display font-bold text-[36px] leading-[1.2] text-ink">
              {t.ctaTitle}
            </h2>
            <p className="font-normal text-[17px] leading-[1.6] text-ink-soft max-w-[560px]">
              {t.ctaSub}
            </p>
          </div>
          <div className="flex flex-wrap gap-[12px]">
            <a className="ud-shine inline-flex items-center py-[17px] px-[26px] rounded-full bg-ink text-white font-semibold text-[16px] leading-[1]" href="#lead">
              {t.ctaMain}
              <svg className="ud-arrow ml-[8px] align-[-3px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="ud-pulse-g inline-flex items-center gap-[10px] py-[17px] px-[22px] rounded-full bg-white text-ink font-semibold text-[16px] leading-[1]" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
                <path d="M9 8c0 4 3 7 7 7l1-2-2.5-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1L10 8z" fill="#111111" />
              </svg>
              WhatsApp
            </a>
            <a className="inline-flex items-center gap-[10px] py-[17px] px-[22px] rounded-full bg-white text-ink font-semibold text-[16px] leading-[1]" href={LINE_URL} target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3C6.5 3 3 6.2 3 10c0 3.4 2.9 6.2 7 6.9l-.5 2.6 4.6-3.2C18 15.7 21 13.3 21 10c0-3.8-3.5-7-9-7z" fill="#111111" />
              </svg>
              LINE
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
