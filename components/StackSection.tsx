"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

const stack = [
  { g: "Frontend", items: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { g: "Data & Viz", items: ["Recharts", "Synthetic Telemetry Engine"] },
  { g: "Edge (target)", items: ["ESP32", "LoRa (SX1276)", "MQTT"] },
  { g: "ML (target)", items: ["Anomaly Detection", "Time-series Scoring"] },
];

export default function StackSection() {
  const { t } = useI18n();
  return (
    <section id="stack" className="relative border-t border-steel bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 md:py-28">
        <div className="text-xs font-mono uppercase tracking-widest text-amber">{t.stack.eyebrow}</div>
        <h2 className="mt-4 font-display font-semibold text-2xl sm:text-3xl">{t.stack.title}</h2>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-steel border border-steel rounded-lg overflow-hidden">
          {stack.map((col, i) => (
            <motion.div
              key={col.g}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="bg-void p-6"
            >
              <div className="text-[11px] font-mono uppercase tracking-wide text-faint">{col.g}</div>
              <ul className="mt-4 space-y-2">
                {col.items.map((it) => (
                  <li key={it} className="text-sm text-ink/90 font-medium">
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
