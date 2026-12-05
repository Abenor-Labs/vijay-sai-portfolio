import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { AppShell } from "@/components/shell/AppShell";
import { Footer } from "@/components/shell/Footer";
import Script from "next/script";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-bricolage", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Nuni V Vijay Sai — AI Engineer · GenAI, LLMs & RAG", template: "%s — Nuni V Vijay Sai" },
  description:
    "AI Engineer in Bengaluru building multi-agent LLM systems, RAG pipelines and AI-powered SaaS workflows with Python, FastAPI, LangChain and pgvector.",
  openGraph: { type: "website", title: "Nuni V Vijay Sai — AI Engineer", description: "Multi-agent LLM systems, RAG and AI-powered SaaS." },
};

export const viewport: Viewport = { themeColor: "#0a0b0d" };

// Hides page content until the intro is armed (prevents a flash before animations);
// a timeout guarantees content is shown even if JS stalls.
const bootScript = `(function(d){d.classList.add('js');setTimeout(function(){d.classList.add('is-ready')},5000)})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>
        <Script id="boot" strategy="beforeInteractive">{bootScript}</Script>
        <AppShell>
          <main id="main">{children}</main>
          <Footer />
        </AppShell>
      </body>
    </html>
  );
}
