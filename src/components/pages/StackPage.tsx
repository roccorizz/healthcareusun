"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import PhotoImg from "@/components/PhotoImg";
import { useLang } from "@/lib/lang";
import { LINE_URL, WHATSAPP_URL } from "@/lib/site";

/** Service modules: id, name, description, weeks to launch. */
const MODULES: [string, string, string, number][] = [
  ["web", "Website and landing pages", "Multilingual treatment, doctor and package pages", 4],
  ["seo", "SEO and AI search", "Rank on Google and get cited by AI assistants", 3],
  ["ads", "Google and Meta ads", "Campaigns per treatment and source market", 2],
  ["agent", "WhatsApp and LINE AI agent", "Instant replies, lead capture and coordinator handover", 3],
  ["crm", "CRM and automation", "Tracking, follow ups and appointment reminders", 2],
  ["lang", "Translation and localisation", "Arabic, Bengali, Burmese, Chinese and more", 2],
  ["content", "Content, video and social", "Doctor profiles, explainers and patient stories", 2],
  ["reviews", "Reputation and reviews", "Collect and answer reviews from international patients", 1],
  ["data", "Analytics dashboard", "Cost per booked consultation, show rate and revenue", 1],
  ["partners", "Referral partner network", "Patient referrals from agents in source countries", 3],
];
const ICONS: Record<string, string> = {
  web: "web", seo: "search", ads: "ads", agent: "chat", crm: "db",
  lang: "lang", content: "video", reviews: "star", data: "chart", partners: "users",
};

