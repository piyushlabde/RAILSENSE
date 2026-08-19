"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

export default function ArchitectureSection() {
  const { t } = useI18n();
  const stages = t.pipeline.stages;

  return (
    <section id="pipeline" className="relative border-t border-steel bg-void">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-amber">{t.pipeline.eyebrow}</div>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl md:text-5xl leading-tight text-balance">
            {t.pipeline.title}
          </h2>
          <p className="mt-5 text-muted text-base leading-relaxed">{t.pipeline.sub}</p>
        </motion.div>

        {/* connecting line */}
        <div className="relative mt-16">
          <div className="hidden md:block absolute top-[38px] left-0 right-0 h-px bg-steel" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            style={{ transformOrigin: "left" }}
            className="hidden md:block absolute top-[38px] left-0 right-0 h-px bg-gradient-to-r from-cyan via-amber to-cyan"
          />

          <div className="grid md:grid-cols-4 gap-10 md:gap-6">
            {stages.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="relative"
              >
                <div className="relative z-10 flex items-center gap-3 md:block">
                  <div className="h-[18px] w-[18px] md:h-5 md:w-5 shrink-0 rounded-full border-2 border-amber bg-void flex items-center justify-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-amber" />
                  </div>
                  <div className="font-mono text-xs text-faint md:mt-5">{s.n}</div>
                </div>

                <div className="mt-3 md:mt-2">
                  <div className="font-mono text-[11px] tracking-widest text-cyan">{s.k}</div>
                  <div className="mt-1.5 font-display font-semibold text-lg text-ink">{s.t}</div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
