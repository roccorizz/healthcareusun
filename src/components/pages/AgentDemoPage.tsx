"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import PhotoImg, { usePhotoLoaded } from "@/components/PhotoImg";
import { useLang } from "@/lib/lang";
import { LINE_URL, WHATSAPP_URL } from "@/lib/site";
import { useCountUp } from "@/lib/useCountUp";

const HERO_PHOTO = "https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051258_62932870-44b9-429b-a43e-9502ba67da43.png";

/** Scripted patient conversations, one per language. */
const SCRIPTS = {
  en: { label: "English", dir: "ltr", from: "London, United Kingdom", name: "Sarah M.", msgs: ["Hello, I need a quote for dental implants in Bangkok.", "Hello! Happy to help. Which country are you travelling from, and when would you like to come?", "From London, in January.", "Thank you. How many implants do you need, and do you have a recent dental X ray?", "Two implants. Yes, I will send the X ray.", "Perfect. I have shared your details with our patient coordinator, who will send your quotation today. Medical questions are answered by our dentists."] },
  ar: { label: "العربية", dir: "rtl", from: "Riyadh, Saudi Arabia", name: "Ahmed K.", msgs: ["مرحبًا، أريد عرض سعر لزراعة الأسنان في بانكوك.", "أهلًا بك! يسعدني مساعدتك. من أي دولة ستسافر، ومتى تودّ القدوم؟", "من الرياض، السعودية، في شهر يناير.", "شكرًا لك. كم عدد الزرعات التي تحتاجها، وهل لديك أشعة سينية حديثة للأسنان؟", "زرعتان. نعم، سأرسل الأشعة.", "ممتاز. شاركت بياناتك مع منسّق المرضى، وسيرسل لك عرض السعر اليوم. أطباء الأسنان لدينا يجيبون على الأسئلة الطبية."] },
  bn: { label: "বাংলা", dir: "ltr", from: "Dhaka, Bangladesh", name: "Rahim H.", msgs: ["হ্যালো, ব্যাংককে ডেন্টাল ইমপ্লান্টের খরচ জানতে চাই।", "স্বাগতম! আমি সাহায্য করতে পারি। আপনি কোন দেশ থেকে আসবেন, আর কবে আসতে চান?", "ঢাকা, বাংলাদেশ থেকে, জানুয়ারিতে।", "ধন্যবাদ। কয়টি ইমপ্লান্ট লাগবে, আর আপনার কাছে সাম্প্রতিক ডেন্টাল এক্স রে আছে কি?", "দুটি ইমপ্লান্ট। হ্যাঁ, এক্স রে পাঠাচ্ছি।", "চমৎকার। আপনার তথ্য আমাদের পেশেন্ট কোঅর্ডিনেটরের কাছে পাঠিয়েছি, আজই কোটেশন পাবেন। চিকিৎসা সংক্রান্ত প্রশ্নের উত্তর দেবেন আমাদের ডেন্টিস্ট।"] },
  zh: { label: "中文", dir: "ltr", from: "Shanghai, China", name: "Li W.", msgs: ["你好，我想了解在曼谷做种植牙的报价。", "您好！很高兴为您服务。请问您从哪里出发，打算什么时候来？", "从上海出发，一月份。", "谢谢。您需要种几颗牙？有最近的牙科X光片吗？", "两颗。有的，我会发送X光片。", "好的。我已将您的信息转给我们的患者协调员，今天会给您报价。医疗问题将由我们的牙医解答。"] },
} as const;
type ChatLang = keyof typeof SCRIPTS;
type Channel = "wa" | "line";
const LAST_STEP = 6;
const FIELD_ICONS = ["user", "lang", "tooth", "pin", "cal", "doc", "flame"];

