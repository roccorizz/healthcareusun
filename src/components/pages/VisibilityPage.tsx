"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import PhotoImg from "@/components/PhotoImg";
import { useLang } from "@/lib/lang";
import { LINE_URL, WHATSAPP_URL } from "@/lib/site";
import { useCountUp } from "@/lib/useCountUp";

const ENGINES = ["ChatGPT", "Gemini", "Google AI Overview", "Perplexity"];
type Phase = "idle" | "scan" | "done";

/**
 * AI visibility check. This is a sample report that shows how the real check
 * works: the scan animation and scores are illustrative, not live results.
 */
export default function VisibilityPage() {
  const { tr } = useLang();
  const [name, setName] = useState("Your Hospital Bangkok");
  const [treat, setTreat] = useState("knee replacement");
  const [market, setMarket] = useState("Bangladesh");
  const [phase, setPhase] = useState<Phase>("idle");
  const [scanStep, setScanStep] = useState(0);
  const [sk, setSk] = useState(1);
  const [numRef, k] = useCountUp<HTMLDivElement>();
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const raf = useRef(0);

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
      cancelAnimationFrame(raf.current);
    },
    [],
  );

  const animateScore = () => {
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 1500);
      setSk(1 - Math.pow(1 - p, 3));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const run = () => {
    if (timer.current) clearInterval(timer.current);
    cancelAnimationFrame(raf.current);
    setPhase("scan");
    setScanStep(0);
    setSk(0);
    let stepNow = 0;
    timer.current = setInterval(() => {
      stepNow += 1;
      if (stepNow > ENGINES.length) {
        if (timer.current) clearInterval(timer.current);
        setPhase("done");
        animateScore();
        return;
      }
      setScanStep(stepNow);
    }, 750);
  };

  const ss = scanStep;
  const ran = phase === "done";
  const notRan = phase === "idle";
  const scanning = phase === "scan";
  const scanPct = Math.min(100, Math.round((ss / ENGINES.length) * 100)) + "%";
  const scanList = ENGINES.map((engine, i) => ({
    name: engine,
    done: i < ss,
    active: i === ss,
    pending: i > ss,
    status: i < ss ? "Answer recorded" : i === ss ? "Asking now" : "Waiting",
  }));
  const score = Math.round(34 * sk);
  const ringD = (339.29 * 0.34 * sk).toFixed(1);
  const n = {
    v31: Math.round(31 * k) + "%",
    v36: Math.round(36 * k) + "%",
    v63: Math.round(63 * k) + "%",
    v34: Math.round(34 * k) + "%",
    w36: 36 * k + "%",
    w34: 34 * k + "%",
  };
  const query = "Best hospital in Bangkok for " + treat + " for patients from " + market;
  const engine = (engineName: string, ok: boolean, result: string) => ({ name: engineName, yes: ok, no: !ok, result });
  const engines = [
    engine("ChatGPT", false, "Not mentioned"),
    engine("Gemini", true, "Mentioned, 6th"),
    engine("Google AI Overview", false, "Not mentioned"),
    engine("Perplexity", true, "Mentioned, 4th"),
  ];
  const onName = (ev: React.ChangeEvent<HTMLInputElement>) => setName(ev.target.value);
  const onTreat = (ev: React.ChangeEvent<HTMLSelectElement>) => setTreat(ev.target.value);
  const onMarket = (ev: React.ChangeEvent<HTMLSelectElement>) => setMarket(ev.target.value);

  return (
    <div className="bg-white text-ink font-sans w-full">
      <div className="bg-cream border-b border-b-line-soft">
        <div className="max-w-[1120px] mx-auto pt-[24px] pb-[48px] px-[32px] flex flex-wrap items-center gap-y-[24px] gap-x-[40px]">
          <div className="ud-in flex-[1_1_560px] min-w-0">
            <span className="inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
              <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
              {tr("Free tool")}
            </span>
            <h1 className="mt-[22px] mb-[14px] font-display font-bold text-[34px] sm:text-[44px] leading-[1.15]">
              {tr("AI search visibility check: do AI assistants recommend your hospital?")}
            </h1>
            <p className="max-w-[740px] font-normal text-[18px] leading-[1.6] text-muted">
              {tr("International patients now ask ChatGPT, Gemini and Google AI where to get treated abroad. Check your hospital's AI search visibility, whether it appears in their answers, and what to fix.")}
            </p>
          </div>
          <div className="ud-in ud-d2 flex-[0_1_300px] min-w-0 flex justify-center">
            <svg width="300" height="290" viewBox="0 0 300 290" role="img" aria-label={tr("Radar scanning AI assistants")}>
              <g transform="translate(0 0)">
                <circle cx="150" cy="145" r="130" fill="#ffffff" stroke="#F3C9A8" strokeWidth="2" />
                <circle cx="150" cy="145" r="90" fill="none" stroke="#F3C9A8" strokeWidth="2" />
                <circle cx="150" cy="145" r="50" fill="none" stroke="#F3C9A8" strokeWidth="2" />
                <path d="M20 145H280M150 15V275" stroke="#FBE7D5" strokeWidth="2" />
                <g className="ud-spin">
                  <path d="M150 145L150 15A130 130 0 0 1 262.6 80Z" fill="#F97316" opacity=".22" />
                  <path d="M150 145L150 15" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
                </g>
                <circle cx="150" cy="145" r="10" fill="#111111" />
                <g className="ud-pop ud-d1">
                  <g>
                    <circle cx="150" cy="62" r="16" fill="#FFFFFF" stroke="#F3C9A8" strokeWidth="2" />
                    <svg x="139" y="51" width="22" height="22" viewBox="0 0 24 24" fill="#111111" fillRule="evenodd">
                      <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                    </svg>
                  </g>
                  <text x="150" y="40" textAnchor="middle" fontFamily="Inter,sans-serif" fontWeight="600" fontSize="12" fill="#111111">
                    {tr("ChatGPT")}
                  </text>
                </g>
                <g className="ud-pop ud-d2">
                  <g>
                    <circle cx="222" cy="150" r="16" fill="#FFFFFF" stroke="#F3C9A8" strokeWidth="2" />
                    <svg x="211" y="139" width="22" height="22" viewBox="0 0 24 24">
                      <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="#3186FF" />
                      <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#lobe-icons-gemini-0-_R_0_)" />
                      <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#lobe-icons-gemini-1-_R_0_)" />
                      <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#lobe-icons-gemini-2-_R_0_)" />
                      <defs>
                        <linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-0-_R_0_" x1="7" x2="11" y1="15.5" y2="12">
                          <stop stopColor="#08B962" />
                          <stop offset="1" stopColor="#08B962" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-1-_R_0_" x1="8" x2="11.5" y1="5.5" y2="11">
                          <stop stopColor="#F94543" />
                          <stop offset="1" stopColor="#F94543" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-2-_R_0_" x1="3.5" x2="17.5" y1="13.5" y2="12">
                          <stop stopColor="#FABC12" />
                          <stop offset=".46" stopColor="#FABC12" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </g>
                  <text x="222" y="128" textAnchor="middle" fontFamily="Inter,sans-serif" fontWeight="600" fontSize="12" fill="#111111">
                    {tr("Gemini")}
                  </text>
                </g>
                <g className="ud-pop ud-d3">
                  <g>
                    <circle cx="86" cy="170" r="16" fill="#FFFFFF" stroke="#F3C9A8" strokeWidth="2" />
                    <svg x="75" y="159" width="22" height="22" viewBox="0 0 24 24">
                      <path d="M23 12.245c0-.905-.075-1.565-.236-2.25h-10.54v4.083h6.186c-.124 1.014-.797 2.542-2.294 3.569l-.021.136 3.332 2.53.23.022C21.779 18.417 23 15.593 23 12.245z" fill="#4285F4" />
                      <path d="M12.225 23c3.03 0 5.574-.978 7.433-2.665l-3.542-2.688c-.948.648-2.22 1.1-3.891 1.1a6.745 6.745 0 01-6.386-4.572l-.132.011-3.465 2.628-.045.124C4.043 20.531 7.835 23 12.225 23z" fill="#34A853" />
                      <path d="M5.84 14.175A6.65 6.65 0 015.463 12c0-.758.138-1.491.361-2.175l-.006-.147-3.508-2.67-.115.054A10.831 10.831 0 001 12c0 1.772.436 3.447 1.197 4.938l3.642-2.763z" fill="#FBBC05" />
                      <path d="M12.225 5.253c2.108 0 3.529.892 4.34 1.638l3.167-3.031C17.787 2.088 15.255 1 12.225 1 7.834 1 4.043 3.469 2.197 7.062l3.63 2.763a6.77 6.77 0 016.398-4.572z" fill="#EB4335" />
                    </svg>
                  </g>
                  <text x="86" y="148" textAnchor="middle" fontFamily="Inter,sans-serif" fontWeight="600" fontSize="12" fill="#111111">
                    {tr("Google AI")}
                  </text>
                </g>
                <g className="ud-pop ud-d4">
                  <g>
                    <circle cx="196" cy="222" r="16" fill="#FFFFFF" stroke="#F3C9A8" strokeWidth="2" />
                    <svg x="185" y="211" width="22" height="22" viewBox="0 0 24 24">
                      <path d="M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z" fill="#22B8CD" fillRule="nonzero" />
                    </svg>
                  </g>
                  <text x="196" y="200" textAnchor="middle" fontFamily="Inter,sans-serif" fontWeight="600" fontSize="12" fill="#111111">
                    {tr("Perplexity")}
                  </text>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="max-w-[1120px] mx-auto pt-[40px] pb-[72px] px-[32px] flex flex-wrap gap-[28px] items-start">
        <form className="flex-[1_1_320px] min-w-0 border border-line rounded-[20px] bg-white p-[28px] flex flex-col gap-[18px]" onSubmit={(e) => e.preventDefault()}>
          <p className="font-display font-semibold text-[20px] leading-[1.3]">
            {tr("Run your check")}
          </p>
          <div>
            <label className="block mb-[8px] font-semibold text-[14px] leading-[1]" htmlFor="hn">
              <span className="inline-flex items-center gap-[8px]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="3" width="16" height="18" rx="1" />
                  <path d="M10 7h4M12 5v4M9 21v-4h6v4M8 13h2M14 13h2" />
                </svg>
                {tr("Hospital or clinic name")}
              </span>
            </label>
            <input className="w-full min-h-[48px] py-[12px] px-[14px] border border-[#B5B0A5] rounded-[12px] font-normal text-[16px] leading-[1.2] bg-white text-ink" id="hn" type="text" value={name} onChange={onName} />
          </div>
          <div>
            <label className="block mb-[8px] font-semibold text-[14px] leading-[1]" htmlFor="tr">
              <span className="inline-flex items-center gap-[8px]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />
                </svg>
                {tr("Treatment")}
              </span>
            </label>
            <select className="w-full min-h-[48px] py-[12px] px-[14px] border border-[#B5B0A5] rounded-[12px] font-normal text-[16px] leading-[1.2] bg-white text-ink" id="tr" value={treat} onChange={onTreat}>
              <option value="knee replacement">
                {tr("knee replacement")}
              </option>
              <option value="dental implants">
                {tr("dental implants")}
              </option>
              <option value="IVF">
                {tr("IVF")}
              </option>
              <option value="heart surgery">
                {tr("heart surgery")}
              </option>
              <option value="health checkup">
                {tr("health checkup")}
              </option>
              <option value="cosmetic surgery">
                {tr("cosmetic surgery")}
              </option>
            </select>
          </div>
          <div>
            <label className="block mb-[8px] font-semibold text-[14px] leading-[1]" htmlFor="mk">
              <span className="inline-flex items-center gap-[8px]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                </svg>
                {tr("Patients from")}
              </span>
            </label>
            <select className="w-full min-h-[48px] py-[12px] px-[14px] border border-[#B5B0A5] rounded-[12px] font-normal text-[16px] leading-[1.2] bg-white text-ink" id="mk" value={market} onChange={onMarket}>
              <option value="Bangladesh">
                {tr("Bangladesh")}
              </option>
              <option value="Myanmar">
                {tr("Myanmar")}
              </option>
              <option value="the Middle East">
                {tr("the Middle East")}
              </option>
              <option value="China">
                {tr("China")}
              </option>
              <option value="Cambodia">
                {tr("Cambodia")}
              </option>
              <option value="the United States">
                {tr("the United States")}
              </option>
              <option value="Europe">
                {tr("Europe")}
              </option>
            </select>
          </div>
          <button className="ud-shine ud-pulse min-h-[52px] border-0 rounded-full bg-brand text-ink font-semibold text-[16px] leading-[1] cursor-pointer" type="button" onClick={run}>
            {tr("Check my AI visibility")}
            <svg className="ud-arrow ml-[8px] align-[-3px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <p className="font-normal text-[13px] leading-[1.5] text-muted">
            {tr("The live tool asks each assistant the question below and emails you the full report.")}
          </p>
        </form>
        <div className="flex-[2_1_520px] min-w-0 flex flex-col gap-[20px]">
          {notRan ? (
            <>
              <div className="border border-line rounded-[20px] bg-white py-[48px] px-[32px] text-center bg-[#FFFCF8]">
                <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-4-4M11 8v6M8 11h6" />
                </svg>
                <p className="mt-[16px] mb-[8px] font-display font-semibold text-[20px] leading-[1.3]">
                  {tr("Your report will appear here")}
                </p>
                <p className="font-normal text-[15px] leading-[1.6] text-muted">
                  {tr("We will test the question: “")}
                  {tr(query)}
                  {tr("”")}
                </p>
              </div>
            </>
          ) : null}
          {scanning ? (
            <>
              <div className="ud-pop border border-line rounded-[20px] bg-white p-[32px]">
                <div className="flex justify-between items-center gap-[12px] mb-[16px]">
                  <p className="font-display font-semibold text-[20px] leading-[1.3]">
                    {tr("Asking the AI assistants")}
                  </p>
                  <p className="font-display font-bold text-[20px] leading-[1] text-brand-deep">
                    {tr(scanPct)}
                  </p>
                </div>
                <div className="h-[12px] rounded-[6px] bg-[#FBE7D5] overflow-hidden mb-[22px]" role="progressbar" aria-label={tr("Check progress")}>
                  <div className="h-[12px] rounded-[6px] [background:linear-gradient(90deg,#FDBA74,#F97316)] [transition:width_.6s_cubic-bezier(.2,.7,.2,1)]" style={{ width: scanPct }}></div>
                </div>
                {scanList.map((q, i1) => (
                  <Fragment key={i1}>
                    <div className="flex items-center gap-[14px] py-[12px] border-t border-t-line-soft">
                      {q.done ? (
                        <>
                          <svg className="ud-pop" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="11" fill="#DCFCE7" />
                            <path className="ud-check" d="M7 12.5l3.2 3L17 9" fill="none" stroke="#15803D" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </>
                      ) : null}
                      {q.active ? (
                        <>
                          <svg className="ud-spinner" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" fill="none" stroke="#FBE7D5" strokeWidth="3" />
                            <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
                          </svg>
                        </>
                      ) : null}
                      {q.pending ? (
                        <>
                          <span className="w-[26px] h-[26px] rounded-full border-[2px] border-dashed border-[#D6D0C6]"></span>
                        </>
                      ) : null}
                      <span className="flex">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
                        </svg>
                      </span>
                      <span className="flex-1 font-semibold text-[16px] leading-[1.3]">
                        {tr(q.name)}
                      </span>
                      <span className="font-medium text-[13px] leading-[1] text-muted">
                        {tr(q.status)}
                      </span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}
          {ran ? (
            <>
              <div className="py-[12px] px-[16px] rounded-[12px] bg-[#FEF3C7] border border-[#FCD34D] font-semibold text-[14px] leading-[1.5] text-[#78350F]">
                {tr("Sample report for illustration only. Results shown here are not real data.")}
              </div>
              <div className="border border-line rounded-[20px] bg-white p-[28px] flex flex-wrap gap-[28px] items-center">
                <svg width="150" height="150" viewBox="0 0 132 132" role="img" aria-label={tr("Sample visibility score 34 out of 100")}>
                  <circle cx="66" cy="66" r="54" fill="none" stroke="#FBE7D5" strokeWidth="14" />
                  <circle cx="66" cy="66" r="54" fill="none" stroke="#F97316" strokeWidth="14" strokeLinecap="round" strokeDasharray={`${ringD} 339.3`} transform="rotate(-90 66 66)" />
                  <text x="66" y="70" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="28" fill="#111111">
                    {tr(score)}
                  </text>
                  <text x="66" y="88" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="11" fill="#5A5750">
                    {tr("out of 100")}
                  </text>
                </svg>
                <div className="flex-[1_1_280px] min-w-0">
                  <p className="mb-[6px] font-semibold text-[13px] leading-[1] tracking-[.08em] uppercase text-brand-deep">
                    {tr("AI visibility score")}
                  </p>
                  <p className="mb-[10px] font-display font-bold text-[26px] leading-[1.25]">
                    {tr(name)}
                  </p>
                  <p className="font-normal text-[15px] leading-[1.6] text-muted">
                    {tr("Question tested: “")}
                    {tr(query)}
                    {tr("”")}
                  </p>
                </div>
              </div>
              <div className="ud-rows border border-line rounded-[20px] bg-white py-[24px] px-[28px]">
                <p className="mb-[6px] font-display font-semibold text-[18px] leading-[1.3]">
                  {tr("Mentioned in AI answers?")}
                </p>
                {engines.map((e, i2) => (
                  <Fragment key={i2}>
                    <div className="flex flex-wrap items-center justify-between gap-[10px] py-[14px] border-t border-t-line-soft">
                      <span className="font-semibold text-[16px] leading-[1.3]">
                        {tr(e.name)}
                      </span>
                      {e.yes ? (
                        <>
                          <span className="py-[7px] px-[12px] rounded-full bg-[#DCFCE7] text-[#14532D] font-semibold text-[13px] leading-[1]">
                            {tr(e.result)}
                          </span>
                        </>
                      ) : null}
                      {e.no ? (
                        <>
                          <span className="py-[7px] px-[12px] rounded-full bg-[#FEE2E2] text-[#7F1D1D] font-semibold text-[13px] leading-[1]">
                            {tr(e.result)}
                          </span>
                        </>
                      ) : null}
                    </div>
                  </Fragment>
                ))}
              </div>
              <div className="border border-line rounded-[20px] bg-white py-[24px] px-[28px] flex flex-wrap gap-[20px] items-center">
                <div className="flex-[1_1_260px]">
                  <p className="mb-[6px] font-display font-semibold text-[18px] leading-[1.3]">
                    {tr("Who AI recommends instead")}
                  </p>
                  <p className="font-normal text-[15px] leading-[1.6] text-muted">
                    {tr("The full report names the hospitals cited most often for this question and why.")}
                  </p>
                </div>
                <div className="flex gap-[8px] flex-wrap">
                  <span className="py-[9px] px-[14px] rounded-full bg-[#F3EFE9] font-semibold text-[14px] leading-[1]">
                    {tr("Competitor A")}
                  </span>
                  <span className="py-[9px] px-[14px] rounded-full bg-[#F3EFE9] font-semibold text-[14px] leading-[1]">
                    {tr("Competitor B")}
                  </span>
                  <span className="py-[9px] px-[14px] rounded-full bg-[#F3EFE9] font-semibold text-[14px] leading-[1]">
                    {tr("Competitor C")}
                  </span>
                </div>
              </div>
              <div className="border border-line rounded-[20px] bg-white py-[24px] px-[28px]">
                <p className="mb-[6px] font-display font-semibold text-[18px] leading-[1.3]">
                  {tr("How to get recommended")}
                </p>
                <ul className="ud-rows list-none">
                  <li className="flex gap-[14px] items-start py-[14px] border-t border-t-line-soft">
                    <span className="flex-[0_0_30px] w-[30px] h-[30px] rounded-full bg-brand font-display font-bold text-[14px] leading-[30px] text-center">
                      1
                    </span>
                    <span>
                      <span className="block font-semibold text-[16px] leading-[1.35]">
                        {tr("Treatment pages with clear prices")}
                      </span>
                      <span className="block mt-[4px] font-normal text-[14px] leading-[1.55] text-muted">
                        {tr("AI assistants cite pages that state costs, stay length and what is included.")}
                      </span>
                    </span>
                  </li>
                  <li className="flex gap-[14px] items-start py-[14px] border-t border-t-line-soft">
                    <span className="flex-[0_0_30px] w-[30px] h-[30px] rounded-full bg-brand font-display font-bold text-[14px] leading-[30px] text-center">
                      2
                    </span>
                    <span>
                      <span className="block font-semibold text-[16px] leading-[1.35]">
                        {tr("FAQ and medical schema")}
                      </span>
                      <span className="block mt-[4px] font-normal text-[14px] leading-[1.55] text-muted">
                        {tr("Structured answers make your pages easy for AI and Google to quote.")}
                      </span>
                    </span>
                  </li>
                  <li className="flex gap-[14px] items-start py-[14px] border-t border-t-line-soft">
                    <span className="flex-[0_0_30px] w-[30px] h-[30px] rounded-full bg-brand font-display font-bold text-[14px] leading-[30px] text-center">
                      3
                    </span>
                    <span>
                      <span className="block font-semibold text-[16px] leading-[1.35]">
                        {tr("Pages in your patients' languages")}
                      </span>
                      <span className="block mt-[4px] font-normal text-[14px] leading-[1.55] text-muted">
                        {tr("Arabic, Bengali, Burmese and Chinese pages open new markets in AI answers.")}
                      </span>
                    </span>
                  </li>
                  <li className="flex gap-[14px] items-start py-[14px] border-t border-t-line-soft">
                    <span className="flex-[0_0_30px] w-[30px] h-[30px] rounded-full bg-brand font-display font-bold text-[14px] leading-[30px] text-center">
                      4
                    </span>
                    <span>
                      <span className="block font-semibold text-[16px] leading-[1.35]">
                        {tr("Fresh international reviews")}
                      </span>
                      <span className="block mt-[4px] font-normal text-[14px] leading-[1.55] text-muted">
                        {tr("Recent reviews mentioning the treatment raise trust signals.")}
                      </span>
                    </span>
                  </li>
                  <li className="flex gap-[14px] items-start py-[14px] border-t border-t-line-soft">
                    <span className="flex-[0_0_30px] w-[30px] h-[30px] rounded-full bg-brand font-display font-bold text-[14px] leading-[30px] text-center">
                      5
                    </span>
                    <span>
                      <span className="block font-semibold text-[16px] leading-[1.35]">
                        {tr("An llms.txt file and doctor profiles")}
                      </span>
                      <span className="block mt-[4px] font-normal text-[14px] leading-[1.55] text-muted">
                        {tr("Help AI assistants understand who you are and which specialists you have.")}
                      </span>
                    </span>
                  </li>
                </ul>
              </div>
              <div className="rounded-[20px] bg-ink text-white p-[28px] flex flex-wrap gap-[16px] items-center justify-between">
                <div>
                  <p className="mb-[6px] font-display font-semibold text-[20px] leading-[1.3]">
                    {tr("Get your full report free")}
                  </p>
                  <p className="font-normal text-[15px] leading-[1.5] text-[#E7E2DA]">
                    {tr("Real answers from every assistant, competitor list and a 30 day fix plan.")}
                  </p>
                </div>
                <Link className="inline-block py-[16px] px-[26px] rounded-full bg-brand text-ink font-semibold text-[15px] leading-[1]" href="/#lead">
                  {tr("Email me the report")}
                  <svg className="ud-arrow ml-[8px] align-[-3px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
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
                {tr("Why it matters")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("International patients now ask AI before they ask your hospital")}
              </h2>
              <p className="max-w-[700px] font-normal text-[17px] leading-[1.6] text-muted">
                {tr("Survey data from the United States shows where patient discovery and healthcare search are heading.")}
              </p>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/visibility-answer.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051850_3711f04f-48fa-413a-ac47-6550dc9c4cef.png" alt={tr("AI assistant answer listing hospitals recommended to an international patient")} width="300" height="212" loading="lazy" />
          </div>
          <div className="ud-stag flex flex-wrap gap-[20px]" ref={numRef}>
            <div className="ud-lift flex-[1_1_280px] min-w-0 border border-line rounded-[20px] bg-white p-[28px]">
              <div className="mb-[16px]">
                <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
                  </svg>
                </div>
              </div>
              <p className="mb-[10px] font-display font-bold text-[46px] leading-[1] text-brand-deep">
                {tr(n.v31)}
              </p>
              <p className="mb-[12px] font-medium text-[16px] leading-[1.5]">
                {tr("of US patients were using AI to find a new provider at the end of 2025")}
              </p>
              <p className="font-medium text-[12px] leading-[1.4] text-stone">
                {tr("rater8 survey, via TechTarget")}
              </p>
            </div>
            <div className="ud-lift flex-[1_1_280px] min-w-0 border border-line rounded-[20px] bg-white p-[28px]">
              <div className="mb-[16px]">
                <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M15.5 8.5l-2 5-5 2 2-5z" />
                  </svg>
                </div>
              </div>
              <p className="mb-[10px] font-display font-bold text-[46px] leading-[1] text-brand-deep">
                {tr(n.v36)}
              </p>
              <p className="mb-[12px] font-medium text-[16px] leading-[1.5]">
                {tr("of patients said AI swayed their care decision, ahead of Google search at 34%")}
              </p>
              <p className="font-medium text-[12px] leading-[1.4] text-stone">
                {tr("rater8 survey, via TechTarget")}
              </p>
            </div>
            <div className="ud-lift flex-[1_1_280px] min-w-0 border border-line rounded-[20px] bg-white p-[28px]">
              <div className="mb-[16px]">
                <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                  </svg>
                </div>
              </div>
              <p className="mb-[10px] font-display font-bold text-[46px] leading-[1] text-brand-deep">
                {tr(n.v63)}
              </p>
              <p className="mb-[12px] font-medium text-[16px] leading-[1.5]">
                {tr("of patients choose one provider over another based on online presence")}
              </p>
              <p className="font-medium text-[12px] leading-[1.4] text-stone">
                {tr("Doctor.com survey, via Healthcare Dive")}
              </p>
            </div>
          </div>
          <div className="ud-rev ud-lift mt-[20px] border border-line rounded-[20px] bg-white p-[28px]">
            <p className="mb-[4px] font-display font-semibold text-[19px] leading-[1.35]">
              {tr("What swayed patients’ care decisions")}
            </p>
            <p className="mb-[20px] font-normal text-[14px] leading-[1.5] text-muted">
              {tr("Share of patients who said each source influenced their choice. For the first time, AI chatbots came out ahead of Google search.")}
            </p>
            <div className="mb-[18px]">
              <div className="flex justify-between font-semibold text-[15px] leading-[1.3] mb-[8px]">
                <span>
                  {tr("AI chatbots such as ChatGPT and Gemini")}
                </span>
                <span className="font-display font-bold text-[16px] leading-[1]">
                  {tr(n.v36)}
                </span>
              </div>
              <div className="h-[18px] rounded-[9px] bg-[#FBE7D5] overflow-hidden">
                <div className="h-[18px] rounded-[9px] bg-brand [animation-delay:0.1s]" style={{ width: n.w36 }}></div>
              </div>
            </div>
            <div className="mb-[18px]">
              <div className="flex justify-between font-semibold text-[15px] leading-[1.3] mb-[8px]">
                <span>
                  {tr("Google search results")}
                </span>
                <span className="font-display font-bold text-[16px] leading-[1]">
                  {tr(n.v34)}
                </span>
              </div>
              <div className="h-[18px] rounded-[9px] bg-[#FBE7D5] overflow-hidden">
                <div className="h-[18px] rounded-[9px] bg-ink [animation-delay:0.3s]" style={{ width: n.w34 }}></div>
              </div>
            </div>
            <p className="mt-[6px] font-medium text-[12px] leading-[1.4] text-stone">
              {tr("Source: rater8 survey of US patients, via TechTarget")}
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-y-[24px] gap-x-[40px] mb-[40px]">
            <div className="ud-rev flex flex-col gap-[14px] mb-0 flex-[1_1_420px] min-w-0">
              <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
                {tr("What we check")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("Six AI search signals that decide whether AI recommends your hospital")}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/visibility-scan.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051853_46b201d3-bc47-495e-a702-2563b1bd0f9b.png" alt={tr("Magnifying glass scanning AI search signals for hospital visibility")} width="300" height="212" loading="lazy" />
          </div>
          <div className="ud-stag flex flex-wrap gap-[20px]">
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 5h16v11H9l-5 4z" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("AI assistant answers")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Whether ChatGPT, Gemini, Google AI Overviews and Perplexity name you for real patient questions.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="6" />
                  <path d="M20 20l-4.5-4.5" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Google rankings")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Where your treatment pages rank on Google for medical tourism searches in your target markets.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Language coverage")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Which international patient languages your hospital website actually serves.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 8l-5 4 5 4M16 8l5 4-5 4" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Structured data")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Medical, FAQ and doctor schema markup (structured data) that AI and Google read.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Reviews and ratings")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Your rating, review count and how recent your international reviews are.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="6" y="2" width="12" height="20" rx="2" />
                  <path d="M11 18h2" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Speed and mobile")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Page speed and mobile experience, where most patients first meet you.")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ivory border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-y-[24px] gap-x-[40px] mb-[40px]">
            <div className="ud-rev flex flex-col gap-[14px] mb-0 flex-[1_1_420px] min-w-0">
              <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
                {tr("How it works")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("Your AI visibility report in three steps")}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/visibility-report.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051850_7739161e-7f00-45b9-aaea-b048e29396ef.png" alt={tr("AI visibility report with score, competitor comparison and action checklist")} width="300" height="212" loading="lazy" />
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
                {tr("Enter your details")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("Your hospital name, main treatments and the countries you want patients from.")}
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
                {tr("We ask the assistants")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("We put real patient questions to each AI assistant and record every answer.")}
              </p>
            </div>
            <div className="flex-[1_1_220px] min-w-0">
              <div className="flex items-center mb-[18px]">
                <div className="flex-none w-[54px] h-[54px] rounded-full bg-brand font-display font-bold text-[19px] leading-[54px] text-center">
                  03
                </div>
              </div>
              <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                {tr("Get your fix plan")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("A clear AI visibility report by email with your score, competing hospitals and a 30 day action plan.")}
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
                {tr("AI visibility check FAQs")}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/faq.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051854_14027c2d-7296-48cf-89c6-f56f9104ad77.png" alt={tr("Question and answer speech bubbles for the AI visibility check")} width="300" height="212" loading="lazy" />
          </div>
          <details className="border-t border-t-line py-[22px]" open>
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("Is the check really free?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("Yes. The full report is free and comes with no obligation.")}
            </p>
          </details>
          <details className="border-t border-t-line py-[22px]">
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("Which AI assistants do you test?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("ChatGPT, Gemini, Google AI Overviews and Perplexity.")}
            </p>
          </details>
          <details className="border-t border-t-line py-[22px]">
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("How often should we check?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("Monthly. AI answers change as new content and reviews appear.")}
            </p>
          </details>
          <details className="border-t border-t-line border-b border-b-line py-[22px]">
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("Can you fix the gaps for us?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("Yes. Our healthcare SEO and AI search optimization team handles pages, schema, translations and reviews.")}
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
              {tr("Find out if AI recommends your hospital")}
            </h2>
            <p className="font-normal text-[17px] leading-[1.6] text-ink-soft max-w-[560px]">
              {tr("Get your free AI visibility report and a 30 day plan to close the gaps.")}
            </p>
          </div>
          <div className="flex flex-wrap gap-[12px]">
            <Link className="ud-shine inline-flex items-center py-[17px] px-[26px] rounded-full bg-ink text-white font-semibold text-[16px] leading-[1]" href="/#lead">
              {tr("Get my free report")}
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
