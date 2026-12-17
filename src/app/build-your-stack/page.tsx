import type { Metadata } from "next";
import StackPage from "@/components/pages/StackPage";

export const metadata: Metadata = {
  title: "Build your medical tourism growth stack",
  description:
    "Pick the healthcare marketing services your hospital or clinic needs, from website and AI agent to ads, SEO and referral partners, and see your launch plan.",
};

export default function Page() {
  return <StackPage />;
}
