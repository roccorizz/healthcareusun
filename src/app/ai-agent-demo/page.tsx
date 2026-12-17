import type { Metadata } from "next";
import AgentDemoPage from "@/components/pages/AgentDemoPage";

export const metadata: Metadata = {
  title: "Patient AI agent demo: WhatsApp and LINE chatbot for hospitals",
  description:
    "Chat as an international patient in English, Arabic, Bengali or Chinese and watch the AI agent fill in the patient lead card for your hospital coordinator.",
};

export default function Page() {
  return <AgentDemoPage />;
}
