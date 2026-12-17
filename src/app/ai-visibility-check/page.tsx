import type { Metadata } from "next";
import VisibilityPage from "@/components/pages/VisibilityPage";

export const metadata: Metadata = {
  title: "AI search visibility check for hospitals",
  description:
    "See whether ChatGPT, Gemini, Perplexity and Google AI Overviews recommend your hospital to international patients, and what to fix.",
};

export default function Page() {
  return <VisibilityPage />;
}
