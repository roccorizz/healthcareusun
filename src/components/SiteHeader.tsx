"use client";

import Link from "next/link";
import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { homeCopy } from "@/content/home";
import { useLang, type Lang } from "@/lib/lang";

export default function SiteHeader() {
  const { lang, setLang } = useLang();
  const pathname = usePathname();
  const t = homeCopy(lang);
  const links = [
    { href: "/", label: t.nav.home },
    { href: "/ai-agent-demo", label: t.nav.agent },
    { href: "/ai-visibility-check", label: t.nav.vis },
    { href: "/build-your-stack", label: t.nav.stack },
  ];
  const langs = ([["en", "EN"], ["th", "ไทย"]] as [Lang, string][]).map(([code, label]) => ({
    label,
    active: code === lang,
    inactive: code !== lang,
    pick: () => setLang(code),
  }));

  return (
    <nav className="relative z-[2] border-b border-b-line-soft bg-white" aria-label="Main">
      <div className="max-w-[1120px] mx-auto py-[14px] px-[32px] flex flex-wrap items-center justify-between gap-y-[14px] gap-x-[24px]">
        <Link href="/" aria-label="Usun Digital home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="h-[46px] w-auto block" src="/images/usun-digital-logo.png" alt="Usun Digital" />
        </Link>
        <div className="flex flex-wrap items-center gap-y-[8px] gap-x-[24px]">
          {links.map((l) => (
            <Link
              key={l.href}
              className={`${l.href === pathname ? "text-brand-deep font-semibold" : "text-ink font-medium"} text-[15px] leading-[1.2] whitespace-nowrap`}
              href={l.href}
              aria-current={l.href === pathname ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-[12px]">
          <div className="flex gap-[4px] p-[4px] border border-line rounded-full bg-white" role="group" aria-label="Language">
            {langs.map((l, i1) => (
              <Fragment key={i1}>
                {l.active ? (
                  <>
                    <button className="py-[9px] px-[16px] rounded-full border-0 bg-brand text-ink font-semibold text-[14px] leading-[1] cursor-pointer" type="button" aria-pressed="true" onClick={l.pick}>
                      {l.label}
                    </button>
                  </>
                ) : null}
                {l.inactive ? (
                  <>
                    <button className="py-[9px] px-[16px] rounded-full border-0 bg-transparent text-muted font-semibold text-[14px] leading-[1] cursor-pointer" type="button" aria-pressed="false" onClick={l.pick}>
                      {l.label}
                    </button>
                  </>
                ) : null}
              </Fragment>
            ))}
          </div>
          <Link className="inline-block py-[13px] px-[20px] rounded-full bg-brand text-ink font-semibold text-[14px] leading-[1] whitespace-nowrap" href="/#lead">
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </nav>
  );
}
