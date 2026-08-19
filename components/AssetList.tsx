"use client";

import { AssetState, RiskLevel } from "@/lib/simulate";
import { useI18n } from "@/lib/i18n";

const riskStyle: Record<RiskLevel, string> = {
  normal: "bg-cyan/10 text-cyan border-cyan/30",
  warning: "bg-amber/10 text-amber border-amber/30",
  critical: "bg-risk/10 text-risk border-risk/30",
};

export default function AssetList({
  assets,
  selected,
  onSelect,
}: {
  assets: AssetState[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="space-y-1.5">
      {assets.map((a) => (
        <button
          key={a.id}
          onClick={() => onSelect(a.id)}
          className={`w-full text-left rounded-md border px-3.5 py-3 transition-colors focus-ring ${
            selected === a.id ? "border-steel-light bg-raised" : "border-steel bg-surface hover:bg-raised/60"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono text-[13px] text-ink">{a.id}</div>
              <div className="text-xs text-muted mt-0.5">{a.label}</div>
            </div>
            <span
              className={`text-[10px] font-mono uppercase tracking-wide border rounded-full px-2 py-0.5 ${riskStyle[a.risk]}`}
            >
              {t.dashboard[a.risk]}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
