"use client";

import { AssetState, depotFor, partFor } from "@/lib/simulate";
import { useI18n } from "@/lib/i18n";
import { AlertTriangle, PackageCheck } from "lucide-react";

export function AlertPanel({ assets }: { assets: AssetState[] }) {
  const { t } = useI18n();
  const active = assets.filter((a) => a.risk !== "normal").sort((a, b) => b.riskScore - a.riskScore);

  return (
    <div className="rounded-lg border border-steel bg-surface p-5">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle size={15} className="text-amber" />
        <h3 className="text-sm font-semibold text-ink">{t.dashboard.alerts}</h3>
      </div>
      {active.length === 0 ? (
        <p className="text-sm text-faint">{t.dashboard.noAlerts}</p>
      ) : (
        <ul className="space-y-3">
          {active.map((a) => (
            <li key={a.id} className="flex items-center justify-between text-sm">
              <div>
                <div className="font-mono text-ink">{a.id}</div>
                <div className="text-xs text-muted">{a.label}</div>
              </div>
              <span
                className={`text-[10px] font-mono uppercase tracking-wide rounded-full px-2 py-0.5 border ${
                  a.risk === "critical" ? "bg-risk/10 text-risk border-risk/30" : "bg-amber/10 text-amber border-amber/30"
                }`}
              >
                {Math.round(a.riskScore)}%
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function DispatchPanel({ asset }: { asset: AssetState | undefined }) {
  const { t } = useI18n();
  if (!asset || asset.risk === "normal") {
    return (
      <div className="rounded-lg border border-steel bg-surface p-5">
        <div className="flex items-center gap-2 mb-4">
          <PackageCheck size={15} className="text-cyan" />
          <h3 className="text-sm font-semibold text-ink">{t.dashboard.dispatch}</h3>
        </div>
        <p className="text-sm text-faint">{t.dashboard.noAlerts}</p>
      </div>
    );
  }

  const etaHours = asset.risk === "critical" ? 6 : 36;

  return (
    <div className="rounded-lg border border-amber/40 bg-amber/5 p-5">
      <div className="flex items-center gap-2 mb-4">
        <PackageCheck size={15} className="text-amber" />
        <h3 className="text-sm font-semibold text-ink">{t.dashboard.dispatch}</h3>
      </div>
      <dl className="space-y-2.5 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">{t.dashboard.part}</dt>
          <dd className="font-mono text-ink">{partFor(asset.id)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">{t.dashboard.depot}</dt>
          <dd className="font-mono text-ink">{depotFor(asset.id)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">{t.dashboard.eta}</dt>
          <dd className="font-mono text-amber">{etaHours}h</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">{t.dashboard.confidence}</dt>
          <dd className="font-mono text-ink">{Math.round(asset.riskScore)}%</dd>
        </div>
      </dl>
    </div>
  );
}
