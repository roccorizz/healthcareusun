import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, Inter, Noto_Sans_Arabic, Noto_Sans_Bengali, Poppins } from "next/font/google";
import AiAssistant from "@/components/AiAssistant";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { LangProvider } from "@/lib/lang";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["500", "600", "700"] });
const plexThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});
const notoArabic = Noto_Sans_Arabic({ variable: "--font-noto-arabic", subsets: ["arabic"], preload: false });
const notoBengali = Noto_Sans_Bengali({ variable: "--font-noto-bengali", subsets: ["bengali"], preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://usundigital.com"),
  title: {
    default: "Usun Digital | Medical tourism marketing agency in Bangkok",
    template: "%s | Usun Digital",
  },
  description:
    "Medical tourism marketing for Thai hospitals and clinics: WhatsApp and LINE AI agent chatbots, healthcare SEO and ads that bring international patients.",
  icons: { icon: "/images/usun-digital-logo.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${plexThai.variable} ${notoArabic.variable} ${notoBengali.variable} antialiased`}
    >
      <body>
        <LangProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <AiAssistant />
        </LangProvider>
      </body>
    </html>
  );
}
