"use client";

import Link from "next/link";
import { homeCopy } from "@/content/home";
import { useLang } from "@/lib/lang";
import { LINE_URL, WHATSAPP_URL } from "@/lib/site";

/** Floating assistant menu plus LINE and WhatsApp shortcuts, on every page. */
export default function AiAssistant() {
  const { lang } = useLang();
  const t = homeCopy(lang);

  return (
    <div className="fixed right-[20px] bottom-[20px] z-[50] flex flex-col items-end gap-[12px]">
      <details className="ud-ai relative">
        <summary className="cursor-pointer w-[56px] h-[56px] rounded-full bg-ink flex items-center justify-center shadow-[0_6px_20px_rgba(17,17,17,.25)]" aria-label={t.ai.label}>
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" fill="#F97316" />
            <path d="M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="#ffffff" />
          </svg>
        </summary>
        <div className="absolute right-0 bottom-[68px] w-[320px] max-w-[calc(100vw_-_40px)] bg-white border border-line-soft rounded-[20px] shadow-[0_18px_50px_rgba(17,17,17,.22)] overflow-hidden" role="dialog" aria-label={t.ai.title}>
          <div className="bg-ink text-white py-[16px] px-[18px] flex items-center gap-[12px]">
            <span className="w-[38px] h-[38px] rounded-full bg-brand flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" fill="#111111" />
              </svg>
            </span>
            <span className="flex flex-col gap-[3px]">
              <span className="font-display font-semibold text-[15px] leading-[1.2]">
                {t.ai.title}
              </span>
              <span className="font-normal text-[12px] leading-[1.2] text-[#B9B2A7]">
                <span className="inline-block w-[8px] h-[8px] rounded-full bg-whatsapp mr-[6px]"></span>
                {t.ai.status}
              </span>
            </span>
          </div>
          <div className="p-[18px] flex flex-col gap-[10px] bg-ivory">
            <div className="self-start max-w-[86%] py-[12px] px-[14px] rounded-[16px_16px_16px_4px] bg-white border border-line-soft font-normal text-[14px] leading-[1.5] text-ink-soft">
              {t.ai.hello}
            </div>
            <Link className="ud-ai-chip block py-[11px] px-[14px] border border-peach-200 rounded-full bg-peach-50 text-rust font-semibold text-[14px] leading-[1.2] no-underline" href="/#lead">
              {t.ai.q1}
            </Link>
            <Link className="ud-ai-chip block py-[11px] px-[14px] border border-peach-200 rounded-full bg-peach-50 text-rust font-semibold text-[14px] leading-[1.2] no-underline" href="/ai-agent-demo">
              {t.ai.q2}
            </Link>
            <Link className="ud-ai-chip block py-[11px] px-[14px] border border-peach-200 rounded-full bg-peach-50 text-rust font-semibold text-[14px] leading-[1.2] no-underline" href="/ai-visibility-check">
              {t.ai.q3}
            </Link>
            <a className="ud-ai-chip block py-[11px] px-[14px] border border-peach-200 rounded-full bg-peach-50 text-rust font-semibold text-[14px] leading-[1.2] no-underline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              {t.ai.wa}
            </a>
            <a className="ud-ai-chip block py-[11px] px-[14px] border border-peach-200 rounded-full bg-peach-50 text-rust font-semibold text-[14px] leading-[1.2] no-underline" href={LINE_URL} target="_blank" rel="noopener noreferrer">
              {t.ai.line}
            </a>
          </div>
        </div>
      </details>
      <a className="ud-pulse-g ud-pop w-[56px] h-[56px] rounded-full bg-line-app flex items-center justify-center shadow-[0_6px_20px_rgba(17,17,17,.25)]" href={LINE_URL} target="_blank" rel="noopener noreferrer" aria-label={lang === "th" ? "เพิ่มเพื่อนทาง LINE" : "Add us on LINE"}>
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3C6.5 3 3 6.2 3 10c0 3.4 2.9 6.2 7 6.9l-.5 2.6 4.6-3.2C18 15.7 21 13.3 21 10c0-3.8-3.5-7-9-7z" fill="#111111" />
        </svg>
      </a>
      <a className="ud-pulse-g ud-pop ud-d1 w-[56px] h-[56px] rounded-full bg-whatsapp flex items-center justify-center shadow-[0_6px_20px_rgba(17,17,17,.25)]" aria-label={t.ai.wa} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 8c0 4 3 7 7 7l1-2-2.5-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1L10 8z" fill="#111111" />
        </svg>
      </a>
    </div>
  );
}
