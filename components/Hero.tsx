"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import PulseSchematic from "./PulseSchematic";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-void bg-grid bg-grid pt-16">
      <div className="absolute inset-0 pointer-events-none">
        <PulseSchematic />
        <div className="absolute inset-0 bg-gradient-to-b from-void/20 via-void/40 to-void" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-steel bg-surface/80 px-3.5 py-1.5 text-xs font-mono text-cyan mb-8"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-blink" />
          {t.hero.eyebrow}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="font-display font-semibold tracking-tight text-balance text-[13vw] leading-[0.95] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          {t.hero.title1}
          <br />
          <span className="text-muted">{t.hero.title2}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: "easeOut" }}
          className="mt-7 max-w-xl text-[15px] sm:text-base leading-relaxed text-muted"
        >
          {t.hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/dashboard"
            className="group inline-flex items-center gap-2 rounded-md bg-amber px-5 py-3 text-sm font-semibold text-void hover:bg-amber-dim transition-colors focus-ring"
          >
            {t.hero.cta1}
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#pipeline"
            className="inline-flex items-center gap-2 rounded-md border border-steel px-5 py-3 text-sm font-semibold text-ink hover:border-steel-light hover:bg-surface transition-colors focus-ring"
          >
            {t.hero.cta2}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-md border-t border-steel pt-6"
        >
          {[
            ["5", t.hero.stat1],
            ["11s", t.hero.stat2],
            ["99.4%", t.hero.stat3],
          ].map(([val, label]) => (
            <div key={label}>
              <div className="font-mono text-xl sm:text-2xl text-ink">{val}</div>
              <div className="mt-1 text-[11px] uppercase tracking-wide text-faint leading-tight">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-faint"
      >
        <ChevronDown size={18} />
      </motion.div>
    </section>
  );
}
