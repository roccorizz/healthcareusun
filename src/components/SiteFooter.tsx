"use client";

import Link from "next/link";
import { homeCopy } from "@/content/home";
import { useLang } from "@/lib/lang";
import { EMAIL, LINE_URL, WHATSAPP_URL } from "@/lib/site";

export default function SiteFooter() {
  const t = homeCopy(useLang().lang);

  return (
    <footer className="bg-ink text-white">
      <div className="max-w-[1120px] mx-auto pt-[56px] pb-[28px] px-[32px] flex flex-wrap gap-[40px]">
        <div className="flex-[1_1_280px] flex flex-col gap-[16px] items-start">
          <div className="bg-white rounded-[14px] py-[10px] px-[14px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="h-[40px] w-auto block" src="/images/usun-digital-logo.png" alt="Usun Digital" />
          </div>
          <p className="font-normal text-[15px] leading-[1.6] text-[#D6D0C6] max-w-[300px]">
            {t.foot.tag}
          </p>
        </div>
        <div className="flex-[1_1_180px] flex flex-col gap-[12px] font-normal text-[15px] leading-[1.4]">
          <p className="mb-[4px] font-semibold text-[13px] leading-[1] tracking-[.1em] uppercase text-brand-light">
            {t.foot.tools}
          </p>
          <Link className="text-white" href="/">
            {t.nav.home}
          </Link>
          <Link className="text-white" href="/ai-agent-demo">
            {t.nav.agent}
          </Link>
          <Link className="text-white" href="/ai-visibility-check">
            {t.nav.vis}
          </Link>
          <Link className="text-white" href="/build-your-stack">
            {t.nav.stack}
          </Link>
        </div>
        <div className="flex-[1_1_260px] flex flex-col gap-[12px] font-normal text-[15px] leading-[1.5]">
          <p className="mb-[4px] font-semibold text-[13px] leading-[1] tracking-[.1em] uppercase text-brand-light">
            {t.foot.contact}
          </p>
          <a className="text-white flex items-center gap-[10px]" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FDBA74" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
            </svg>
            WhatsApp: +66633697522
          </a>
          <a className="text-white flex items-center gap-[10px]" href={LINE_URL} target="_blank" rel="noopener noreferrer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FDBA74" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 5h16v11H9l-5 4z" />
              <path d="M8 10h8" />
            </svg>
            {t.foot.line}
          </a>
          <a className="text-white flex items-center gap-[10px]" href={`mailto:${EMAIL}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FDBA74" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
            {EMAIL}
          </a>
          <span className="text-[#D6D0C6] flex items-start gap-[10px]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FDBA74" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>
              {t.foot.addr}
            </span>
          </span>
        </div>
      </div>
      <div className="max-w-[1120px] mx-auto pt-[20px] pb-[28px] px-[32px] border-t border-t-[#3A3630] font-normal text-[13px] leading-[1.4] text-[#B9B2A7]">
        {t.foot.rights}
      </div>
    </footer>
  );
}