/** Eased tween of a number towards a target, for the plan summary counters. */
function useTween(target: number, duration = 700) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const v = start + (target - start) * (1 - Math.pow(1 - p, 3));
      from.current = v;
      setValue(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

export default function StackPage() {
  const { tr } = useLang();
  const [sel, setSel] = useState<string[]>(["web", "agent", "ads", "crm"]);
  const [gk, setGk] = useState(1);

  // The timeline bars grow in once on first load.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 1400);
      setGk(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const has = (id: string) => sel.includes(id);
  const chosenM = MODULES.filter((m) => has(m[0]));
  const weeksExact = chosenM.length ? Math.max(...chosenM.map((m) => m[3])) + 1 : 0;
  const total = chosenM.length;
  const plan = total === 0 ? "Nothing selected" : total <= 3 ? "Starter plan" : total <= 6 ? "Growth plan" : "Complete growth system";
  const count = Math.round(useTween(total));
  const weeks = Math.round(useTween(weeksExact));
  const gantt = chosenM.map((m) => {
    const wk = Math.max(0, Math.round(m[3] * gk));
    return { name: m[1], w: (weeksExact ? (m[3] / weeksExact) * 100 * gk : 0) + "%", label: wk + (wk === 1 ? " week" : " weeks") };
  });
  const launchLeft = (weeksExact ? ((weeksExact - 1) / weeksExact) * 100 * gk : 0) + "%";
  const launchW = (weeksExact ? (100 / weeksExact) * gk : 0) + "%";
  const mods = MODULES.map((m) => ({
    i: { [ICONS[m[0]]]: true } as Record<string, boolean>,
    name: m[1],
    desc: m[2],
    on: has(m[0]),
    off: !has(m[0]),
    toggle: () => setSel((cur) => (cur.includes(m[0]) ? cur.filter((x) => x !== m[0]) : [...cur, m[0]])),
  }));
  const chosen = chosenM.map((m) => m[1]);
  const hasAny = total > 0;
  const noneSel = total === 0;
  const pStarter = () => setSel(["web", "agent", "data"]);
  const pGrowth = () => setSel(["web", "seo", "ads", "agent", "crm", "data"]);
  const pAll = () => setSel(MODULES.map((m) => m[0]));
  const pNone = () => setSel([]);

  return (
    <div className="bg-white text-ink font-sans w-full">
      <div className="bg-cream border-b border-b-line-soft">
        <div className="max-w-[1120px] mx-auto pt-[24px] pb-[48px] px-[32px] flex flex-wrap items-center gap-y-[24px] gap-x-[40px]">
          <div className="ud-in flex-[1_1_560px] min-w-0">
            <span className="inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
              <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
              {tr("Everything in one place")}
            </span>
            <h1 className="mt-[22px] mb-[14px] font-display font-bold text-[34px] sm:text-[44px] leading-[1.15]">
              {tr("Build your medical tourism growth stack for international patients")}
            </h1>
            <p className="max-w-[740px] font-normal text-[18px] leading-[1.6] text-muted">
              {tr("Pick the healthcare digital marketing services your hospital or clinic needs. We handle all of it, from the website and AI agent to ads, SEO and the patient referral network, under one team and one dashboard.")}
            </p>
          </div>
          <div className="ud-in ud-d2 flex-[0_1_300px] min-w-0 flex justify-center">
            <svg width="300" height="260" viewBox="0 0 300 260" role="img" aria-label={tr("Stacked layers: website, SEO and ads, AI agent, CRM and data")}>
              <circle className="ud-blob" cx="150" cy="140" r="110" fill="#FFE3CC" opacity=".7" />
              <g className="ud-pop ud-d1">
                <g className="ud-float [animation-delay:0.0s]">
                  <path d="M150 156L262 186L150 216L38 186Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M38 186V196L150 226L262 196V186L150 216Z" fill="#111111" opacity=".85" />
                  <text x="150" y="191" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="600" fontSize="14" fill="#111111">
                    {tr("Website")}
                  </text>
                </g>
              </g>
              <g className="ud-pop ud-d2">
                <g className="ud-float [animation-delay:-0.8s]">
                  <path d="M150 108L262 138L150 168L38 138Z" fill="#FFE3CC" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M38 138V148L150 178L262 148V138L150 168Z" fill="#111111" opacity=".85" />
                  <text x="150" y="143" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="600" fontSize="14" fill="#111111">
                    {tr("SEO and ads")}
                  </text>
                </g>
              </g>
              <g className="ud-pop ud-d3">
                <g className="ud-float [animation-delay:-1.6s]">
                  <path d="M150 60L262 90L150 120L38 90Z" fill="#FDBA74" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M38 90V100L150 130L262 100V90L150 120Z" fill="#111111" opacity=".85" />
                  <text x="150" y="95" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="600" fontSize="14" fill="#111111">
                    {tr("AI agent")}
                  </text>
                </g>
              </g>
              <g className="ud-pop ud-d4">
                <g className="ud-float [animation-delay:-2.4000000000000004s]">
                  <path d="M150 12L262 42L150 72L38 42Z" fill="#F97316" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M38 42V52L150 82L262 52V42L150 72Z" fill="#111111" opacity=".85" />
                  <text x="150" y="47" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="600" fontSize="14" fill="#111111">
                    {tr("CRM and data")}
                  </text>
                </g>
              </g>
              <g className="ud-pop ud-d5">
                <circle cx="262" cy="40" r="22" fill="#111111" />
                <path className="ud-check" d="M252 40l7 7 13 -14" fill="none" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="max-w-[1120px] mx-auto pt-[36px] pb-[72px] px-[32px]">
        <div className="flex flex-wrap gap-[10px] items-center mb-[24px]">
          <span className="font-semibold text-[14px] leading-[1] text-muted mr-[4px]">
            {tr("Quick start:")}
          </span>
          <button className="min-h-[44px] py-[10px] px-[18px] rounded-full border border-ink bg-white text-ink font-semibold text-[14px] leading-[1] cursor-pointer" type="button" onClick={pStarter}>
            {tr("Starter")}
          </button>
          <button className="min-h-[44px] py-[10px] px-[18px] rounded-full border border-ink bg-white text-ink font-semibold text-[14px] leading-[1] cursor-pointer" type="button" onClick={pGrowth}>
            {tr("Growth")}
          </button>
          <button className="min-h-[44px] py-[10px] px-[18px] rounded-full border border-ink bg-white text-ink font-semibold text-[14px] leading-[1] cursor-pointer" type="button" onClick={pAll}>
            {tr("Everything")}
          </button>
          <button className="min-h-[44px] py-[10px] px-[18px] rounded-full border border-line bg-white text-muted font-semibold text-[14px] leading-[1] cursor-pointer" type="button" onClick={pNone}>
            {tr("Clear")}
          </button>
        </div>
        <div className="flex flex-wrap gap-[28px] items-start">
          <div className="flex-[2_1_560px] min-w-0 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[14px]">
            {mods.map((m, i1) => (
              <Fragment key={i1}>
                {m.on ? (
                  <>
                    <button className="ud-pop w-full min-h-full text-left p-[20px] rounded-[18px] border-[2px] border-brand bg-peach-50 cursor-pointer flex gap-[14px] items-start text-ink" type="button" aria-pressed="true" onClick={m.toggle}>
                      <span className="flex-[0_0_26px] w-[26px] h-[26px] rounded-[8px] bg-brand flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path className="ud-check" d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="ud-ic flex-none w-[40px] h-[40px] rounded-[12px] bg-cream flex items-center justify-center">
                        {m.i.web ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="3" y="4" width="18" height="16" rx="2" />
                              <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.search ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="11" cy="11" r="6" />
                              <path d="M20 20l-4.5-4.5" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.ads ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M3 11v2l11 5V6L3 11z" />
                              <path d="M17 9a4 4 0 0 1 0 6" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.chat ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 5h16v11H9l-5 4z" />
                              <path d="M8 10h8" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.db ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <ellipse cx="12" cy="6" rx="7" ry="3" />
                              <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.lang ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 5h8M8 3v2M5.5 5c1 4 3.5 7 6.5 8.5M10.5 5c-1 4-3.5 7-6.5 8.5" />
                              <path d="M13 21l4-9 4 9M14.5 18h5" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.video ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="3" y="5" width="14" height="14" rx="2" />
                              <path d="M17 10l4-2v8l-4-2" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.star ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.chart ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.users ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="9" cy="8" r="3.5" />
                              <path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5" />
                              <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .7 3.5 2.4 3.5 5.2" />
                            </svg>
                          </>
                        ) : null}
                      </span>
                      <span className="block">
                        <span className="block font-semibold text-[16px] leading-[1.35]">
                          {tr(m.name)}
                        </span>
                        <span className="block mt-[5px] font-normal text-[14px] leading-[1.5] text-muted">
                          {tr(m.desc)}
                        </span>
                      </span>
                    </button>
                  </>
                ) : null}
                {m.off ? (
                  <>
                    <button className="ud-lift w-full min-h-full text-left p-[20px] rounded-[18px] border-[2px] border-line bg-white cursor-pointer flex gap-[14px] items-start text-ink" type="button" aria-pressed="false" onClick={m.toggle}>
                      <span className="flex-[0_0_26px] w-[26px] h-[26px] rounded-[8px] border-[2px] border-[#B5B0A5]"></span>
                      <span className="ud-ic flex-none w-[40px] h-[40px] rounded-[12px] bg-cream flex items-center justify-center">
                        {m.i.web ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="3" y="4" width="18" height="16" rx="2" />
                              <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.search ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="11" cy="11" r="6" />
                              <path d="M20 20l-4.5-4.5" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.ads ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M3 11v2l11 5V6L3 11z" />
                              <path d="M17 9a4 4 0 0 1 0 6" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.chat ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 5h16v11H9l-5 4z" />
                              <path d="M8 10h8" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.db ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <ellipse cx="12" cy="6" rx="7" ry="3" />
                              <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.lang ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 5h8M8 3v2M5.5 5c1 4 3.5 7 6.5 8.5M10.5 5c-1 4-3.5 7-6.5 8.5" />
                              <path d="M13 21l4-9 4 9M14.5 18h5" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.video ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="3" y="5" width="14" height="14" rx="2" />
                              <path d="M17 10l4-2v8l-4-2" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.star ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.chart ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                            </svg>
                          </>
                        ) : null}
                        {m.i.users ? (
                          <>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="9" cy="8" r="3.5" />
                              <path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5" />
                              <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .7 3.5 2.4 3.5 5.2" />
                            </svg>
                          </>
                        ) : null}
                      </span>
                      <span className="block">
                        <span className="block font-semibold text-[16px] leading-[1.35]">
                          {tr(m.name)}
                        </span>
                        <span className="block mt-[5px] font-normal text-[14px] leading-[1.5] text-muted">
                          {tr(m.desc)}
                        </span>
                      </span>
                    </button>
                  </>
                ) : null}
              </Fragment>
            ))}
          </div>
          <div className="flex-[1_1_300px] min-w-0 rounded-[24px] bg-ink text-white p-[28px]">
            <p className="mb-[6px] font-semibold text-[13px] leading-[1] tracking-[.08em] uppercase text-brand-light">
              {tr("Your stack")}
            </p>
            <p className="mb-[18px] font-display font-bold text-[30px] leading-[1.2]">
              {tr(plan)}
            </p>
            <div className="flex gap-[12px] mb-[20px]">
              <div className="flex-1 rounded-[14px] bg-[#26231F] p-[14px]">
                <p className="font-display font-bold text-[26px] leading-[1] text-brand">
                  {tr(count)}
                </p>
                <p className="mt-[6px] font-medium text-[13px] leading-[1.3] text-[#E7E2DA]">
                  {tr("modules")}
                </p>
              </div>
              <div className="flex-1 rounded-[14px] bg-[#26231F] p-[14px]">
                <p className="font-display font-bold text-[26px] leading-[1] text-brand">
                  {tr(weeks)}
                </p>
                <p className="mt-[6px] font-medium text-[13px] leading-[1.3] text-[#E7E2DA]">
                  {tr("weeks to launch")}
                </p>
              </div>
            </div>
            {hasAny ? (
              <>
                <ul className="mb-[22px] list-none flex flex-col gap-[9px]">
                  {chosen.map((n, i2) => (
                    <Fragment key={i2}>
                      <li className="ud-pop flex gap-[10px] items-start font-medium text-[15px] leading-[1.4]">
                        <span className="flex-[0_0_8px] w-[8px] h-[8px] mt-[7px] rounded-full bg-brand"></span>
                        {tr(n)}
                      </li>
                    </Fragment>
                  ))}
                </ul>
              </>
            ) : null}
            {noneSel ? (
              <>
                <p className="mb-[22px] font-normal text-[15px] leading-[1.5] text-[#E7E2DA]">
                  {tr("Pick at least one module to see your plan.")}
                </p>
              </>
            ) : null}
            <Link className="ud-shine ud-pulse block text-center py-[16px] px-[20px] rounded-full bg-brand text-ink font-semibold text-[16px] leading-[1] mb-[10px]" href="/#lead">
              {tr("Send me this proposal")}
              <svg className="ud-arrow ml-[8px] align-[-3px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <a className="block text-center py-[15px] px-[20px] rounded-full border border-white text-white font-semibold text-[15px] leading-[1]" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <svg className="mr-[8px] align-[-3px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
              {tr("Discuss on WhatsApp")}
            </a>
            <p className="mt-[18px] font-normal text-[13px] leading-[1.55] text-[#CFC8BD]">
              {tr("Launch time is a typical estimate for modules built in parallel. Exact scope and pricing are confirmed after your free growth audit.")}
            </p>
          </div>
        </div>
        <div className="ud-rev mt-[28px] border border-line rounded-[20px] bg-white p-[28px]">
          <div className="flex flex-wrap justify-between items-baseline gap-[8px] mb-[20px]">
            <p className="font-display font-semibold text-[20px] leading-[1.3]">
              {tr("Your launch timeline")}
            </p>
            <p className="font-medium text-[14px] leading-[1.4] text-muted">
              {tr("Modules are built in parallel, then tested and launched together")}
            </p>
          </div>
          {hasAny ? (
            <>
              <div className="flex flex-col gap-[12px]">
                {gantt.map((g, i3) => (
                  <Fragment key={i3}>
                    <div className="ud-pop flex flex-wrap items-center gap-y-[8px] gap-x-[16px]">
                      <span className="flex-[0_0_220px] font-semibold text-[14px] leading-[1.3]">
                        {tr(g.name)}
                      </span>
                      <div className="flex-[1_1_300px] min-w-0 h-[30px] rounded-[9px] bg-[#FBF3EA] overflow-hidden">
                        <div className="h-[30px] rounded-[9px] [background:linear-gradient(90deg,#FDBA74,#F97316)] flex items-center justify-end pr-[10px] [transition:width_.7s_cubic-bezier(.2,.7,.2,1)] font-bold text-[12px] leading-[1] text-ink whitespace-nowrap" style={{ width: g.w }}>
                          {tr(g.label)}
                        </div>
                      </div>
                    </div>
                  </Fragment>
                ))}
                <div className="flex flex-wrap items-center gap-y-[8px] gap-x-[16px]">
                  <span className="flex-[0_0_220px] font-semibold text-[14px] leading-[1.3]">
                    {tr("Testing and launch")}
                  </span>
                  <div className="flex-[1_1_300px] min-w-0 h-[30px] rounded-[9px] bg-[#FBF3EA] overflow-hidden flex">
                    <div className="[transition:width_.7s_cubic-bezier(.2,.7,.2,1)]" style={{ width: launchLeft }}></div>
                    <div className="ud-pulse h-[30px] rounded-[9px] overflow-hidden whitespace-nowrap bg-ink text-white flex items-center justify-center font-bold text-[12px] leading-[1] [transition:width_.7s_cubic-bezier(.2,.7,.2,1)]" style={{ width: launchW }}>
                      {tr("Go live")}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between mt-[14px] ml-[236px] font-medium text-[12px] leading-[1] text-stone">
                <span>
                  {tr("Kickoff")}
                </span>
                <span>
                  {tr("Week ")}
                  {tr(weeksExact)}
                </span>
              </div>
            </>
          ) : null}
          {noneSel ? (
            <>
              <p className="font-normal text-[15px] leading-[1.5] text-muted">
                {tr("Pick modules above to see your timeline.")}
              </p>
            </>
          ) : null}
        </div>
      </div>
      <section className="bg-ivory border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-y-[24px] gap-x-[40px] mb-[40px]">
            <div className="ud-rev flex flex-col gap-[14px] mb-0 flex-[1_1_420px] min-w-0">
              <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
                {tr("Every client gets")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("More than a list of healthcare marketing services")}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/stack-team.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051854_27e65539-21f7-4688-b85d-0aa6db7399e0.png" alt={tr("Account manager and team reviewing a growth dashboard for an international patient programme")} width="300" height="212" loading="lazy" />
          </div>
          <div className="ud-stag flex flex-wrap gap-[20px]">
            <div className="ud-lift flex-[1_1_240px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Dedicated account manager")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("One person who knows your hospital and answers on WhatsApp or LINE.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_240px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Live dashboard")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("International patient enquiries, booked consultations and cost per patient across every channel.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_240px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 3h9l4 4v14H6z" />
                  <path d="M14 3v5h5M9 13h7M9 17h5" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Weekly report")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("A short summary of results, written in plain language with next actions.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_240px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Monthly strategy call")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Review the numbers together and agree the next month's priorities.")}
                </p>
              </div>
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
                {tr("Why one team")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("Medical tourism services under one roof")}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/stack-modules.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051850_fd405177-21e5-41c2-b45e-ceb8acd0b584.png" alt={tr("Six healthcare marketing modules connected into one medical tourism growth stack")} width="300" height="212" loading="lazy" />
          </div>
          <div className="overflow-x-auto border border-line rounded-[20px] bg-white">
            <table className="ud-trs w-full min-w-[620px] border-collapse">
              <thead>
                <tr>
                  <th className="text-left py-[16px] px-[18px] font-semibold text-[13px] leading-[1] tracking-[.08em] uppercase text-muted" scope="col"></th>
                  <th className="text-left py-[16px] px-[18px] bg-peach-50 font-display font-bold text-[16px] leading-[1]" scope="col">
                    {tr("Usun Digital")}
                  </th>
                  <th className="text-left py-[16px] px-[18px] font-display font-semibold text-[16px] leading-[1] text-muted" scope="col">
                    {tr("Separate vendors")}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th className="text-left py-[16px] px-[18px] border-t border-t-line-soft font-medium text-[15px] leading-[1.4]" scope="row">
                    {tr("One contract and one point of contact")}
                  </th>
                  <td className="py-[16px] px-[18px] border-t border-t-line-soft bg-peach-50">
                    <span className="flex gap-[8px] items-center font-semibold text-[15px] leading-[1.4]">
                      <svg className="flex-none" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="11" fill="#F97316" />
                        <path className="ud-check" d="M7 12.5l3.2 3L17 9" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {tr("Included")}
                    </span>
                  </td>
                  <td className="py-[16px] px-[18px] border-t border-t-line-soft font-normal text-[15px] leading-[1.4] text-muted">
                    {tr("You coordinate several vendors")}
                  </td>
                </tr>
                <tr>
                  <th className="text-left py-[16px] px-[18px] border-t border-t-line-soft font-medium text-[15px] leading-[1.4]" scope="row">
                    {tr("Website, ads and AI agent built to work together")}
                  </th>
                  <td className="py-[16px] px-[18px] border-t border-t-line-soft bg-peach-50">
                    <span className="flex gap-[8px] items-center font-semibold text-[15px] leading-[1.4]">
                      <svg className="flex-none" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="11" fill="#F97316" />
                        <path className="ud-check" d="M7 12.5l3.2 3L17 9" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {tr("Included")}
                    </span>
                  </td>
                  <td className="py-[16px] px-[18px] border-t border-t-line-soft font-normal text-[15px] leading-[1.4] text-muted">
                    {tr("Often disconnected")}
                  </td>
                </tr>
                <tr>
                  <th className="text-left py-[16px] px-[18px] border-t border-t-line-soft font-medium text-[15px] leading-[1.4]" scope="row">
                    {tr("Healthcare and Thai advertising rules expertise")}
                  </th>
                  <td className="py-[16px] px-[18px] border-t border-t-line-soft bg-peach-50">
                    <span className="flex gap-[8px] items-center font-semibold text-[15px] leading-[1.4]">
                      <svg className="flex-none" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="11" fill="#F97316" />
                        <path className="ud-check" d="M7 12.5l3.2 3L17 9" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {tr("Included")}
                    </span>
                  </td>
                  <td className="py-[16px] px-[18px] border-t border-t-line-soft font-normal text-[15px] leading-[1.4] text-muted">
                    {tr("Varies by vendor")}
                  </td>
                </tr>
                <tr>
                  <th className="text-left py-[16px] px-[18px] border-t border-t-line-soft font-medium text-[15px] leading-[1.4]" scope="row">
                    {tr("Patient referral network in source countries")}
                  </th>
                  <td className="py-[16px] px-[18px] border-t border-t-line-soft bg-peach-50">
                    <span className="flex gap-[8px] items-center font-semibold text-[15px] leading-[1.4]">
                      <svg className="flex-none" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="11" fill="#F97316" />
                        <path className="ud-check" d="M7 12.5l3.2 3L17 9" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {tr("Included")}
                    </span>
                  </td>
                  <td className="py-[16px] px-[18px] border-t border-t-line-soft font-normal text-[15px] leading-[1.4] text-muted">
                    {tr("Rarely offered")}
                  </td>
                </tr>
                <tr>
                  <th className="text-left py-[16px] px-[18px] border-t border-t-line-soft font-medium text-[15px] leading-[1.4]" scope="row">
                    {tr("One dashboard for every channel")}
                  </th>
                  <td className="py-[16px] px-[18px] border-t border-t-line-soft bg-peach-50">
                    <span className="flex gap-[8px] items-center font-semibold text-[15px] leading-[1.4]">
                      <svg className="flex-none" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="11" fill="#F97316" />
                        <path className="ud-check" d="M7 12.5l3.2 3L17 9" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {tr("Included")}
                    </span>
                  </td>
                  <td className="py-[16px] px-[18px] border-t border-t-line-soft font-normal text-[15px] leading-[1.4] text-muted">
                    {tr("Several separate reports")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="bg-ivory border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-y-[24px] gap-x-[40px] mb-[40px]">
            <div className="ud-rev flex flex-col gap-[14px] mb-0 flex-[1_1_420px] min-w-0">
              <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
                {tr("How we work")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("From growth audit to international patients in four steps")}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/home-steps.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051854_534d0c3a-6260-46c0-982c-d72e0b2b957a.png" alt={tr("Four step path from growth audit to international patient bookings")} width="300" height="212" loading="lazy" />
          </div>
          <div className="ud-stag flex flex-wrap gap-[28px]">
            <div className="flex-[1_1_220px] min-w-0">
              <div className="flex items-center mb-[18px]">
                <div className="flex-none w-[54px] h-[54px] rounded-full bg-brand font-display font-bold text-[19px] leading-[54px] text-center">
                  01
                </div>
                <div className="ud-growx flex-1 h-[3px] bg-[#F7C9A1] ml-[12px]"></div>
              </div>
              <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                {tr("Free audit")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("We review your hospital ads, website SEO, reply times and international patient journey.")}
              </p>
            </div>
            <div className="flex-[1_1_220px] min-w-0">
              <div className="flex items-center mb-[18px]">
                <div className="flex-none w-[54px] h-[54px] rounded-full bg-brand font-display font-bold text-[19px] leading-[54px] text-center">
                  02
                </div>
                <div className="ud-growx flex-1 h-[3px] bg-[#F7C9A1] ml-[12px]"></div>
              </div>
              <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                {tr("Clear plan")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("Your chosen modules, timeline and pricing in one proposal.")}
              </p>
            </div>
            <div className="flex-[1_1_220px] min-w-0">
              <div className="flex items-center mb-[18px]">
                <div className="flex-none w-[54px] h-[54px] rounded-full bg-brand font-display font-bold text-[19px] leading-[54px] text-center">
                  03
                </div>
                <div className="ud-growx flex-1 h-[3px] bg-[#F7C9A1] ml-[12px]"></div>
              </div>
              <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                {tr("Build and launch")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("We build the website, AI agent and campaigns in parallel so everything goes live together.")}
              </p>
            </div>
            <div className="flex-[1_1_220px] min-w-0">
              <div className="flex items-center mb-[18px]">
                <div className="flex-none w-[54px] h-[54px] rounded-full bg-brand font-display font-bold text-[19px] leading-[54px] text-center">
                  04
                </div>
              </div>
              <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                {tr("Grow every month")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("Weekly reports, monthly strategy calls and ongoing improvements to patient enquiries and bookings.")}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white border-t border-t-line-soft">
        <div className="max-w-[880px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-y-[24px] gap-x-[40px] mb-[40px]">
            <div className="ud-rev flex flex-col gap-[14px] mb-0 flex-[1_1_420px] min-w-0">
              <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
                {tr("FAQ")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("Growth stack FAQs")}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/faq.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051854_2b754280-544a-43ad-9ec0-56cbae048999.png" alt={tr("Question and answer speech bubbles for the growth stack")} width="300" height="212" loading="lazy" />
          </div>
          <details className="border-t border-t-line py-[22px]" open>
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("Can we start small?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("Yes. Many hospitals and clinics start with the website and AI agent, then add medical tourism ads and healthcare SEO.")}
            </p>
          </details>
          <details className="border-t border-t-line py-[22px]">
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("Can we change modules later?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("Yes. Add or remove modules as your goals change.")}
            </p>
          </details>
          <details className="border-t border-t-line py-[22px]">
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("Do you work with clients outside Bangkok?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("Yes. Most work is done remotely, with site visits when needed.")}
            </p>
          </details>
          <details className="border-t border-t-line border-b border-b-line py-[22px]">
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("Is there a minimum contract?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("Terms are agreed after the free audit, based on the modules you choose.")}
            </p>
          </details>
        </div>
      </section>
      <section className="bg-brand relative overflow-hidden" id="contact">
        <div className="ud-blob absolute -right-[80px] -top-[120px] w-[340px] h-[340px] rounded-full bg-[#FB923C] opacity-[.55]"></div>
        <div className="ud-blob absolute -left-[100px] -bottom-[160px] w-[300px] h-[300px] rounded-full bg-brand-light opacity-[.5] [animation-delay:-6s]"></div>
        <div className="ud-rev relative max-w-[1120px] mx-auto py-[72px] px-[32px] flex flex-wrap gap-[28px] items-center justify-between">
          <div className="flex-[1_1_460px] min-w-0">
            <h2 className="mb-[12px] font-display font-bold text-[36px] leading-[1.2] text-ink">
              {tr("Ready to build your medical tourism growth stack?")}
            </h2>
            <p className="font-normal text-[17px] leading-[1.6] text-ink-soft max-w-[560px]">
              {tr("Send us your selection and get a tailored proposal after a free growth audit.")}
            </p>
          </div>
          <div className="flex flex-wrap gap-[12px]">
            <Link className="ud-shine inline-flex items-center py-[17px] px-[26px] rounded-full bg-ink text-white font-semibold text-[16px] leading-[1]" href="/#lead">
              {tr("Book a free growth audit")}
              <svg className="ud-arrow ml-[8px] align-[-3px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <a className="ud-pulse-g inline-flex items-center gap-[10px] py-[17px] px-[22px] rounded-full bg-white text-ink font-semibold text-[16px] leading-[1]" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
                <path d="M9 8c0 4 3 7 7 7l1-2-2.5-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1L10 8z" fill="#111111" />
              </svg>
              {tr("WhatsApp")}
            </a>
            <a className="inline-flex items-center gap-[10px] py-[17px] px-[22px] rounded-full bg-white text-ink font-semibold text-[16px] leading-[1]" href={LINE_URL} target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3C6.5 3 3 6.2 3 10c0 3.4 2.9 6.2 7 6.9l-.5 2.6 4.6-3.2C18 15.7 21 13.3 21 10c0-3.8-3.5-7-9-7z" fill="#111111" />
              </svg>
              {tr("LINE")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
