"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

export default function ProblemSection() {
  const { t } = useI18n();
  return (
    <section className="relative border-t border-steel bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 md:py-32 grid md:grid-cols-12 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-4"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-amber">{t.problem.eyebrow}</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="md:col-span-8"
        >
          <h2 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl leading-tight text-balance">
            {t.problem.title}
          </h2>
          <p className="mt-6 max-w-2xl text-muted text-base leading-relaxed">{t.problem.body}</p>
        </motion.div>
      </div>
    </section>
  );
}
