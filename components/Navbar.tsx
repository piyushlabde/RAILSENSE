"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Activity } from "lucide-react";

export default function Navbar() {
  const { lang, setLang, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-void/90 backdrop-blur border-b border-steel" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group focus-ring rounded-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-blink absolute inline-flex h-full w-full rounded-full bg-amber" />
          </span>
          <span className="font-display font-semibold tracking-tight text-[15px]">
            RAILSENSE<span className="text-amber">.AI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-muted font-medium">
          <a href="/#pipeline" className="hover:text-ink transition-colors focus-ring rounded-sm">
            {t.nav.pipeline}
          </a>
          <a href="/#stack" className="hover:text-ink transition-colors focus-ring rounded-sm">
            {t.nav.stack}
          </a>
          <Link href="/dashboard" className="hover:text-ink transition-colors focus-ring rounded-sm">
            {t.nav.dashboard}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-full border border-steel bg-surface p-0.5 text-xs font-mono">
            {(["en", "ru"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2.5 py-1 rounded-full transition-colors focus-ring ${
                  lang === l ? "bg-amber text-void font-semibold" : "text-muted hover:text-ink"
                }`}
                aria-pressed={lang === l}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <Link
            href="/dashboard"
            className="hidden sm:flex items-center gap-1.5 rounded-md bg-amber text-void text-sm font-semibold px-4 py-2 hover:bg-amber-dim transition-colors focus-ring"
          >
            <Activity size={14} strokeWidth={2.5} />
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
