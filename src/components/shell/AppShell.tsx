"use client";

import { SmoothScroll } from "./SmoothScroll";
import { TransitionProvider } from "./TransitionProvider";
import { Preloader } from "./Preloader";
import { Cursor } from "./Cursor";
import { Header } from "./Header";
import { CommandPalette } from "@/components/rag/CommandPalette";

/** Client-side chrome: smooth scroll, transitions, preloader, cursor, header. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <TransitionProvider>
        <a className="sr-only" href="#main">Skip to content</a>
        <div className="grain" aria-hidden="true" />
        <Cursor />
        <Preloader />
        <Header />
        {children}
        <CommandPalette />
      </TransitionProvider>
    </SmoothScroll>
  );
}