export default function AgentDemoPage() {
  const { tr } = useLang();
  const [chatLang, setChatLang] = useState<ChatLang>("en");
  const [chan, setChan] = useState<Channel>("wa");
  const [step, setStep] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const chatRef = useRef<HTMLDivElement | null>(null);
  const [numRef, k] = useCountUp<HTMLDivElement>();
  const heroPhoto = usePhotoLoaded(HERO_PHOTO);

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []);
  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [step, chatLang]);

  const s = SCRIPTS[chatLang];
  const msgs = s.msgs.slice(0, step).map((text, i) => ({ text, dir: s.dir, patient: i % 2 === 0, ai: i % 2 === 1 }));
  const field = (label: string, value: string, at: number) => ({ label, value, filled: step >= at, empty: step < at });
  const fields = [
    field("Patient", s.name, 1),
    field("Language", s.label, 1),
    field("Treatment", "Dental implants", 1),
    field("Travelling from", s.from, 3),
    field("Travel date", "January", 3),
    field("Details", "2 implants, X ray coming", 5),
    field("Lead score", "Hot", 5),
  ].map((x, i) => ({ ...x, i: { [FIELD_ICONS[i]]: true } as Record<string, boolean> }));
  const filledN = fields.filter((x) => x.filled).length;

  const h24 = Math.round(24 * k);
  const h9 = Math.round(9 * k);
  const ring = { o: (565.49 * k).toFixed(1), i: (141.37 * k).toFixed(1) };
  const pct = Math.round((step / LAST_STEP) * 100) + "%";
  const leadPct = Math.round((filledN / fields.length) * 100) + "%";
  const typing = step > 0 && step < LAST_STEP && step % 2 === 1;
  const empty = step === 0;
  const done = step >= LAST_STEP;
  const notDone = !done;
  const s1 = step >= 1, not_s1 = !s1, s2 = step >= 5, not_s2 = !s2, s3 = step >= 6, not_s3 = !s3;
  const isWa = chan === "wa", isLine = chan === "line";
  const chanLabel = isWa ? "WhatsApp" : "LINE Official Account";

  const next = () => setStep((x) => Math.min(LAST_STEP, x + 1));
  const all = () => setStep(LAST_STEP);
  const reset = () => {
    stop();
    setStep(0);
  };
  const play = () => {
    stop();
    setStep((x) => (x >= LAST_STEP ? 0 : x));
    timer.current = setInterval(() => {
      setStep((x) => {
        const n = x + 1;
        if (n >= LAST_STEP) stop();
        return Math.min(LAST_STEP, n);
      });
    }, 1500);
  };
  const langs = (Object.keys(SCRIPTS) as ChatLang[]).map((key) => ({
    label: SCRIPTS[key].label,
    active: key === chatLang,
    inactive: key !== chatLang,
    pick: () => {
      // eslint-disable-next-line react-hooks/refs -- only runs on click
      stop();
      setChatLang(key);
      setStep(0);
    },
  }));
  const chans = ([["wa", "WhatsApp"], ["line", "LINE"]] as [Channel, string][]).map(([key, label]) => ({
    label,
    active: key === chan,
    inactive: key !== chan,
    pick: () => setChan(key),
  }));

  return (
    <div className="bg-white text-ink font-sans w-full">
      <div className={`ud-photohero ${heroPhoto ? "has-photo" : ""} bg-cream border-b border-b-line-soft`} style={heroPhoto ? ({ "--ph": `url("${HERO_PHOTO}")` } as React.CSSProperties) : undefined}>
        <div className="max-w-[1120px] mx-auto pt-[24px] pb-[48px] px-[32px] flex flex-wrap items-center gap-y-[24px] gap-x-[40px]">
          <div className="ud-in flex-[1_1_560px] min-w-0">
            <span className="inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
              <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
              {tr("Scripted demo conversation")}
            </span>
            <h1 className="mt-[22px] mb-[14px] font-display font-bold text-[34px] sm:text-[44px] leading-[1.15]">
              {tr("Try the patient AI agent: WhatsApp and LINE chatbot for hospitals")}
            </h1>
            <p className="max-w-[720px] font-normal text-[18px] leading-[1.6] text-muted">
              {tr("Pick the international patient's language and channel, then step through the WhatsApp or LINE chat. Watch the AI chatbot fill in the patient lead card and the enquiry reach your hospital coordinator.")}
            </p>
          </div>
          <div className="ud-art ud-in ud-d2 flex-[0_1_300px] min-w-0 flex justify-center">
            <svg width="300" height="240" viewBox="0 0 300 240" role="img" aria-label={tr("Chat bubbles arriving and a lead being saved")}>
              <circle className="ud-blob" cx="170" cy="120" r="105" fill="#FFE3CC" />
              <g className="ud-float">
                <rect x="80" y="20" width="140" height="200" rx="22" fill="#ffffff" stroke="#111111" strokeWidth="3" />
                <rect x="120" y="30" width="60" height="6" rx="3" fill="#111111" />
                <rect className="ud-pop ud-d1" x="94" y="52" width="86" height="26" rx="10" fill="#DCF8C6" stroke="#111111" strokeWidth="2" />
                <rect className="ud-pop ud-d2" x="120" y="88" width="86" height="26" rx="10" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                <rect className="ud-pop ud-d3" x="94" y="124" width="70" height="26" rx="10" fill="#DCF8C6" stroke="#111111" strokeWidth="2" />
                <g className="ud-pop ud-d4">
                  <rect x="140" y="160" width="66" height="26" rx="10" fill="#ffffff" stroke="#111111" strokeWidth="2" />
                  <circle className="ud-dot" cx="158" cy="173" r="3.5" />
                  <circle cx="173" cy="173" r="3.5" fill="#C2410C" opacity=".6" />
                  <circle cx="188" cy="173" r="3.5" fill="#C2410C" opacity=".3" />
                </g>
              </g>
              <g className="ud-pop ud-d5">
                <rect x="190" y="150" width="104" height="44" rx="12" fill="#111111" />
                <path className="ud-check" d="M204 172l6 6 12 -12" fill="none" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <text x="230" y="177" fontFamily="Inter,sans-serif" fontWeight="600" fontSize="13" fill="#ffffff">
                  {tr("Lead saved")}
                </text>
              </g>
              <g className="ud-pop ud-d3">
                <circle cx="40" cy="70" r="22" fill="#25D366" stroke="#111111" strokeWidth="2.5" />
                <text x="40" y="76" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="15" fill="#111111">
                  {tr("WA")}
                </text>
              </g>
              <g className="ud-pop ud-d4">
                <circle cx="46" cy="140" r="22" fill="#06C755" stroke="#111111" strokeWidth="2.5" />
                <text x="46" y="146" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="13" fill="#111111">
                  {tr("LINE")}
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="max-w-[1120px] mx-auto pt-[40px] pb-[64px] px-[32px] flex flex-wrap gap-[28px] items-start">
        <div className="flex-[1_1_230px] min-w-0 flex flex-col gap-[28px]">
          <div>
            <p className="mb-[10px] font-semibold text-[12px] leading-[1] tracking-[.1em] uppercase text-muted">
              {tr("Patient language")}
            </p>
            <div className="flex flex-col gap-[8px]">
              {langs.map((l, i1) => (
                <Fragment key={i1}>
                  {l.active ? (
                    <>
                      <button className="min-h-[44px] py-[10px] px-[16px] rounded-[12px] border-[2px] border-ink bg-ink text-white font-semibold text-[15px] leading-[1.2] cursor-pointer text-left" type="button" aria-pressed="true" onClick={l.pick}>
                        {tr(l.label)}
                      </button>
                    </>
                  ) : null}
                  {l.inactive ? (
                    <>
                      <button className="min-h-[44px] py-[10px] px-[16px] rounded-[12px] border-[2px] border-line bg-white text-ink font-semibold text-[15px] leading-[1.2] cursor-pointer text-left" type="button" aria-pressed="false" onClick={l.pick}>
                        {tr(l.label)}
                      </button>
                    </>
                  ) : null}
                </Fragment>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-[10px] font-semibold text-[12px] leading-[1] tracking-[.1em] uppercase text-muted">
              {tr("Channel")}
            </p>
            <div className="flex flex-col gap-[8px]">
              {chans.map((c, i2) => (
                <Fragment key={i2}>
                  {c.active ? (
                    <>
                      <button className="min-h-[44px] py-[10px] px-[16px] rounded-[12px] border-[2px] border-ink bg-ink text-white font-semibold text-[15px] leading-[1.2] cursor-pointer text-left" type="button" aria-pressed="true" onClick={c.pick}>
                        {tr(c.label)}
                      </button>
                    </>
                  ) : null}
                  {c.inactive ? (
                    <>
                      <button className="min-h-[44px] py-[10px] px-[16px] rounded-[12px] border-[2px] border-line bg-white text-ink font-semibold text-[15px] leading-[1.2] cursor-pointer text-left" type="button" aria-pressed="false" onClick={c.pick}>
                        {tr(c.label)}
                      </button>
                    </>
                  ) : null}
                </Fragment>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-[10px]">
            {notDone ? (
              <>
                <button className="ud-shine min-h-[48px] py-[14px] px-[22px] rounded-full border-0 bg-brand text-ink font-semibold text-[15px] leading-[1] cursor-pointer" type="button" onClick={next}>
                  {tr("Send next message")}
                  <svg className="ml-[8px] align-[-3px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 5h16v11H9l-5 4z" />
                    <path d="M8 10h8" />
                  </svg>
                </button>
                <button className="min-h-[48px] py-[13px] px-[22px] rounded-full border border-ink bg-white text-ink font-semibold text-[15px] leading-[1] cursor-pointer" type="button" onClick={all}>
                  {tr("Show whole chat")}
                </button>
                <button className="min-h-[48px] py-[13px] px-[22px] rounded-full border border-ink bg-white text-ink font-semibold text-[15px] leading-[1] cursor-pointer" type="button" onClick={play}>
                  {tr("Play automatically")}
                </button>
              </>
            ) : null}
            {done ? (
              <>
                <button className="min-h-[48px] py-[14px] px-[22px] rounded-full border-0 bg-brand text-ink font-semibold text-[15px] leading-[1] cursor-pointer" type="button" onClick={reset}>
                  {tr("Restart demo")}
                </button>
              </>
            ) : null}
            <p className="mt-[4px] font-medium text-[13px] leading-[1.5] text-muted">
              {tr("Message ")}
              {tr(step)}
              {tr(" of 6")}
            </p>
            <div className="h-[8px] rounded-[4px] bg-[#FBE7D5] overflow-hidden" role="progressbar" aria-label={tr("Conversation progress")} aria-valuemin={0} aria-valuemax={6} aria-valuenow={step}>
              <div className="h-[8px] bg-brand rounded-[4px] [transition:width_.5s_cubic-bezier(.2,.7,.2,1)]" style={{ width: pct }}></div>
            </div>
          </div>
        </div>
        <div className="flex-[0_1_360px] min-w-0 flex justify-center">
          <div className="w-[340px] max-w-full border-[3px] border-ink rounded-[36px] overflow-hidden bg-white shadow-[0_20px_50px_rgba(17,17,17,.16)]">
            <div className="py-[16px] px-[18px] flex items-center gap-[12px] bg-[#ECFDF3] border-b border-b-[#D1F2DD]">
              <div className="w-[40px] h-[40px] rounded-full bg-brand flex items-center justify-center font-display font-bold text-[15px] leading-[1]">
                {tr("C")}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[15px] leading-[1.2]">
                  {tr("Clinic AI assistant")}
                </p>
                <p className="mt-[3px] font-medium text-[12px] leading-[1.2] text-[#3F6B4F]">
                  {tr(chanLabel)}
                  {tr(" · replies instantly")}
                </p>
              </div>
              {isWa ? (
                <>
                  <span className="w-[32px] h-[32px] rounded-full bg-whatsapp flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
                      <path d="M9 8c0 4 3 7 7 7l1-2-2.5-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1L10 8z" fill="#111111" />
                    </svg>
                  </span>
                </>
              ) : null}
              {isLine ? (
                <>
                  <span className="w-[32px] h-[32px] rounded-full bg-line-app flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3C6.5 3 3 6.2 3 10c0 3.4 2.9 6.2 7 6.9l-.5 2.6 4.6-3.2C18 15.7 21 13.3 21 10c0-3.8-3.5-7-9-7z" fill="#111111" />
                    </svg>
                  </span>
                </>
              ) : null}
            </div>
            <div className="scroll-smooth h-[470px] overflow-y-auto p-[16px] flex flex-col gap-[10px] bg-[#F7F5F1]" ref={chatRef}>
              {empty ? (
                <>
                  <p className="m-auto text-center font-medium text-[14px] leading-[1.5] text-stone">
                    {tr("Press “Send next message” to start the chat.")}
                  </p>
                </>
              ) : null}
              {msgs.map((m, i3) => (
                <Fragment key={i3}>
                  {m.patient ? (
                    <>
                      <div className="ud-pop self-end max-w-[84%] bg-[#DCF8C6] rounded-[16px_16px_4px_16px] py-[10px] px-[13px] font-normal text-[14px] leading-[1.55]" dir={m.dir}>
                        {tr(m.text)}
                      </div>
                    </>
                  ) : null}
                  {m.ai ? (
                    <>
                      <div className="ud-pop self-start max-w-[84%] bg-white border border-line rounded-[16px_16px_16px_4px] py-[10px] px-[13px] font-normal text-[14px] leading-[1.55]" dir={m.dir}>
                        {tr(m.text)}
                        <span className="block mt-[6px] font-semibold text-[11px] leading-[1] text-brand-deep">
                          {tr("AI agent")}
                        </span>
                      </div>
                    </>
                  ) : null}
                </Fragment>
              ))}
              {typing ? (
                <>
                  <div className="ud-pop self-start bg-white border border-line rounded-[16px_16px_16px_4px] py-[13px] px-[15px] flex gap-[5px]" role="status" aria-label={tr("AI agent is typing")}>
                    <span className="ud-dot"></span>
                    <span className="ud-dot"></span>
                    <span className="ud-dot"></span>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
        <div className="flex-[1_1_300px] min-w-0 flex flex-col gap-[16px]">
          <div className="border border-line rounded-[20px] bg-white p-[24px]">
            <div className="flex justify-between items-center mb-[18px]">
              <p className="font-display font-semibold text-[18px] leading-[1.3]">
                {tr("Lead card")}
              </p>
              <span className="font-medium text-[12px] leading-[1] text-stone">
                {tr("Saved to CRM")}
              </span>
            </div>
            <div className="mb-[14px]">
              <div className="flex justify-between font-semibold text-[13px] leading-[1] mb-[8px]">
                <span>
                  {tr("Lead completeness")}
                </span>
                <span>
                  {tr(leadPct)}
                </span>
              </div>
              <div className="h-[10px] rounded-[5px] bg-[#FBE7D5] overflow-hidden" role="progressbar" aria-label={tr("Lead completeness")}>
                <div className="h-[10px] [background:linear-gradient(90deg,#FDBA74,#F97316)] rounded-[5px] [transition:width_.6s_cubic-bezier(.2,.7,.2,1)]" style={{ width: leadPct }}></div>
              </div>
            </div>
            {fields.map((f, i4) => (
              <Fragment key={i4}>
                <div className="flex justify-between gap-[12px] py-[10px] border-t border-t-line-soft">
                  <span className="flex items-center gap-[10px]">
                    <span className="ud-ic w-[30px] h-[30px] rounded-[9px] bg-cream flex items-center justify-center">
                      {f.i.user ? (
                        <>
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                          </svg>
                        </>
                      ) : null}
                      {f.i.lang ? (
                        <>
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M4 5h8M8 3v2M5.5 5c1 4 3.5 7 6.5 8.5M10.5 5c-1 4-3.5 7-6.5 8.5" />
                            <path d="M13 21l4-9 4 9M14.5 18h5" />
                          </svg>
                        </>
                      ) : null}
                      {f.i.tooth ? (
                        <>
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 5c-2-2-7-1.5-7 3 0 3 1 5 1.5 8 .4 2 2 2.3 2.5.5l1-3.5h4l1 3.5c.5 1.8 2.1 1.5 2.5-.5.5-3 1.5-5 1.5-8 0-4.5-5-5-7-3z" />
                          </svg>
                        </>
                      ) : null}
                      {f.i.pin ? (
                        <>
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                        </>
                      ) : null}
                      {f.i.cal ? (
                        <>
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="16" rx="2" />
                            <path d="M3 10h18M8 3v4M16 3v4" />
                          </svg>
                        </>
                      ) : null}
                      {f.i.doc ? (
                        <>
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 3h9l4 4v14H6z" />
                            <path d="M14 3v5h5M9 13h7M9 17h5" />
                          </svg>
                        </>
                      ) : null}
                      {f.i.flame ? (
                        <>
                          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8 0 4 3 7 7 7z" />
                          </svg>
                        </>
                      ) : null}
                    </span>
                    <span className="font-medium text-[14px] leading-[1.4] text-muted">
                      {tr(f.label)}
                    </span>
                  </span>
                  {f.filled ? (
                    <>
                      <span className="ud-pop font-semibold text-[14px] leading-[1.4] text-right">
                        {tr(f.value)}
                      </span>
                    </>
                  ) : null}
                  {f.empty ? (
                    <>
                      <span className="font-medium text-[14px] leading-[1.4] text-[#B5B0A5]">
                        {tr("Waiting")}
                      </span>
                    </>
                  ) : null}
                </div>
              </Fragment>
            ))}
          </div>
          <div className="border border-line rounded-[20px] bg-white p-[24px]">
            <p className="mb-[14px] font-display font-semibold text-[18px] leading-[1.3]">
              {tr("Pipeline")}
            </p>
            <div className="flex flex-wrap gap-[8px]">
              {s1 ? (
                <>
                  <span className="ud-pop py-[8px] px-[12px] rounded-full bg-brand text-ink font-semibold text-[13px] leading-[1]">
                    {tr("New enquiry")}
                  </span>
                </>
              ) : null}
              {not_s1 ? (
                <>
                  <span className="py-[8px] px-[12px] rounded-full bg-[#F3EFE9] text-muted font-semibold text-[13px] leading-[1]">
                    {tr("New enquiry")}
                  </span>
                </>
              ) : null}
              {s2 ? (
                <>
                  <span className="ud-pop py-[8px] px-[12px] rounded-full bg-brand text-ink font-semibold text-[13px] leading-[1]">
                    {tr("Qualified")}
                  </span>
                </>
              ) : null}
              {not_s2 ? (
                <>
                  <span className="py-[8px] px-[12px] rounded-full bg-[#F3EFE9] text-muted font-semibold text-[13px] leading-[1]">
                    {tr("Qualified")}
                  </span>
                </>
              ) : null}
              {s3 ? (
                <>
                  <span className="ud-pop py-[8px] px-[12px] rounded-full bg-brand text-ink font-semibold text-[13px] leading-[1]">
                    {tr("With coordinator")}
                  </span>
                </>
              ) : null}
              {not_s3 ? (
                <>
                  <span className="py-[8px] px-[12px] rounded-full bg-[#F3EFE9] text-muted font-semibold text-[13px] leading-[1]">
                    {tr("With coordinator")}
                  </span>
                </>
              ) : null}
            </div>
            {s3 ? (
              <>
                <p className="ud-pop mt-[16px] py-[12px] px-[14px] rounded-[12px] bg-peach-50 font-medium text-[14px] leading-[1.5]">
                  {tr("Coordinator alerted on LINE with the full chat and lead card.")}
                </p>
              </>
            ) : null}
          </div>
          <p className="font-normal text-[13px] leading-[1.6] text-muted">
            {tr("The agent never gives medical advice. Clinical questions always go to your doctors and dentists.")}
          </p>
        </div>
      </div>
      <section className="bg-white border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-y-[24px] gap-x-[40px] mb-[40px]">
            <div className="ud-rev flex flex-col gap-[14px] mb-0 flex-[1_1_420px] min-w-0">
              <span className="self-start inline-flex self-start items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="ud-blink w-[8px] h-[8px] rounded-full bg-brand"></span>
                {tr("Every time zone")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("International patients write while your hospital team sleeps")}
              </h2>
              <p className="max-w-[700px] font-normal text-[17px] leading-[1.6] text-muted">
                {tr("International patients message your hospital from many time zones. Typical office hours cover about 9 of 24 hours. The 24 hour AI agent chatbot answers patient enquiries in all of them.")}
              </p>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/agent-clock.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051523_befc9637-e42f-493b-87f8-5e2948a28890.png" alt={tr("Twenty four hour clock showing an AI agent chatbot answering international patient messages across time zones")} width="300" height="212" loading="lazy" />
          </div>
          <div className="ud-stag flex flex-wrap gap-[28px] items-center" ref={numRef}>
            <div className="ud-lift flex-[1_1_320px] min-w-0 border border-line rounded-[20px] bg-white p-[28px] flex flex-wrap gap-[24px] items-center justify-center">
              <svg width="260" height="260" viewBox="0 0 260 260" role="img" aria-label={tr("AI agent covers 24 hours, typical office hours cover 9")}>
                <circle cx="130" cy="130" r="90" fill="none" stroke="#FBE7D5" strokeWidth="22" />
                <circle cx="130" cy="130" r="90" fill="none" stroke="#F97316" strokeWidth="22" strokeLinecap="round" strokeDasharray={`${ring.o} 565.5`} transform="rotate(-90 130 130)" />
                <circle cx="130" cy="130" r="60" fill="none" stroke="#F3EFE9" strokeWidth="14" />
                <circle cx="130" cy="130" r="60" fill="none" stroke="#111111" strokeWidth="14" strokeLinecap="round" strokeDasharray={`${ring.i} 376.99`} transform="rotate(45 130 130)" />
                <text x="130" y="128" textAnchor="middle" fontFamily="Poppins,sans-serif" fontWeight="700" fontSize="30" fill="#111111">
                  {tr(h24)}
                  /7
                </text>
                <text x="130" y="150" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="12" fill="#5A5750">
                  {tr("always on")}
                </text>
              </svg>
              <div className="flex flex-col gap-[16px]">
                <div>
                  <p className="font-display font-bold text-[40px] leading-[1] text-brand">
                    {tr(h24)}
                    {tr(" h")}
                  </p>
                  <p className="mt-[6px] font-medium text-[14px] leading-[1.4]">
                    {tr("covered by the AI agent")}
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-[40px] leading-[1]">
                    {tr(h9)}
                    {tr(" h")}
                  </p>
                  <p className="mt-[6px] font-medium text-[14px] leading-[1.4]">
                    {tr("typical office hours")}
                  </p>
                </div>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_420px] min-w-0 border border-line rounded-[20px] bg-white p-[28px]">
              <p className="mb-[6px] font-display font-semibold text-[18px] leading-[1.3] flex items-center gap-[10px]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                </svg>
                {tr("When it is 09:00 in Bangkok")}
              </p>
              <p className="mb-[10px] font-normal text-[14px] leading-[1.5] text-muted">
                {tr("Patients in other countries are still writing.")}
              </p>
              <div className="flex items-center gap-[14px] py-[12px] border-t border-t-line-soft">
                <span className="w-[10px] h-[10px] rounded-full bg-[#16A34A]"></span>
                <span className="flex-1 font-semibold text-[15px] leading-[1.3]">
                  {tr("Bangkok")}
                </span>
                <span className="font-display font-bold text-[16px] leading-[1]">
                  09:00
                </span>
                <span className="flex-[0_0_150px] font-normal text-[13px] leading-[1.3] text-muted">
                  {tr("Your team starts work")}
                </span>
              </div>
              <div className="flex items-center gap-[14px] py-[12px] border-t border-t-line-soft">
                <span className="w-[10px] h-[10px] rounded-full bg-[#16A34A]"></span>
                <span className="flex-1 font-semibold text-[15px] leading-[1.3]">
                  {tr("Dhaka")}
                </span>
                <span className="font-display font-bold text-[16px] leading-[1]">
                  08:00
                </span>
                <span className="flex-[0_0_150px] font-normal text-[13px] leading-[1.3] text-muted">
                  {tr("Morning")}
                </span>
              </div>
              <div className="flex items-center gap-[14px] py-[12px] border-t border-t-line-soft">
                <span className="w-[10px] h-[10px] rounded-full bg-[#16A34A]"></span>
                <span className="flex-1 font-semibold text-[15px] leading-[1.3]">
                  {tr("Shanghai")}
                </span>
                <span className="font-display font-bold text-[16px] leading-[1]">
                  10:00
                </span>
                <span className="flex-[0_0_150px] font-normal text-[13px] leading-[1.3] text-muted">
                  {tr("Morning")}
                </span>
              </div>
              <div className="flex items-center gap-[14px] py-[12px] border-t border-t-line-soft">
                <span className="ud-blink w-[10px] h-[10px] rounded-full bg-brand"></span>
                <span className="flex-1 font-semibold text-[15px] leading-[1.3]">
                  {tr("Riyadh")}
                </span>
                <span className="font-display font-bold text-[16px] leading-[1]">
                  05:00
                </span>
                <span className="flex-[0_0_150px] font-normal text-[13px] leading-[1.3] text-muted">
                  {tr("Early morning")}
                </span>
              </div>
              <div className="flex items-center gap-[14px] py-[12px] border-t border-t-line-soft">
                <span className="ud-blink w-[10px] h-[10px] rounded-full bg-brand"></span>
                <span className="flex-1 font-semibold text-[15px] leading-[1.3]">
                  {tr("London")}
                </span>
                <span className="font-display font-bold text-[16px] leading-[1]">
                  02:00
                </span>
                <span className="flex-[0_0_150px] font-normal text-[13px] leading-[1.3] text-muted">
                  {tr("Night, winter time")}
                </span>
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
                {tr("What the agent does")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("An AI patient coordinator that never sleeps")}
              </h2>
              <p className="max-w-[700px] font-normal text-[17px] leading-[1.6] text-muted">
                {tr("Built for hospitals, clinics, dental and wellness centres in Thailand that serve medical tourists and international patients.")}
              </p>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/agent-coordinator.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051522_347040a1-31d8-44b1-b6e1-7daac8776855.png" alt={tr("AI patient coordinator with headset handling WhatsApp and LINE enquiries for a hospital")} width="300" height="212" loading="lazy" />
          </div>
          <div className="ud-stag flex flex-wrap gap-[20px]">
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Replies in seconds")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Every WhatsApp and LINE patient message answered instantly by the AI chatbot, day and night, weekends included.")}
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
                  {tr("Speaks your patients' languages")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Multilingual patient chat set up for the languages you choose, such as Arabic, Bengali, Burmese, Chinese and English.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 5h18l-7 8v6l-4 2v-8z" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Qualifies every patient lead")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Asks for treatment, travel dates, budget and country, then scores the patient lead for your team.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 3h9l4 4v14H6z" />
                  <path d="M14 3v5h5M9 13h7M9 17h5" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Collects medical documents")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Receives X rays, lab reports and passport details safely inside the chat.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Books appointments and reminds")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Offers consultation slots, books patient appointments and sends reminders that protect your show rate.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_300px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Hands over to people")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Your coordinator takes over any chat at any moment, with the full history in view.")}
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
                {tr("How it works")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("Launch your hospital AI agent in about three weeks")}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/agent-timeline.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051522_48b1a91d-8fb5-450b-8104-341a9111b0cf.png" alt={tr("Three week launch timeline for a hospital WhatsApp and LINE AI agent")} width="300" height="212" loading="lazy" />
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
                {tr("Learn your services")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("We collect your treatments, packages, prices, doctors and common questions.")}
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
                {tr("Connect your channels")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("We link WhatsApp, LINE and your website chat to one patient inbox and your hospital CRM.")}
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
                {tr("Train and test")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("Your team tests the agent in every language before any patient sees it.")}
              </p>
            </div>
            <div className="flex-[1_1_220px] min-w-0">
              <div className="flex items-center mb-[18px]">
                <div className="flex-none w-[54px] h-[54px] rounded-full bg-brand font-display font-bold text-[19px] leading-[54px] text-center">
                  04
                </div>
              </div>
              <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                {tr("Go live and improve")}
              </h3>
              <p className="pr-[16px] font-normal text-[15px] leading-[1.6] text-ink-soft">
                {tr("Weekly reviews of patient chats, enquiry conversion and reply quality.")}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ivory border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="ud-rev flex flex-col gap-[14px] mb-[40px]">
            <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
              <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
              {tr("Integrations")}
            </span>
            <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
              {tr("Works with the CRM and chat tools you already use")}
            </h2>
          </div>
          <div className="ud-stag flex flex-wrap gap-[12px]">
            <span className="ud-lift py-[11px] px-[18px] rounded-full bg-white border border-line font-semibold text-[15px] leading-[1] inline-flex items-center gap-[9px]">
              <span className="ud-ic flex">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
              </span>
              {tr("WhatsApp Business Platform")}
            </span>
            <span className="ud-lift py-[11px] px-[18px] rounded-full bg-white border border-line font-semibold text-[15px] leading-[1] inline-flex items-center gap-[9px]">
              <span className="ud-ic flex">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 5h16v11H9l-5 4z" />
                  <path d="M8 10h8" />
                </svg>
              </span>
              {tr("LINE Official Account")}
            </span>
            <span className="ud-lift py-[11px] px-[18px] rounded-full bg-white border border-line font-semibold text-[15px] leading-[1] inline-flex items-center gap-[9px]">
              <span className="ud-ic flex">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
                </svg>
              </span>
              {tr("Website chat")}
            </span>
            <span className="ud-lift py-[11px] px-[18px] rounded-full bg-white border border-line font-semibold text-[15px] leading-[1] inline-flex items-center gap-[9px]">
              <span className="ud-ic flex">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 5h16v11H9l-5 4z" />
                  <path d="M8 10h8" />
                </svg>
              </span>
              {tr("Facebook Messenger")}
            </span>
            <span className="ud-lift py-[11px] px-[18px] rounded-full bg-white border border-line font-semibold text-[15px] leading-[1] inline-flex items-center gap-[9px]">
              <span className="ud-ic flex">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
              </span>
              {tr("Google Calendar")}
            </span>
            <span className="ud-lift py-[11px] px-[18px] rounded-full bg-white border border-line font-semibold text-[15px] leading-[1] inline-flex items-center gap-[9px]">
              <span className="ud-ic flex">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M3 15h18M9 3v18" />
                </svg>
              </span>
              {tr("Google Sheets")}
            </span>
            <span className="ud-lift py-[11px] px-[18px] rounded-full bg-white border border-line font-semibold text-[15px] leading-[1] inline-flex items-center gap-[9px]">
              <span className="ud-ic flex">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <ellipse cx="12" cy="6" rx="7" ry="3" />
                  <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
                </svg>
              </span>
              {tr("HubSpot CRM")}
            </span>
            <span className="ud-lift py-[11px] px-[18px] rounded-full bg-white border border-line font-semibold text-[15px] leading-[1] inline-flex items-center gap-[9px]">
              <span className="ud-ic flex">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="5" cy="12" r="2.5" />
                  <circle cx="19" cy="6" r="2.5" />
                  <circle cx="19" cy="18" r="2.5" />
                  <path d="M7.5 12h4l5-6M11.5 12l5 6" />
                </svg>
              </span>
              {tr("n8n automations")}
            </span>
          </div>
        </div>
      </section>
      <section className="bg-white border-t border-t-line-soft">
        <div className="max-w-[1120px] mx-auto py-[88px] px-[32px]">
          <div className="flex flex-wrap items-center justify-between gap-y-[24px] gap-x-[40px] mb-[40px]">
            <div className="ud-rev flex flex-col gap-[14px] mb-0 flex-[1_1_420px] min-w-0">
              <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
                <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
                {tr("Safety and compliance")}
              </span>
              <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
                {tr("Safe for patients, safe for your hospital's reputation")}
              </h2>
            </div>
            <PhotoImg className="w-[300px] max-w-full h-auto flex-none rounded-[22px] block" src="/images/illustrations/agent-privacy.svg" photo="https://d8j0ntlcm91z4.cloudfront.net/user_3GDUGdr3l3KiS1e0inR0w1Nzj32/hf_20261215_051523_2266a8db-3bca-4cc8-9733-f8f2488fa930.png" alt={tr("Shield and lock icons showing PDPA consent and safe patient data handling")} width="300" height="212" loading="lazy" />
          </div>
          <div className="ud-stag flex flex-wrap gap-[20px]">
            <div className="ud-lift flex-[1_1_240px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("No medical advice")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("The agent answers service and logistics questions only. Clinical questions go to your doctors.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_240px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("PDPA consent built in")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Patients give PDPA consent for data use at the start of the chat, and you can export or delete patient records.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_240px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Full chat history")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Every conversation is logged and searchable for training and quality checks.")}
                </p>
              </div>
            </div>
            <div className="ud-lift flex-[1_1_240px] min-w-0 border border-line rounded-[20px] bg-white bg-white p-[26px] flex flex-col gap-[16px]">
              <div className="ud-ic flex-none w-[52px] h-[52px] rounded-[14px] bg-cream flex items-center justify-center">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] font-display font-semibold text-[19px] leading-[1.3]">
                  {tr("Human takeover")}
                </h3>
                <p className="font-normal text-[15px] leading-[1.6] text-ink-soft">
                  {tr("Set rules for when the agent hands over, such as urgent cases or high value quotes.")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ivory border-t border-t-line-soft">
        <div className="max-w-[880px] mx-auto py-[88px] px-[32px]">
          <div className="ud-rev flex flex-col gap-[14px] mb-[40px]">
            <span className="self-start inline-flex items-center gap-[8px] py-[8px] px-[14px] border border-peach-200 bg-peach-50 rounded-full font-medium text-[13px] leading-[1] text-rust">
              <span className="w-[8px] h-[8px] rounded-full bg-brand"></span>
              {tr("FAQ")}
            </span>
            <h2 className="max-w-[760px] font-display font-bold text-[38px] leading-[1.2]">
              {tr("Patient AI agent FAQs")}
            </h2>
          </div>
          <details className="border-t border-t-line py-[22px]" open>
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("Which patient languages can the AI agent speak?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("We set it up for the languages you choose and test each one with your team before launch.")}
            </p>
          </details>
          <details className="border-t border-t-line py-[22px]">
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("Can my team take over a patient conversation?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("Yes. Any coordinator can step in at any moment and the patient sees one smooth chat.")}
            </p>
          </details>
          <details className="border-t border-t-line py-[22px]">
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("Does the agent give medical advice?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("No. It handles service, price and travel questions, and routes clinical questions to your staff.")}
            </p>
          </details>
          <details className="border-t border-t-line py-[22px]">
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("How long does it take to launch?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("About three weeks after we receive your services, prices and common questions.")}
            </p>
          </details>
          <details className="border-t border-t-line border-b border-b-line py-[22px]">
            <summary className="cursor-pointer font-display font-semibold text-[18px] leading-[1.4] text-ink flex justify-between items-center gap-[16px]">
              <span>
                {tr("What does it cost?")}
              </span>
              <svg className="ud-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-[12px] font-normal text-[15px] leading-[1.7] text-ink-soft">
              {tr("Pricing depends on channels, languages and message volume. You receive an exact quote after the free audit.")}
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
              {tr("Get this AI agent chatbot for your hospital or clinic")}
            </h2>
            <p className="font-normal text-[17px] leading-[1.6] text-ink-soft max-w-[560px]">
              {tr("Book a free growth audit")}
              <svg className="ud-arrow ml-[8px] align-[-3px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              {tr(" and we will show you the AI agent trained on your own hospital services and treatments.")}
            </p>
          </div>
          <div className="flex flex-wrap gap-[12px]">
            <Link className="ud-shine inline-flex items-center py-[17px] px-[26px] rounded-full bg-ink text-white font-semibold text-[16px] leading-[1]" href="/#lead">
              {tr("Book a free growth audit")}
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
